# Connected worlds — implementation and canon boundaries

Source design: A. Beth Jones / TGS:ATE / ORION, *The Orion Chronicles Story Bible*, 2 December 2026, sections 2, 3a–3e and 4; [revised starter sandbox design](https://drive.google.com/file/d/11WnS0eoztrYxrnJr0LKnFEYeQrQqBzpt/view); [Aristotle proposition catalogue](https://aristotle.harmonic.fun/projects/17da0589-2bfc-44c4-8169-dbdb61676da2?view=code). Candidate implementation by Monolithic LLC. No novel storyline altered; the separate novel quartet and held Matthew/Millie proposal remain separate.

| Expansion | Local implemented slice | Deferred |
|---|---|---|
| Garden | Existing cultivation and portals plus optional simulated capstone unanimity | actual swarm consent, raids |
| Playground | 5x5 movement arena, 3 element trials, tile schematic editor | networking, 3D physics, public guilds |
| Ascent | 8 classroom lessons, repeat practice, 3-node forge, Hidden Key Codex | curriculum accreditation, full custom ability language |
| Chronicles | Port Sable, permanent species identity, Crystal Creek 6 buildings with health and 4/5 simulated council review, 3 Poly species with scripted ascension, market | persistent MMO server, full species/art assets, real creator royalties, shared world |
| Sky Wheel | 120 regular 600-cell unit vertices, nearest-edge adjacency, 12 neighbors each, 720 edges, shortest-path hint, quest route to sun | complete 4D rendering, physical interpretation |
| Dragon | all 64 gold-locked character orbs + earned quest access + sun + permanent species; cosmetic skins, element lessons, 144 candidate progression slots | full roster, Phoenix distinction, final dragon balancing, authentic 144-port mechanics |
| Gate | 13 sequential evidence/question trials, answer after 4 failures, safe escape | multiplayer gauntlet, all canonical level mechanics |
| UIAR | three simulated port types, safe-location toggle, unanimity recording predicate | real devices, biometrics, actual recording, authentication |

All new puzzle, reward, cost, ecology, body/archetype, species list, role, progression threshold, code, 144-slot and trial implementation choices are provisional. The 144-slot model is a new gameplay approximation rather than a replay of the archived gold-locked-orb porting proof. The 120-node skybox, 64-node character matrix and 144-node dragon progression remain separate. The simulated council and swarm are controlled test fixtures, never actual independent approval. The market has only local fictional credits, not real transactions or gambling. No physical, therapeutic, biometric or AI-consciousness claims. No actual personal recording. Player-controlled local files are not an authoritative online ledger. No new third-party code or assets. Production multiplayer needs authenticated server-owned state, moderation, privacy controls, independent security testing and infrastructure. No hardware integration is authorized by this code.

Tests: `node test.mjs`, `node garden.test.mjs`, `node rules.test.mjs`, `node worlds.test.mjs`. Browser acceptance and original Aristotle Lean proof replay remain separate. A test fixture directly supplies fully locked matrices only to test the downstream gates; it is not a gameplay shortcut.

## Multiplayer foundation (development)

`server.mjs` and `local-room.mjs` provide a real loopback HTTP room with isolated, server-owned temporary profiles, explicit membership, sequential actions, consent revocation on membership changes, and a local roster UI. No recording, chat, cloud persistence, cross-device accounts, combat synchronization or production MMO is implemented. This is a constrained dev-only starting point, not a public authentication/security system. The server tests use two independent sessions against actual HTTP endpoints; no hosted services are provisioned.
