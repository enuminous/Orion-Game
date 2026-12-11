# ORION-003 — Layer Distinguishability Matrix

**Status:** preliminary formalization; descriptor-level separation only  
**Source basis:** *The Universal 13-Layer Tri-Sphere Blueprint* (Beth / TGS:ATE / ORION build group, running document, updated 18 November 2026) and its plain-text equations companion. The blueprint itself labels claims Established, Interpretive, or Speculative and is explicitly a running document.

## Question

Can the stated generation rules produce a complete architecture of at most thirteen layers, and what evidence would show that a fourteenth layer is excluded? Pairwise merge tests remain supporting checks for operational distinctions.

This experiment separates three claims:

1. **Descriptor separation:** the source assigns different geometry, medium, material/process role, or boundary/flow role.
2. **Operational separation:** the layers have different mathematically specified transition or interface behavior.
3. **Maximality and completeness:** the generation rules produce the stated thirteen positions and exclude any further distinct layer, while accounting for all required positions.

This preliminary experiment addresses descriptor separation only. It does not yet establish operational separation, maximality, or completeness.

## Frozen source-grounded layer register

| ρ | Source designation | Geometry / form | Medium | Documented function |
|---:|---|---|---|---|
| 0 | CRP / Center | point with compressed shell / empty mirror | liquid-crystal light | emits toward Filter; receives no mass |
| 1 | Duality / vesica piscis | two linked dual poles | gas | raw organics / unshaped possibility |
| 2 | 3:1:3 hourglass | two lobes and narrow waist | gas | compacted organics / grown form |
| 3 | Tetrahedron | tetrahedral form | Space / fluctuation (liquid) | recycled byproducts |
| 4 | Octahedron / conical diamond | octahedral / diamond form | Space / fluctuation (liquid) | recycled partial products; north + south + center first toroidal field |
| 5 | Icosahedron | icosahedral form | Space / fluctuation (liquid) | blueprint / node-first face |
| 6 | 64-node tetrahedron / Filter | central self-mirror equatorial layer | equator | avatar and intent; choice point; flow splits toward Product or Compost |
| 7 | Dodecahedron | dodecahedral form | Time / Matrix (solid) | Product; mirror/dual of Layer 5 |
| 8 | Cube | cubic form | Time / Matrix (solid) | partial products |
| 9 | Merkaba | integrated duality | Time / Matrix (solid) | useful byproducts |
| 10 | 1551 hourglass | two lobes and narrow waist | Phase / return-side | compost; mirror of Layer 2 |
| 11 | Toroidal field | toroidal recycling field | Southern return | raw organics / recycling center; mirror of Layer 1 |
| 12 | Asymptotic shell | expanded outer shell | boundary | hard outer wall; flow cannot cross |

**Source caution:** the source's material-cycle descriptions and geometry/medium descriptions are not always expressed at the same level of precision. The table preserves the blueprint's terminology; it does not silently normalize those descriptions into established physics.

## Pairwise matrix

Legend:

- **D** — descriptor-level distinction is documented (at least one of geometry, medium, or stated function differs).
- **U** — unresolved at the operational level; source descriptions alone do not establish a behavior-preserving non-merge proof.
- Every off-diagonal pair is D at the descriptor level in the current signature model. This is *not* a claim that all 78 pairs have independent empirical or physical invariants.
- Diagonal entries are —.

| ρ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| **0** | — | D | D | D | D | D | D | D | D | D | D | D | D |
| **1** | D | — | D | D | D | D | D | D | D | D | D | D | D |
| **2** | D | D | — | D | D | D | D | D | D | D | D | D | D |
| **3** | D | D | D | — | D | D | D | D | D | D | D | D | D |
| **4** | D | D | D | D | — | D | D | D | D | D | D | D | D |
| **5** | D | D | D | D | D | — | D | D | D | D | D | D | D |
| **6** | D | D | D | D | D | D | — | D | D | D | D | D | D |
| **7** | D | D | D | D | D | D | D | — | D | D | D | D | D |
| **8** | D | D | D | D | D | D | D | D | — | D | D | D | D |
| **9** | D | D | D | D | D | D | D | D | D | — | D | D | D |
| **10** | D | D | D | D | D | D | D | D | D | D | — | D | D |
| **11** | D | D | D | D | D | D | D | D | D | D | D | — | D |
| **12** | D | D | D | D | D | D | D | D | D | D | D | D | — |

## High-value pair tests

### Layers 2 and 10 — two hourglasses

The source specifies different proportions and different material roles:

- Layer 2: 3:1:3; compacted organics / grown form.
- Layer 10: 1551; Phase / return-side; compost.

The ratio labels are numerically different, and the stated functions differ. This separates their documented descriptors. To establish operational non-equivalence, define the hourglass profile function and the material-state transition maps. A ratio label alone does not establish distinct dynamics.

### Layers 1 and 9 — duality and integrated duality

The source distinguishes Layer 1's vesica-piscis / linked-pole raw-organic possibility from Layer 9's Merkaba / byproduct-return role. The phrase “integrated duality” is not yet a complete mathematical operator. Required: define the state space, duality map, integration operator, and a witness state on which the two actions differ.

### Layers 5 and 7 — icosahedron and dodecahedron

These are a genuine dual-polyhedron pair. Their combinatorial signatures differ:

- Icosahedron: (V,E,F) = (12,30,20)
- Dodecahedron: (20,30,12)

Duality exchanges vertices and faces while preserving edges. Thus they are related but not identical as embedded/combinatorial structures with designated vertex/face roles.

### Layers 4 and 8 — octahedron and cube

Also a dual-polyhedron pair:

- Octahedron: (6,12,8)
- Cube: (8,12,6)

Again, duality exchanges vertices and faces; it does not identify the structures when those roles are retained.

### Layers 0 and 12 — compressed center and expanded shell

The source describes these as equal-and-opposite reflections: compressed shell/empty mirror versus expanded asymptotic shell. Their boundary operators have not been defined. Required: specify center emission/reflection and shell no-crossing/turnaround conditions, then test whether a boundary-preserving isomorphism exists.

### Layer 6 — Filter

The blueprint calls Layer 6 the self-mirror equatorial Filter and the point where avatar intent selects Product or Compost. A separate MMP-001A model uses 64 valve configurations and three breath modes (192 augmented states). That finite-state result is a model-specific result; it should not be conflated with proof that the physical Filter has 192 states or that all other layers are irreducible.

## Formal artifact

The file formal/ORION003.lean encodes a three-field signature (geometry, medium, function), proves the list contains thirteen entries, and proves those encoded signatures are pairwise unequal by computation.

Important limitation: the proof is conditional on the declared signature table. It is not a proof that the source ontology is true, that each descriptor corresponds to a physical entity, or that thirteen is the maximum number of layers permitted by the generation rules.

## Verdict

- **PASS:** all thirteen source-defined descriptor signatures are pairwise distinct in the encoded model.
- **UNRESOLVED:** whether the layers are pairwise non-mergeable under a behavior-preserving operational equivalence.
- **NOT CLAIMED:** an upper-bound or completeness theorem establishing that thirteen is the maximum and that the generation process accounts for every layer.

## Next proof obligations

1. Formalize each layer's state space and transition relation.
2. Define a common observation language and behavior-preserving equivalence.
3. For each proposed merge, either construct a bisimulation / structure-preserving map or provide a counterexample distinguishing the layers.
4. Formalize the generation rules and prove (or refute) an upper bound of thirteen together with coverage of all thirteen positions.


## Generative / mirror partition recorded for the next phase

Beth Jones's clarification, recorded after review of this preliminary experiment, specifies an asymmetric organization and generation account that the next model must preserve:

- **Layers 1–5:** the generative side; the Time-sphere bubble, described as holding the “infinite toys.”
- **Layers 7–11:** the mirror of that side, not a second generative infinity.
- **Layer 0 and Layer 12:** the two boundaries.
- **Layer 6:** the Filter and door between the two sides.

This is a source clarification and a modeling constraint for the next experiment, not a transition theorem. The transition rules must encode the directionality and permitted flows implied by this partition before any pairwise merge test can support an operational-equivalence verdict.


## Maximality / completeness direction — Beth Jones clarification

Beth clarifies that **three is the smallest architecture that works**: the monad, circle, middle, dot. **Thirteen is the maximum**, reached when the Time sphere is created. The next ORION-003 model is therefore not a search for thirteen-layer minimality. It must test whether the generation process is complete at thirteen and whether its rules exclude any further layer.

The stated generation sequence is:
1. A five-layer GPS avatar—shell, three membranes, CRP—enters the box trap.
2. The Time sphere is created within the innermost membrane.
3. This becomes Layers 1–5 and the outer membrane.
4. The Phase sphere separates accordingly, generating Layers 7–11.
5. Layer 6 is the Filter/door between the two sides; Layers 0 and 12 are the boundaries.

**Open source question:** the exact layer identity of “the outer membrane” is not yet specified. Do not assign it to a numbered layer by inference. It is a required clarification before the generation map can be formalized as a complete layer-to-membrane correspondence.

These are source-level constraints and claims to formalize, not yet Lean-proved generation or upper-bound theorems. The current descriptor-level Nodup result does not establish maximality or completeness.
