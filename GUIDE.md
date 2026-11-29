# Goodtime Bridge — user guide

## Upgrade safely

Use the exact v0.5 commit in a clean local checkout. If your repository has later edits, create a separate checkout with `git worktree add --detach ../goodtime-v05-base 686b6140116a663ecf8b3f9e84c52eed0eeaa8bb`. Run the build command in README with that directory as `--repo`. The builder requires unique source anchors, checks assembled JavaScript syntax and runs helper tests before publishing an output directory. Never replace the plugin with individual patch fragments. If a build fails, keep your working v0.5 installation and share the error.

## Timer and settings

Both modes use a shared clock and toolbar. The controls show/hide tasks, finish/reset, start/pause, advance phase, open dashboard and reveal timer options. Hover or focus the controls for descriptions. Flow work earns rest at the chosen ratio; resting spends that budget. The large clock shows the active phase; the small clock shows the other quantity. Enable Show rest used for the third counter. Compact mode changes the actual clock diameter and padding. Settings are grouped into General, Timer, Appearance, Labels & tasks, Logging, Data & backup and Dashboard. Modified scalar settings show a reset arrow. Timer profiles can store durations, ratio, mode and label/tag choices. Finish active timers before applying a profile or changing modes.

## Labels and task associations

A label is a portable Goodtime category. A tag is an optional Obsidian search marker. Choose automatic mapped tags, manual tags, or no generated tag. Existing imported labels and explicit tags are preserved. The task tracker follows the active note or uses your selected task. New session metadata retains the full note path and block identifier when available, while the visible task caption uses the filename. A block identifier is not invented for an old record that lacked one. Renaming notes or editing block identifiers may require manual reconciliation; do not remove the task block identifier if you want stable task links.

## Logs and deletion

The index stores exact metadata; the Markdown log is the presence marker for history. Remove a whole inline record to remove it from the active history, but a later import may restore it. Never delete just its reference. Older full IDs and short references remain supported. Use **Goodtime: Manage and delete sessions** for intentional cleanup: search/select, preview, then confirm. By default this also creates an exclusion so that an identical later import does not restore the deleted session. Full note contents are backed up before changes, and pending matching writes are removed. Unrecognized, multiline or ambiguous records are left untouched. An exclusion is not a deletion from the Android database. **Undo latest session deletion** restores only notes still matching the deletion output; manually reconcile notes edited since deletion. **Manage import exclusions** allows selected sessions to be imported again. Index records and aliases are reserved rather than recycled. Keep these backups private.

## Custom templates

Choose Custom placeholders in Logging. Click or drag a field into the textarea; click is the mobile fallback. The reference is automatically appended. Templates are one line. Example: `- {{icon}} {{begin}}–{{end}} · {{duration}} · {{label}} · {{task}}`.

Fields: `type`, `icon`, `duration`, `duration_seconds`, `begin`, `end`, `date`, `label`, `tag`, `task` (note basename), `task_name`, `task_block`, `source`, `interruptions`, `notes`. Existing Templater support is retained through the original renderer option. Reformat existing session logs via the existing migration command, preview first and retain backups.

## Dashboard

Use the metric selector for focus, rest or both. Grouped bars, dual lines, cumulative lines, pie and table views use the selected period and filters. Pointer or keyboard focus shows the selected data point and guides. Task rows can open the associated note/block; the history row delete button opens the same reviewed deletion workflow. Compact appearance also reduces dashboard spacing.

## Backups and Syncthing

Data & backup provides manual history snapshots and optional periodic JSON/CSV exports while Obsidian is running. The default folder is `Goodtime/backups`; it must not overlap the automatic import inbox. Snapshots include active history, exact index, exclusions, settings and pending records; they do not contain all vault Markdown, audio or active timer checkpoints. Keep independent vault backups. There is no automatic backup pruning. Recover missing session metadata merges validated missing index entries, not entire settings or notes; conflicts remain untouched. Use the normal enriched-history import to restore missing log lines if appropriate. Exclusions and note backups may need separate manual restoration from a complete vault backup.

No additional sync engine is included. Syncthing should synchronize the Markdown notes, `goodtime-session-index.json`, `goodtime-exclusions.json`, and the shared settings if desired. Avoid simultaneous writes from multiple Obsidian devices. Close/reopen Obsidian after externally synchronized metadata changes before doing more imports, deletions or exports. Keep active timer checkpoints device-local if timers run independently. Do not add personal data to GitHub.

The existing desktop Goodtime SQLite GUI and converter remain separate utilities. Use a copy of the original Android backup; inspect and preview first. Native restoration was verified by the user for the v0.5 converter and their tested Goodtime installation, not all Goodtime versions.

## Troubleshooting

Use Data & backup → Diagnostics. If the builder reports a missing anchor, send the exact error and your local source ZIP. Actual Obsidian API/UI compatibility, notifications, timer transitions and drag/drop need regression testing on desktop and mobile. This upgrade is a beta; do not run it against your only copy of a vault.
