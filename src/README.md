# Source layout

The new modules isolate heading routing, task identity and counter writes, task-panel rendering, reminders and paused-phase policy. The existing compiled bundle is preserved in `legacy-bundle.js`; bridge code is split into ordered named fragments to keep its existing closure semantics. These fragments are not independent ES modules yet. `assembly.json` is the explicit build order. The maintainer-only `node scripts/assemble.mjs` recreates the delivered `main.js` and `goodtime-extension.js`. No end user build is required.

Run `node test-v06.js`, `node test-v07.js`, `node test-runtime-v07.js`, and `python test-db.py` from the release root. Runtime tests exercise real bundled classes with a mocked Obsidian host, not browser DOM rendering or the actual OS notification subsystem. The intentionally ambiguous-heading test emits a logged error while verifying retained recovery data.
