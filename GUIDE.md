# Goodtime Bridge v0.8.0 — Guide

## 1. Upgrade without losing history

1. Back up the entire vault and `.obsidian/plugins/pomodoro-timer-fork/`.
2. Finish or pause active timers intentionally; do not copy active timer checkpoint files between devices running independent timers.
3. Disable the plugin.
4. Replace only `main.js`, `manifest.json` and `styles.css`.
5. Keep `data.json`, `goodtime-settings.json`, `goodtime-session-index.json`, `goodtime-exclusions.json`, import history and pending recovery files.
6. Re-enable the plugin and check the Diagnostics/version display.

Do not delete or regenerate the session index. It holds the stable association between compact Markdown references and full session metadata.

## 2. Logical day start

Open **Settings → General → Language and time → Day starts at**. Enter a local 24-hour time such as `04:00`.

With a `04:00` boundary:
- A session ending at 02:00 on December 1 belongs to logical date November 30.
- A session ending at exactly 04:00 belongs to December 1.
- Daily and weekly note routing, the `{{date}}` placeholder, dashboard period grouping, totals and heatmap day buckets use the same logical date.

The actual session begin/end timestamps and deterministic session IDs are not shifted. The setting changes date attribution only. The calculation uses local calendar arithmetic to avoid assuming every day is exactly 24 hours across daylight-saving changes.

The default remains `00:00`, preserving the previous behavior.

## 3. Short and long breaks

Open **Settings → Timer → Pomodoro defaults**.

- Enable **Separate long break**.
- Set the short-break duration.
- Set the long-break duration.
- Set the number of completed focus sessions before a long break.
- Optionally show the number of focus sessions remaining until the next long break.

For example, `5` minute short breaks, `15` minute long breaks and `4` completed focus sessions means three short breaks follow the first three focus sessions, then the fourth completed focus session is followed by a 15-minute long break.

The progress count is saved with bridge settings. It resets after the long break completes. Explicit **Finish early & advance** counts as a completed segment for this cycle; simply switching away from an unfinished phase does not.

Existing profiles without long-break fields remain valid. Their existing `breakLen` becomes the short-break duration and long breaks remain disabled until configured. Saving/updating a profile stores its long-break options.

Automatic transitions are independent:
- **Auto-start rest** controls starting the next break after focus.
- **Auto-start focus** controls starting focus after a break.

## 4. Task links and task-name cleanup

The task-to-session link remains available. For the reverse direction, use one of these placeholders in a custom log template:

- `{{task_link}}` — link to the associated task with its task name as the visible alias.
- `{{task_time_link}}` — link to the associated task with the session end date/time as the visible alias, for example `2026-11-30 11:11`.

Both links target the full note path and include the task block ID when one is available. Place the placeholder wherever it belongs in your custom template. The fields are independent from `{{task_name}}`, `{{tag}}` and `{{icon}}`.

Under **Settings → Labels & tasks → Task name cleanup**, choose independently whether `{{task_name}}` should omit:
- Markdown link markup (retains link text).
- Obsidian wiki-link markup (retains alias or note name).
- Dataview fields.
- Tasks emoji metadata such as due/scheduled/created dates and priority signifiers.
- Hashtags.
- A trailing Obsidian block ID.

These filters apply only to the `{{task_name}}` field. They do not modify the source checklist line, the separate `{{tag}}` or `{{icon}}` fields, or the rest of the rendered session. The plugin's own `[🍅:: number]` counter is preserved when Dataview cleanup is enabled. Unrelated emojis such as ☕ are not treated as Tasks signifiers.

## 5. Select an inline task

The **Select inline task** action is available from:
- The search button in either timer panel.
- The command palette.
- Settings → Labels & tasks.

Search for a Markdown note. Select it to append `^` to the search. Then search/filter its inline tasks and select the task. This is a convenience UI for selecting an existing task/block reference; it is not a setting that must be configured before using the timer.

## 6. Timer appearance and controls

Settings expose font weight and icon mode (emoji, Lucide icon or none), ring/digits-only/rectangle faces, and a hide-seconds option. When appearance is shared, the Flow appearance is used by both timers; when separate appearance is selected, Pomodoro has its own font-weight and icon controls.

- Click Pomodoro digits to set a one-session focus or rest duration.
- Use `−5` and `+5` to adjust the current Pomodoro duration.
- Click Flow digits to set a focus goal.
- Use `−5` and `+5` to adjust the Flow goal; this never changes accumulated work or logged time.
- The optional Flow reminder fires once after an uninterrupted hour of focus. Switching to rest or suspending/recovering the timer begins a new uninterrupted segment.

A one-session Pomodoro override is applied after the native timer's start routine resets its idle state from global defaults. It does not change the saved default focus/rest lengths.

## 7. Focus dashboard

The dashboard supports a hidden/shown title, date format, daily/weekly/monthly/yearly/custom periods, and focus/rest pie charts. The custom start/end inputs appear only when **Custom date range** is selected.

The combined history can show or hide Date/time, Type, Duration, Task, Task note path, Task block ID, compact Session reference, Label, Tag, Source, Comment, Interruptions, Secondary tasks and Actions. Toggle fields in **Settings → Dashboard**. Drag the visible column headers to reorder them; order is stored by stable field keys rather than table positions.

Heatmap cells use a single native hover tooltip to avoid duplicate delayed popups.

## 8. Goodtime import/export and backup

Goodtime JSON/CSV import/export and the existing SQLite database conversion remain in the v0.7.1 format. Session IDs, compact references, exclusions and the session index are not regenerated by this update.

If you use automatic inbox scanning, keep the inbox dedicated to source exports. Do not delete the session index to resolve import issues; use the import preview, exclusions manager and diagnostics instead.

## 9. Troubleshooting and known verification limits

- If the plugin fails to load, restore the backed-up `main.js`, `manifest.json` and `styles.css` together.
- If a custom day start looks wrong, verify the Obsidian device's local timezone and the `HH:mm` setting.
- If a task link opens the note but not a line, confirm that the task line has a valid Obsidian block ID.
- If a custom template does not display a reverse link, insert `{{task_link}}` or `{{task_time_link}}` explicitly.
- The automated tests validate pure policies and syntax. They do not replace testing inside Obsidian, especially notification delivery, mobile layout, workspace leaf behavior and live timer completion.
