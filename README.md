# Pomodoro Timer Fork — Goodtime Bridge v0.8.0

An independent Obsidian Pomodoro and Flow Timer fork with Goodtime JSON/CSV interoperability, persistent session history, task/block references and a movable focus dashboard.

## Install

1. Back up your vault and the existing plugin folder.
2. Disable **Pomodoro Timer Fork** in Obsidian.
3. Replace `main.js`, `manifest.json` and `styles.css` in `.obsidian/plugins/pomodoro-timer-fork/` with the files in this release.
4. Keep your existing `data.json`, `goodtime-settings.json`, session index, exclusions and history files.
5. Re-enable the plugin and confirm that Diagnostics reports `0.8.0`.

No builder, installer or separate synchronization service is required. Syncthing can continue syncing your vault as before.

## Highlights

- Configurable logical-day start, applied to daily/weekly routing and analytics.
- Optional short/long Pomodoro breaks with profile-specific cycle settings.
- Reverse task links and customizable `{{task_name}}` cleanup.
- Editable timer durations/goals, ±5-minute controls and expanded appearance settings.
- Flow rest reminder after one uninterrupted hour of focus.
- Dashboard date formatting, focus/rest pie chart and customizable, reorderable history columns.

See [GUIDE.md](GUIDE.md) for settings, templates, migration and troubleshooting. See [CHANGELOG.md](CHANGELOG.md) for release details and [ARCHITECTURE.md](ARCHITECTURE.md) for implementation notes.

## Compatibility and safety

The plugin keeps the existing plugin ID (`pomodoro-timer-fork`) and the v0.7.1 session identity/index format. Existing settings are merged with new defaults; the session index and exclusions are not reset. The Goodtime SQLite converter is unchanged from v0.7.1.

The release has passed JavaScript syntax validation, 30 pure-helper regression tests and 18 static integration checks. Run `node test-v080.js` and `node test-integration-v080.js` from this folder (Node.js 18+). Obsidian desktop/mobile interaction, actual notification delivery and timer rendering still require in-vault testing.
