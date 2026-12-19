# ORION Memory Integration

**Status:** integration specification; no production backend or live cross-project synchronization is claimed.

## Purpose

Give ORION a provenance-aware, user-governed memory layer based on the shared [eNuminous Memory architecture](https://github.com/enuminous/Memory). Memory should preserve the conditions under which a conclusion, preference, lore entry, progression event, or design decision was recorded—not merely the latest summary of it.

This is a technical information architecture. It does not create new ORION canon, grant player authority, change progression, or supersede A. Beth Jones / TGS:ATE's documented design rulings.

## Architectural separation

Keep four domains distinct:

1. **Canonical source archive:** original source documents, rulings, story material, specifications, and their immutable identifiers.
2. **Derived memory index:** searchable summaries and relationships that always point back to source records.
3. **Player-local memory:** an individual's own settings, choices, progression, and locally generated records, subject to consent and deletion controls.
4. **Operational event log:** observable events such as a tutorial completed, a device reviewed, a gate evaluated, or a save written.

A derived memory index must never silently replace the canonical source archive. Player-local records must not become global lore or be exposed to other players by default.

## Memory record types

| Type | Examples | Boundary |
|---|---|---|
| Canonical source | Beth ruling, Story Bible, UIAR specification | Preserve source identity, version, author/authority as stated, and retrieval date |
| Lore assertion | Recovered encyclopedia entry, attributed theological lore | Mark attribution and source completeness; recovered index is not the complete canon |
| Design decision | Authorized route, gate rule, superseded mechanic | Record authority, effective scope, date, and supersession link |
| Player event | Introduction reviewed, practice attempted, local progression | Player-scoped; do not imply real-world mastery or credentialing |
| Player preference | Accessibility choice, UI setting, chosen route | Consent-based, editable, exportable, and deletable |
| System observation | Save event, local validation, test result | Record software version and exact observable event |
| Derived summary | Guide synopsis, session recap | Link to all sources and events used; label as derived |

## SAM-compatible epistemic states

Use the shared states without changing their meaning:

- `SEALED`: preserved record whose content is not to be silently altered.
- `UNRESOLVED`: evidence or interpretation is incomplete or conflicting.
- `HYPOTHETICAL`: proposal or possibility, not established fact.
- `ASSERTED`: recorded claim with attribution, not independently verified.
- `VERIFIED`: verified only within a stated method, scope, and evidence boundary.
- `CONTRADICTED`: material evidence conflicts with the assertion.
- `SUPERSEDED`: replaced for a specified scope by a later authorized record.
- `REVOKED`: withdrawn by an authorized process.

A current Beth ruling can supersede an older design record within its stated scope. Do not infer that a newer player observation, generated summary, or code commit has authority to supersede canon.

## ORION event and memory lifecycle

1. Capture the source or event with stable identifier, timestamp, actor/process, scope, and source hash where appropriate.
2. Validate authority before treating a design statement as a canonical ruling.
3. Store the original record separately from derived summaries.
4. Attach provenance and an epistemic state to every assertion.
5. Retrieve with source, scope, attribution, and known limitations visible.
6. Record which memories informed an output or decision, using observable retrieval/use traces.
7. Preserve correction, supersession, revocation, and deletion events without silently rewriting history.

Do not record hidden chain-of-thought. The system can record observable inputs, retrieved records, software actions, and outputs; it cannot claim access to private model computations.

## Existing ORION constraints to preserve

- Keep the approved introductory sandbox sequence unchanged: landing page → Singularity Room → UIAR introduction → Orion's Guide to the Galaxy → one KRION tutorial room.
- Keep the separate connected platform and sandbox save storage separate.
- Do not turn Elder's Garden, Ascent, Chronicles, portals, or other future destinations into new playable routes through memory integration.
- Preserve the documented distinction between recovered lore, attributed theological lore, proposals, and current rulings.
- UIAR remains optional and removable assistive technology as currently documented; memory must not make it compulsory.
- No sensors, biometrics, accounts, or cross-player personal-data sharing are introduced by this specification.
- Memory must not silently change gameplay progression, award mastery, or grant authority.

## Player agency, privacy, and safety

- Player-local memory is private by default.
- Provide inspect, correct, export, and delete operations before any cross-session persistence is enabled.
- Store the minimum necessary information; avoid collecting sensitive real-world details.
- Do not infer consent from participation, silence, a completed quest, or use of UIAR.
- Separate game-state persistence from personal autobiographical memory.
- No memory record is a real-world credential, educational accreditation, identity proof, or safety guarantee.

## Integration with the existing web prototype

The current ORION project has browser-local save storage and separate sandbox/platform state. A future adapter should:

- use namespaced, versioned record identifiers;
- preserve existing save keys and schemas;
- write memory records only through explicit, tested events;
- keep derived memory in a separate store from progression state;
- provide migration tests and rollback;
- avoid network transmission unless separately authorized and documented.

This document does not claim those adapters are implemented.

## Test plan

- Source attribution and authority tests for canonical rulings.
- Tests that generated summaries retain source links and state labels.
- Tests that superseded rules remain visible as history but are not applied in the wrong scope.
- Tests that player-local records cannot leak into another player's view.
- Export, correction, deletion, and schema migration tests.
- Regression tests proving the authorized sandbox route, progression, and existing save keys are unchanged.
- Tests confirming memory retrieval alone never advances progression or awards mastery.

## Related projects

- [Shared Memory architecture and interactive lab](https://github.com/enuminous/Memory)
- [ORION Global Project](https://github.com/enuminous/Orion-Game)
- [EFMW Memory Integration](https://github.com/enuminous/EFMW/blob/main/docs/MEMORY_INTEGRATION.md)

**Current disposition:** design specification only. No live database, cross-project sync, new canon, or changed game behavior is claimed.
