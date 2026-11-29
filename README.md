# Goodtime Bridge v0.6 (beta)

An independent Obsidian Pomodoro and Flow timer with shared task tracking, Goodtime history import/export, and a dockable productivity dashboard.

## Build and install

This source-targeted upgrade requires the v0.5 repository at commit `686b6140116a663ecf8b3f9e84c52eed0eeaa8bb`, Python 3 and Node.js 20+. Run from the extracted upgrade kit:

```powershell
python .\build-v06.py --repo "C:\path\to\fork" --output ".\goodtime-v06" --zip ".\goodtime-bridge-v0.6.zip"
```

The builder leaves the original checkout untouched. Disable the plugin, back up its directory and vault, then copy the built `main.js`, `manifest.json` and `styles.css` into the installed plugin folder. Retain your runtime data and settings. See [GUIDE.md](GUIDE.md) for migration, deletion, backup, labels, templates and troubleshooting, and [CHANGELOG.md](CHANGELOG.md) for changes.

The Goodtime SQLite converter is unchanged from v0.5. It was user-tested on Android with the Room v9 backup. This v0.6 upgrade still needs real Obsidian desktop/mobile regression testing.
