# Graph Report - hospit-app  (2026-12-30)

## Corpus Check
- 64 files · ~45,955 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 713 nodes · 1600 edges · 35 communities (24 shown, 11 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c1f890b5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- roles.ts
- bookings.tsx
- package.json
- hooks.ts
- board.tsx
- revenue.tsx
- steps
- myorders.tsx
- Hospi Sales — Features
- dependencies
- with
- build
- ceo/DESIGN.md
- main.cjs
- tsconfig.json
- devDependencies
- scripts
- manager/DESIGN.md
- order/DESIGN.md
- Hospi Sales — Project State (context cache)
- app/_layout.tsx
- Android Push (FCM) Setup — Hospi Sales
- Hospit-app calendar progress
- expo-web-browser@~57.0.3
- getPlayer
- expo-secure-store
- SettingsState
- AGENTS.md
- BOOKING_CALENDAR_PROMPT.md
- expo-haptics
- @tanstack/react-query
- zustand
- react-native-screens@~4.26.0

## God Nodes (most connected - your core abstractions)
1. `apiFetch()` - 39 edges
2. `react-native` - 33 edges
3. `useMe()` - 30 edges
4. `departmentLabel()` - 30 edges
5. `Button()` - 27 edges
6. `react` - 26 edges
7. `Loading()` - 25 edges
8. `BoardScreen()` - 24 edges
9. `BookingsScreen()` - 23 edges
10. `KitchenScreen()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `AppLayout()` --calls--> `useMe()`  [EXTRACTED]
  app/(app)/_layout.tsx → src/api/hooks.ts
- `AppLayout()` --calls--> `Loading()`  [EXTRACTED]
  app/(app)/_layout.tsx → src/components/ui.tsx
- `DepartmentsCard()` --calls--> `departmentLabel()`  [EXTRACTED]
  app/(app)/account.tsx → src/lib/roles.ts
- `NotificationsCard()` --calls--> `useSettingsStore`  [EXTRACTED]
  app/(app)/account.tsx → src/store/settingsStore.ts
- `BoardScreen()` --calls--> `useMe()`  [EXTRACTED]
  app/(app)/board.tsx → src/api/hooks.ts

## Import Cycles
- None detected.

## Communities (35 total, 11 thin omitted)

### Community 0 - "roles.ts"
Cohesion: 0.05
Nodes (40): AppLayout(), ICONS, LABELS, TabName, TABS_BY_HOME, Boot(), Field(), Login() (+32 more)

### Community 1 - "bookings.tsx"
Cohesion: 0.09
Nodes (50): AccountScreen(), DepartmentsCard(), LinkRow(), NotificationsCard(), Row(), styles, ToggleRow(), BookingsScreen() (+42 more)

### Community 2 - "package.json"
Cohesion: 0.11
Nodes (18): expo-constants@~57.0.20, expo-device@~57.0.2, expo-linking@~57.0.11, react-dom@^19.2.3, react-native-reanimated@~4.5.1, react-native-worklets@~0.10.1, zod@^3.24.1, main (+10 more)

### Community 3 - "hooks.ts"
Cohesion: 0.05
Nodes (70): KitchenScreen(), NewOrderPopup(), NudgeBanner(), NudgePopup(), orderLocation(), QueueItem(), ShiftBar(), styles (+62 more)

### Community 4 - "board.tsx"
Cohesion: 0.07
Nodes (44): BoardScreen(), Filter, FilterPills(), isDone(), isOverdue(), isPending(), RedBanner(), SkeletonList() (+36 more)

### Community 5 - "revenue.tsx"
Cohesion: 0.12
Nodes (21): DelayList(), DepartmentCard(), DEPT_ACCENTS, DEPT_ICON, PERIODS, RevenueScreen(), RevenueSkeleton(), styles (+13 more)

### Community 6 - "steps"
Cohesion: 0.05
Nodes (38): default, description, required, type, env, runs-on, steps, APP_VARIANT (+30 more)

### Community 7 - "myorders.tsx"
Cohesion: 0.07
Nodes (42): orderLocation(), ReadyPopup(), STATUS_RANK, styles, Field(), StaffForm(), styles, styles (+34 more)

### Community 8 - "Hospi Sales — Features"
Cohesion: 0.06
Nodes (28): Alerts & notifications, For chefs, For managers, For owners (CEO), For waiters, Hospi Sales — Features, Kill meal delays — the core, Platform & trust (+20 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, expo-image-picker@~57.0.20, @expo/metro-runtime@~57.0.16, expo-notifications@~57.0.21, expo-router@~57.0.24, expo-system-ui@~57.0.4, @expo/vector-icons@^15.1.1, @hookform/resolvers@^3.10.0 (+14 more)

### Community 10 - "with"
Cohesion: 0.05
Nodes (54): env, needs, runs-on, steps, env, needs, runs-on, steps (+46 more)

### Community 11 - "build"
Cohesion: 0.08
Nodes (25): build, appId, directories, files, mac, nsis, productName, win (+17 more)

### Community 12 - "ceo/DESIGN.md"
Cohesion: 0.12
Nodes (16): 1. White-Label Header, 2. Order Ticket Card (Core Workhorse), 3. Action Buttons, 4. Status Chips & Badges, 5. Quantity Steppers & Inputs, 6. Quick Action Bottom Bar, Brand & Style, Colors (+8 more)

### Community 13 - "main.cjs"
Cohesion: 0.06
Nodes (29): API_BASE_URL_BY_VARIANT, BUNDLE_ID_BY_VARIANT, NAME_BY_VARIANT, Variant, { app, BrowserWindow, shell }, createWebServer(), fs, http (+21 more)

### Community 14 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, exclude, extends, include

### Community 15 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, babel-preset-expo@~57.0.13, electron@45.6.0, electron-builder@26.18.0, @types/react@~19.2.2, typescript@~6.0.3, electron, babel-preset-expo (+3 more)

### Community 16 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, android, ios, lint, start

### Community 17 - "manager/DESIGN.md"
Cohesion: 0.12
Nodes (16): 1. White-Label Header, 2. Order Ticket Card (Core Workhorse), 3. Action Buttons, 4. Status Chips & Badges, 5. Quantity Steppers & Inputs, 6. Quick Action Bottom Bar, Brand & Style, Colors (+8 more)

### Community 18 - "order/DESIGN.md"
Cohesion: 0.12
Nodes (16): 1. White-Label Header, 2. Order Ticket Card (Core Workhorse), 3. Action Buttons, 4. Status Chips & Badges, 5. Quantity Steppers & Inputs, 6. Quick Action Bottom Bar, Brand & Style, Colors (+8 more)

### Community 19 - "Hospi Sales — Project State (context cache)"
Cohesion: 0.18
Nodes (10): API surface (additive, in `routes/api.php`), Gotchas, Hospi Sales — Project State (context cache), Key app files, Non-negotiables (keep these true), Remaining work, Repos (two, side by side), Run locally (+2 more)

### Community 20 - "app/_layout.tsx"
Cohesion: 0.15
Nodes (12): RootLayout(), @expo-google-fonts/inter@^0.4.2, expo-splash-screen@~57.0.9, expo-status-bar@~57.0.1, react-native-gesture-handler@~2.32.0, @expo-google-fonts/inter, expo-splash-screen, expo-status-bar (+4 more)

### Community 21 - "Android Push (FCM) Setup — Hospi Sales"
Cohesion: 0.25
Nodes (7): 1. Create a Firebase project (your Google account), 2. Add the Android app + download google-services.json, 3. Get the FCM V1 service-account key (the secret), 4. Upload the service-account key to EAS, 5. Rebuild and test, Android Push (FCM) Setup — Hospi Sales, Checklist

### Community 22 - "Hospit-app calendar progress"
Cohesion: 0.33
Nodes (5): Delivered, Handoff, Hospit-app calendar progress, Local validation limits, Release

### Community 24 - "getPlayer"
Cohesion: 0.50
Nodes (3): expo-audio@~57.0.5, expo-audio, getPlayer()

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 294 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `expo` connect `main.cjs` to `package.json`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05451127819548872 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `with` to `main.cjs`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `bookings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09322033898305085 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `myorders.tsx` to `roles.ts`, `bookings.tsx`, `package.json`, `hooks.ts`, `board.tsx`, `revenue.tsx`, `dependencies`, `app/_layout.tsx`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._