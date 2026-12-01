# Architecture notes — v0.8.0

The plugin still ships as one Obsidian-loadable `main.js`, but new policy logic is isolated into pure, testable boundaries inside the Goodtime bridge IIFE.

## Policy boundaries

- **CalendarPolicy** owns `dayStartMinutes`, `logicalDate` and `logicalMoment`. All note routing, date placeholders and dashboard analytics should call these helpers rather than calculating a logical date independently. It uses local calendar arithmetic because subtracting a fixed 24-hour duration is incorrect on daylight-saving transitions.
- **BreakCyclePolicy** is a pure transition function called from the native timer's `endSession` boundary. This is intentional: timer completion, auto-start and early-finish paths must not implement separate break counters.
- **TaskNamePolicy** is the facade for `{{task_name}}` sanitization. Do not apply these filters to the full session line; the task name, tag, icon and plugin counter are separate template fields.
- **DashboardColumnsPolicy** validates field keys and owns visibility/reorder operations. The UI persists stable column keys, never DOM indexes.
- Existing **HeadingPolicy**, **TaskPolicy**, **NativePhasePolicy**, task-service, task-panel and reminder modules remain in place.

## Important invariants

1. Never change a session's deterministic identity because the logical date changes. Logical date affects attribution and destination, not the underlying timestamp.
2. A short/long break is counted only at a completed work-segment boundary. A manual switch that preserves an unfinished phase is not a completed focus session.
3. The long-break counter is persisted after phase completion and reset after a long break ends. Early finish-and-advance uses the same policy.
4. One-session Pomodoro duration is applied after the original timer start routine, because that routine restores global defaults when starting from idle.
5. Task-name cleanup must never edit the source task. In particular, preserve `[🍅:: number]` and unrelated emojis.
6. Reverse task links include the full vault-relative note path and task block ID when available; their visible alias is user-selectable through the template placeholder.
7. Dashboard column order is stored by stable keys so adding a future field does not invalidate existing layouts.
8. Heatmap hover uses one tooltip mechanism only; adding `data-gt-tip` would reintroduce the duplicate delayed popup.

## Build and delivery

The distributed `main.js` is already assembled. No build command is required to install the release. The `test-support/v080-helpers.js` file exposes pure helpers for the Node regression suite; it is test support, not a runtime dependency.
