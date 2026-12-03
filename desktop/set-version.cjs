const fs = require('node:fs');
const path = require('node:path');
const version = process.env.APP_VERSION;
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error('APP_VERSION must be a semantic version.');
}
const file = path.join(__dirname, 'package.json');
const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
pkg.version = version;
fs.writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
