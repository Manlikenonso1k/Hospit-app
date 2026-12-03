# Graph Report - Hospit-app  (2026-12-03)

## Corpus Check
- 47 files · ~42,052 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 543 nodes · 1371 edges · 41 communities (24 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- login.tsx
- account.tsx
- kitchen.tsx
- hooks.ts
- board.tsx
- order.tsx
- steps
- build
- OrderTicketCard.tsx
- dependencies
- steps
- expo-web-browser@~57.0.3
- roles.ts
- main.cjs
- tsconfig.json
- package.json
- scripts
- expo-audio
- expo-haptics
- @expo/metro-runtime@~57.0.16
- expo-splash-screen
- @hookform/resolvers
- react-hook-form
- desktop-macos
- react-native-reanimated@~4.5.1
- react-native-worklets@~0.10.1
- tag
- jobs
- with
- ios
- validate
- android
- expo-constants
- expo-device
- expo-linking
- expo-notifications
- expo-status-bar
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
- `AppLayout()` --calls--> `useAuthStore`  [EXTRACTED]
  app/(app)/_layout.tsx → src/store/authStore.ts
- `AccountScreen()` --calls--> `useLogout()`  [EXTRACTED]
  app/(app)/account.tsx → src/api/auth.ts
- `AccountScreen()` --calls--> `Button()`  [EXTRACTED]
  app/(app)/account.tsx → src/components/ui.tsx

## Import Cycles
- None detected.

## Communities (41 total, 17 thin omitted)

### Community 0 - "login.tsx"
Cohesion: 0.06
Nodes (33): RootLayout(), Field(), Form, Login(), schema, styles, expo-secure-store@~57.0.4, @tanstack/react-query@^5.104.0 (+25 more)

### Community 1 - "account.tsx"
Cohesion: 0.08
Nodes (49): AccountScreen(), DepartmentsCard(), LinkRow(), NotificationsCard(), Row(), styles, ToggleRow(), BookingsScreen() (+41 more)

### Community 2 - "kitchen.tsx"
Cohesion: 0.12
Nodes (38): KitchenScreen(), NewOrderPopup(), NudgeBanner(), NudgePopup(), orderLocation(), QueueItem(), ShiftBar(), styles (+30 more)

### Community 3 - "hooks.ts"
Cohesion: 0.09
Nodes (30): Field(), MealForm(), MealRow(), MenuScreen(), Picked, styles, IncomingTransfer, MealInput (+22 more)

### Community 4 - "board.tsx"
Cohesion: 0.09
Nodes (32): BoardScreen(), Filter, FilterPills(), isDone(), isOverdue(), isPending(), RedBanner(), SkeletonList() (+24 more)

### Community 5 - "order.tsx"
Cohesion: 0.08
Nodes (34): CartItem, Category, DestinationBanner(), DestinationModal(), MealCard(), NoteModal(), OrderScreen(), Step() (+26 more)

### Community 6 - "steps"
Cohesion: 0.06
Nodes (34): default, description, required, type, env, runs-on, steps, APP_VARIANT (+26 more)

### Community 7 - "build"
Cohesion: 0.11
Nodes (19): build, appId, directories, extraMetadata, files, mac, nsis, productName (+11 more)

### Community 8 - "OrderTicketCard.tsx"
Cohesion: 0.14
Nodes (20): useExpediteOrder(), useNudgeOrder(), OrderItem, ActionRow(), DeptBadge(), EDGE, ExpediteButton(), ItemsBox() (+12 more)

### Community 9 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, @expo-google-fonts/inter@^0.4.2, expo-image-picker@~57.0.20, expo-router@~57.0.24, react@19.2.3, react-dom@^19.2.3, react-native@0.86.3, react-native-gesture-handler@~2.32.0 (+7 more)

### Community 10 - "steps"
Cohesion: 0.26
Nodes (13): steps, steps, steps, GH_TOKEN, RELEASE_TAG, steps, env, id (+5 more)

### Community 12 - "roles.ts"
Cohesion: 0.16
Nodes (14): AppLayout(), ICONS, LABELS, TabName, TABS_BY_HOME, useRegisterDevice(), setupAndroidChannels(), usePushRegistration() (+6 more)

### Community 13 - "main.cjs"
Cohesion: 0.11
Nodes (14): API_BASE_URL_BY_VARIANT, BUNDLE_ID_BY_VARIANT, NAME_BY_VARIANT, Variant, { app, BrowserWindow, shell }, createWebServer(), fs, http (+6 more)

### Community 14 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, exclude, extends, include

### Community 15 - "package.json"
Cohesion: 0.17
Nodes (15): devDependencies, babel-preset-expo@~57.0.13, electron@45.6.0, electron-builder@26.18.0, @types/react@~19.2.2, typescript@~6.0.3, main, name (+7 more)

### Community 16 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, android, ios, lint, start

### Community 17 - "expo-audio"
Cohesion: 0.67
Nodes (3): expo-audio@~57.0.5, expo-audio, getPlayer()

### Community 23 - "desktop-macos"
Cohesion: 0.22
Nodes (11): env, env, needs, runs-on, env, needs, runs-on, APP_VARIANT (+3 more)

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
Cohesion: 0.40
Nodes (5): needs, uses, with, ios, app-version

### Community 31 - "validate"
Cohesion: 0.40
Nodes (5): validate, tag, version, outputs, runs-on

### Community 32 - "android"
Cohesion: 0.67
Nodes (3): needs, runs-on, android

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 184 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `account.tsx` to `login.tsx`, `kitchen.tsx`, `hooks.ts`, `board.tsx`, `order.tsx`, `OrderTicketCard.tsx`, `dependencies`, `roles.ts`, `package.json`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `login.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06471631205673758 - nodes in this community are weakly interconnected._
- **Why does `react` connect `account.tsx` to `login.tsx`, `kitchen.tsx`, `hooks.ts`, `board.tsx`, `order.tsx`, `OrderTicketCard.tsx`, `dependencies`, `roles.ts`, `package.json`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `account.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08077260755048288 - nodes in this community are weakly interconnected._
- **Why does `build` connect `build` to `package.json`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `kitchen.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11884057971014493 - nodes in this community are weakly interconnected._