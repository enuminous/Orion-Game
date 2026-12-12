# NN-003 Operationalization and Independent Review Plan

**Status:** candidate design specification; NOT preregistered, NOT independently reviewed, NOT experimentally run.

## Purpose

Convert NN-003 from a general cross-scale analogy into two domain-native measurement plans. The goal is to test whether a common mathematical response form is useful, not to assert a common physical mechanism.

## Nuclear-side candidate: dipole response of a specified nucleus

### Established measurement framework

Nuclear linear-response theory studies the change in an observable under a weak, specified external perturbation. For electromagnetic dipole excitation, a photon probe couples to the nuclear dipole operator; measured photoabsorption strength is related to the nuclear response function. Nuclear resonance fluorescence is a well-established method for particle-bound excited states, while particle-unbound excitation may decay through particle-emission channels. These are different regimes and must not be conflated.

### Candidate operational variables

- System: one isotope and one explicitly specified ground-state / excitation regime, selected by a nuclear experimentalist.
- Perturbation: weak electromagnetic dipole probe with calibrated energy and flux; use a range of probe energies within the valid regime.
- Observable: photoabsorption / dipole strength function, with uncertainty and channel definitions.
- Characteristic scale: a physically justified resonance or separation-energy scale, fixed from independent data or theory before fitting.
- Response: normalized strength as a function of normalized excitation energy; where applicable, separately report branching / decay-channel probabilities.
- Stability concept: do not label a nucleus “stable” merely because it has a bound state. Define the exact state-retention or decay-channel outcome. If no experimentally meaningful perturbation-survival endpoint is available, use the response function itself and abandon the binary-retention language for this domain.

### Nuclear-side caveats

A weak-probe linear-response measurement is not a general stress test. It measures susceptibility / excitation strength in a defined regime. It does not automatically measure robustness, resilience, or recovery. A proposed NN-003 comparison must therefore say whether it compares response functions (susceptibility) or survival/recovery probabilities; it cannot quietly switch between them.

## Neural-side candidate: auditory sensory gating and recovery

### Established measurement framework

Auditory sensory gating can be assessed by presenting repeated stimuli and measuring attenuation of the response to the second stimulus. Published protocols commonly use paired stimuli and vary the interstimulus interval; gating is found across multiple structures and is influenced by organismal state. Neuronal excitability resilience is also studied as feedback/homeostatic regulation across timescales.

### Candidate operational variables

- System: one specified auditory pathway/circuit and species/population, selected by a neuroscience team.
- Perturbation: controlled paired auditory stimuli, with prespecified stimulus intensity and interstimulus intervals (ISIs); optionally a separate controlled task-load manipulation.
- Observable: evoked response to stimulus 1 and stimulus 2, with the S2/S1 ratio and absolute amplitudes reported separately.
- Characteristic time: ISI and recovery interval, selected from the literature and pilot data independent of the confirmatory sample.
- Response: gating ratio and recovery curve as functions of normalized ISI / perturbation dose.
- Stability concept: retention of a prespecified response property or return toward baseline, not preservation of personal identity or memory.

### Neural-side caveats

Sensory gating is not a universal “consciousness filter.” It is a family of circuit- and state-dependent phenomena. S2/S1 ratios can be distorted by changes in S1, arousal, medication, attention, hearing, habituation, and recording quality. Analyze absolute S1 and S2 values, not only their ratio.

## Critical comparability decision

The nuclear candidate naturally yields a spectral susceptibility / strength function. The neural candidate naturally yields stimulus-response attenuation and recovery. These are both response measurements, but they are not automatically the same observable.

Before any pooled or cross-domain fit, independent reviewers must decide whether a common dimensionless response family is mathematically defensible. If not, NN-003 must be narrowed to a formal comparison of response-curve shape with a deliberately modest interpretation, or abandoned. Do not force a common scalar called “resilience” across incommensurate endpoints.

## Required independent review

### Nuclear reviewer must answer

1. Which isotope and nuclear state provide a clean, experimentally accessible test?
2. Is the proposed weak-probe dipole response the right observable, or is a true perturbation/recovery protocol feasible?
3. What energy and intensity scales are physically justified?
4. Which channels, uncertainties, and selection effects must be included?
5. What result would count as evidence against the proposed response-family analogy?

### Neuroscience reviewer must answer

1. Which auditory circuit, preparation, and population provide the cleanest test?
2. Which paired-stimulus / ISI paradigm is appropriate?
3. Which EEG, LFP, single-unit, or imaging endpoint is reliable for the chosen preparation?
4. How should state, hearing, attention, habituation, and medication be controlled?
5. What response-family comparison would be meaningful rather than generic curve fitting?

### Independent statistical reviewer must answer

1. Are the two response functions identifiable with the proposed normalization?
2. What null model represents generic, unrelated dose-response behavior?
3. What equivalence / predictive criterion and held-out validation are appropriate?
4. What sample sizes and uncertainty model are needed?
5. Is the comparison informative, or does normalization make it unfalsifiably flexible?

## Literature anchors for reviewer orientation

- Nuclear response: *The finite amplitude method for nuclear collective motion* (2026), which formulates nuclear linear response to an external perturbation and relates response functions to observables. https://doi.org/10.1140/epja/s10050-026-01862-z
- Nuclear electromagnetic response and uncertainty: https://www.frontiersin.org/journals/physics/articles/10.3389/fphy.2022.1066035/full
- Neuronal excitability resilience across timescales: Marom & Marder, *Nature Reviews Neuroscience* (2023). https://www.nature.com/articles/s41583-023-00730-9
- Auditory sensory gating and circuit dependence: https://pmc.ncbi.nlm.nih.gov/articles/PMC6734044/
- Translational sensory gating review: https://pmc.ncbi.nlm.nih.gov/articles/PMC4127047/

## Decision gate

NN-003 remains **UNRESOLVED / DESIGN STAGE** until (a) a nuclear specialist signs off on a domain-native endpoint, (b) a neuroscience specialist signs off on a domain-native endpoint, and (c) an independent statistician confirms that the cross-domain comparison is identifiable and falsifiable.

No expert has reviewed or endorsed this specification. No outreach has been sent. The references are literature anchors, not endorsements.
