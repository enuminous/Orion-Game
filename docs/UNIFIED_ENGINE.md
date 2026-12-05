# Unified ORION engine — 5 December 2026

Architecture and narrative: A. Beth Jones / TGS:ATE. Software integration: Monolithic LLC.

## Release boundary

The sandbox remains landing → Singularity → UIAR → Guide → five KRION practices in one room. A separate local platform preview starts at the Engine and follows Engine → Singularity → Elder's Garden → Playground → Ascent or Chronicles → ORION's Gate. Completing the sandbox does not grant platform access, credentials, or authority. The existing sandbox and historical save keys are not overwritten.

The canonical browser entry module is orion-engine.mjs. The sandbox and platform share the source-backed rules, KRION practice engine, and archive. The platform composes the existing world engines and new gameplay in one persistent state. Older conflicting travel and hatching actions are not reachable through this entrypoint.

## Integrated playable systems

| Area | Local executable implementation |
|---|---|
| Engine and home | Ordered navigation, Universal Stone, 64 character nodes, pending training, safe meditation, energy redistribution, surplus orbs, KRION practice, 64 independent Filter configurations, searchable Guide |
| UIAR | Interchangeable wristband/pocket hub, optional earpiece and visual rendering, simulated safety gate, Raw Feed, same location under different rendering, local glossary |
| Elder's Garden | Cultivation, crop cycle, environmental recovery and approval, four micro-worlds, sanctuary and safe return |
| Playground | Polygon Arena movement and element practice, three cumulative Zoo morph encounters, triad defense, ECHOSpiral detour, once-only Second Apple, Fibonacci route pattern, schematic workshop and educational kit quest |
| Ascent | Eight lessons, Watermelon Phase, shared three-route sample assessment, mastered-node forge, Hidden Key, safe meditation |
| Chronicles | Port Sable, permanent character species, Modular Altar, resource cycle, creature handling, voluntary fictional companion outcomes, automatic lower-tier pod portal at ascension, Crystal Creek construction and recovery, trained portal creation |
| Dragon dominion | Exact 43-species roster (three systems are archetypes), 64 integrated gold locks and safe rider meditation, earned seed, 120-vertex quest, exclusive star claim, playable incubation, hatching, per-star travel gates, orbital exploration, local lobby, elemental and body ability missions, 64+80 harmonic nodes |
| Gate | Thirteen evidence trials, clustered evidence, local council choices, explicit human approval, rework, mock Governor eligibility check without actuation |

The archive is pinned at enuminous/The-ORION-Project commit c1aff5a4b0d7c676a90a66da75cadc4c0ddebf2e. Relevant inspected sources include RoundThree/Dragon.lean, RoundThree/Curation.lean, Zoo/Arena.lean, RoundEight/OpeningEight.lean, RoundTwenty/GoldLockAndOffSwitch.lean, RoundTwentyOne/MorphChainAndTranslator.lean, RoundTwentyThree/DrainRefillAdultCareAndAdapter.lean, and the previously integrated tutorial and launch-path sources. See archive/source-lock.json. The supplied December Story Bible governs the POLY terminology, hub, portal-door and dragon-dominion corrections. No novel chapter is rewritten.

## Implementation choices and limits

The 43 species derive from the source's 46-item roster minus HIVE/PULSE/SHEPHERD. Species are permanent; skins cosmetic. The broad species abilities, body and archetype mission mappings, local mission costs, encounter scenarios, training prompts, elemental thresholds, 64-to-144 node mapping and numerical pacing are provisional gameplay choices. Character and dragon training require actual matching actions; no purchased levels or automatic full-matrix grants. Platform Gold Lock uses equal currents plus safe meditation, distinct from the sandbox's provisional neutral band. The phoenix multiplier uses the archived taper. Star gates do not inherit through nested boxes. The ascended original pod door is a distinct lifecycle event, not manual creation without training.

The existing six-building Crystal Creek prototype remains; the additional separate museum and zoo from the latest Story Bible are not yet implemented. Local fictional council choices are not independently obtained votes or real civic permission. The prototype has finite local limits (100 boxes, 200 stars, 1,024 surplus orbs, one earned egg per profile, 50,000 journal actions); no architectural infinity claim. The journal is replayed through the reducer on restore, not authenticated server state. Historical and sandbox profiles remain separate.

No actual multiplayer hosting, accounts, school accreditation, biometric acquisition, wearable hardware, real-money transactions, live autonomous agents, external execution, full novel campaign, or 3D MMO are claimed. Historical proposals and unresolved contradictions are not automatically activated. Original Lean kernel replay and complete individual review of all 4,180 source files remain outstanding.

## Verification

Run node orion-engine.test.mjs and node platform-ui.test.mjs; existing sandbox, portal, Aristotle, Ascent and historical regressions also run in CI. The complete deterministic journey includes 6,400 character training actions, 8,000 new dragon-node training actions, 64 character locks, 144 morph nodes, seven platform stages and thirteen Gauntlet stages. The UI test exercises actual event handlers using a DOM fixture, not full browser rendering or human playtesting.

The first full test encountered a real resource shortage during nested construction; the test then gathered the necessary materials rather than removing the resource gate. See the successful tested revision 3550ca2b595eed0704c9418480915a9a047281e7 and CI run 47541036784.
