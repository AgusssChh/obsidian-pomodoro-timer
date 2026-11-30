# Changelog

## 0.7.0

- Shared destination-aware heading policy with independent levels, per-note overrides, scoped tables and duplicate-heading protection.
- Dedicated task service and shared TASK/FILE panels; primary/secondary selection, search, status filters, Markdown descriptions, block-link and editor quick start.
- Session comments, secondary task references in enriched history, indentation-safe primary counters and clickable saved-session reminders.
- Early finish and persistent paused-phase switching; fixes continue-after-zero settings propagation.
- Isolated policy/UI modules and named source fragments with reproducible assembly; directly installable bundle included.
- Existing v0.6 data and Goodtime converter preserved.

Validation: 14 previous helper groups, 23 new helper groups, 16 assembled-runtime groups in a mocked Obsidian host, and 6 SQLite tests passed. Actual Obsidian desktop/mobile UI and this release on Android remain untested. Upstream TODOs for duplicate per-task log fan-out and end-confirmation overlay are not implemented.

## 0.6.0 beta

- Shared clock renderer and compact toolbar; phase-aware Flow clock and optional rest-used counter.
- Seven settings categories, scalar reset controls, default Pomodoro durations, profiles and label/tag mapping modes.
- Basename task captions, stable task-block grouping and history links.
- Reviewed session deletion, note backups, guarded undo, import exclusions and pending-write cleanup.
- Manual and periodic history backups, missing-index recovery, no competing sync engine.
- Combined focus/rest chart modes and immediate interactive crosshair details.
- Click/drag custom-template fields; concise README and separate guide.
- Preserve v0.5 importer/exporter, timer engine, recovery, reference compatibility and tested SQLite converter.

Validation status: source-targeted patches and helper fixtures checked locally. Complete bundle assembly and real Obsidian UI/runtime checks require the published v0.5 checkout. No remote commit was made.
