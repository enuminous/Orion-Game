# Implementation traceability — Tier 1

Source: December 2, 2026 Starter Sandbox Design, sections 5–17 and 22.
This is a first candidate software realization, not the complete Tier 2 global platform.

| Requirement | Implementation | Limit |
|---|---|---|
| Room | Interactive SVG station map, direct navigation, 12 station targets | 2D not 3D; no collision physics |
| First Breath | 11 sequential objectives; optional free exploration | One tutorial path plus greetings/council decisions, no full branching narrative |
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
| Egg | warmth, onboarding gate, selectable greeting/name | teaser only; full hatching at sun deferred |
| Destinations | six labeled doors | no external shared world yet |
| Persistence | local named profiles and JSON backups, validation | no auth/cloud; browser data can be lost |
| Human control | reversible navigation, mute seats, skip, pause | no trapping; tutorial gate only for egg |
| Open/public | static source, no paid APIs | public source alone is not an open-source license; obtain explicit license approval |

## Filter transition law
Let C = (Z/4Z)^3. Visit n activates first n coordinates. I increments all active coordinates together, E decrements them together, H preserves all coordinates. Thus I E = E I = id, I^4 = id, H = id. This rule has 64 possible configurations but only a four-state orbit from each initial configuration at a fixed active subset. The prototype does not claim that the simultaneous moves alone traverse the entire state space. This is a deliberately narrow playable model; more operations or allowed initial conditions will be needed if the final design requires all configurations reachable from one starting configuration.

## Meters
Inhale: K += 5, O -= 2; exhale: K -= 3, O += 6; hold: each moves halfway toward 50. Clamp to [0,100]. KRION = max(0,100 - |K-50| - |O-50|). Rewards and scores are deterministic conventions, not validated physical equations.

## Safety, privacy and acceptance
The app has no timer, external network requests for gameplay, live AI or sensor collection. Escape from a dialog remains possible; explicit Don't Panic blocks reducer gameplay changes until resume. The safety gate is a demonstration. No player is required to use hardware. Real-world help is available via the pause dialog, with no diagnostic inference. A future platform should independently review minors' privacy and any biometric design before collection.

Before calling this production-ready, test on desktop and mobile browsers, keyboard and screen reader, storage-denied environments, import corruption, long sessions, multiple tabs and deployment. Obtain Beth's review of mechanics, license, art direction and narrative. No actual hardware or multiplayer is part of this release.
