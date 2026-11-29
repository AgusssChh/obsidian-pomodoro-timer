Goodtime Bridge v0.4 — reconstructed beta
=========================================
This is a reconstruction from the supplied installed v0.3.1 main.js, not the
expired original archive. The original compiled plugin bytes before its bridge
are unchanged. No manifest or styles were supplied; keep your existing files.

INSTALL: Finish active timers, back up the vault and disable the plugin. Copy
main.js from this archive over the existing plugin main.js (keep a backup).
Do not append goodtime-extension.js; it is already in main.js. Keep existing
manifest.json, styles.css, data.json and goodtime-settings.json. Re-enable.
Look for “Goodtime Bridge v0.4 reconstructed loaded” in developer console.

MIGRATE: Back up notes and the plugin configuration directory first. Run
“Goodtime: Migrate long comments to compact references”. The migration saves
original note text into goodtime-migration-<timestamp>.json before modifying
notes. Compact (gt-id:: ...) references point to exact metadata in
 goodtime-session-index.json. Keep that index and its .bak with the vault.
Deleting an entire session permits reimport; do not delete just the reference.
Older unmarked verbose logs are retained and read using the legacy parser;
these are not migrated. Machine-readable WORK/BREAK types remain unchanged.
Human-readable durations are independent of exact exported minute values.
For enriched JSON created here set import duration units to minutes.

Use the existing statistics command to open a workspace tab; drag it to the
sidebar if desired. Naming & time and Debug are additional settings categories.
Use session label suggestions in timer sidebar to select a mapped/known label.
Labels and task associations are captured when a timer starts. Flow and native
state checkpoint every five seconds; recovered timers start paused. Offline
time is excluded from elapsed counters, but log timestamps/interval boundaries
may be approximate. Crash recovery is not transactionally atomic. Finish active
timers before closing if possible. Pending writes retry every minute.
Do not run concurrent imports on multiple synced devices. Back up runtime JSON.

NATIVE DATABASE CONVERTER (experimental, Python 3.9+):
  python goodtime-db.py inspect goodtime-db
  python goodtime-db.py extract goodtime-db native-sessions.json --timestamp-kind end
  python goodtime-db.py merge goodtime-db focus-history.json --timestamp-kind end
  python goodtime-db.py merge goodtime-db focus-history.json --timestamp-kind end --output merged-goodtime-db
Use start instead of end only if verified against matching Goodtime CSV.
Merge previews by default; output must not exist. Fractional duration skipped
unless --round-duration supplied. Unknown label/archive pairs and conflicts
are not inserted. Native database version 9 only; restore untested. Never
restore over your primary app without an independent backup.

TESTS: node --check main.js; node test.js. 17 helper assertions passed; synthetic
SQLite extraction, dry-run, duplicate detection, merge and source preservation
passed. No real Obsidian runtime or Android restoration test was performed.
The dashboard and timer interface, migration and persistence require in-app
validation. Original expired release cannot be recovered byte-for-byte.
