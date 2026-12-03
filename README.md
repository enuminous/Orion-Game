# ORION: The First Breath

**Tier 1 Singularity Room — browser starter sandbox, v0.2.0**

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
