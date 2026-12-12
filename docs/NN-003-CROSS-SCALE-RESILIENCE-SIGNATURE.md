# NN-003: Cross-Scale Resilience Signature (Neutron–Neuron Bridge)

**Status:** HYPOTHESIS / protocol proposal. Not an empirical result.  
**Scope:** A test of a shared systems-level response form, not a claim that neutrons and neurons are physically equivalent.

## 1. Question

Do a nuclear system and a neural system exhibit a common, measurable response to perturbation when each system is described using its own operationally defined stability condition and characteristic scales?

The candidate commonality is **resilience under perturbation**.

## 2. Operational definition

For domain d, specify before data collection: a system and baseline state; a stability predicate I_d; a perturbation family P_d(u); a characteristic perturbation scale s_d > 0; a characteristic relaxation/observation time t_d > 0; and a retention outcome assessed at normalized time tau = t/t_d.

Let u = Delta/s_d be dimensionless perturbation dose. Define:

R_d(u,tau) = Pr[I_d is retained at tau | P_d(u)].

The resilience signature is the preregistered response surface R_d(u,tau), not a post-hoc analogy between selected measurements.

A scalar summary (such as area under a specified portion of the response curve) may be reported only as a secondary endpoint. The primary comparison should retain the response curve and uncertainty.

## 3. Domain-specific operationalizations

### Nuclear domain

A nuclear-physics team must select one well-defined isotope/state and one perturbation family. Candidate outcomes include retention of a specified bound nuclear state or a specified survival/decay outcome under controlled excitation. The characteristic scale must be physically justified (for example, a relevant excitation or separation-energy scale), and the observation window must respect the nuclear process being studied.

Do not treat a free neutron, a bound neutron, and an arbitrary nucleus as interchangeable systems. Do not define stability as simply having a neutron.

### Neural domain

A neuroscience team must select a specified circuit, task, and functional criterion. Candidate perturbations include controlled sensory-load or task-demand changes. Retention could be defined by a preregistered performance and/or circuit-dynamics criterion, with recovery assessed over a justified time scale.

Do not equate a single neuron with memory, identity, or the whole brain. Control for arousal, learning, fatigue, motion, medication, and task difficulty where relevant.

## 4. Hypotheses

- **H0 (no shared response law):** after domain-specific normalization, the nuclear and neural response surfaces are not adequately described by a common prespecified functional family.
- **H1 (shared response form):** after normalization, both domains are adequately described by the same prespecified response family, with domain-specific parameters and uncertainty.

A shared curve family would support only a limited mathematical analogy. It would not establish a shared mechanism, ontology, causal substrate, or literal neutron–neuron correspondence.

## 5. Falsification and decision rules

Before collecting data, register: the stability predicates and perturbation families; normalization scales and how they are estimated; response family and fitting procedure; primary comparison statistic; equivalence/goodness-of-fit margin; sample sizes, uncertainty method, exclusion rules, and stopping rules.

- **PASS (limited):** both domains meet prespecified data-quality criteria and the shared response family meets the registered fit/equivalence criterion.
- **FAIL:** adequately powered, valid measurements reject the shared response family beyond the registered tolerance.
- **UNRESOLVED:** scales, endpoints, data quality, power, or model identifiability are insufficient to decide.

A failed shared-family test does not imply that either domain lacks resilience. It rejects this proposed cross-domain formal analogy under the chosen operationalizations.

## 6. Main risks

- **Normalization arbitrariness:** choosing scales after seeing results can manufacture apparent similarity.
- **Endpoint mismatch:** nuclear state retention and neural task performance are not the same kind of event.
- **Time-scale mismatch:** normalization cannot guarantee that different processes become mechanistically comparable.
- **Model flexibility:** an overly flexible response family can fit almost anything.
- **Selection effects:** selecting only favorable isotopes, circuits, perturbations, or time windows invalidates the comparison.
- **Triviality:** many systems show dose-response curves. A shared curve alone may be generic rather than distinctive.

Mitigations: preregistration, independent domain teams, fixed candidate model families, held-out validation, uncertainty reporting, and explicit comparison against generic null models.

## 7. What this does and does not establish

This proposal makes the bridge testable in a narrow sense: it asks whether two separately defined systems share a normalized resilience signature. It does **not** establish that neutrons are cognitive gatekeepers, that neurons are universal boundaries of consciousness, or that nuclear and neural stability have the same cause.

The original structural-gatekeeper analogy remains a TGS interpretation until independently supported. The empirical status of NN-003 is **UNTESTED**.

## 8. Next required work

1. Obtain a nuclear collaborator's specification of an experimentally meaningful perturbation and stability endpoint.
2. Obtain a neuroscience collaborator's circuit/task specification and validated functional endpoint.
3. Have an independent statistician review identifiability, normalization, and power.
4. Freeze the protocol before acquiring or selecting data.
5. Only then implement a computational model and any Lean-level theorem about the abstract response-family comparison.

## 9. Relationship to the formal model

The existing formal/NeutronNeuronBridge.lean defines an abstract BoundedSystem and a gatekeeper predicate. NN-003 is a proposed empirical layer above that vocabulary. No theorem in the existing Lean file proves H1, a shared response law, or a physical/neural correspondence. Kernel compilation and empirical validation remain outstanding.
