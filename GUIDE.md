# Goodtime Bridge — user guide

## Upgrade safely

Install the assembled `main.js`, `manifest.json`, and `styles.css` from the release ZIP. Finish active and paused timers, resolve pending writes, close Obsidian, and back up the vault and plugin folder first. Preserve `data.json`, `goodtime-settings.json`, `goodtime-session-index.json`, and `goodtime-exclusions.json`. No builder is needed. Test in a mirror before upgrading the main vault. Do not overwrite a main vault index with a different mirror's index; export/import enriched JSON if the vaults have independent changes.

## Log sections

In Logging, choose an independent heading title and level (H1–H6 or no heading) for daily, weekly, specific-file and task-note destinations. Existing enabled daily/task sections are upgraded to H2. A matching title and level is reused; otherwise a heading is created. A repeated matching heading is an error rather than an arbitrary destination. Fix the duplicate or choose another heading, then retry unsaved session logs. Existing logs are not automatically relocated. Prefer saving to task file takes priority over the normal destination; a per-note override may use an existing heading or no heading. The section ends at the next heading, including a child heading.

## Task panels and session comments

Use TASK to browse tasks in the tracked note, filter by All, Todo, In progress, or Completed, and search their descriptions. Use FILE for the tracked file and pinning. Markdown in descriptions is rendered without embedding the source note. The first selected task is primary; additional selections are secondary. Promote or remove tasks from the active selection. The primary task is the only destination/counter target; secondary tasks are references in the same session, not separate durations. Counters are incremented after successful completed or explicitly finished native work logs when task tracking is enabled, not on imported or Flow records. A write/counter interruption can leave a count short rather than incrementing it twice.

Use **Quick Start Selected Task** with the cursor on a checklist line in the editor, or use the task-link selection command and enter a block link such as `[[Project#^task-id]]`. A task without a block ID receives a stable one when explicitly selected; existing IDs, Tasks emoji metadata, Dataview fields and indentation are preserved. Duplicate IDs and stale ambiguous lines fail safely. This does not add a button to Tasks query results or implement the Tasks plugin's own API.

The session comment field stays in place until cleared; changes update the active session draft. Comments export as notes, and enriched JSON also retains secondary task references. The custom fields `comment` and `secondary_tasks` are available. Do not enter private comments in public test files.

## Phase switching and early finish

Switching a running Pomodoro to its other phase pauses and stashes the original progress; switch back before starting the other phase to resume it. Starting the other phase commits the original elapsed, unlogged segment once. The checkpoint excludes offline time. Finish early & advance saves the elapsed phase, optionally starts the next phase when auto-start is enabled, and counts the primary work task once if tracking is enabled. Reset remains a discard action for unfinished ordinary Pomodoro progress. Continue-after-zero preserves its completed checkpoint and saves only unlogged overtime.

## Timer and settings

Both modes use a shared clock and toolbar. The controls show/hide tasks, finish/reset, start/pause, advance phase, open dashboard and reveal timer options. Hover or focus the controls for descriptions. Flow work earns rest at the chosen ratio; resting spends that budget. The large clock shows the active phase; the small clock shows the other quantity. Enable Show rest used for the third counter. Compact mode changes the actual clock diameter and padding. Settings are grouped into General, Timer, Appearance, Labels & tasks, Logging, Data & backup and Dashboard. Modified scalar settings show a reset arrow. Timer profiles can store durations, ratio, mode and label/tag choices. Finish active timers before applying a profile or changing modes.

## Labels and task associations

A label is a portable Goodtime category. A tag is an optional Obsidian search marker. Choose automatic mapped tags, manual tags, or no generated tag. Existing imported labels and explicit tags are preserved. The task tracker follows the active note or uses your selected task. New session metadata retains the full note path and block identifier when available, while the visible task caption uses the filename. A block identifier is not invented for an old record that lacked one. Renaming notes or editing block identifiers may require manual reconciliation; do not remove the task block identifier if you want stable task links.

## Logs and deletion

The index stores exact metadata; the Markdown log is the presence marker for history. Remove a whole inline record to remove it from the active history, but a later import may restore it. Never delete just its reference. Older full IDs and short references remain supported. Use **Goodtime: Manage and delete sessions** for intentional cleanup: search/select, preview, then confirm. By default this also creates an exclusion so that an identical later import does not restore the deleted session. Full note contents are backed up before changes, and pending matching writes are removed. Unrecognized, multiline or ambiguous records are left untouched. An exclusion is not a deletion from the Android database. **Undo latest session deletion** restores only notes still matching the deletion output; manually reconcile notes edited since deletion. **Manage import exclusions** allows selected sessions to be imported again. Index records and aliases are reserved rather than recycled. Keep these backups private.

## Custom templates

Choose Custom placeholders in Logging. Click or drag a field into the textarea; click is the mobile fallback. The reference is automatically appended. Templates are one line. Example: `- {{icon}} {{begin}}–{{end}} · {{duration}} · {{label}} · {{task}}`.

Fields: `type`, `icon`, `duration`, `duration_seconds`, `begin`, `end`, `date`, `label`, `tag`, `task` (note basename), `task_name`, `task_block`, `source`, `interruptions`, `notes`, `comment`, `secondary_tasks`. Existing Templater support is retained through the original renderer option. Reformat existing session logs via the existing migration command, preview first and retain backups.

## Dashboard

Use the metric selector for focus, rest or both. Grouped bars, dual lines, cumulative lines, pie and table views use the selected period and filters. Pointer or keyboard focus shows the selected data point and guides. Task rows can open the associated note/block; the history row delete button opens the same reviewed deletion workflow. Compact appearance also reduces dashboard spacing.

## Backups and Syncthing

Data & backup provides manual history snapshots and optional periodic JSON/CSV exports while Obsidian is running. The default folder is `Goodtime/backups`; it must not overlap the automatic import inbox. Snapshots include active history, exact index, exclusions, settings and pending records; they do not contain all vault Markdown, audio or active timer checkpoints. Keep independent vault backups. There is no automatic backup pruning. Recover missing session metadata merges validated missing index entries, not entire settings or notes; conflicts remain untouched. Use the normal enriched-history import to restore missing log lines if appropriate. Exclusions and note backups may need separate manual restoration from a complete vault backup.

No additional sync engine is included. Syncthing should synchronize the Markdown notes, `goodtime-session-index.json`, `goodtime-exclusions.json`, and the shared settings if desired. Avoid simultaneous writes from multiple Obsidian devices. Close/reopen Obsidian after externally synchronized metadata changes before doing more imports, deletions or exports. Keep active timer checkpoints device-local if timers run independently. Do not add personal data to GitHub.

The existing desktop Goodtime SQLite GUI and converter remain separate utilities. Use a copy of the original Android backup; inspect and preview first. Native restoration was verified by the user for the v0.5 converter and their tested Goodtime installation, not all Goodtime versions.

## Troubleshooting

Use Data & backup → Diagnostics. If a log fails, inspect Diagnostics and Retry unsaved session logs. If a regression occurs, restore the backed-up three release files and matching data from your vault backup. Actual Obsidian API/UI compatibility, notifications, timer transitions and drag/drop need regression testing on desktop and mobile. This assembled release is a beta; do not run it against your only copy of a vault.

## v0.7.1

- Stop automatic inbox imports via the command palette. Unchanged files are skipped on scheduled scans; manual scans deliberately recheck. Move already processed files out of the inbox if desired.
- In either timer, search for a note using the magnifying glass, or clear it with X. Enable follow mode to resume tracking the active file.
- In Labels & tasks, configure primary/secondary task references, optional completion review, and automatic selection of in-progress tasks. A completed tracked work segment initializes or increments the primary counter. A secondary reference does not create another session. Do not manually delete an existing block ID that historical sessions reference.
- In Logging, use Move existing logs after changing a heading, or run Goodtime: Move historical logs to another heading. Review scope, source and destination carefully; Any section includes all recognized marked records in that scope. Preview before applying. Undo last reformat restores unchanged notes.
- In Manage session logs, filter by status and search terms, then select filtered or select all (including records outside the filter). Archive retains metadata and log lines; unarchive reverses it. Archived records remain exportable, and the dashboard hides them by default. Migrate legacy unmarked records first. Deletion removes generated references but does not decrement task counters.
- Auto-start rest and auto-start focus are independent. Review both settings after updating.
