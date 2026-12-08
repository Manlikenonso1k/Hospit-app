# Hospit-app calendar progress

## Implemented
- The booking calendar defaults to month view and supports week and day views.
- Selecting a date updates the bookings shown and loads available rooms/spaces for that date.
- Booking detail and signed receipt links remain available.
- The app booking role allowlist is Manager, Host, and CEO.
- The prompt for the scoped change is in `BOOKING_CALENDAR_PROMPT.md`.

## Validation status
- `git diff --check` passes.
- `npm run lint` could not run: dependencies are absent, and npm installation failed with registry `ECONNRESET` after retries. This checkout has no package lock, so the release workflow's `npm install` strategy was used without creating a lockfile.
- Local preview is pending dependencies.
- `graphify update .` could not run because the Graphify CLI is not installed in this environment. The existing `graphify-out/graph.json` remains available for navigation.

## Release status
- `.github/workflows/release.yml` already builds Android APK, unsigned iOS IPA, Windows EXE, and macOS DMG. A `vMAJOR.MINOR.PATCH` tag triggers the workflow; generated release notes are attached when it succeeds.
- Next step: commit and push this change, then push tag `v0.1.1`. Verify the GitHub Actions run and release assets before reporting success.
- Keep unrelated untracked workspace files out of the commit.