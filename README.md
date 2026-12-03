# ORION: The First Breath

**v0.5.0 — ORION connected local worlds**

Conceptual architecture and platform design: A. Beth Jones / TGS:ATE / ORION. Candidate implementation: Matthew Chenoweth Wright / Monolithic LLC. Based on [Starter Sandbox Design, December 2, 2026](https://drive.google.com/file/d/11WnS0eoztrYxrnJr0LKnFEYeQrQqBzpt/view). No endorsement, coauthorship or ownership transfer is implied. No claim of physical validation.

## Play

- GitHub Pages: https://enuminous.github.io/Orion-Game/ (requires Pages enabled for main/root).
- Local: clone the repo, run `python3 -m http.server 8000` in the repository root, then open http://localhost:8000. No build dependencies or paid API.
- Browser persistence: named local profiles; export/import JSON backups. No network accounts, external AI, telemetry or biometric collection. Local storage is not encrypted or shared across browsers. Clear browser data only after export.

## Implemented starter slice

Interactive 2D room and station navigation; persistent avatar customization/exchange; five scripted advisory council seats; Universal Stone inventory, skill and ledger interface; live Kronos/Orion/KRION game meters; elemental training and meditation; simulated UIAR kit with safe-location gate; scripted Poly translations and care; inventory and translation representation puzzles; three Filter visits with increasing coupled valves; Guide-only dragon ladder and a closing player-chosen KRION balance lesson; Spark tutorial with Never-Stuck help, skip/resume, pause and real-world help links; destination doors marked under development.

The First Breath is onboarding, not a separate cosmology quest. The player can freely explore and return to the Guide. The December 2 revision removes the egg from the room entirely: the egg and hatching are high-level MMO progression, taught by the Guide but not awarded in Tier 1. The First Breath concludes with a deliberate hold achieving KRION balance. Existing v1 local saves and backups migrate to schema v2: the obsolete egg state/lesson is retired, and other progression is retained.

## Source and model boundaries

- **64 valve configurations**, not 192: inhale/exhale/hold are operations. This implementation uses a provisional modulo-four synchronized transition rule, one to three active valves per visit. This is a deterministic game design choice, not a derivation of Beth's coupling law. The room's 2D layout, meters, numeric rewards, puzzles and help thresholds are implementation choices pending design review.
- KRION is an explicit game balance score, not a physical or psychological measurement. No medical advice, emotion inference, distress detection, real biometrics, or real device safety detection. The Don't Panic control actually pauses state changes and offers human help; the game cannot identify a crisis.
- The five seats are scripted tutorial characters, not live AI agents. Separate seat intelligence and memory, cloud authentication, multiplayer, live UIAR, wearables, evolving Poly, full dragon arc, full economy, Codex and shared worlds remain Tier 2. Stone social/macros/vault expansion is not implemented.
- No copyrighted game assets, external scripts, or paid services. All graphics are CSS/SVG/text. Public repository; third-party design/IP licensing and formal open-source license selection remain subject to the principals' authorization.

## Architecture

`engine.mjs`: pure state reducer, enumerated valve transitions, versioned save validation, progress and meter rules.
`app.mjs`: DOM UI and local storage; uses textContent for player-provided strings.
`index.html` + `style.css`: accessible responsive room map and station panels.
`test.mjs`: deterministic regression checks of all 64 configurations and onboarding.
`docs/IMPLEMENTATION.md`: traceability and limitations.

## Test

```sh
node test.mjs
node --check engine.mjs
node --check app.mjs
```

Regression checks include the v1-to-v2 save migration, removal of the egg and deliberate KRION completion. Tests cover transition inverses, hold, cycles, bounds, puzzle evidence, safe-location gating, profile round-trip, onboarding and pause. Test result is not an independent browser acceptance test. CI workflow is included; inspect the actual Actions run before calling CI verified.

## December 2 design revision

Source: [Starter Sandbox Design](https://drive.google.com/file/d/11WnS0eoztrYxrnJr0LKnFEYeQrQqBzpt/view), revised 2026-12-02 (17:34 PST). The source explicitly retires the egg station and changes the closing beat to player-chosen KRION balance. The 50/50 target and rounding-toward-neutral hold are provisional software conventions. No real wearable, identity, age or biometric collection is implemented. Future biometric policy is taught as design intent only; its privacy and compliance claims require independent assessment before implementation.

## v0.3.0 — Elder’s Garden

Enter through the existing destination doors after exiting the Singularity pod. No onboarding completion is required. Choose Keeper, Builder or Hybrid, cultivate three reusable seed beds, share materials with the Universal Stone, test two builds against Gaia's vote at the kitchen table, integrate skills at the Campfire and enter four raspberry portals. Return home at any time, including when paused. The room remains the permanent hub.

The Garden's old house, event-horizon fence, raspberry portals, kitchen-table micro-world concept, paths and named biomes come from A. Beth Jones / TGS:ATE’s *Orion Chronicles Story Bible* (2026-12-02, sections 2 and 3c). Soil/water/biodiversity and recovery-window review adapt the Crystal Creek proposal. Map, meters, crop yields, rewards, trial rules and construction choices are provisional implementation details, not settled canon. The full 120-node skybox, live raids, shared MMO, hardware and dragon progression remain unimplemented. No external network or paid services are required for play. Existing v1/v2 local saves migrate to schema v3; v0.2 onboarding remains intact.

Additional modules: `garden.mjs` (pure state and reducer), `garden-ui.mjs` (map and station UI), `garden.test.mjs` (regression tests). Run `node garden.test.mjs` in addition to `node test.mjs`.

## v0.4.0 — Aristotle-informed rule engine

The Universal Stone now includes 64 candidate skill orbs in four sets (Iron, Gold, Copper, Silver). Select an unsealed orb, practice successfully, and integrate pending levels through Meditation or the Garden Campfire. Gold lock requires level 100 and balanced currents in a safe zone. A gold-locked orb can transfer existing energy within its set without changing the lock or level; transfers award no energy bonus. Krion Orb currency remains separate. The escape pod returns to the home safe zone without deleting any progress. Destination doors show the Round 13 route and energy class, while unbuilt destinations remain unavailable. Existing v1–v3 saves migrate to schema v4 without inferring or awarding new orbs from old XP.

`rules.mjs`, `rules-ui.mjs`, `rules.test.mjs` implement and test a bounded translation of the public Aristotle theorem catalogue. See `docs/RULE_LEDGER.md` for exact source identifiers, model boundaries, and deferred rules. Original Lean proof source and dependency audit are not independently replayed. The JavaScript regression suite is not a Lean proof. Run `node rules.test.mjs` alongside the existing tests.

## v0.5.0 — connected world expansion

All planned destination doors have playable **local** slices. Follow Garden → Playground → Ascent or Chronicles → Gate; UIAR is independently accessible after pod exit. Includes arena movement, schematic editor, classrooms, Codex, ability forge, Crystal Creek settlement, environmental recovery/council approval, scripted Poly evolution, local market, 600-cell adjacency exploration, quest-gated solar travel, 64-lock dragon hatch, provisional 144-node morph progression, 13 sequential trials, and hardware/consent simulations. Existing saves migrate to schema 5. No real multiplayer service or hardware is connected. See [Expansion ledger](docs/EXPANSIONS.md).

### Optional multiplayer transport lab (development only)

Run `node server.mjs` and open http://127.0.0.1:8787 in two tabs. The bottom-of-page Local shared-room lab creates distinct temporary server-owned profiles, joins a room, refreshes membership, and exercises explicit unanimous consent. Membership changes reset all votes; recording is always off. REST action sequencing rejects replay; the server accepts only an allowlist of actions, not client save-state uploads. The GitHub Pages version remains offline/local-profile play. The server binds loopback only, uses in-memory sessions, has no durable accounts or cross-device production deployment, and must not be exposed publicly. `node server.test.mjs` exercises the actual HTTP transport. No external services or paid APIs required.
