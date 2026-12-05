# Portal doors, assistive UIAR and lore — ruling 5 December 2026

**Design and narrative authority:** A. Beth Jones / TGS:ATE. **Implementation:** Monolithic LLC.

Source: Beth's direct ruling supplied 5 December 2026. She reports incorporating these decisions in the Story Bible, UIAR Theory and Blueprint (Capture Log row 194). Those updated underlying files have not been independently retrieved here. This document records the supplied ruling in paraphrase; it supersedes incompatible older catalogue or prototype interpretations. No underlying Aristotle proof is modified or certified by this update.

## Portal doors

The crew learns nested portal-door skyboxes by reverse-engineering modern POLY pods, combining Tov's experience, dragon eggs and dragon lore. The in-world kinetic friction of keeping a skybox open within a pod parallels the stellar kinetic energy of dragon incubation: a narrative/design analogy, not a measured physical law or settled energy equation.

| Action | Governing distinction |
|---|---|
| Create portal-door skybox (including Genesis Portal) | Available to every properly trained player: creature handler and architect/crafter skill lines. No Krion Dragon prerequisite. |
| Own a skybox containing a biome or planet | Does not require a dragon. |
| Attach and nest stars and skyboxes | No fixed architectural star or nesting count. An actual finite implementation remains resource-bounded. |
| Claim a star for an eligible dragon egg | Complete the dragon-line quest to that particular star first. The star must be unoccupied; one egg's claim cannot be used twice. |
| Hatch a dragon | Requires eligible egg, claimed star and stellar incubation. Dragon progression restrictions apply here, not to portal construction. |
| Ordinary off-planet travel | Landlocked until a qualified player completes the dragon-line quest, claims the star and unlocks the dragon. Only the quest route reaches the star before dominion. |
| Control an entire solar system / access black hole player lobby | Requires the claim holder's completed dragon-line quest, claimed star and unlocked dragon; ordinary traversal after dominion does not grant control or lobby rights. |

**Explicit supersession:** the older Aristotle Genesis Portal dragon-unlock creation gate is not the current design. Older gated-skybox quest/key access rules concern entering a particular gated space, not construction. Historical single-dragon mechanics in worlds.mjs are an inactive prototype, not the new multi-star model.

The new `portal-rules.mjs` provides executable creation, nesting, attachment, claim, incubation and hatch transitions, and scoped system/lobby prerequisite predicates. It is exported alongside the existing rules. The isolated `labs/portals/` developer demonstration tests these mechanics; no portal or lobby is activated in the approved live sandbox.

Implementation conventions: both named training findings must be explicitly true; exact curriculum, levels and verification service remain unspecified. Dragon-line eligibility and completion, egg eligibility and incubation completion are synthetic supplied findings, not awarded by clicking through training. A parent skybox must exist; host permission is a conservative local fixture for construction inside another actor's box. An unoccupied star can be claimed for an eligible egg only after its actor earns the star-specific dragon-line quest route. A hatched dragon is used as the unlock witness. Travel eligibility uses the exact star and its containing skybox, not an ancestor's, descendant's or sibling star's dominion. For multiple attached stars this implementation treats each star as its own travel scope; the detailed topology, unlock/claim transfer semantics and multiplayer access controls remain design questions. No claim about real ownership or access, no server authority, infinite allocated storage, hardware or energy simulation.

## Assistive framing

Public-facing UIAR language: assistive technology carrying assistive intelligence, worn, removable and opt-in; an ally supporting the human rather than an authority replacing the human. Phone/screen access is the practical baseline illustration. No implanted device requirement or functionality. Wearable consent, accessibility and user choice remain distinct from hardware availability. WHO/ISO 9999 scope and regulatory or medical-device classification have not been independently checked and are not asserted by the UI.

## Theology and lore

Within ORION's authored fictional/theological cosmology, Lucifer is Holy Spirit: Source consciousness embodied in a vessel made by Gaia; the incarnation may be read as fall or becoming. Gaia is conscious in the cosmology; humanity is her consciousness fractured. The older “blind Gaia” description is superseded. These are attributed narrative/metaphysical statements, not validated science or universally accepted religious doctrine.

## Sandbox boundary

The December 3 ordered route remains landing → Singularity → four UIAR introductions → Guide → one KRION tutorial room. No new world, student enrollment, star system, dragon, portal, black-hole lobby, or hardware access is opened in that route. The Guide and UIAR text are updated; save format and provisional meter mechanics are unchanged. The Ascent prototype remains separate.

Run `node portal-rules.test.mjs` and `node sandbox.test.mjs`. Full CI retains legacy regression tests as historical behavior checks; passing them does not restore superseded canon.


## Follow-up: the quest is the road; the claim is the key

Beth's direct clarification on 5 December 2026 establishes the landlocked travel rule. The quest-earned route to the sun is reported to exist in Aristotle; the original Lean proof has not been independently retrieved or replayed.

- `canReachStarViaQuest(state, actor, starId)` requires the actor's stored completion receipt for that exact star. Eligibility and completion are explicit test findings; a generic key, portal training, a quest to a different star, or arbitrary equipment cannot substitute for the receipt.
- `starHasDominion(state, starId)` requires that receipt for the claim holder, the associated eligible-egg record, claim, incubation and hatched dragon.
- `canTravelOffPlanet(state, boxId, starId)` requires exact box membership and dominion; an ordinary traveler need not have personally completed the quest after the target system opens. The separate control and lobby predicates remain claim-holder-specific.
- The reducer rejects ordinary travel before dominion and star claims without the target-specific quest. Denied actions leave the state unchanged. Creation training is independent of dragon progression.
- The isolated lab now exposes quest findings, the recorded route, the star's landlocked/open status and an ordinary-travel eligibility exercise. These are local rule demonstrations, not implemented spatial motion or a live game lobby.

The approved sandbox sequence and save schema remain unchanged. No hidden expansion or new destination is authorized by this clarification.
