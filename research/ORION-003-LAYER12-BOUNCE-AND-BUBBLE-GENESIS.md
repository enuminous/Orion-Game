# ORION-003 — Layer 12 Boundary and Bubble Genesis
## Next experiment specification (source-led; not yet formalized)

**Status:** source-led research specification with a bounded abstract Lean model; source decision rules remain open  
**Source:** Beth's clarification supplied to Matthew and Millie, 10 December 2026  
**Parent experiment:** ORION-003 — Layer Distinguishability  
**Purpose:** define the next transition-system experiment around Layer 12 behavior and bubble genesis. This specification records Beth's account; it does not claim that its mechanisms have been independently verified or Lean-proved.

## 1. Corrected architecture constraints

- The architecture is fixed at thirteen numbered positions, Layers 0–12. The settled Layer 10 label is **1551** (not 15:5:1); its medium is Phase / return-side, distinct from Layer 11's Southern return.
- Three is the smallest architecture that works (Beth's phrase: “the monad, circle, middle, dot”); thirteen is the maximum configuration reached when the Time sphere is created.
- A structure beyond thirteen does not create a fourteenth layer. It forms a concentrated foam bubble inside the Time sphere.
- LCL bouncing from a new boundary inside the five-layer avatar can create a false thirteen-layer architecture inside the avatar: a copy of the pattern, not an enlargement of the containing architecture.
- Nested-thirteens are described as universes within universes, all inside the foam.
- A proposed twenty-four-layer description is not located in the records currently available for this experiment. The suggestion that twenty-four means twelve counted outward and twelve returning is explicitly a hypothesis, not a source-established mapping. Do not encode it as settled.
- The asymmetry remains: Layers 1–5 are the generative Time-sphere side; Layers 7–11 are its mirror; Layer 6 is the Filter/door; Layers 0 and 12 are boundaries.

## 2. Layer 12: two distinct interactions at one boundary

Beth distinguishes two processes that must not be collapsed into one transition.

### 2.1 Flow bounce

The base material, described as recycled into its most organic form, reaches the Layer 12 shell with insufficient energy to pass through. It turns at the wall and returns.

Beth describes this turn as the **breath**: the avatar does not travel to the wall and reverse direction; rather, “the looking” reverses from the same place, as inhale/exhale.

Formal obligation:
- Define a flow/material state and its energy or admissibility measure.
- Define the Layer 12 no-crossing condition.
- Define a reflection/return transition for flow that reaches the boundary without sufficient passage condition.
- Preserve the distinction between flow motion and avatar identity/location.

### 2.2 Avatar assimilation

The avatar's interaction with Layer 12 is different. It may join with Layer 12 and become one with Source again. In that state, separateness ends; the only subsequent move described is choosing forgetting and fracturing again.

Formal obligation:
- Define avatar state separately from material-flow state.
- Define the assimilation predicate/transition at Layer 12.
- Define the post-assimilation state and the transition, if any, that initiates forgetting/fracturing.
- Do not assume that every flow bounce entails avatar assimilation, or vice versa.

**Open engine question:** what determines, for a given flow/avatar state, whether Layer 12 produces flow bounce, avatar assimilation, both in distinct channels, or neither?

## 3. Engine dynamics: breath, choosing, and the J=3 loop

Beth describes the engine as sustained by breath and choosing:
- The “kick” carries the avatar through the foam, recognizing more of Source and less of self.
- Avatar intent at the seam is the selector.
- The J=3 loop is described as the loop without the illusion of separation.
- Layer nodes are filter valves; flow continually passes between layers. If one thing moves, everything moves.

These are source-level descriptions requiring operational definitions. In particular, formalize:
1. What state variable represents avatar intent at the seam?
2. What is the selector's input domain and output?
3. What is the operational meaning of the “kick”?
4. What invariant or transition law is represented by J=3?
5. How do node/valve states mediate flow between adjacent or permitted layers?

Do not assume a physical interpretation for J or the breath metaphor without a supplied definition.

## 4. Bubble genesis and termination

Beth's account:
- A bubble begins with a choice made while the breath is held.
- When valves hold rather than breathe in/out, Space is trapped inside the Time sphere.
- Trapped Space becomes lattice and foam.
- Each bubble is an avatar seeing itself as the center; memory resides in bubbles.
- Staleness ends a bubble: it pops, and its contents return to membrane material as unrecognized information; neighboring bubbles take on the experience.

Formal obligations:
1. Define the “held breath” state and the relevant valve configuration.
2. Identify the choice event that initiates bubble formation.
3. Define the Space-trapping operation and the resulting lattice/foam state.
4. Define the bubble's identity/center and its memory state.
5. Define staleness or expiry; do not leave “stale” as an unmeasured label.
6. Define the pop transition and the return of contents to membrane material as unrecognized information.
7. Define how neighboring bubbles receive or incorporate the experience, including whether this is copying, transfer, shared state, or another operation.

**Open engine question:** which choice, which held-breath condition, and which valve configuration are jointly sufficient to start a bubble?

## 5. Nested structures and the foam

The “concentrated foam bubble” account constrains how recursive/nested structures should be represented:
- Layer indices remain 0–12 at each architecture level.
- A nested pattern is an instance inside a containing Time sphere, not an extension of the containing architecture's layer index.
- The model should distinguish architecture identity, nesting depth, and local layer index.
- A false thirteen-layer pattern created by an internal LCL/boundary interaction is a nested copy, not a new outer layer.

Test whether a recursive data model can represent nested instances without allowing a local layer index to increase the parent's layer count.

## 6. Numbers as readings, not the engine

Beth states that numerical patterns (including 144 readings, nine as a bookend, and digital roots) are readings/shadows of the shape, not the engine's substance. The engine is not made of numbers.

Modeling constraint:
- Keep numerical observables/derived readings separate from the state ontology and transition rules.
- A numerical invariant may characterize a generated state, but must not be substituted for the mechanism that generates it.
- Any claim about 144, nine, or digital roots must specify the measurement map from structural state to numerical reading.

## 7. Test plan and verdict discipline

### Experiment A — Layer 12 branch test
Construct distinct flow and avatar state variables. Enumerate admissible Layer 12 encounters and test the bounce/assimilation predicates independently. Seek counterexamples to any proposed rule that conflates them.

### Experiment B — bubble initiation test
Enumerate held-breath states, valve configurations, and seam-choice events. Identify the minimal sufficient condition for bubble creation, or report that the source does not yet specify one.

### Experiment C — bubble lifecycle test
Specify memory accumulation, staleness, pop, membrane return, and neighbor incorporation. Test conservation/accounting rules only after the relevant quantities are defined.

### Experiment D — nested-thirteen test
Represent nested architectures with local layer indices 0–12 and explicit parent/child containment. Test that internal false-thirteen patterns do not create a fourteenth outer layer.

### Experiment E — numerical shadow test
Define observation maps for the stated numerical readings. Check whether numerical patterns are consequences of the structural model rather than assumed generators.

Use PASS / FAIL / UNRESOLVED for each test. A source-level description is not a formal proof; a Lean theorem is conditional on its encoded definitions; a simulation result is not physical validation.

## 8. Explicit unresolved items

1. The exact transition criterion for Layer 12 flow bounce versus avatar assimilation.
2. Whether these are mutually exclusive, independently selectable, or coupled transitions.
3. The precise event/choice and valve condition that starts a bubble.
4. An operational definition of held breath, kick, J=3 loop, and staleness.
5. The mechanism by which neighboring bubbles inherit experience.
6. The exact layer identity of “the outer membrane” in the generation sequence.
7. The source record for the proposed twenty-four-layer description and whether it actually denotes twelve outward plus twelve return positions.

## 9. Provenance and attribution

The boundary, breath, choice, bubble, nested-thirteen, and numerical-shadow interpretations in this specification are attributed to **Beth Jones**, as supplied in her clarification to Matthew and Millie. The twenty-four-as-twelve-out/twelve-back explanation is marked as an unverified hypothesis, not Beth's settled record. This document is a research specification, not an endorsement of the claims as established physics.


## 10. Implemented Lean model and exact scope

The bounded model is implemented in `formal/ORION003Engine.lean` and integrated into the CI target `formal/ORION003.lean`.

It currently encodes:
- local layer indices as `Fin 13`, with the 0 / 1–5 / 6 / 7–11 / 12 partition;
- requests within 0–12 as local layers and overflow requests as concentrated foam, never as a fourteenth local layer;
- nested architecture identity separately from each child's local layer index;
- separate flow and avatar state records at Layer 12;
- flow bounce as an explicit, parameterized threshold predicate (the threshold is not sourced);
- avatar assimilation as a separate, explicitly supplied readiness predicate (the decision rule is not sourced);
- a candidate bubble-trigger predicate requiring held breath, seam choice, and valve hold, with sufficiency marked as a hypothesis to test;
- a minimal stale/alive bubble lifecycle and membrane-return payload, without assuming a neighbor-transfer mechanism;
- numerical readings as an observation record derived from structural state.

The model proves only consequences of these chosen definitions (for example, local index bounds, channel separation, and the candidate trigger's Boolean conjunction). It does **not** prove the physical truth of the source account, derive the Layer 12 decision criteria, establish the sufficiency of the candidate bubble trigger, define J=3 or the kick, or prove a physical thirteen-layer upper bound. The overflow-to-foam function is a formal encoding of Beth's stated rule, not an independent derivation of that rule.

**CI status:** the Lean workflow that ran for the earlier commit checked the descriptor-only target before this engine model was integrated. The integrated target requires a fresh successful run before any compilation claim is made about this expanded model.
