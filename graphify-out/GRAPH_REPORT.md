# Graph Report - hospit-app  (2026-12-31)

## Corpus Check
- 66 files · ~47,131 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 758 nodes · 1683 edges · 46 communities (35 shown, 11 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.81)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b1ba252`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- roles.ts
- bookings.tsx
- expo
- hooks.ts
- board.tsx
- menu.tsx
- steps
- myorders.tsx
- Hospi Sales — Features
- dependencies
- steps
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
- steps
- alert.ts
- order.tsx
- SettingsState
- AGENTS.md
- BOOKING_CALENDAR_PROMPT.md
- kitchen.tsx
- @tanstack/react-query
- AvailabilitySheet.tsx
- jobs
- tag
- apiFetch
- android
- with
- ios
- GetStartedButton
- validate
- expo-constants
- expo-image-picker
- expo-system-ui@~57.0.4
- react-hook-form

## God Nodes (most connected - your core abstractions)
1. `apiFetch()` - 40 edges
2. `react-native` - 34 edges
3. `useMe()` - 30 edges
4. `departmentLabel()` - 30 edges
5. `Button()` - 27 edges
6. `Loading()` - 27 edges
7. `react` - 27 edges
8. `BookingsScreen()` - 25 edges
9. `BoardScreen()` - 24 edges
10. `ErrorState()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `BookingsScreen()` --calls--> `useMe()`  [EXTRACTED]
  app/(app)/bookings.tsx → src/api/hooks.ts
- `BookingsScreen()` --calls--> `AppHeader()`  [EXTRACTED]
  app/(app)/bookings.tsx → src/components/AppHeader.tsx
- `BookingsScreen()` --calls--> `Button()`  [EXTRACTED]
  app/(app)/bookings.tsx → src/components/ui.tsx
- `BookingsScreen()` --calls--> `Card()`  [EXTRACTED]
  app/(app)/bookings.tsx → src/components/ui.tsx
- `BookingsScreen()` --calls--> `EmptyState()`  [EXTRACTED]
  app/(app)/bookings.tsx → src/components/ui.tsx

## Import Cycles
- None detected.

## Communities (46 total, 11 thin omitted)

### Community 0 - "roles.ts"
Cohesion: 0.06
Nodes (36): AppLayout(), ICONS, LABELS, TabName, TABS_BY_HOME, Boot(), Field(), Login() (+28 more)

### Community 1 - "bookings.tsx"
Cohesion: 0.11
Nodes (34): BookingsScreen(), navigate(), selectDate(), today(), colourFor(), formatRange(), naira(), Tab (+26 more)

### Community 2 - "expo"
Cohesion: 0.33
Nodes (4): expo@~57.0.26, react-native-worklets@~0.10.1, expo, react-native-worklets

### Community 3 - "hooks.ts"
Cohesion: 0.10
Nodes (27): IncomingTransfer, MealInput, PlaceOrderInput, POLL, Shift, StaffMember, TransferTarget, useAcceptOrder() (+19 more)

### Community 4 - "board.tsx"
Cohesion: 0.06
Nodes (52): BoardScreen(), Filter, FilterPills(), isDone(), isOverdue(), isPending(), RedBanner(), SkeletonList() (+44 more)

### Community 5 - "menu.tsx"
Cohesion: 0.16
Nodes (14): Field(), MealForm(), MealRow(), Picked, styles, useCreateMeal(), useUpdateMeal(), useUploadMealImage() (+6 more)

### Community 6 - "steps"
Cohesion: 0.05
Nodes (38): default, description, required, type, env, runs-on, steps, APP_VARIANT (+30 more)

### Community 7 - "myorders.tsx"
Cohesion: 0.07
Nodes (60): AccountScreen(), DepartmentsCard(), LinkRow(), NotificationsCard(), Row(), styles, ToggleRow(), HostsScreen() (+52 more)

### Community 8 - "Hospi Sales — Features"
Cohesion: 0.06
Nodes (28): Alerts & notifications, For chefs, For managers, For owners (CEO), For waiters, Hospi Sales — Features, Kill meal delays — the core, Platform & trust (+20 more)

### Community 9 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, expo-device@~57.0.2, @expo/metro-runtime@~57.0.16, expo-notifications@~57.0.21, expo-router@~57.0.24, @expo/vector-icons@^15.1.1, expo-web-browser@~57.0.3, @hookform/resolvers@^3.10.0 (+16 more)

### Community 10 - "steps"
Cohesion: 0.27
Nodes (13): steps, steps, steps, GH_TOKEN, RELEASE_TAG, steps, env, id (+5 more)

### Community 11 - "build"
Cohesion: 0.08
Nodes (25): build, appId, directories, files, mac, nsis, productName, win (+17 more)

### Community 12 - "ceo/DESIGN.md"
Cohesion: 0.12
Nodes (16): 1. White-Label Header, 2. Order Ticket Card (Core Workhorse), 3. Action Buttons, 4. Status Chips & Badges, 5. Quantity Steppers & Inputs, 6. Quick Action Bottom Bar, Brand & Style, Colors (+8 more)

### Community 13 - "main.cjs"
Cohesion: 0.09
Nodes (16): API_BASE_URL_BY_VARIANT, BUNDLE_ID_BY_VARIANT, NAME_BY_VARIANT, Variant, { app, BrowserWindow, shell }, createWebServer(), fs, http (+8 more)

### Community 14 - "tsconfig.json"
Cohesion: 0.25
Nodes (7): expo/tsconfig.base, compilerOptions, paths, strict, exclude, extends, include

### Community 15 - "devDependencies"
Cohesion: 0.13
Nodes (19): react-native-svg@^15.15.4, react-native-web@^0.21.3, devDependencies, babel-preset-expo@~57.0.13, electron@45.6.0, electron-builder@26.18.0, @types/react@~19.2.2, typescript@~6.0.3 (+11 more)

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
Cohesion: 0.14
Nodes (16): RootLayout(), @expo-google-fonts/inter@^0.4.2, expo-secure-store@~57.0.4, expo-splash-screen@~57.0.9, expo-status-bar@~57.0.1, react-native-gesture-handler@~2.32.0, zustand@^5.0.15, @expo-google-fonts/inter (+8 more)

### Community 21 - "Android Push (FCM) Setup — Hospi Sales"
Cohesion: 0.25
Nodes (7): 1. Create a Firebase project (your Google account), 2. Add the Android app + download google-services.json, 3. Get the FCM V1 service-account key (the secret), 4. Upload the service-account key to EAS, 5. Rebuild and test, Android Push (FCM) Setup — Hospi Sales, Checklist

### Community 22 - "Hospit-app calendar progress"
Cohesion: 0.33
Nodes (5): Delivered, Handoff, Hospit-app calendar progress, Local validation limits, Release

### Community 23 - "steps"
Cohesion: 0.06
Nodes (33): concurrency, cancel-in-progress, group, jobs, release, tag, name, on (+25 more)

### Community 24 - "alert.ts"
Cohesion: 0.22
Nodes (6): expo-audio@~57.0.5, expo-haptics@~57.0.3, expo-audio, expo-haptics, getPlayer(), playAlert()

### Community 25 - "order.tsx"
Cohesion: 0.14
Nodes (14): CartItem, Category, DestinationBanner(), DestinationModal(), NoteModal(), OrderScreen(), Step(), StepIndicator() (+6 more)

### Community 30 - "kitchen.tsx"
Cohesion: 0.24
Nodes (15): KitchenScreen(), NewOrderPopup(), NudgeBanner(), NudgePopup(), orderLocation(), QueueItem(), ShiftBar(), styles (+7 more)

### Community 33 - "AvailabilitySheet.tsx"
Cohesion: 0.29
Nodes (12): useAvailabilityCheck(), InventoryUnit, addDays(), AvailabilitySheet(), pick(), fromKey(), lagosToday(), nightsBetween() (+4 more)

### Community 34 - "jobs"
Cohesion: 0.18
Nodes (11): needs, runs-on, jobs, desktop-macos, publish-release, name, permissions, contents (+3 more)

### Community 35 - "tag"
Cohesion: 0.18
Nodes (12): tag, on, push, workflow_call, workflow_dispatch, tags, default, description (+4 more)

### Community 36 - "apiFetch"
Cohesion: 0.27
Nodes (10): apiFetch(), useIncomingTransfers(), useManagedMeals(), useRespondTransfer(), useSendTransfer(), useTransferTargets(), Order, IncomingTransfers() (+2 more)

### Community 37 - "android"
Cohesion: 0.22
Nodes (11): env, needs, runs-on, env, env, needs, runs-on, APP_VARIANT (+3 more)

### Community 38 - "with"
Cohesion: 0.22
Nodes (9): with, distribution, if-no-files-found, java-version, merge-multiple, name, node-version, path (+1 more)

### Community 39 - "ios"
Cohesion: 0.33
Nodes (6): needs, uses, with, ios, app_version, source_ref

### Community 41 - "validate"
Cohesion: 0.40
Nodes (5): validate, tag, version, outputs, runs-on

## Knowledge Gaps
- **1 isolated node(s):** `expo/tsconfig.base`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 313 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `expo` connect `expo` to `main.cjs`, `devDependencies`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05957767722473605 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `jobs` to `android`, `ios`, `validate`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `bookings.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.112375533428165 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `myorders.tsx` to `roles.ts`, `bookings.tsx`, `board.tsx`, `menu.tsx`, `dependencies`, `devDependencies`, `app/_layout.tsx`, `alert.ts`, `order.tsx`, `kitchen.tsx`, `AvailabilitySheet.tsx`, `apiFetch`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `hooks.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._