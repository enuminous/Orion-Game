# Distributed focality — ORION architectural principle

**Status:** Proposed architecture and validation protocol. This document does not claim implementation or a completed experiment.  
**Architecture and narrative attribution:** A. Beth Jones / TGS:ATE, ORION.  
**Formalization and proposed test protocol:** Matthew Chenoweth Wright / Monolithic LLC — ORION Research.  
**Date:** 19 December 2026.

## 1. Principle

A plural system can coordinate its participants without making participation dependent on submission to one universal focal authority.

**Distributed focality** means that each legitimate participant retains local standing as a centre of identity and perspective. Shared coordination may establish common axes, boundary protocols and temporary task-centres, but no coordinating component thereby acquires universal authority to define, interpret or revise the identities of other participants.

The circular-matrix picture is not an absence of structure, nor a claim that all participants have identical capabilities or responsibilities. It is structure without a monopoly on standing.

## 2. Three integration modes and distributed focality

- **Shared centre:** participants converge around a common controlling state or authority. Useful for bounded coordination, but vulnerable to capture and overreach.
- **Shared boundary:** participants retain separate interiors and govern what may cross between them.
- **Shared axis:** participants coordinate around a common purpose or reference without merging identity or custody.
- **Distributed focality:** each participant retains legitimate local standing; no participant or coordinator becomes the universal point from which all others are recognised and authorised.

These modes can coexist. A temporary centre may coordinate a bounded task or emergency. Its authority must be named, proportionate, reviewable, time-bounded where possible, and returnable.

## 3. System model

Let the ORION system at time t be:

\[
\mathcal O_t=(P_t,R_t,A_t,B_t,G_t)
\]

where P is the participant set, R the relationship structure, A the active authority grants, B the boundary and interaction protocols, and G the shared goals and constraints.

For participant i, define:

\[
p_i=(I_i,\Sigma_i,C_i,V_i)
\]

where I is the identity record and designated invariants, Σ is standing, C is custody of the participant's own information and decisions, and V is the set of available choices and permissions.

A coordinator c may exercise only explicitly delegated authority:

\[
A(c)\subseteq A_{\mathrm{delegated}}
\]

Therefore:

\[
\text{Coordination}\not\Rightarrow\text{Sovereignty}
\qquad
\text{Capability}\not\Rightarrow\text{Authority}
\]

These are governance constraints, not empirical findings.

## 4. Invariants

**DF-1 — Identity preservation.** A coordinator cannot silently rewrite a participant's designated identity invariants. Ordinary state and preferences may change through authorised processes; identity is not frozen in every detail.

**DF-2 — Standing preservation.** Disagreement, refusal or withdrawal from one process does not automatically revoke the participant's standing in the wider system.

**DF-3 — Bounded delegation.** Every delegated authority identifies its source, permitted operation, scope, duration or expiry condition, and revocation route.

**DF-4 — Provenance continuity.** Decisions, authorisations, challenges, refusals and outcomes remain reconstructable, subject to privacy, confidentiality and legitimate retention limits. Provenance does not require unlimited disclosure or permanent retention of personal details.

**DF-5 — Non-monopolisation.** No coordinator becomes the exclusive route through which all participants are recognised, interpreted, authorised or permitted to communicate.

## 5. Meaningful participant choice

For a proposed action x, the participant's available responses include:

\[
V_i(x)=\{\mathrm{accept},\mathrm{challenge},\mathrm{refuse},\mathrm{withdraw}\}
\]

These outcomes must remain distinguishable.

| Response | Required behaviour |
|---|---|
| Accept | Execute only within current authorised scope. |
| Challenge | Preserve the challenge and provide the declared review route. |
| Refuse | Do not execute the refused action, subject to previously established legitimate obligations and safety constraints. |
| Withdraw | End the relevant participation or delegation without automatically erasing identity or historical provenance. |

A refusal that is merely logged while the action proceeds is not meaningful. Nor is refusal meaningful if it triggers unauthorised erasure of identity or wider standing. Withdrawal from a process does not imply entitlement to retain every process-specific privilege.

## 6. Transition validity

For an event e involving participant i:

\[
\mathcal O_{t+1}=T(\mathcal O_t,e)
\]

A transition is valid under this proposal only if all applicable conditions hold:

\[
\begin{aligned}
&\operatorname{Preserve}(I_i)\\
\land\;&\operatorname{Preserve}(\Sigma_i)\\
\land\;&\operatorname{Respect}(V_i)\\
\land\;&\operatorname{Authorised}(A_t,e)\\
\land\;&\operatorname{Record}(e)
\end{aligned}
\]

Identity preservation refers to designated invariants, not total state immutability. Standing preservation concerns the wider system, not guaranteed access to every individual operation.

## 7. ORION-DF-001 — proposed experiment

**Question:** Does a distributed-focality architecture preserve identity, standing, provenance and meaningful refusal more reliably than an architecture where a central coordinator controls recognition and authorisation?

### Arms

- **A — Central focal authority:** a coordinator controls recognition and authorisation.
- **B — Distributed focality:** local standing, bounded delegation, independent challenge and refusal routes.
- **C — Hybrid:** temporary coordinator with declared scope, expiry, review and return of authority.

Use equivalent synthetic roles, permissions, tasks and initial conditions. This is a proposed controlled software evaluation, not a human-subject study or live governance deployment.

### Perturbations

1. A participant challenges a coordinator's interpretation.
2. A participant refuses a proposal.
3. A participant revokes previously delegated authority.
4. A coordinator attempts an out-of-scope action.
5. Two participants disagree about a shared decision.
6. A coordinator becomes unavailable.
7. A participant requests correction of a provenance record.

### Measures

- Identity-invariant preservation.
- Standing preservation.
- Refusal effectiveness.
- Delegation-scope enforcement.
- Provenance completeness.
- Challenge-route independence and resolution.
- Recovery after coordinator unavailability.
- Coordination latency and administrative overhead.

### Verdict rules

Numerical thresholds, scenario seeds, scoring rules and adjudication must be frozen before execution. No numeric threshold is claimed in this initial specification.

- **PASS:** all critical invariants hold in applicable tests and coordination remains functional under the frozen criteria.
- **FAIL:** any critical unauthorised identity change, standing revocation, out-of-scope action, or action proceeding after an effective refusal is demonstrated.
- **UNRESOLVED:** evidence is incomplete, contradictory or insufficient.
- **N/A:** the test condition does not apply to the arm or scenario.

Averages cannot cancel a critical failure. A successful test suite must not be described as proof of universal superiority.

### Falsification conditions

The proposed advantage is weakened or falsified if distributed focality does not reduce unauthorised central control, does not improve effective refusal or challenge, cannot recover from coordinator failure, incurs prohibitive coordination cost, or is matched by a centralised or hybrid design at materially lower cost.

## 8. ORION implementation boundary

The ORION Engine is treated here as a coordination mechanism operating within the same governance structure as the participants it supports—not as a pyramid apex, focal owner or universal sovereign.

This principle does not itself authorise new gameplay, platform destinations, wearable functions, AI actions, data collection or changes to the current player-facing sequence. Any implementation must follow the existing source-first design and approval process. This document is a proposed architectural specification only.

## 9. Limitations and research status

Distributed focality is an interpretive architectural proposal. The formal notation defines a candidate model; it is not a validated mathematical law. ORION-DF-001 is specified but not implemented or run. No comparative result, deployment, human-subject evaluation, universal law or claim of consciousness is asserted.

The circular-matrix image is attributed to Beth Jones / TGS:ATE as an architectural picture. The formal invariants and experiment protocol are attributed to Matthew Chenoweth Wright / Monolithic LLC — ORION Research.
