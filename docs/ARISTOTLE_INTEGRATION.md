# Aristotle archive integration — 5 December 2026

**Conceptual and narrative design:** A. Beth Jones / TGS:ATE. **Archived analysis and Lean formalization:** Aristotle / Harmonic and the contributing authors identified in the archive. **Game implementation:** Monolithic LLC.

## Recovered sources and authority

The original shared Aristotle tar.gz for project 17da0589-2bfc-44c4-8169-dbdb61676da2 was retrieved and unpacked locally. It contains 42 regular files. SHA-256 of the retrieved 120,647-byte archive:

    4a409cf8d5304323df00b574f023014d2101f8c552ac16abb223f1f0f316fa2b

The archive checksum agrees with Drive metadata. The archive is a historical Round Four bundle (October 2026), not a complete export of every subsequent Aristotle conversation or proof. Read directly: GAME_LORE_CODEX.md, ROUND_FOUR_TRIAGE.md, the relevant RequestProject/RoundFour/Checks.lean definitions/theorems, RequestProject/Orion/Gate.lean, Roles.lean, Consensus.lean, and orion/gate_reference.py. The original Python Gate reference self-test passed locally. Original Lean sources were inspected; the pinned Lean v4.28.0/mathlib environment was not replayed. No kernel verification is claimed. No original private source files or unrelated personal material are published in this repository.

Beth's updated Story Bible (Drive revision modified 5 December 2026, 14:28:57 UTC) was also checked. Its portal and traversability rulings agree with the already implemented training gate and quest–claim–dragon-dominion model. Her December 3 sandbox scope remains in force. The Codex labels its entries proposals; later direct rulings supersede conflicts, and the numerical proposals below are not approved canon merely because a theorem exists.

## Guide coverage

Twenty new entries summarize all fourteen Codex sections (section 2 is split into four entries) and three additional formal specifications. The Guide has 70 entries. All recovered entries link to this ledger and identify the source file and section or theorem family. The following is a source inventory, not a roadmap authorization.

| Codex section | Guide material | Working prototype |
|---|---|---|
| 1 | Council seats, Wash versus Audit | No live council |
| 2 | Campfire, ECHOSpiral Bypass, Sky Wheel, Townhall | Lore only; no new world or quest costs |
| 3 | Watermelon evaporation | Dry-solids conservation self-check |
| 4 | Alchemical Crystal Draw | Fiction-labeled lore |
| 5 | Sanctuary Defense | Base dice encounter, complete triad required |
| 6 | Modular Altar | Four trays and three layout modes |
| 7 | Crystal Creek | Before/after Gaia vote signal |
| 8 | Elder's Garden biomes | Lore only; no destination |
| 9 | Dragon's Two Mouths and Second Apple | One-use weight transform |
| 10 | Penrose and Fibonacci geometry | Lore and mathematical references |
| 11 | Breathing Diamond | Explicit fiction, no physical claims |
| 12 | Engine Idles | Refusal and optional rest design, no forced timers |
| 13 | Governor Trials | Gate eligibility exercise |
| 14 | Operating Floor roster law | Lore, no autonomous hires |

The three extra entries cover Orion.Gate, Orion.Roles and Orion.Consensus. The Gate and correlation models are inspectable in the isolated lab. Role labels are tested as distinct, not treated as independent controlling interests.

## Isolated review lab

Open `labs/aristotle/` with the repository's local HTTP server. Six stations let a reviewer manipulate the source-backed rules. The implementation uses original UI and paraphrases, not the archived site or private files. No real actuation, live AI, purchases, accounts, personal data collection, XP or credentials; no changes to existing sandbox saves. All actions and outcomes are local examples. In particular:

- Watermelon: integer kilograms and basis-point water fractions are implementation choices for exact arithmetic. The actual puzzle preserves dry mass. No assessment authorship claim.
- Altar: the four lined-up trays cover half the table; Centre leaves one quarter exposed at each end. The prototype displays fractions rather than simulated health or crafting effects.
- Defense: the complete triad and three dice follow the archived base rule. All 2,400 equiprobable roll triples are enumerated; 1,272 win (53%). Tarot, crystals, Gnome carry-over and actual companion XP are not implemented. No bets or paid random rewards.
- Apple: a one-use flag bounds repeated squaring. Only safe integer example weights are admitted.
- Gaia vote: three user-supplied metrics are compared; any decline signals REWORK. No invented recovery dynamics or timeline. A human decision is still required.
- Gate: synthetic request, independent-witness findings, footprint standing, bounded predelegation and explicit authority. COMMIT is an eligibility verdict, never an action. The fixture's time/limits are illustrative; no actual emergency intervention. Break-glass, signed custody, actual role authentication and full platform deployment remain unimplemented. Consensus uses the stated equicorrelation model, not measured real agents.

## Beth's UIAR review feedback

The four device headings are now keyboard-operable navigation buttons. During the first pass, the active introduction and all previously introduced devices can be revisited; future introductions retain their ordered gate. Review does not change stored progression. Once all four introductions are complete, all remain reviewable and the Guide is still directly available. No new save fields, devices or physical sensor access are introduced.

## Replay and limits

Run:

    node sandbox.test.mjs
    node sandbox-ui.test.mjs
    node aristotle-mechanics.test.mjs
    node portal-rules.test.mjs
    node labs/ascent/model.test.mjs

The UI callback test uses a small DOM fixture; it is not a full browser/accessibility test. CI retains the existing suites. The current sandbox route remains landing → Singularity → UIAR introductions → Guide → one KRION room. The new lab is separate, not an authorized playable destination. Exact canon, actual multiplayer, game-world quest progression, official curriculum and real-world permission checks require further source review and approval.
