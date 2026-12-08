# Prompt: Hospi booking calendar and release

Use Graphify to locate the booking screen, API hooks, role visibility, and release workflow before source searches. Inspect only those mapped files.

Update the existing bookings screen to show a selectable month calendar by default with week and day views. Clicking a date should show that day's bookings and rooms/spaces available from the existing inventory API. Preserve booking detail and signed receipt access, and let staff filter all, rooms, and spaces.

Only the Hospi roles Manager, Host, and CEO may see room or space booking tabs. The API remains authoritative; align the app role allowlist with it.

Run npm run lint, inspect the app locally, and update Graphify. Then use the existing release workflow/tag trigger to build Android APK, unsigned iOS IPA, Windows EXE, and macOS DMG, and publish generated release notes. Verify the workflow and release assets before reporting.

Do not report artifacts ready until the workflow completes successfully.