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
