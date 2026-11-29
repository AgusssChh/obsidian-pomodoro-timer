# Obsidian Pomodoro Timer Fork — Goodtime Bridge v0.5 (beta)

A fork of [eatgrass/obsidian-pomodoro-timer](https://github.com/eatgrass/obsidian-pomodoro-timer), based on the [AmadeusJJ infinite-mode modification](https://gist.github.com/AmadeusJJ/ec2afea1943540807eefc46e8f7e4994), with Goodtime Android session import/export and a count-up Flow Timer. The fork is maintained at [AgusssChh/obsidian-pomodoro-timer-forked](https://github.com/AgusssChh/obsidian-pomodoro-timer-forked). Goodtime is developed at [adrcotfas/goodtime](https://github.com/adrcotfas/goodtime).

> **Beta:** This update has been tested with JavaScript helper checks, SQLite tests, and genuine Goodtime v9 backups/exports. The new UI, migration commands, and timers still need regression testing in the actual Obsidian desktop and mobile apps. Android restoration is experimental. Back up your vault and Goodtime database before upgrading.

## Installation / upgrade from v0.4

1. Finish any active timers, disable the plugin, and close Obsidian if possible.
2. Back up your vault, existing plugin directory and `goodtime-session-index.json`.
3. Replace `main.js`, `manifest.json` and `styles.css` inside `.obsidian/plugins/pomodoro-timer-fork/` with the files from this release. Keep the existing `data.json` and all `goodtime-*.json` runtime files.
4. Re-enable the plugin. Check **Settings → Pomodoro Timer Fork → Debug** for v0.5 beta. Verify logging and sound with a short session before migrating your history.
5. Use **Log format** settings to choose the new default display style, then run **Goodtime: Reformat existing session logs** for old notes if desired.

The ZIP contains the complete patched bundle; no installer, Node build, or Python installation is required for the Obsidian plugin. Python is only needed for the optional native database tools. `goodtime-extension.js` is the extracted bridge source for development, already included in `main.js`. Do **not** append it again.

## Features

- Traditional countdown, continue-after-zero Pomodoro, and count-up Flow Timer with a configurable work/rest ratio.
- Shared mode switch, timer-first layout, native current-note task tracker and session label/tag controls.
- Independent or shared timer appearance, colors, digit size, ring/minimal faces, fonts and spacing.
- Saved timer profiles (work/break durations, Flow ratio, label and tag), label mapping/color management, configurable default task destination.
- Folder suggestions, custom daily-note paths/date formats and optional daily/task log sections.
- JSON/CSV import with persistent deduplication, preview, optional conflict replacement and explicit timestamp precision upgrades.
- Normalized CSV/JSON and enriched history export; experimental native SQLite backup utilities.
- Compact references, exact sidecar metadata, six built-in log formats plus original Templater option, migration and undo.
- Movable dashboard with day/week/month/year/custom periods; bar, line, cumulative, pie and table views; source, label and task filters; heatmap, hourly distribution, goals, interruption duration and history.
- Timer checkpoints, pending-write retry, debugging and import history carried forward from v0.4.

## Session storage and data portability

The Markdown reference is the link to the full session record. The full deterministic identity remains derived from normalized UTC end timestamp, exact duration in minutes, label and work/break type. v0.5 adds stable collision-checked aliases (usually eight hexadecimal characters, extended if necessary).

List formats append an Obsidian block reference, for example `^gt-a1b2c3d4`. Tables use a compact code-form reference such as `gt:a1b2c3d4` in their final column. Obsidian may hide a block ID in Reading View or Live Preview; it is still part of the source. Do not remove these references individually.

The full metadata is stored in `goodtime-session-index.json`, not in the rendered text. Changing the display style does not change the record's duration or identity. The index remains compatible with existing v0.4 full `gt-id` markers and older encoded comments. The active history is derived from references actually present in Markdown, so removing an entire session line and importing its source again can restore it. Keep the index and notes together in private backups and sync them together. Avoid simultaneous imports/writes on different devices: the sidecar is not a distributed database.

### Log formats

Choose **Settings → Log format → Session display format**. New writes default to Compact timeline; older notes are untouched until migration. To retain the original log setting, choose **Original setting / Templater**. The verbose mode retains `WORK`/`BREAK` machine-readable fields for Dataview, with readable duration strings instead of decimal minutes.

**Compact timeline**

```markdown
- 🍅 08:00–08:25 · 25m · Study #study ^gt-a1b2c3d4
- ☕ 08:25–08:30 · 5m · Rest ^gt-b2c3d4e5
```

**Simple / minimal**

```markdown
- 🍅 Study — 25m ^gt-a1b2c3d4
- 08:30 · 5m · Rest ^gt-b2c3d4e5
```

**Markdown table**

| Date / time | Type | Duration | Label | Ref |
| --- | --- | --- | --- | --- |
| 2026-11-28 08:00–08:25 | Focus | 25m | Study | `gt:a1b2c3d4` |
| 2026-11-28 08:25–08:30 | Rest | 5m | — | `gt:b2c3d4e5` |

**Verbose**

```markdown
- 🍅 (pomodoro::WORK) (duration:: 25m) (begin:: 2026-11-28 08:00) - (end:: 2026-11-28 08:25) (label:: Study) (source:: Goodtime) (interruptions:: 0) ^gt-a1b2c3d4
```

Examples use fictional identifiers. Do not paste them into live notes as actual records. In verbose logs, existing Dataview queries that parse decimal minutes must be adapted to human-readable durations or use an enriched JSON export for exact numeric values.

### Custom format without Templater

Select **Custom placeholders**, edit the single-line template and inspect the preview. The reference is appended automatically. The built-in renderer does not execute JavaScript.

```text
- {{icon}} {{label}} · {{duration}} | {{begin}}–{{end}}
```

Alternative:

```text
- {{date}} | {{type}} | {{duration}} | {{task}} | {{notes}}
```

| Placeholder | Value |
| --- | --- |
| `{{icon}}` | Work or break icon |
| `{{type}}` | Configured work/rest display name |
| `{{duration}}` | Human-readable duration (e.g. 1h 25m 30s) |
| `{{duration_seconds}}` | Exact numerical seconds, possibly fractional |
| `{{begin}}`, `{{end}}` | Session time using configured compact time format |
| `{{date}}` | Local ending date (YYYY-MM-DD) |
| `{{label}}`, `{{tag}}` | Session label and tag |
| `{{task}}` | Task display name or associated note path |
| `{{source}}` | Session source |
| `{{interruptions}}` | Interruption duration |
| `{{notes}}` | Session notes |

The template is limited to one line so migrations can safely locate each record. Unknown placeholders produce a fallback to Compact timeline for new logs and a diagnostic event. Templater remains optional through **Original setting / Templater**: set the original Logging format to Custom and use your original template. Templater output is flattened to a single line in this release. If Templater is unavailable or returns empty text, the existing fallback is used.

### Migration and undo

1. Back up the vault and index. Run the earlier **Goodtime: Migrate long comments to compact references** command first if any pre-v0.4 long comments remain.
2. Run **Goodtime: Reformat existing session logs**.
3. Pick current note, its folder (direct children), or entire vault; choose target style. Select **Include recognizable legacy verbose logs** only if desired. Legacy unmarked records have no exact hidden metadata: dates/durations are recovered only at their visible precision. Arbitrary unmarked custom logs cannot be reliably reconstructed.
4. Click Preview. It stages reference aliases and shows the count and examples without changing note or index files.
5. Apply with backup. The plugin checks for changes since preview, saves original and new note content, then persists the updated index and edits the notes. A write failure can leave some notes updated and some unchanged; the backup permits recovery.
6. **Goodtime: Undo last reformat (unchanged notes only)** restores the previous text for notes that have not been edited since migration. Index aliases are retained so both reference formats remain resolvable. Other edits are not overwritten.

Migrations replace the entire matched single-line session record; if you have manually annotated a session on the same line, move the annotation to a separate line first. Fenced examples are ignored. Unknown/missing index metadata must be restored before a vault-wide migration or import.

## Timer, labels and tasks

The mode switch is above the clock, with session controls below it. The original current-note task panel is shared by both modes. Use its existing pin/unpin and task selection features. Selecting a task can add an Obsidian block ID (such as `^kroh`) to the source checklist item; this is a task anchor, not the session ID. New sessions save the task's path and block reference when available.

The current note is used as a fallback task destination when **Follow current note for logging** is enabled. With **Prefer saving to task file**, a selected task's note takes priority, then the current note (if enabled), then label mapping/default task note, then the normal log destination. The imported record's own mapped task is used for Goodtime imports. Disable Prefer saving to task file to always use the configured daily/weekly/file destination.

A running Pomodoro or Flow work segment retains its task/label/tag snapshot when you change notes. Flow captures the current selection when a new work segment starts. The existing task counter is updated only if the tracked task is still the same at completion; Flow does not increment checklist Pomodoro counters.

Use the Session label dropdown or `+` to add a label. Settings → Mappings manages tags, colors and optional task-note links. Settings → Profiles saves the current timer parameters; profiles can be applied when both timers are idle. Reopen the timer pane after modifying profiles to refresh its list if necessary.

In Appearance, enable **Use same appearance for both modes** to share the Flow colors, digit size, face and font. Disable it for independent Pomodoro controls. The original countdown's progress indicator and controls remain functional; the Flow ring represents a count-up timer and is not an identical countdown progress ring.

## Dashboard

Use **Pomodoro: Open focus statistics** and drag the tab between the main workspace and sidebars. Select Daily, Weekly, Monthly, Yearly or Custom date range. Bar, line, cumulative, pie and table views use the same history. Click or focus chart elements to inspect their values. Use the source, label and task selectors to drill down. The date/time settings control the local display and first day of week. Dashboard settings allow hiding optional sections and showing the hourly distribution. The heatmap covers the most recent 26 weeks. Records are assigned to their ending time/date, not split across midnight. Interruption rates use only Goodtime focus time because native timers do not track interruption duration.

## Import / export and conflict handling

- **Goodtime: Import JSON or CSV** previews new, duplicate and conflicting sessions. JSON and CSV from Goodtime may omit seconds and timezone. The Synchronization tab defaults to the device's local timezone; enter a verified fixed offset for naive exports from another timezone. Explicit ISO timezones remain unchanged.
- Exact timestamps remain distinct. If at least one Goodtime timestamp is minute-precision, compatible records in the same minute are deduplicated, and ambiguous or changed candidates are held for review. A precise database import can offer optional precision upgrades to older minute-only records.
- Review changes displays the existing and incoming data. Default: preserve the original. Only accepted, uniquely referenced single-line records are replaced; originals and index are backed up. Ambiguous conflicts require manual review. Automatic inbox imports never overwrite conflicts. Replacements keep the existing note destination; use manual note migration if a changed date requires moving the record.
- The in-memory note read cache is invalidated by vault events and file timestamps; it reduces repeated disk reads but still checks note references against the current index. No persistent multi-device incremental database is implemented.
- **Goodtime: Export sessions as CSV/JSON** exports interoperable fields. **Export enriched focus history as JSON** includes source/task/tag and timestamp precision, with `duration_unit: minutes`. It does not leak the local alias. Keep enriched history for complete portability; Android's native format cannot represent all Obsidian-only fields or fractional minutes.
- The Debug and Synchronization tabs include recent diagnostics and import history. Review private paths and notes before publishing any diagnostic output.

## Native Goodtime database interoperability (experimental)

Use Python 3.10+ on desktop. No external Python libraries are required for CLI conversion. The optional GUI needs Tkinter (included with many Windows/macOS Python installs). The converter currently accepts **verified Room schema v9**. Unknown schema versions fail closed. It opens the source read-only and writes a separate output. Never use a live database from the Android app's private storage; export a backup first.

### Graphical utility

From the release folder:

```powershell
python .\goodtime-db-gui.py
```

Browse to your original database and matching CSV/JSON, Inspect / verify, then extract or select enriched history and preview a merge. Creating a merged copy requires a preview with the same options and a new filename. Verify the preview again if the files changed. The GUI does not restore the file into Android or run inside Obsidian.

### CLI (PowerShell)

Replace the example file names with your actual filenames. Paths containing spaces must be quoted. Use the *original* Goodtime backup rather than a previously merged test file.

```powershell
python .\goodtime-db.py inspect ".\original.db" --csv ".\export.csv"
```

The matching export is used to score start/end timestamp interpretations and, when needed, infer a possible fixed timezone offset. Verification on the real development fixture found all 40 CSV records matched the database ending minute with offset UTC−03:00. This is not a universal timezone setting; verify your own export and DST requirements. Specify `--timezone=-03:00` for naive CSV/JSON input only if appropriate. The CLI accepts fixed offsets or IANA timezone names if zoneinfo data is installed.

Extract exact session JSON:

```powershell
python .\goodtime-db.py extract ".\original.db" --timestamp-kind end --output ".\native-sessions.json"
```

Import the resulting JSON into Obsidian. It contains exact millisecond timestamps and durations in minutes.

Preview merging your Obsidian enriched history into the original database:

```powershell
python .\goodtime-db.py merge ".\original.db" ".\focus-history.json" --timestamp-kind end --round-duration
```

The CLI defaults to skipping fractional-minute durations unless `--round-duration` is provided; the report lists each actual rounding difference in seconds. Blank labels map to Goodtime's internal default label. New labels are skipped unless explicitly approved with `--create-labels` (copies the database's default label profile; existing archived-name conflicts are skipped). Neither rounding nor new labels are enabled automatically.

After reviewing the dry run, write a new backup:

```powershell
python .\goodtime-db.py merge ".\original.db" ".\focus-history.json" --timestamp-kind end --round-duration --output ".\Goodtime-merged-v05.db"
```

Repeat preview using the new output as the input to verify idempotence. The tested real fixture produced 4 new native sessions, 40 duplicate Android sessions, zero conflicts, 3 rounded durations and 44 total records. The second preview produced zero new records. The prior v0.4 74-record test merge contained 34 duplicated Android sessions and should not be restored. The original database and non-session application tables were preserved by the corrected merge (SQLite updates the session ID sequence). Android restore has **not** been verified; retain an independent backup and test only on a disposable app installation first. A valid SQLite database does not establish app-level restore compatibility.

## Development and testing

```powershell
node --check main.js
node test-bridge.js
node test-runtime.js
python test-db.py
```

The helper tests include collision-safe aliases, all six formats, old markers, missing metadata, minute/exact reconciliation, deletion, compact spacing, custom templates, legacy parsing, Flow budget and analytics. To test genuine exports locally, pass CSV, JSON and extracted native JSON paths to `test-bridge.js`. The optional fixture check expects the 40-session development dataset. The runtime smoke test uses mocked Obsidian objects and checks startup, historical import, deduplication, deletion restoration, export, logging/audio invocation and Flow writes. It does not execute a real Obsidian UI. The SQLite suite uses synthetic data. No personal fixture is included in the public release.

For development, edit `goodtime-extension.js`, then regenerate `main.js` by replacing the previous bridge section beginning at `/* Goodtime bridge for AmadeusJJ` with the new extension. Do not duplicate the bridge. The original timer bundle is retained; its obsolete inline source map was removed from the distributed main.js.

## GitHub privacy

Runtime state, metadata indexes, debugging, backup files and personal history are private. Do not publish them as release assets or commit them. Use the supplied `.gitignore`.

To untrack ignored files while retaining local copies:

```powershell
git ls-files -ci --exclude-standard
# Review the list first.
git ls-files -ci --exclude-standard | ForEach-Object { git rm --cached -- "$_" }
git status
git add .gitignore
git commit -m "Remove private runtime files from version control"
git push
```

Earlier commits still contain the files. For sensitive data, follow [GitHub's guidance for removing sensitive data from a repository](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository). Rotate exposed credentials immediately; history rewriting is disruptive and requires coordination.

## Known limitations / next verification

- Actual v0.5 Obsidian desktop/mobile UI, audio playback and recovery regression tests are still required. The original working timer/checkpoint code is largely retained; the new shared panel uses the existing compiled Svelte component and must be tested in-app.
- Only Room v9 is validated, not other schemas; direct Android restoration is unverified. The converter is a separate desktop utility, not an in-plugin SQLite engine.
- Database duration/interruption granularity is one minute. CSV/JSON timestamps may have only minute precision, and legacy unmarked notes cannot recover precision they never stored.
- No live cloud sync, cross-device transaction locking, or automatic destructive deletion/overwrite. Explicit conflict replacement is for uniquely marked single-line notes only.
- The metadata index is essential. Do not revert to v0.4 while notes use short references; restore the backed-up notes and index together before downgrading.
- Original UI terminology may retain hardcoded words, and original Pomodoro and Flow controls differ even with shared appearance enabled.
- Native recovery excludes time while Obsidian is closed, but a recovered segment's displayed start may be derived from elapsed duration and ending time. Abrupt shutdown can lose time since the last checkpoint.
