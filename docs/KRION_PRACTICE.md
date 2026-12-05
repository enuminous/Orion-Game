# KRION — center practice (5 December 2026)

**Governing source:** Beth's direct tutorial ruling supplied 5 December 2026. The approved shape is First Breath → Disturbance → Sustained Balance → Purposeful Imbalance → Mastery. Kronos is high kinetic energy; Orion is flow energy. Intent, breathwork, purposeful action and meditation create KRION Balance. Accomplishing an intent is not a score or kill count. Unfinished intent prompts reconsideration; no death or forfeiture of integrated learning.

## Two distinct progression stages

- **Sandbox:** landing → Singularity Room → UIAR → Guide → one KRION tutorial room. The five practices occur within this room. Completion is local tutorial progress only.
- **Separate platform:** Engine → Singularity → Elder's Garden → Playground → Ascent or Chronicles → ORION's Gate. This progression is unchanged as a design and is not released, connected or unlocked by this patch.

## Playable implementation

| Practice | Intent | Design lesson |
|---|---|---|
| First Breath | Light a beacon | Gather potential, direct flow, act, meditate |
| Disturbance | Secure and restore a lantern | Use appropriate energy despite a forecast pulse |
| Sustained Balance | Connect two relays | Accomplish both actions and steady the completed intent through disturbances |
| Purposeful Imbalance | Open a heavy gate OR guide water | Choose an intent; favor kinetic energy or flow deliberately, then regulate |
| Mastery | Lift a bridge segment, guide a crossing light, preserve the crossing | Combine kinetic action, flow, preservation and integration |

Each action is player-selected. Accomplishing an object lights it in the room. A successful practice requires completion of all its intended actions, balance and explicit meditation after the required disturbances and steadiness. The optional alternative intent is replayable. There are no scores, kills, clocks, platform grants, or credential claims. A finite choice window is a provisional game-tuning constraint, not a time limit. Incomplete attempts offer a fresh retry; integrated stages are never removed. The four-level Spark help path progresses from nudge to example to next action to computed walkthrough and does not choose actions for the player.

## Provisional tuning (not canon or physiology)

Inhale: Kronos +12, Orion −4, one gathered spark up to three. Exhale: Kronos −8, Orion +12. Hold: move both halfway toward 50, rounding toward neutral. Clamp to 0–100. Intent actions require the relevant fictional current and available sparks, and change the scene. The illustrative balance band is 46–54 for both currents. Exact conditions, pulses, costs and choice windows are in krion-practice.mjs; these values and fictional practice scenarios are implementation choices for playtesting, not established equations or new lore rulings.

The interface does not require breathing in a prescribed pattern, physical breath-holding, real-time movement, a device, biometric input or an account. Players may breathe normally, pause or return at any time. Browser storage retains integrated progress and current attempt history; restore replays attempt actions and rejects invalid stage prefixes. Local records are not authenticated evidence of human mastery. Old sandbox/UIAR saves are preserved; earlier free-meter demo history does not confer a completed practice.

## Verification and limitations

- sandbox.test.mjs covers all six playable scenario variants, staged prerequisites, intent requirements, bounded currents, meditation, replay/restore, retry, pause and no platform bypass.
- sandbox-ui.test.mjs exercises the actual UI callbacks from UIAR and Guide through the full practice sequence, the flow choice, help, retry and return.
- Solvability and software regression checks do not establish that the pacing is enjoyable for every player; final values and visual art remain subject to Beth's playtesting.
- The wider adventure/Connected Worlds development remains separate and is not merged or advertised as part of this release. No new platform route, portal, laboratory, hardware or external service is activated.

Architecture and approved structure: A. Beth Jones / TGS:ATE. Implementation and provisional tuning: Monolithic LLC.
