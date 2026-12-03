# Implementation traceability — Tier 1

Source: December 2, 2026 Starter Sandbox Design, sections 5–17 and 22.
This is a first candidate software realization, not the complete Tier 2 global platform.

| Requirement | Implementation | Limit |
|---|---|---|
| Room | Interactive SVG station map, direct navigation, 12 station targets | 2D not 3D; no collision physics |
| First Breath | 12 sequential objectives; optional free exploration | One tutorial path plus player-chosen regulation/council decisions, no full branching narrative |
| Never-Stuck | task, nudge, example, first step, full walkthrough; four failed attempts escalate; show immediately | Scripted lesson-specific guidance; no automatic completion or live assistant |
| Don't Panic | explicit pause/resume, three steps and real-world help | No inferred distress; no gameplay clock; no crisis service |
| Avatar mirror | name, form and palette persisted; exchange freely | Cosmetic glyphs, not full character models |
| Council | five seats, muting, explicit human decision | No independent seat memory, approval, or agents |
| Stone | inventory, skills, XP, orbs, recent ledger, navigation | Social, macros, vault and craftable tiers deferred |
| Kronos / Orion | clamped scores, inhaling/exhaling and hold updates | provisional game values; not physiological |
| Practice and meditation | four element match drills; pending skills integrated in meditation | no combat; deterministic exercise |
| UIAR | watch map toggle, ear toggle, visual choice, safe-location demonstration | no real devices or biometrics; simulated location |
| Poly | two phrase translations, name and care | no real language translation, growth or labor |
| Filter | 64 configs, grouped cyclic operations, three visits | authored modulo-four rule; does not establish the physical or canonical coupling |
| Representation puzzles | translation, inventory tags, revealed Filter targets | toy scripted evidence; not Lean proof |
| Dragon ladder | Guide-only five-stage lesson | no egg, hatching, or dragon companion in Tier 1 |
| Destinations | six labeled doors | no external shared world yet |
| Persistence | local named profiles and JSON backups, validation | no auth/cloud; browser data can be lost |
| Human control | reversible navigation, mute seats, skip, pause | no trapping; tutorial gate only for first regulated breath |
| Open/public | static source, no paid APIs | public source alone is not an open-source license; obtain explicit license approval |

## Filter transition law
Let C = (Z/4Z)^3. Visit n activates first n coordinates. I increments all active coordinates together, E decrements them together, H preserves all coordinates. Thus I E = E I = id, I^4 = id, H = id. This rule has 64 possible configurations but only a four-state orbit from each initial configuration at a fixed active subset. The prototype does not claim that the simultaneous moves alone traverse the entire state space. This is a deliberately narrow playable model; more operations or allowed initial conditions will be needed if the final design requires all configurations reachable from one starting configuration.

## Meters
Inhale: K += 5, O -= 2; exhale: K -= 3, O += 6; hold: each moves halfway toward 50. Clamp to [0,100]. KRION = max(0,100 - |K-50| - |O-50|). Rewards and scores are deterministic conventions, not validated physical equations.

## Safety, privacy and acceptance
The app has no timer, external network requests for gameplay, live AI or sensor collection. Escape from a dialog remains possible; explicit Don't Panic blocks reducer gameplay changes until resume. The safety gate is a demonstration. No player is required to use hardware. Real-world help is available via the pause dialog, with no diagnostic inference. A future platform should independently review minors' privacy and any biometric design before collection.

Before calling this production-ready, test on desktop and mobile browsers, keyboard and screen reader, storage-denied environments, import corruption, long sessions, multiple tabs and deployment. Obtain Beth's review of mechanics, license, art direction and narrative. No actual hardware or multiplayer is part of this release.

## Revision 0.2.0 — 2026-12-02

The updated design explicitly places the dragon egg and full dragon arc in Tier 2. Eleven room stations remain, with twelve tutorial objectives. The Guide teaches the five-step ladder and the sun requirement; the final tutorial action is a player-selected regulated hold. The provisional target is Kronos = Orion = 50 (KRION = 100); integer rounding now moves toward neutral, so either extreme reaches neutral in at most six holds. This is a design implementation choice, not the canonical KRION equation. v1 local profiles and imports migrate to v2, retiring the egg state and obsolete egg lesson, retaining avatar, inventory, meters, skills, other completed lessons and Poly. Old egg station redirects to Guide. The new lore and closing balance lesson remain to be completed. No Tier 2 identity, age, sensor or biometric collection is implemented. Proposed wearable age rules are informational only; parent-account linkage by itself does not establish anonymity or compliance.

## v0.3.0 — Garden expansion

Source: A. Beth Jones / TGS:ATE, *Orion Chronicles Story Bible*, 2 December 2026, §2 (Crystal Creek) and §3c (Elder's Garden/GaiaNet, Campfire). Codex entries are proposals; the implementation is a reviewable prototype, not canon approval.

| Source concept | Working slice | Limits |
|---|---|---|
| Old house, fence, kitchen table | Garden hub and interactive 2D location map | no real 600-cell skybox or 3D movement |
| Raspberry toroidal portals | Four enterable nested local trials | no physical or networked worlds |
| Keepers / Builders / Hybrids | freely changeable role preference | no class restriction |
| Mycelial Gardens | inspect and reconnect network | fictional healing |
| Toroidal Storms | four-phase rotation, evidence and hold | provisional dynamics |
| Ghostie Groves | optional fictional remembrance, no reward/disclosure | no mental-health assessment |
| Pyramid Nexuses | evidence-based path puzzle | solo introductory trial, no raid |
| Crystal Creek Gaia vote | three health metrics, fixed pre-build baseline, three recovery turns, review/rework/cancel | provisional local model; no real-world ecological prediction |
| Campfire | integrate pending skills, regulate currents | no combat or PvP |
| Circular economy | three reusable seeds, crops produce shared raw/compost, build consumes two raw | bounded toy economy |

Schema v3: v1/v2 migrations initialize new garden state without deleting existing profile progress. `world` separates the home hub and Garden; location is validated on restore. Garden actions are reducer-guarded, gameplay is paused by Don't Panic, and home return is always available. Health is clamped, crop stages are explicit, projects preserve a baseline until accepted or cancelled, trials reward once. Review tests verify these properties for the implemented model, not platform-wide production security or accessibility. Numeric rules are implementation proposals. No biometrics, accounts, MMO or dragon egg added.

## v0.4.0 — executable specification layer

Source: public [Aristotle proposition catalogue](https://aristotle.harmonic.fun/projects/17da0589-2bfc-44c4-8169-dbdb61676da2?view=code), and Story Bible 2026-12-02 §3b. The project provides named propositions reported Proved; the underlying complete proof sources were not obtained. The new module translates selected rules into pure predicates and reducer transitions. See `RULE_LEDGER.md`. New live scope: orb practice, pending integration, gold lock, energy transfers, lossless escape, door eligibility and energy classes. Future-only predicates for recording consent, collective capstone, skybox access and translation are not deployed multiplayer, recording, skybox or translation services. No original proof or empirical theory is certified. Schema v4 preserves old room and garden progress; local save data is user-controlled and not authoritative or tamper-proof. Four sets of 16, neutral 50/50, one energy per earned training event and the single training slot are provisional conventions; no transfer bonus, marksman rewards, trading or dragon ascension.

## v0.5.0

See `docs/EXPANSIONS.md` for the implemented local destinations and provisional mechanics. The shared browser profile remains the only persistence service; no production MMO, AI or hardware integration is claimed.

## Current scope correction — 3 December 2026

The earlier implementation sections above are historical records of inactive prototypes. The current index is the ordered sandbox only, as governed by [SANDBOX_SEQUENCE.md](SANDBOX_SEQUENCE.md). Prior code and test suites remain for review, not for player-facing progression.
