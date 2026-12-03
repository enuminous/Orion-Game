# ORION Global Project — current sandbox

**Scope correction, 3 December 2026.** A. Beth Jones / TGS:ATE directs the platform architecture; Monolithic LLC supplies technical implementation. Beth's direct correction governs the current player-facing sandbox. It is not the Connected Worlds prototype.

[Play the sandbox](https://enuminous.github.io/Orion-Game/)

The route is strictly:
1. ORION Global Project landing page, summarizing five future platforms.
2. Singularity Room.
3. UIAR introduction: watch, earpiece, glasses/lenses, pod.
4. Orion's Guide to the Galaxy, a searchable encyclopedia of recovered lore and definitions.
5. One KRION meter tutorial room, available only after the first two introductions.

Elder's Garden is the ancestral tree associated with opening ceremonies and real game tutorials, not a sandbox destination. No other future world is opened here. The prior v0.5 implementation remains in the repository as inactive experimental code and in [historical commit f432af4](https://github.com/enuminous/Orion-Game/commit/f432af482bfac188dc5c1d5b4e6ed8b7b85ad959); it is not a second authorized architecture.

This is an implementation correction based on Beth's explicit sequence. The current encyclopedia is a searchable, source-linked recovered index, not the complete canonical encyclopedia. Meter constants are the old provisional convention, visibly labeled. No new mechanics are authorized by silence. See [scope and source ledger](docs/SANDBOX_SEQUENCE.md) for missing evidence and the source-first development rule.

Run locally: `python3 -m http.server 8000`, open http://localhost:8000. No sensors, AI APIs, accounts or paid services required. The new sandbox uses a distinct browser storage key; old Connected Worlds profiles are not deleted, migrated or exposed by default. The legacy reducer, tests, and development server remain inactive with respect to the player-facing sandbox.

Test: `node sandbox.test.mjs`; CI also retains the historical engine and server regression tests.

## Source packet revision, 3 December 2026

The new materials compiled at Beth's direction establish the public landing definitions, Guide family and absence of canonical numeric KRION rules. The landing summaries now use [Beth's ORION Global Project definitions](https://www.tgsate.com/orion-global-project). The Guide organizes 37 recovered entries with topical filtering, claim-type labels and original-source links; it remains an incomplete index. The meter sandbox explicitly distinguishes momentary balance from a historical demonstration. No canonical completion or new destination is awarded. Existing storage key and save schema remain unchanged. See the source ledger for open design decisions.
