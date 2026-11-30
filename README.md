# Goodtime Bridge v0.7.1

Independent Obsidian Pomodoro and Flow timer with task tracking, Goodtime import/export, session history, recovery, backups and a dockable dashboard.

## Install

Finish active timers, back up your vault and disable the plugin. Copy the supplied `main.js`, `manifest.json` and `styles.css` into `.obsidian/plugins/pomodoro-timer-fork/`. Keep existing settings and history files. Re-enable the plugin. No build step is needed.

See [GUIDE.md](GUIDE.md) for settings, headings, task links, migration and backups. See [CHANGELOG.md](CHANGELOG.md) for changes and test status.

## Development

The assembled bundle and its maintainable source fragments are included. See [src/README.md](src/README.md). The desktop SQLite converter is unchanged from v0.6; native Android restoration was previously user-verified for the tested backup schema.

Based on eatgrass's Pomodoro Timer, the AmadeusJJ fork, and features from rupel190 and [Barrel-Titor](https://github.com/Barrel-Titor/obsidian-pomodoro-timer). MIT license; see [LICENSE](LICENSE). This release is a beta and has not been manually tested in live Obsidian.
