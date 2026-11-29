// Electron shell for the desktop (.exe / .dmg) builds of Hospi Sales.
//
// It wraps the Expo *web* export (`npx expo export --platform web`), which CI
// copies into ./web before packaging. Nothing here is used by the iOS/Android
// builds.
//
// Files are served from a privileged `app://` scheme rather than file:// so the
// absolute asset paths Expo emits (/_expo/static/...) resolve, and so unknown
// paths fall back to index.html for expo-router's client-side routes.
const { app, BrowserWindow, protocol, net, session, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const WEB_ROOT = path.join(__dirname, 'web');
const ORIGIN = 'app://hospi';

// The Laravel API only allows the icelandbeach.com origins (config/cors.php),
// so a request from app://hospi would be blocked by Chromium. Rather than
// widening the server's CORS list, the shell adds the CORS headers itself for
// responses from these hosts only, in its own session.
const API_HOSTS = new Set(['icelandbeach.com', 'www.icelandbeach.com', 'staging.icelandbeach.com']);

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
]);

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const candidate = path.normalize(path.join(WEB_ROOT, decoded));
  // Never serve anything outside the bundled web folder.
  if (!candidate.startsWith(WEB_ROOT)) return path.join(WEB_ROOT, 'index.html');
  for (const p of [candidate, `${candidate}.html`, path.join(candidate, 'index.html')]) {
    try {
      if (fs.statSync(p).isFile()) return p;
    } catch {}
  }
  return path.join(WEB_ROOT, 'index.html'); // SPA fallback
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    backgroundColor: '#002F61',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Open external links in the user's browser instead of a new Electron window.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith(ORIGIN)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.loadURL(`${ORIGIN}/`);
}

app.whenReady().then(() => {
  protocol.handle('app', (request) => {
    const { pathname } = new URL(request.url);
    return net.fetch(pathToFileURL(resolveFile(pathname)).toString());
  });

  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    let host = '';
    try {
      host = new URL(details.url).hostname;
    } catch {}
    if (!API_HOSTS.has(host)) return callback({ responseHeaders: details.responseHeaders });

    const headers = {};
    for (const [k, v] of Object.entries(details.responseHeaders || {})) {
      if (!k.toLowerCase().startsWith('access-control-')) headers[k] = v;
    }
    headers['Access-Control-Allow-Origin'] = [ORIGIN];
    headers['Access-Control-Allow-Methods'] = ['GET, POST, PATCH, PUT, DELETE, OPTIONS'];
    headers['Access-Control-Allow-Headers'] = ['Accept, Authorization, Content-Type, X-Requested-With'];
    callback({ responseHeaders: headers });
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
