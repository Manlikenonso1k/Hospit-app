# Graph Report - Hospit-app  (2026-12-03)

## Corpus Check
- 49 files · ~42,213 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 561 nodes · 1391 edges · 38 communities (25 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- react-native
- account.tsx
- kitchen.tsx
- hooks.ts
- board.tsx
- order.tsx
- steps
- revenue.tsx
- OrderTicketCard.tsx
- dependencies
- steps
- build
- desktop-macos
- main.cjs
- tsconfig.json
- package.json
- scripts
- expo-audio
- desktop-windows
- @expo/metro-runtime@~57.0.16
- app/_layout.tsx
- SettingsState
- react-hook-form
- android
- expo
- expo-secure-store
- tag
- jobs
- with
- ios
- validate
- react-native-safe-area-context
- zustand
- expo-device
- expo-system-ui@~57.0.4
- react-native-screens@~4.26.0
- react-native-web@^0.21.3

## God Nodes (most connected - your core abstractions)
1. `apiFetch()` - 38 edges
2. `useMe()` - 30 edges
3. `departmentLabel()` - 30 edges
4. `react-native` - 29 edges
5. `Loading()` - 27 edges
6. `BoardScreen()` - 24 edges
7. `react` - 24 edges
8. `Button()` - 23 edges
9. `KitchenScreen()` - 21 edges
10. `ErrorState()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `AppLayout()` --calls--> `useMe()`  [EXTRACTED]
  app/(app)/_layout.tsx → src/api/hooks.ts
- `AppLayout()` --calls--> `Loading()`  [EXTRACTED]
  app/(app)/_layout.tsx → src/components/ui.tsx
- `AccountScreen()` --calls--> `Button()`  [EXTRACTED]
  app/(app)/account.tsx → src/components/ui.tsx
- `DepartmentsCard()` --calls--> `Button()`  [EXTRACTED]
  app/(app)/account.tsx → src/components/ui.tsx
- `DepartmentsCard()` --calls--> `departmentLabel()`  [EXTRACTED]
  app/(app)/account.tsx → src/lib/roles.ts

## Import Cycles
- None detected.

## Communities (38 total, 13 thin omitted)

### Community 0 - "react-native"
Cohesion: 0.06
Nodes (38): AppLayout(), ICONS, LABELS, TabName, TABS_BY_HOME, Boot(), Field(), Form (+30 more)

### Community 1 - "account.tsx"
Cohesion: 0.13
Nodes (31): AccountScreen(), DepartmentsCard(), LinkRow(), NotificationsCard(), Row(), styles, ToggleRow(), BookingsScreen() (+23 more)

### Community 2 - "kitchen.tsx"
Cohesion: 0.12
Nodes (39): KitchenScreen(), NewOrderPopup(), NudgeBanner(), NudgePopup(), orderLocation(), QueueItem(), ShiftBar(), styles (+31 more)

### Community 3 - "hooks.ts"
Cohesion: 0.09
Nodes (32): Field(), MealForm(), MealRow(), MenuScreen(), Picked, styles, TABS, IncomingTransfer (+24 more)

### Community 4 - "board.tsx"
Cohesion: 0.12
Nodes (24): BoardScreen(), Filter, FilterPills(), isDone(), isOverdue(), isPending(), RedBanner(), SkeletonList() (+16 more)

### Community 5 - "order.tsx"
Cohesion: 0.08
Nodes (26): CartItem, Category, DestinationBanner(), DestinationModal(), MealCard(), NoteModal(), OrderScreen(), Step() (+18 more)

### Community 6 - "steps"
Cohesion: 0.05
Nodes (38): default, description, required, type, env, runs-on, steps, APP_VARIANT (+30 more)

### Community 7 - "revenue.tsx"
Cohesion: 0.09
Nodes (32): DelayList(), DepartmentCard(), DEPT_ACCENTS, DEPT_ICON, PERIODS, RevenueScreen(), RevenueSkeleton(), styles (+24 more)

### Community 8 - "OrderTicketCard.tsx"
Cohesion: 0.14
Nodes (19): useExpediteOrder(), useNudgeOrder(), OrderItem, ActionRow(), DeptBadge(), EDGE, ExpediteButton(), ItemsBox() (+11 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, expo-constants@~57.0.20, expo-haptics@~57.0.3, expo-image-picker@~57.0.20, expo-linking@~57.0.11, expo-notifications@~57.0.21, expo-web-browser@~57.0.3, react-dom@^19.2.3 (+14 more)

### Community 10 - "steps"
Cohesion: 0.27
Nodes (13): steps, steps, steps, GH_TOKEN, RELEASE_TAG, steps, env, id (+5 more)

### Community 11 - "build"
Cohesion: 0.08
Nodes (25): build, appId, directories, files, mac, nsis, productName, win (+17 more)

### Community 12 - "desktop-macos"
Cohesion: 0.67
Nodes (3): needs, runs-on, desktop-macos

### Community 13 - "main.cjs"
Cohesion: 0.09
Nodes (16): API_BASE_URL_BY_VARIANT, BUNDLE_ID_BY_VARIANT, NAME_BY_VARIANT, Variant, { app, BrowserWindow, shell }, createWebServer(), fs, http (+8 more)

### Community 14 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, exclude, extends, include

### Community 15 - "package.json"
Cohesion: 0.14
Nodes (17): @hookform/resolvers@^3.10.0, devDependencies, babel-preset-expo@~57.0.13, electron@45.6.0, electron-builder@26.18.0, @types/react@~19.2.2, typescript@~6.0.3, electron (+9 more)

### Community 16 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, android, ios, lint, start

### Community 18 - "desktop-windows"
Cohesion: 0.67
Nodes (3): needs, runs-on, desktop-windows

### Community 20 - "app/_layout.tsx"
Cohesion: 0.16
Nodes (14): RootLayout(), @expo-google-fonts/inter@^0.4.2, expo-splash-screen@~57.0.9, expo-status-bar@~57.0.1, react-native-gesture-handler@~2.32.0, @tanstack/react-query@^5.104.0, @expo-google-fonts/inter, expo-splash-screen (+6 more)

### Community 23 - "android"
Cohesion: 0.32
Nodes (8): env, needs, runs-on, env, env, APP_VARIANT, APP_VERSION, android

### Community 27 - "tag"
Cohesion: 0.20
Nodes (10): tag, on, push, workflow_dispatch, tags, default, description, required (+2 more)

### Community 28 - "jobs"
Cohesion: 0.25
Nodes (8): jobs, publish-release, name, permissions, contents, needs, permissions, runs-on

### Community 29 - "with"
Cohesion: 0.22
Nodes (9): with, distribution, if-no-files-found, java-version, merge-multiple, name, node-version, path (+1 more)

### Community 30 - "ios"
Cohesion: 0.33
Nodes (6): needs, uses, with, ios, app_version, source_ref

### Community 31 - "validate"
Cohesion: 0.40
Nodes (5): validate, tag, version, outputs, runs-on

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 195 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `expo` connect `expo` to `main.cjs`, `package.json`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `react-native` be split into smaller, more focused modules?**
  _Cohesion score 0.06038961038961039 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `jobs` to `desktop-macos`, `desktop-windows`, `android`, `ios`, `validate`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `account.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13063063063063063 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `react-native` to `account.tsx`, `kitchen.tsx`, `hooks.ts`, `board.tsx`, `order.tsx`, `revenue.tsx`, `OrderTicketCard.tsx`, `dependencies`, `package.json`, `app/_layout.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `kitchen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11563367252543941 - nodes in this community are weakly interconnected._