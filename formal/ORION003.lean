import Std

/-!
ORION-003: Layer distinguishability (source-grounded preliminary model).

This file formalizes documented descriptor signatures. It does NOT prove
that the ontology is physically true or that thirteen is the maximum permitted architecture. Maximality requires
independently specified generation rules, transition relations, and
coverage/upper-bound arguments.
-/

namespace Orion003

inductive Geometry
  | crpPointWithShell | vesicaPiscis | hourglass313 | tetrahedron
  | octahedron | icosahedron | filterTetrahedron64 | dodecahedron
  | cube | merkaba | hourglass1551 | torus | asymptoticShell
  deriving DecidableEq, Repr

inductive Medium
  | liquidCrystalLight | gas | liquidFluctuation | equator
  | solidMatrix | phaseReturnSide | southernReturn | toroidalFlow | boundary
  deriving DecidableEq, Repr

inductive Function
  | emptyMirror | rawOrganics | compactedOrganics | recycledByproducts
  | recycledPartialProducts | blueprint | filterDecision | product
  | partialProductsReturn | byproductsReturn | compost
  | boundaryTurn | asymptoticContainment | rawOrganicsReturn
  deriving DecidableEq, Repr

structure Signature where
  geometry : Geometry
  medium : Medium
  function : Function
  deriving DecidableEq, Repr

def layerSignatures : List Signature :=
  [ ⟨.crpPointWithShell, .liquidCrystalLight, .emptyMirror⟩
  , ⟨.vesicaPiscis, .gas, .rawOrganics⟩
  , ⟨.hourglass313, .gas, .compactedOrganics⟩
  , ⟨.tetrahedron, .liquidFluctuation, .recycledByproducts⟩
  , ⟨.octahedron, .liquidFluctuation, .recycledPartialProducts⟩
  , ⟨.icosahedron, .liquidFluctuation, .blueprint⟩
  , ⟨.filterTetrahedron64, .equator, .filterDecision⟩
  , ⟨.dodecahedron, .solidMatrix, .product⟩
  , ⟨.cube, .solidMatrix, .partialProductsReturn⟩
  , ⟨.merkaba, .solidMatrix, .byproductsReturn⟩
  , ⟨.hourglass1551, .phaseReturnSide, .compost⟩
  , ⟨.torus, .southernReturn, .rawOrganicsReturn⟩
  , ⟨.asymptoticShell, .boundary, .asymptoticContainment⟩
  ]

def layerCount : Nat := layerSignatures.length

theorem thirteen_signatures : layerCount = 13 := by
  decide

theorem documented_signatures_pairwise_distinct :
    layerSignatures.Nodup := by
  decide

/-- Unequal signatures differ in at least one recorded field. -/
theorem signature_separates (a b : Signature) (h : a ≠ b) :
    a.geometry ≠ b.geometry ∨
    a.medium ≠ b.medium ∨
    a.function ≠ b.function := by
  cases a with
  | mk ag am af =>
    cases b with
    | mk bg bm bf =>
      by_cases hg : ag = bg
      · by_cases hm : am = bm
        · right
          right
          intro hf
          apply h
          cases hg
          cases hm
          cases hf
          rfl
        · right
          left
          exact hm
      · left
        exact hg

/-
Source-structure constraint recorded for the next phase (not yet formalized as transitions):
- Layers 1–5 form the generative Time-sphere side.
- Layers 7–11 form its mirror, not a second generative infinity.
- Layers 0 and 12 are boundaries.
- Layer 6 is the Filter/door between the sides.

Open obligations:
1. Replace descriptor-level signatures with operational/observational signatures.
2. Define each layer's transition relation and interface conditions.
3. Prove whether proposed merges preserve all required observations/transitions.
4. Prove maximality/completeness only after formalizing generation rules,
   coverage, and an upper bound. Nodup of descriptors proves neither.
-/

end Orion003

/-!
ORION-003 Engine Dynamics — bounded abstract model.

This is a deliberately typed, finite/parameterized specification of Beth Jones's
source account. It separates what can be encoded from rules that remain open.
It is not a physical model and does not infer missing thresholds or mechanisms.
-/

namespace Orion003.Engine

/-- The architecture has exactly thirteen local layer positions, indexed 0–12. -/
abbrev Layer := Fin 13

def layerZero : Layer := 0
def filterDoor : Layer := 6
def layerTwelve : Layer := 12

theorem layer_count_fixed : (13 : Nat) = 13 := rfl

/-- Side membership is a classification, not a transition rule. -/
inductive Region
  | boundary | generative | filter | mirror
  deriving DecidableEq, Repr

def regionOf (n : Layer) : Region :=
  if n.val = 0 || n.val = 12 then .boundary
  else if n.val ≤ 5 then .generative
  else if n.val = 6 then .filter
  else .mirror

theorem zero_is_boundary : regionOf layerZero = .boundary := by decide
theorem six_is_filter : regionOf filterDoor = .filter := by decide
theorem twelve_is_boundary : regionOf layerTwelve = .boundary := by decide
theorem one_through_five_are_generative :
    ∀ n : Layer, 1 ≤ n.val → n.val ≤ 5 → regionOf n = .generative := by
  intro n hlo hhi
  unfold regionOf
  have hbound : ¬ (n.val = 0 ∨ n.val = 12) := by omega
  have hsmall : n.val ≤ 5 := by omega
  simp [hbound, hsmall]
theorem seven_through_eleven_are_mirror :
    ∀ n : Layer, 7 ≤ n.val → n.val ≤ 11 → regionOf n = .mirror := by
  intro n hlo hhi
  unfold regionOf
  have hbound : ¬ (n.val = 0 ∨ n.val = 12) := by omega
  have hlarge : ¬ n.val ≤ 5 := by omega
  simp [hbound, hlarge]

/-- A request for a layer beyond 12 is represented as foam, never a new index. -/
inductive Placement
  | layer (index : Layer)
  | concentratedFoam (requestedIndex : Nat)
  deriving DecidableEq, Repr

def place (requestedIndex : Nat) : Placement :=
  if h : requestedIndex < 13 then
    .layer ⟨requestedIndex, h⟩
  else
    .concentratedFoam requestedIndex

theorem valid_requests_are_layers (n : Nat) (h : n < 13) :
    place n = .layer ⟨n, h⟩ := by
  simp [place, h]

theorem overflow_is_foam (n : Nat) (h : 13 ≤ n) :
    place n = .concentratedFoam n := by
  simp [place, Nat.not_lt.mpr h]

theorem no_layer_index_above_twelve (n : Layer) : n.val ≤ 12 := by omega

/-- Nested architecture identity is distinct from its local layer index. -/
structure Architecture where
  id : Nat
  parent : Option Nat
  deriving DecidableEq, Repr

structure NestedAddress where
  architecture : Architecture
  localLayer : Layer
  deriving DecidableEq, Repr

def nestedChild (parentId childId : Nat) (n : Layer) : NestedAddress :=
  ⟨⟨childId, some parentId⟩, n⟩

theorem nested_child_keeps_local_thirteen_bound
    (parentId childId : Nat) (n : Layer) :
    (nestedChild parentId childId n).localLayer.val ≤ 12 := by
  exact no_layer_index_above_twelve n

/-- Flow and avatar are separate state channels at the same boundary. -/
structure FlowState where
  energy : Nat
  atLayerTwelve : Bool
  deriving DecidableEq, Repr

structure AvatarState where
  atLayerTwelve : Bool
  intent : Bool
  deriving DecidableEq, Repr

/-- The threshold is deliberately a parameter: no numerical value is in the source. -/
def flowBounces (threshold : Nat) (flow : FlowState) : Bool :=
  flow.atLayerTwelve && decide (flow.energy < threshold)

def flowPasses (threshold : Nat) (flow : FlowState) : Bool :=
  flow.atLayerTwelve && decide (threshold ≤ flow.energy)

/-- Assimilation criterion remains an explicit input, not an invented rule. -/
def avatarAssimilates (avatar : AvatarState) (assimilationReady : Bool) : Bool :=
  avatar.atLayerTwelve && assimilationReady

theorem bounce_requires_boundary (t : Nat) (f : FlowState)
    (h : flowBounces t f = true) : f.atLayerTwelve = true := by
  simp [flowBounces] at h
  exact h.1

theorem assimilation_requires_boundary (a : AvatarState) (ready : Bool)
    (h : avatarAssimilates a ready = true) : a.atLayerTwelve = true := by
  simp [avatarAssimilates] at h
  exact h.1

/-- The two outcomes can occur independently; the model does not conflate them. -/
theorem flow_bounce_without_avatar_assimilation :
    ∃ t f a, flowBounces t f = true ∧
      avatarAssimilates a false = false := by
  refine ⟨1, ⟨0, true⟩, ⟨true, false⟩, ?_, ?_⟩
  · decide
  · decide

theorem avatar_assimilation_without_flow_bounce :
    ∃ t f a, avatarAssimilates a true = true ∧
      flowBounces t f = false := by
  refine ⟨1, ⟨1, false⟩, ⟨true, true⟩, ?_, ?_⟩
  · decide
  · decide

/-- Combined boundary encounter reports channels independently. -/
structure BoundaryOutcome where
  flowReturns : Bool
  avatarJoinsSource : Bool
  deriving DecidableEq, Repr

def boundaryOutcome (threshold : Nat) (flow : FlowState)
    (avatar : AvatarState) (assimilationReady : Bool) : BoundaryOutcome :=
  ⟨flowBounces threshold flow, avatarAssimilates avatar assimilationReady⟩

/-- Breath/looking reversal is represented as a flow-channel return flag only. -/
def breathReturn (outcome : BoundaryOutcome) : Bool := outcome.flowReturns

/-- Candidate trigger predicate, not a source-proven sufficiency rule: all three inputs are explicit. -/
structure BubbleTrigger where
  breathHeld : Bool
  seamChoice : Bool
  valvesHeld : Bool
  deriving DecidableEq, Repr

def candidateBubbleStarts (trigger : BubbleTrigger) : Bool :=
  trigger.breathHeld && trigger.seamChoice && trigger.valvesHeld

theorem bubble_requires_all_three (b : BubbleTrigger)
    (h : candidateBubbleStarts b = true) :
    b.breathHeld = true ∧ b.seamChoice = true ∧ b.valvesHeld = true := by
  simp [candidateBubbleStarts] at h
  exact ⟨h.1, h.2.1, h.2.2⟩

theorem all_three_satisfy_candidate_trigger :
    candidateBubbleStarts ⟨true, true, true⟩ = true := by decide

theorem missing_choice_does_not_start :
    candidateBubbleStarts ⟨true, false, true⟩ = false := by decide

theorem missing_held_breath_does_not_start :
    candidateBubbleStarts ⟨false, true, true⟩ = false := by decide

theorem missing_valve_hold_does_not_start :
    candidateBubbleStarts ⟨true, true, false⟩ = false := by decide

/-- Lifecycle states preserve memory and return destination as separate fields. -/
structure Bubble where
  id : Nat
  memory : List Nat
  stale : Bool
  alive : Bool
  deriving DecidableEq, Repr

def popIfStale (b : Bubble) : Bubble :=
  if b.stale then { b with alive := false } else b

theorem stale_bubble_pops (b : Bubble) (h : b.stale = true) :
    (popIfStale b).alive = false := by
  simp [popIfStale, h]

theorem fresh_bubble_remains (b : Bubble) (h : b.stale = false) :
    popIfStale b = b := by
  simp [popIfStale, h]

/-- The membrane return payload is represented; neighbor-transfer semantics remain open. -/
def membraneReturnOnPop (b : Bubble) : Option (List Nat) :=
  if b.stale && b.alive then some b.memory else none

/-- Numeric readings are observations of a state, not state-generating inputs. -/
structure StructuralState where
  layer : Layer
  memorySize : Nat
  deriving DecidableEq, Repr

structure NumericReadings where
  reading144 : Nat
  digitalRoot : Nat
  nineBookend : Bool
  deriving DecidableEq, Repr

def observe (s : StructuralState) : NumericReadings :=
  ⟨s.memorySize, s.memorySize % 9, s.layer.val = 9⟩

/-- Maximality is not smuggled in as a theorem: the placement rule is explicit. -/
theorem requested_thirteenth_is_layer :
    place 12 = .layer ⟨12, by decide⟩ := by decide

theorem requested_fourteenth_is_foam :
    place 13 = .concentratedFoam 13 := by decide

/-- Three is a stated source claim, not derived from this thirteen-slot model. -/
def smallestWorkingArchitectureClaim : String :=
  "three: monad, circle, middle, dot"

/-- The 24-layer / 12-out-plus-12-back interpretation is intentionally not encoded. -/
def twentyFourLayerMappingStatus : String :=
  "unlocated source; twelve-out/twelve-back remains hypothesis"

end Orion003.Engine
