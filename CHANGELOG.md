# Changelog

## 0.8.0

### Calendar and reporting
- Added a configurable local day-start time (default `00:00`). Sessions before the boundary are assigned to the previous logical day for daily/weekly note routing, date placeholders, dashboard periods, totals and heatmaps.
- Added `CalendarPolicy`, using local calendar arithmetic instead of subtracting a fixed 24 hours so daylight-saving transitions are handled correctly.
- Added dashboard title visibility and customizable date formatting.
- Consolidated dashboard period navigation and refresh; custom date inputs are visible only for the custom-range period.
- Added focus/rest pie charts and selectable, draggable combined-history columns.
- Removed the duplicate heatmap hover tooltip trigger; each cell now uses one native tooltip.

### Pomodoro profiles and timers
- Added optional short/long break durations, configurable completed-focus cycle length and persistent progress.
- Added optional sessions-remaining indicator before a long break.
- Extended profile save/apply to preserve long-break options while accepting legacy profiles.
- Applied the same break-cycle policy to normal completion and the explicit early-finish-and-advance path.
- Split automatic phase start into independent auto-start-break and auto-start-focus decisions.
- Added clickable Pomodoro digits for a one-session duration override and ±5-minute controls.
- Added clickable Flow digits for a focus goal and ±5-minute goal adjustment; goal changes never alter logged elapsed time.
- Added an optional reminder after one uninterrupted hour of Flow focus.
- Added font weight, icon mode, rectangle face, improved digits-only padding and hide-seconds options.

### Tasks and templates
- Added `{{task_link}}` and `{{task_time_link}}` reverse-link placeholders. Links include the task note path and block ID where available; the visible alias can be a concise task name or timestamp.
- Added independent cleanup options for Markdown links, wiki links, Dataview fields, Tasks emoji metadata, tags and task block IDs in `{{task_name}}` only.
- The plugin's `[🍅:: ...]` field and unrelated emoji such as ☕ are preserved by the task-name cleanup filters.
- Clarified that inline-task selection is available from the timer toolbar and command palette as well as settings.

### Under the hood
- Added isolated `CalendarPolicy`, `BreakCyclePolicy`, `TaskNamePolicy` and `DashboardColumnsPolicy` policy boundaries.
- Added comments around DST handling, timer completion interception, one-shot duration application, task-field sanitization and dashboard column ordering.
- Preserved the v0.7.1 plugin ID, session IDs, compact references, Goodtime import/export and SQLite conversion format.

### Verification
- JavaScript syntax validation passed.
- 30 pure-helper regression tests and 18 static integration checks passed, including DST boundaries, break cycles, task metadata cleanup, reverse links, logical-day analytics and dashboard column policies.
- Manual Obsidian desktop/mobile verification remains required.
