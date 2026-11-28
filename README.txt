GOODTIME BRIDGE v0.3.1 — reliability, docked timer and analytics
================================================================
Upgrade for the AmadeusJJ modified eatgrass Pomodoro Timer / AgusssChh fork.
This is a beta patch, NOT a standalone Obsidian plugin. No changes to manifest ID.

INSTALLATION
1. Back up the vault and disable the plugin. Finish any active timers first.
2. Extract this ZIP into a separate directory. From that directory run:
   python install-goodtime.py "/path/to/vault/.obsidian/plugins/pomodoro-timer-fork/main.js"
3. Enable the plugin. Reopen its existing settings and timer sidebar.
   The installer strips the previous appended bridge and creates a uniquely named
   main.js.before-goodtime-v031 backup. It checks syntax with Node when available.
   Do not manually append this extension to a patched bundle.
4. Settings > Logging: select Log File = Daily note; Log Level = All (or Work).
   Enable Override daily note location; choose a folder from the search dropdown,
   then set YYYY-MM-DD or another Moment date format. New override notes are blank
   before insertion. Disable Prefer saving to task file to always use daily notes.
5. If task-file routing is enabled: use the Session task note picker in the timer
   sidebar and optionally select a checklist task in that note. Native routing
   priority is explicit session note, tracked task/file, configured default task
   note, then normal log destination. Goodtime routing uses the label mapping,
   configured default task note, then the normal log destination. Missing task
   notes show a warning and fall back to the normal destination. A task log goes
   to one file, not both the task note and daily note. Explicit task selections
   are text/path associations, not a modification of the underlying checkbox.
6. Settings > Notifications: enable Sound Notification; preview custom/default
   sound using the existing button. Playback is no longer dependent on a log file
   resolving. Audio errors now produce a notice where the browser exposes them.
7. Timer sidebar: choose Pomodoro or Flow. The existing Pomodoro component stays
   mounted while Flow is displayed. Start/resume, pause/rest, finish. Flow work and
   rest budget behavior is unchanged; active Flow blocks starting Pomodoro and
   active Pomodoro blocks starting Flow. Flow mode and appearance are saved, but
   active timer state is not persisted. Finish Flow before restarting Obsidian.

NEW COMMANDS
- Open last saved session log: opens the latest successfully saved log path.
- Retry unsaved session logs: retries queued native/Flow sessions. Failed writes
  are recorded in goodtime-pending.json in the plugin directory, provided the
  adapter can write it. Keep this file private; do not commit it to GitHub.
- Pomodoro: Open focus statistics: calendar day / ISO week, previous/next period,
  focus/rest comparison, work count, recorded interruptions, Goodtime interruption
  rate, daily activity bars, task/label and source aggregates, 26-week heatmap,
  and latest 250 sessions within the selected period. Totals use all sessions.
- Export enriched focus history as JSON: includes optional source and taskPath
  fields. Existing Goodtime CSV/JSON commands retain their previous seven fields.
- Previous import, export, compact and flow commands remain available.

SETTINGS
The existing settings object remains in place. Its UI is grouped into internal
category tabs (Timer, Notifications, Tasks, Logging, Goodtime, Flow, Mappings,
Appearance; any additional original headings are also preserved). No separate
PluginSettingTab registration. Folder/note typeahead uses Obsidian's native
AbstractInputSuggest when available, with an anchored fallback for older versions.
Choose a dropdown result, or the explicit Use typed path option for a new folder.
Appearance: focus/rest colors, Flow digits size, ring/minimal display, font and
compact spacing. Original timer inherits a color variable and font; the compiled
Svelte layout itself is not redesigned. Dashboard uses configured colors when opened.

DATA SAFETY AND BEHAVIOR
- Empty, missing or failing custom log rendering falls back to Verbose Markdown;
  a notice explains this. Custom formats that successfully render are preserved.
- Native logs, Flow and imports share a historical destination resolver and atomic
  vault.process insertion. Native/Flow writes serialize with imports. New markers
  carry optional metadata, but the original deterministic ID is unchanged.
- Goodtime imports retain original duplicate/conflict behavior. Deleted full
  records can be reimported. Existing metadata is not rewritten automatically.
- Goodtime-style exports strip analytics-only fields. Android restore remains
  unverified. A Goodtime-style CSV round trip cannot carry source provenance.
- Older marked sessions without explicit provenance are classified Unknown rather
  than guessed; older recognizable unmarked verbose sessions are Legacy Obsidian.
  Legacy simple and arbitrary custom records without markers remain unparseable.
- Day/week attribution is by local end timestamp, not split across midnight.
  Interruption rate only uses sessions identified as Goodtime. Native timers do not
  record interruptions. Per-task grouping uses task path and label when available.
- Logging level filters also apply to Flow segments and imports. Intentionally
  disabled logging is not a failure. Short segments under one second are ignored.
- Retry is manual and native/Flow only; an interrupted import can be rerun safely.
  Recovery cannot survive storage failure if even the pending journal cannot write.
- Local atomicity only; simultaneous imports on multiple devices may still conflict.
- Active flow uses wall-clock time; device sleep counts. Original tracked task
  counters are not incremented for explicit note overrides, to avoid changing the
  wrong checkbox. Task selection in the Pomodoro original UI remains available.
- Notification uses original sound asset and custom path; system notification
  no longer contains original clickable file-opening behavior. Use Open last saved
  session log instead. Audio autoplay/platform restrictions may still apply.

TESTING
Run node --check goodtime-extension.js, node test.js, node runtime-test.js,
node regression-test.js. Verified 22 helper assertions, 7 mock timer checks and
25 additional mocked runtime regression checks. The latter deliberately makes
Logger.toText return empty, tests normal completion and sound, nested daily path,
CSV/JSON import, repeated import, deletion/reimport, mapped task routing, failed
write recovery, Flow work/rest, source-aware analytics and both export schemas.
These are mock tests, not a running desktop/mobile Obsidian UI test. The public
fork source was inspected through GitHub; direct cloning was unavailable. Test the
installer against your actual bundle and check dropdowns, tabs, sidebar and sound
in a disposable vault before replacing your production plugin. No commits pushed.

GIT
Commit extension, installer, README and test files, and patched main.js if desired.
Exclude data.json, goodtime-settings.json, goodtime-pending.json and all
main.js.before-goodtime* backups to avoid exposing private vault data.
