# ORION executable rule ledger — v0.4.0

**Attribution:** A. Beth Jones / TGS:ATE / ORION, game and governance design. Aristotle theorem catalogue (public project), propositions labeled Proved by the source. Monolithic LLC, candidate software translation and tests. No ownership transfer or independent replay of the original Lean project is implied.

Source: https://aristotle.harmonic.fun/projects/17da0589-2bfc-44c4-8169-dbdb61676da2?view=code
Additional design: Orion Chronicles Story Bible, 2 December 2026, §§3b–3d; current starter design supersedes early egg hatching concepts.

## Traceability

| Source proposition (catalogue label) | Executable interpretation | Status |
|---|---|---|
| RoundThirteen.gate_needs_garden_and_playground | Gate eligibility requires home, Garden, Playground and at least one branch (Ascent or Chronicles) | Route policy and door UI; only home/Garden implemented |
| RoundThirteen.nonKrion_ports | Garden, Playground, Gate KRION; Ascent Orion/Lightning; Chronicles Kronos/Fire | Live door labels |
| RoundNineSecond.full_matrix_cost; RoundNineOpening.levels_only_from_training | Selected candidate orb earns pending levels only through successful practice; 100 events per orb, 6400 for 64, without marksman rewards | Live, bounded implementation; marksman rewards not implemented |
| RoundFiveRulings.locked_only_by_meditation; RoundFourRulingsFour.combat_no_new_element | Pending orb progress integrates only at home Meditation or Campfire | Live orb rules; no combat system |
| RoundTwenty.lock_needs_gold_and_max; RoundTwenty.locked_stays_locked | Lock only at level 100 with balanced meters in safe-zone meditation, never remove lock through play | Live |
| RoundTwentyThree.drain_keeps_total; RoundTwentyThree.locked_forever | Transfer existing integer energy from locked source to a different orb in same set, preserving level and lock | Live; latest retrieved rule supersedes older conditional lock wording |
| RoundTwentyThree.bonus_on_moves_pumps_energy | No energy earned by transfer, even when receiving orb is locked | Live; 50% earned-energy bonus itself deferred |
| RoundTwelve.no_permanent_loss (companion choosePod_no_penalty) | Escape returns to safe home, preserves locked/pending progress and inventory, can be used while paused | Live; no combat/loot system |
| RoundThreeCuration.skin_never_matters | Cosmetic avatar editing leaves orb state unchanged | Live bounded check; body/species abilities deferred |
| RoundTwentyFour.helpLevel_mono; RoundTwentyFour.walkthrough_reached | Four failed attempts attain full help, no decline within a task | Live existing Guide rule reused |
| RoundThirteen.capstone_closed_if_one_holds_out | Nonempty roster requires every member's affirmative support | Future-only pure predicate, no swarm/capstone UI |
| R17L5.one_no_stops_recording | Recording permitted only with enabled toggle and explicit unanimous consent | Future-only pure predicate; no recording |
| RoundEightOpening.crafting_never_opens_gated; RoundThreeCuration.crafting_alone_blocked | Gated skybox requires earned quest escape or key; level/open policy distinct | Future-only pure predicate, no skybox access service |
| RoundElevenDeepCrawl.gold_locked_needs_no_pod | Safety text always understood; ordinary speech needs pod or locked language | Future-only pure predicate; existing scripted translation unchanged |

## Boundaries and choices

The source catalogue is not a proof certificate. The full original Lean files, commits, toolchain pins, axioms, and proof obligations were not available for independent replay in this task. No statement that the complete game has been mathematically verified is justified. `rules.test.mjs` is a reproducible bounded JavaScript test suite.

A candidate model uses 64 indexed orb records, four consecutive groups of 16 (from the four design zones, not a derived anatomical embedding), one selected training slot and a separate matrix projection containing only gold-locked indices. Progression uses integer levels 0–100, pending levels, nonnegative integer energy and a permanent lock. The neutral point is the prior sandbox convention (50,50). One successful, accepted orb training event earns one pending level and one energy unit. No bonus, trading, spare orb stock, combat, effects of gold lock on abilities, dragon seed/hatch, shared world, live audio recording, biometric collection, or multiplayer consent system is implemented. The same-set rule refers to the provisional groups. The local browser save is not a trusted server ledger; import validation checks structure, not the honesty of claimed history.

The rules distinguish planned eligibility from implementation. Visiting the Garden establishes the local unlock flag; the capstone is not made mandatory for exit or current single-player exploration. All players may return home. No new game source is published from the unrelated personal conversation in the Aristotle page.

## Reproduction

Run `node test.mjs`, `node garden.test.mjs`, `node rules.test.mjs`. Review CI for the actual commit. Independent proof review requires the original source archive or repository, exact theorem statements, dependency/toolchain pins, kernel replay, and comparison with the executable transitions. Status of original Lean replay: NOT RUN.

## Superseding creation rule — 5 December 2026

Beth's supplied ruling, recorded in [PORTAL_RULINGS.md](PORTAL_RULINGS.md), supersedes the older Aristotle Genesis Portal dragon-unlock **creation** prerequisite. `R.canCreatePortalSkybox` uses creature handler and architect/crafter training findings only. The prior quest/key predicate governs entry into a particular gated skybox, not creation. Hatching and claimed-star/unlocked-dragon system/lobby prerequisites are separately modeled in `portal-rules.mjs`. Historical single-dragon code remains inactive; this update is not a replay or amendment of the original Aristotle proofs.


## Travel-gate clarification — 5 December 2026

The [follow-up ruling](PORTAL_RULINGS.md#follow-up-the-quest-is-the-road-the-claim-is-the-key) adds star-specific quest completion as the only pre-dominion route to the central star, and the full quest–claim–dragon-unlock gate for ordinary travel. `R.canReachStarViaQuest`, `R.starHasDominion`, `R.canTravelOffPlanet`, and the control/lobby predicates expose the executable interpretation. The generic historical `canEnterSkybox` quest/key predicate is not an alternative to this travel gate. The older single-dragon progression is inactive. No original Aristotle proof is replayed or amended.
