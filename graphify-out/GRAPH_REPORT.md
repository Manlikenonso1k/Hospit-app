# Graph Report - Hospit-app  (2026-12-09)

## Corpus Check
- 51 files · ~45,070 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 582 nodes · 1445 edges · 33 communities (17 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- react-native
- myorders.tsx
- @hookform/resolvers
- hooks.ts
- board.tsx
- order.tsx
- steps
- @expo-google-fonts/inter
- OrderTicketCard.tsx
- dependencies
- with
- build
- expo-image-picker
- main.cjs
- tsconfig.json
- package.json
- scripts
- expo-linking
- expo-notifications
- @expo/metro-runtime@~57.0.16
- account.tsx
- expo-splash-screen
- react-hook-form
- expo-web-browser@~57.0.3
- app.config.ts
- expo-secure-store
- react-native-reanimated@~4.5.1
- react-native-worklets@~0.10.1
- zod
- zustand
- react-native-screens@~4.26.0
- react-native-web@^0.21.3

## God Nodes (most connected - your core abstractions)
1. `apiFetch()` - 38 edges
2. `react-native` - 31 edges
3. `useMe()` - 30 edges
4. `departmentLabel()` - 30 edges
5. `Loading()` - 25 edges
6. `react` - 25 edges
7. `BoardScreen()` - 24 edges
8. `Button()` - 23 edges
9. `BookingsScreen()` - 22 edges
10. `KitchenScreen()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Boot()` --calls--> `useMe()`  [EXTRACTED]
  app/index.tsx → src/api/hooks.ts
- `AppLayout()` --calls--> `useMe()`  [EXTRACTED]
  app/(app)/_layout.tsx → src/api/hooks.ts
- `AppLayout()` --calls--> `Loading()`  [EXTRACTED]
  app/(app)/_layout.tsx → src/components/ui.tsx
- `Login()` --calls--> `Button()`  [EXTRACTED]
  app/login.tsx → src/components/ui.tsx
- `BookingsScreen()` --calls--> `Card()`  [EXTRACTED]
  app/(app)/bookings.tsx → src/components/ui.tsx

## Import Cycles
- None detected.

## Communities (33 total, 16 thin omitted)

### Community 0 - "react-native"
Cohesion: 0.06
Nodes (37): AppLayout(), ICONS, LABELS, TabName, TABS_BY_HOME, Boot(), Field(), Form (+29 more)

### Community 1 - "myorders.tsx"
Cohesion: 0.08
Nodes (63): BookingsScreen(), navigate(), selectDate(), today(), colourFor(), formatRange(), naira(), Tab (+55 more)

### Community 2 - "@hookform/resolvers"
Cohesion: 0.33
Nodes (4): @hookform/resolvers@^3.10.0, react-dom@^19.2.3, @hookform/resolvers, react-dom

### Community 3 - "hooks.ts"
Cohesion: 0.07
Nodes (55): KitchenScreen(), NewOrderPopup(), NudgeBanner(), NudgePopup(), orderLocation(), QueueItem(), ShiftBar(), styles (+47 more)

### Community 4 - "board.tsx"
Cohesion: 0.09
Nodes (32): BoardScreen(), Filter, FilterPills(), isDone(), isOverdue(), isPending(), RedBanner(), SkeletonList() (+24 more)

### Community 5 - "order.tsx"
Cohesion: 0.09
Nodes (29): CartItem, Category, DestinationBanner(), DestinationModal(), MealCard(), NoteModal(), OrderScreen(), Step() (+21 more)

### Community 6 - "steps"
Cohesion: 0.05
Nodes (38): default, description, required, type, env, runs-on, steps, APP_VARIANT (+30 more)

### Community 8 - "OrderTicketCard.tsx"
Cohesion: 0.14
Nodes (21): useExpediteOrder(), useNudgeOrder(), OrderItem, ActionRow(), DeptBadge(), EDGE, ExpediteButton(), ItemsBox() (+13 more)

### Community 9 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, expo-constants@~57.0.20, expo-device@~57.0.2, expo-haptics@~57.0.3, expo-status-bar@~57.0.1, expo-system-ui@~57.0.4, @expo/vector-icons@^15.1.1, react@19.2.3 (+13 more)

### Community 10 - "with"
Cohesion: 0.05
Nodes (54): env, needs, runs-on, steps, env, needs, runs-on, steps (+46 more)

### Community 11 - "build"
Cohesion: 0.08
Nodes (25): build, appId, directories, files, mac, nsis, productName, win (+17 more)

### Community 13 - "main.cjs"
Cohesion: 0.07
Nodes (23): { app, BrowserWindow, shell }, createWebServer(), fs, http, mimeTypes, openApp(), path, webRoot (+15 more)

### Community 14 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, exclude, extends, include

### Community 15 - "package.json"
Cohesion: 0.17
Nodes (15): devDependencies, babel-preset-expo@~57.0.13, electron@45.6.0, electron-builder@26.18.0, @types/react@~19.2.2, typescript@~6.0.3, electron, main (+7 more)

### Community 16 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, android, ios, lint, start

### Community 20 - "account.tsx"
Cohesion: 0.08
Nodes (27): AccountScreen(), DepartmentsCard(), LinkRow(), NotificationsCard(), Row(), styles, ToggleRow(), RootLayout() (+19 more)

### Community 24 - "app.config.ts"
Cohesion: 0.29
Nodes (6): API_BASE_URL_BY_VARIANT, BUNDLE_ID_BY_VARIANT, NAME_BY_VARIANT, Variant, expo@~57.0.26, expo

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 199 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `expo` connect `app.config.ts` to `package.json`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `react-native` be split into smaller, more focused modules?**
  _Cohesion score 0.0632996632996633 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `with` to `main.cjs`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `myorders.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07964912280701754 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `myorders.tsx`, `hooks.ts`, `board.tsx`, `order.tsx`, `OrderTicketCard.tsx`, `dependencies`, `package.json`, `account.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `hooks.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07132867132867132 - nodes in this community are weakly interconnected._