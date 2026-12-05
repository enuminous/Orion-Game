import {freshPractice,restorePractice,practiceAction,begin as beginPractice} from "./krion-practice.mjs";
function createSandbox(){
 const version=1;
 const devices=[
 {id:"watch",name:"Watch",description:"The wristband and pocket Universal Stone are two forms of the same connection hub. The hub routes the 64-node map and wearable connections, including route, heading and distance. No vitals or hardware data are collected here.",demo:"Preview room map"},
 {id:"earpiece",name:"Earpiece",description:"Audio, translation through the Poly and the deeper-immersion toggle. This lesson uses text, not live audio.",demo:"Preview translation"},
 {id:"glasses",name:"Glasses or lenses",description:"Visual output through glasses or contact lenses. Choose a simulated safe location before enabling the deeper overlay.",demo:"Preview visual overlay"},
 {id:"pod",name:"Poly pod",description:"POLY is the Path of the Living Ylem, a program rather than a species. Each pod is the biosphere of its creature, with its own gifts. A linguistic companion can translate; other creatures have different gifts. The kit remains optional and removable.",demo:"Preview pod"}
 ];
 // Device navigation is a review affordance, never a progression grant.
 const canReviewDevice=(s,i)=>s.page==="singularity"&&!s.paused&&Number.isInteger(i)&&i>=0&&i<devices.length&&i<=s.uiar;
 const displayedDevice=(s,requested)=>canReviewDevice(s,requested)?requested:Math.min(s.uiar,devices.length-1);
 const platforms=[
  [
    "The Ascent",
    "A planned independent education hub from preschool through master's-level study, trades and technical training. Ascent lessons, optional game-world educational quests and real-world hands-on alternatives converge on one verification process. The school and the game remain independently accessible. Montessori-inspired mastery, student-owned portfolios and accredited credentials are design goals. Zero AI Automation means AI may tutor but must not complete assessed work; human execution still needs independent verification. Learning never grants deployment authority."
  ],
  [
    "The Orion Chronicles",
    "The planned MMO and experiential game-world layer. It is independently playable in the future; educational participation is optional. Approved educational access quests may contribute evidence to the separate Ascent school when built."
  ],
  [
    "ORION's Gate",
    "The global community projects platform for moving theory toward verified real-world deployment. Submissions are intended to pass the 13-Level Gauntlet, with epistemic tags and adversarial audits; humans retain the final deployment decision."
  ],
  [
    "The Playground",
    "The public-facing social and creative community front door, distinct from the formal project record and the MMO."
  ],
  [
    "Elder's Garden",
    "The capstone home and global community ancestral tree: wisdom archives, family archives and lineages, public profiles and life-bubbles, celebrations and graduations, and active tutorials/onboarding. It belongs to opening ceremonies and real game tutorials, outside this sandbox."
  ]
];
 const links={"krion":"https://github.com/enuminous/Orion-Game/blob/main/docs/KRION_PRACTICE.md","archive":"https://github.com/enuminous/Orion-Game/blob/main/docs/ARISTOTLE_INTEGRATION.md","ruling5dec":"https://github.com/enuminous/Orion-Game/blob/main/docs/PORTAL_RULINGS.md","ascent":"https://github.com/enuminous/Orion-Game/blob/main/docs/ASCENT_DESIGN.md","global":"https://www.tgsate.com/orion-global-project","starter":"https://drive.google.com/file/d/11WnS0eoztrYxrnJr0LKnFEYeQrQqBzpt/view","aristotle":"https://aristotle.harmonic.fun/projects/17da0589-2bfc-44c4-8169-dbdb61676da2?view=code","blueprint":"https://tri-sphere-text.abethjones.workers.dev/"};
 const sourceNames={"krion":"5 December KRION tutorial ruling and practice tuning","archive":"Aristotle archive recovery · source and scope ledger","ruling5dec":"Beth’s portal, UIAR and lore ruling, 5 Dec 2026","ascent":"The Ascent design integration (Beth’s supplied brief, 4 Dec 2026)","global":"ORION Global Project page","starter":"Starter Sandbox Design, 2 Dec 2026","aristotle":"Aristotle public theorem catalogue","blueprint":"Universal Tri-Sphere Blueprint"};
 const guide=[
  ["Council seats — Wash and Audit","Prism structures a plan, Blade checks consistency, Matriarch listens, Compass separates claim types, and Auditor may call a Hard Stop. A Wash pass refines sequentially; an Audit pass requires separately obtained judgments. The human Catalyst retains the final decision.","archive","Governance","Archive proposal"],
  ["Campfire — sanctuary","The recovered proposal offers a neutral refuge from conflict, with no PvP and optional rest. A temporary campfire is a proposed Keeper ability. No canonical meter drift or timer is activated here.","archive","Lore","Archive proposal"],
  ["ECHOSpiral Bypass","The Anchor is a fictional griefer whose chaos is fed by direct confrontation. The proposed quest teaches building a three-tier detour instead of reproducing the conflict. Exact quest costs and rewards remain unapproved.","archive","Lore","Archive proposal"],
  ["Sky Wheel — vantage","A proposed vantage point reveals the boundary of the player's own skybox and neighboring parks. It is an observation feature, not permission to travel through a landlocked system.","archive","Technology","Archive proposal"],
  ["Townhall — unknown bridge","A proposed guild vote considers the risks of opening a bridge to an unknown park. It is a civic decision with incomplete information, not a bypass of the later dragon-dominion travel rule.","archive","Governance","Archive proposal"],
  ["Watermelon Phase — evaporation","A 100 kg melon containing 99% water weighs 50 kg after drying to 98% water, because its 1 kg of dry mass is conserved. This is a genuine arithmetic puzzle, separate from the symbolic Watermelon Equation. Hints may assist learning; no automatic credential.","archive","Geometry","Archive proposal; mathematical example"],
  ["Alchemical Crystal Draw","A proposed daily in-world draw arranges fictional stones in outer, inner and pinnacle positions and suggests a quest from a journal. The effects are narrative game mechanics, not health or physical claims. No live draw rewards are implemented.","archive","Lore","Archive proposal"],
  ["Sanctuary Defense","The tabletop proposal combines a Driver, Passenger and Filter, a tier roll, threat level and action roll. Natural 20 wins, natural 1 fails, and the player can regroup without permanent loss. The base rules give 53% in an exhaustive fair-dice calculation.","archive","Lore","Archive proposal; finite arithmetic checked"],
  ["Modular Altar","Four trays laid in a row shift between Work, Display and Centre modes. Centre exposes a quarter of the table at each end, half of each zone. The geometry is distinct from unimplemented crafting bonuses.","archive","Technology","Archive proposal; geometry checked"],
  ["Crystal Creek — Gaia's vote","A sanctuary design compares soil, water and biodiversity before construction and after recovery. A decline requires reworking the proposal; the human guild still makes the decision. No real ecology is simulated.","archive","Governance","Archive proposal"],
  ["Elder's Garden — recovered biomes","The archived garden metaphor proposes Mycelial Gardens, Toroidal Storms, Ghostie Groves and Pyramid Nexuses. These are lore and future experiences, not playable destinations in the current sandbox. Beth's newer opening-ceremony ruling governs.","archive","Lore","Archive proposal; later scope governs"],
  ["Dragon's Two Mouths and Second Apple","The narrative alignment model names Open Spiral, Closed Serpent and Balance Point. A one-use Second Apple squares fictional weight once; repeated uses cannot square it again. This is a bounded game mechanic, not a physical or moral measurement.","archive","Lore","Archive proposal; one-use rule checked"],
  ["Penrose and Fibonacci geometry","The archive proposes 600-cell vertices for skybox geometry, fat/thin Penrose rhombi for floors, and Fibonacci substitution L→LS, S→L for paths. The current game distinguishes 120 skybox vertices, 64 character nodes and 144 morph progression. No floor generator is enabled here.","archive","Geometry","Archive proposal"],
  ["Breathing Diamond","A fictional crafting material inspired by a laboratory draft, described as charging when flexed. It is lore, not evidence of liquid diamond, a real power source or a validated material technology.","archive","Lore","Archive proposal — fiction"],
  ["The Engine Idles","The proposed lockout mechanic offers a rest option when a player is overwhelmed. The helper may refuse and offer another route, but must not rewrite the player's words or force a decision. No distress detection or forced timer is implemented.","archive","Governance","Archive proposal"],
  ["Governor Trials","A narrative trial contrasts a rogue Driver's commands with an Engine that refuses to exceed its authority. The lesson is capability does not confer authority; a story is not a safety certificate.","archive","Governance","Archive proposal"],
  ["Operating Floor — roster law","The proposed guild management floor assigns one job per NPC. New hires need explicit human confirmation, and missing evidence is marked unknown instead of invented. No live agents, hiring or external work are triggered.","archive","Governance","Archive proposal"],
  ["ORION execution gate — witnesses","An archived formal model requires plight evidence, an attested map, known residue, standing over the footprint, and explicit or predelegated bounded authority. A synthetic reference lab checks eligibility only, with no real action.","archive","Governance","Recovered formal specification"],
  ["Four-way role separation","The archived formal model requires distinct role holders for discovery, mapping, justification and execution. Different labels alone do not establish independent controlling interests or real authority.","archive","Governance","Recovered formal specification"],
  ["Consensus texture","The archived equal-correlation model assigns effective count n/(1+(n−1)ρ) to n signals with common pairwise error correlation ρ. Identical errors supply no more information than one signal. This is a conditional mathematical model, not a measurement of actual council independence.","archive","Governance","Recovered formal specification"],
  ["Dragon dominion — landlocked travel","Before dragon dominion, ordinary off-planet travel is blocked. The dragon-line quest is the sole pre-dominion road to the central star and is not available to everyone. Completing the quest, claiming the star and unlocking the dragon opens that star's system for traversal. The quest is the road; the claim is the key. No parent, child or other attached star automatically inherits the unlock.","ruling5dec","Governance","Clarified design ruling"],
  ["Portal doors — discovery","The crew reverse-engineers modern POLY pods using Tov’s experience, dragon eggs and dragon lore. Nested skyboxes are bigger on the inside in ORION’s fiction. Holding a pod skybox open parallels the kinetic energy of stellar egg incubation; no physical formula is established.","ruling5dec","Technology","ORION fiction and design"],
  ["Genesis Portal — training gate","Every properly trained player can create portal-door skyboxes through the creature handler and architect/crafter skill lines. The older Krion Dragon unlock prerequisite for creation is superseded. Dragon restrictions apply to hatching, not construction.","ruling5dec","Governance","Superseding design ruling"],
  ["Nested skyboxes and star claims","A player may own a biome or planet skybox without a dragon. Stars and skyboxes may be nested and attached without a fixed architectural count. The skybox is landlocked until dragon dominion. A qualified player completes the dragon-line quest to a specific star, claims that unoccupied star for an eligible egg, incubates and unlocks the dragon; one dragon per star.","ruling5dec","Technology","Future design"],
  ["Solar-system control and black hole lobby","Both require the claim holder's completed dragon-line quest, claimed star and unlocked dragon. Dominion opens ordinary system traversal to players; it does not confer another player's control or lobby rights. No live travel, control or lobby is enabled here.","ruling5dec","Governance","Future design"],
  ["Lucifer — Holy Spirit","In Beth’s authored ORION cosmology, Lucifer is Holy Spirit: Source consciousness embodied in a Gaia-made vessel. The incarnation may be read as fall or becoming. This is attributed theological lore, not a scientific finding.","ruling5dec","Lore","ORION theological cosmology"],
  ["Gaia — consciousness","Within ORION’s authored cosmology Gaia is conscious, and humanity is her consciousness fractured. The older blind-Gaia description is superseded by Beth’s ruling (reported Capture Log row 194). This is narrative metaphysics, not established science.","ruling5dec","Lore","ORION theological cosmology"],
  ["The Ascent — three learning roads","Direct Ascent lessons, approved educational access quests in the future game world, and real-world hands-on alternatives all lead to the same school-based verification. Neither school nor game is required for the other.","ascent","Education","Future design"],
  ["Educational access port","The proposed optional bridge transfers evidence of skills learned through approved game quests into the independent Ascent school. Playing a game, visiting a port or completing an orientation is not a credential. No port is active in this sandbox.","ascent","Education","Future design"],
  ["Prepared learning environment","Montessori-inspired design: learner interest, hands-on work, reachable prerequisites and progression by demonstrated mastery, not attendance. The five-step help ladder rises from task to nudge, example, first step and walkthrough. No affiliation or certification is claimed.","ascent","Education","Design record"],
  ["Ascent progression","Bubble Room (pre-K), Foundation (elementary), Application (middle grades), Quantum Classroom (high school), 18+ Graduation Bridge, then adult trades, technical study and master's-level work. These are proposed learning phases, not playable destinations or accredited offerings.","ascent","Education","Future design"],
  ["Human mastery and authorization","Zero AI Automation is a design goal for credential tasks: AI may tutor, but assessed work must be demonstrated by the learner. Cryptographic records alone cannot prove human authorship. A credential would describe demonstrated competence, not grant execution or deployment rights.","ascent","Education","Design goal"],
  ["Learner safeguarding","The future child-facing design calls for verified guardians, supervised spaces, no private adult-child messages, parent-visible records, and learner exit and help. Detailed teen, transcript, escalation and privacy rules remain open. No minor accounts, biometrics, monitoring or classroom services are provided here.","ascent","Education","Future design — review required"],
  [
    "ORION Global Project",
    "The ORION Engine is the umbrella coordination framework for distinct community, education, MMO and project environments. This sandbox introduces the Singularity, UIAR, Guide and one meter room.",
    "global",
    "Platform",
    "Design record"
  ],
  [
    "Engine philosophy",
    "Capability does not automatically become authority. Learning, testing and improvement do not by themselves grant execution or deployment rights.",
    "global",
    "Governance",
    "Design record"
  ],
  [
    "Sovereign Singularity",
    "The intended private encrypted personal home and navigation hub, with avatar and copilot management. This browser demonstration uses local storage, not encrypted accounts.",
    "global",
    "Platform",
    "Design record"
  ],
  [
    "The Ascent",
    "A planned independent education hub from preschool through master's-level study, trades and technical training. Ascent lessons, optional game-world educational quests and real-world hands-on alternatives converge on one verification process. The school and the game remain independently accessible. Montessori-inspired mastery, student-owned portfolios and accredited credentials are design goals. Zero AI Automation means AI may tutor but must not complete assessed work; human execution still needs independent verification. Learning never grants deployment authority.",
    "ascent",
    "Platform",
    "Future design"
  ],
  [
    "The Orion Chronicles",
    "The planned MMO and experiential game-world layer. Its purpose is to let participants experience the ORION philosophy through play.",
    "global",
    "Platform",
    "Future design"
  ],
  [
    "ORION's Gate",
    "The global community projects platform for moving theory toward verified real-world deployment. Submissions are intended to pass the 13-Level Gauntlet, with epistemic tags and adversarial audits; humans retain the final deployment decision.",
    "global",
    "Platform",
    "Future design"
  ],
  [
    "The Playground",
    "The public-facing social and creative community front door, distinct from the formal project record and the MMO.",
    "global",
    "Platform",
    "Future design"
  ],
  [
    "Elder's Garden",
    "The capstone home and global community ancestral tree: wisdom archives, family archives and lineages, public profiles and life-bubbles, celebrations and graduations, and active tutorials/onboarding. It belongs to opening ceremonies and real game tutorials, outside this sandbox.",
    "global",
    "Platform",
    "Future design"
  ],
  [
    "UIAR",
    "Universally Integrated Augmented Reality: opt-in, worn and removable assistive technology carrying assistive intelligence. A comrade supporting the human, not an authority replacing the human. Phones and screens remain a baseline option; no implanted hardware is required. This sandbox collects no biometric or hardware data.",
    "ruling5dec",
    "Technology",
    "Design record"
  ],
  [
    "Watch",
    "The watch is the wrist-worn form of the Universal Stone connection hub: route, heading, distance and the 64-node map. The earpiece and visual wearables connect through it. No physical hardware is accessed in the sandbox.",
    "starter",
    "Technology",
    "Design record"
  ],
  [
    "Earpiece",
    "Audio, translation through the Poly and a toggle for deeper immersion.",
    "starter",
    "Technology",
    "Design record"
  ],
  [
    "Glasses or lenses",
    "Alternative visual interfaces. The modeled safety gate grants only map-level output when the simulated reading is unsafe.",
    "aristotle",
    "Technology",
    "Model result reported proved"
  ],
  [
    "Poly and pod",
    "POLY means Path of the Living Ylem, not a race. A pod is the creature’s biosphere; each organism retains its own species and gifts. Linguistic companions translate, but others may scout, carry or mend. Ancient dragon-egg biospheres inspired the pods. Modern pod reverse engineering leads to nested portal doors in the story. Safety messages remain clear.",
    "ruling5dec",
    "Lore",
    "ORION fiction"
  ],
  [
    "Translation safety",
    "The catalogue's PolyPod model makes safety text understandable regardless of ordinary language access. Gold-locked languages need no pod in that model.",
    "aristotle",
    "Governance",
    "Model result reported proved"
  ],
  [
    "Orion's Guide to the Galaxy",
    "A navigable encyclopedia and teaching framework. Entries point to original sources rather than copying their documents. The tutorial is the Guide.",
    "starter",
    "Guide",
    "Design record"
  ],
  [
    "How to Navigate the Cosmos",
    "The HUD and Hitchhiker's-Guide-style instructional handbook, the front door for the team. The compiled corpus does not yet exist.",
    "starter",
    "Guide",
    "Recovered design description"
  ],
  [
    "Never-Stuck tutorial",
    "Help climbs from one task sentence through a nudge, worked example and first step to a full walkthrough. A player may request the highest rung immediately. Help does not decline within a task.",
    "aristotle",
    "Guide",
    "Model result reported proved"
  ],
  [
    "One Thing filter",
    "Present one main teaching action at a time; keep additional details available on request.",
    "starter",
    "Guide",
    "Design record"
  ],
  [
    "Real and magic",
    "Label fictional lore, mathematical statements, proposals and design records separately. Let players consult the original source.",
    "starter",
    "Guide",
    "Design record"
  ],
  [
    "Don't Panic",
    "Always available and free: breathe and pause, one concrete next step, ask a friend. Spark is the guide character. The future design describes a Synergy badge for asking; no badge or reward is issued in this sandbox.",
    "starter",
    "Guide",
    "Design record"
  ],
  [
    "Time-In",
    "Never isolate a player without a promise. The sandbox has no forced isolation or timed lockout.",
    "starter",
    "Guide",
    "Recovered design description"
  ],
  [
    "Universal Stone",
    "The wristband and pocket Universal Stone are two forms of the same connection hub. Both connect the 64 suit/map nodes and other wearables; the earpiece handles translation and glasses or lenses handle rendering. The hub also presents local inventory and progression in the platform preview. The encyclopedia does not require a rendering kit.",
    "starter",
    "Technology",
    "Future design"
  ],
  [
    "Codex of Everything",
    "The future deep library of the Guide, unlocked through the Hidden Key cipher quest. It grants knowledge rather than authority and never bypasses privacy or child-safety rules.",
    "starter",
    "Guide",
    "Future design"
  ],
  [
    "Kronos",
    "Kronos is high kinetic energy: motion and generative spread, useful when intent calls for force or gathering. Not a moral faction.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "Orion",
    "Orion is flow energy: direction, connection and continuity. Not a moral faction.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "KRION",
    "Regulated balance of kinetic and flow energy through intent, breath practice, purposeful action and meditation. The five-stage sandbox practice is approved; its numerical increments and choice windows are provisional.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "Inhale",
    "Gather information, absorb resources, investigate and learn.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "Exhale",
    "Create, communicate, transform and release.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "Hold",
    "Preserve, defend, store and suspend transformation. Indefinite holding can produce stagnation; it is not a universal winning operation.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "Standing",
    "Observer intent selects among available possibilities. A different rendering may expose new relationships but does not itself establish truth.",
    "starter",
    "Energy",
    "ORION game lore"
  ],
  [
    "Filter — 64 configurations",
    "Three four-way choices give 4³ = 64 configurations. Inhale, exhale and hold are transitions, not additional independent coordinates; 192 is not the canonical configuration count.",
    "starter",
    "Geometry",
    "Mathematical count and design convention"
  ],
  [
    "Skybox — 120 vertices",
    "The regular 600-cell has 120 vertices, 720 edges and 12 neighbors per vertex. This mathematical count is distinct from character progression. No skybox is playable in this sandbox.",
    "aristotle",
    "Geometry",
    "Mathematics"
  ],
  [
    "Dragon morph — 144",
    "The dragon's shell-scale harmonic progression is 12 × 12 = 144, not a skybox vertex count. The 64-node character grid is separate.",
    "starter",
    "Lore",
    "ORION fiction"
  ],
  [
    "Dragon progression",
    "The golden egg is high-level MMO progression. The earlier record describes 64 gold-locked character nodes as the seed. Hatching requires an eligible egg, the completed dragon-line quest to its star, an unoccupied star claimed for incubation, and completed stellar incubation; only one dragon per star. Dragon restrictions do not gate portal-door skybox creation. The ladder runs organism → sentient species → sapient species → sapient planet → sapient solar system. No egg exists in this sandbox.",
    "ruling5dec",
    "Lore",
    "ORION fiction"
  ],
  [
    "Catalyst and council",
    "Prism, Blade, Matriarch, Compass and Auditor advise the human Catalyst. The human retains the final decision; capability does not grant authority.",
    "starter",
    "Governance",
    "Design record"
  ],
  [
    "Architecture equation 10",
    "ρ″ = −V′(ρ) − γρ′ + D(ρ,k). The interpretive breath equation concerns an architectural streamline; it is not a Kronos/Orion HUD meter formula or validated physical law.",
    "blueprint",
    "Energy",
    "Interpretive architecture"
  ],
  [
    "Current sandbox meter model",
    "The playable five-stage tutorial uses provisional 0–100 currents, gathered potential, purposeful actions and meditation. A completed intent must be integrated before the next practice opens. It awards only local tutorial completion, never platform progression or a credential.",
    "krion",
    "Energy",
    "Provisional implementation"
  ]
];
 const evidence={
  "Council seats — Wash and Audit": "Direct archive inspection: GAME_LORE_CODEX.md, entry 1. Archive labels this content proposed; December rulings supersede conflicts.",
  "Campfire — sanctuary": "Direct archive inspection: GAME_LORE_CODEX.md, entry 2. Archive labels this content proposed; December rulings supersede conflicts.",
  "ECHOSpiral Bypass": "Direct archive inspection: GAME_LORE_CODEX.md, entry 2. Archive labels this content proposed; December rulings supersede conflicts.",
  "Sky Wheel — vantage": "Direct archive inspection: GAME_LORE_CODEX.md, entry 2. Archive labels this content proposed; December rulings supersede conflicts.",
  "Townhall — unknown bridge": "Direct archive inspection: GAME_LORE_CODEX.md, entry 2. Archive labels this content proposed; December rulings supersede conflicts.",
  "Watermelon Phase — evaporation": "Direct archive inspection: GAME_LORE_CODEX.md, entry 3. Archive labels this content proposed; December rulings supersede conflicts.",
  "Alchemical Crystal Draw": "Direct archive inspection: GAME_LORE_CODEX.md, entry 4. Archive labels this content proposed; December rulings supersede conflicts.",
  "Sanctuary Defense": "Direct archive inspection: GAME_LORE_CODEX.md, entry 5. Archive labels this content proposed; December rulings supersede conflicts.",
  "Modular Altar": "Direct archive inspection: GAME_LORE_CODEX.md, entry 6. Archive labels this content proposed; December rulings supersede conflicts.",
  "Crystal Creek — Gaia's vote": "Direct archive inspection: GAME_LORE_CODEX.md, entry 7. Archive labels this content proposed; December rulings supersede conflicts.",
  "Elder's Garden — recovered biomes": "Direct archive inspection: GAME_LORE_CODEX.md, entry 8. Archive labels this content proposed; December rulings supersede conflicts.",
  "Dragon's Two Mouths and Second Apple": "Direct archive inspection: GAME_LORE_CODEX.md, entry 9. Archive labels this content proposed; December rulings supersede conflicts.",
  "Penrose and Fibonacci geometry": "Direct archive inspection: GAME_LORE_CODEX.md, entry 10. Archive labels this content proposed; December rulings supersede conflicts.",
  "Breathing Diamond": "Direct archive inspection: GAME_LORE_CODEX.md, entry 11. Archive labels this content proposed; December rulings supersede conflicts.",
  "The Engine Idles": "Direct archive inspection: GAME_LORE_CODEX.md, entry 12. Archive labels this content proposed; December rulings supersede conflicts.",
  "Governor Trials": "Direct archive inspection: GAME_LORE_CODEX.md, entry 13. Archive labels this content proposed; December rulings supersede conflicts.",
  "Operating Floor — roster law": "Direct archive inspection: GAME_LORE_CODEX.md, entry 14. Archive labels this content proposed; December rulings supersede conflicts.",
  "ORION execution gate — witnesses": "Direct archive inspection: RequestProject/Orion/Gate.lean. Lean source inspected but not kernel-replayed.",
  "Four-way role separation": "Direct archive inspection: RequestProject/Orion/Roles.lean. Lean source inspected but not kernel-replayed.",
  "Consensus texture": "Direct archive inspection: RequestProject/Orion/Consensus.lean. Lean source inspected but not kernel-replayed.",
  "Dragon dominion — landlocked travel": "Beth’s direct follow-up ruling, 5 December 2026; quest-earned route to the sun reported in Aristotle, original proof not independently replayed.",
  "Portal doors — discovery": "Beth’s direct ruling supplied 5 December 2026; original updated archive not independently retrieved.",
  "Genesis Portal — training gate": "Beth’s direct ruling supplied 5 December 2026; original updated archive not independently retrieved.",
  "Nested skyboxes and star claims": "Beth’s direct ruling supplied 5 December 2026; original updated archive not independently retrieved.",
  "Solar-system control and black hole lobby": "Beth’s direct ruling supplied 5 December 2026; original updated archive not independently retrieved.",
  "Lucifer — Holy Spirit": "Beth’s direct ruling supplied 5 December 2026; original updated archive not independently retrieved.",
  "Gaia — consciousness": "Beth’s direct ruling supplied 5 December 2026; original updated archive not independently retrieved.",
  "UIAR": "Beth’s direct 5 December assistive framing; standard and regulatory classification not independently checked.",
  "Poly and pod": "Starter Sandbox Design plus Beth’s direct 5 December ruling on the portal discovery chain.",
  "Dragon progression": "Earlier starter record plus Beth’s superseding 5 December ruling; creation, incubation and system-control gates are distinct.",
  "The Ascent": "The Ascent — ORION’s Education Hub, supplied 4 December, §§1–6. Design only; no accredited school exists in this build.",
  "The Ascent — three learning roads": "Supplied Ascent brief, §§1–2.",
  "Educational access port": "Supplied Ascent brief, §§1–2 and 6. No running port in the authorized sandbox.",
  "Prepared learning environment": "Supplied Ascent brief, §2.",
  "Ascent progression": "Supplied Ascent brief, §3.",
  "Human mastery and authorization": "Supplied Ascent brief, §§1, 3 and 5. The record-integrity/authorship distinction is an implementation limitation.",
  "Learner safeguarding": "Supplied Ascent brief, §4. No live safeguarding capability asserted.",
  "How to Navigate the Cosmos": "The pinned archive contains the How to Navigate the Cosmos tutorial folder; the complete handbook has not been individually reviewed.",
  "Never-Stuck tutorial": "Direct pinned sources: TUTORIAL_NEVER_STUCK_RULES.md and RoundTwentyFour/PlaygroundTutorialAndPrivacy.lean. Each completed unsuccessful attempt raises assistance one rung, capped at the walkthrough. Original Lean source inspected, not kernel-replayed.",
  "One Thing filter": "Direct inspection of pinned TUTORIAL_NEVER_STUCK_RULES.md; the source is a proposal, with applicable help behavior implemented in the existing sandbox.",
  "Real and magic": "Materials for Millie, Request 2(c) and 2(e); the Guide rules and search pilot are described, not independently replayed.",
  "Don't Panic": "Direct inspection of T08_DONT_PANIC_HELPER.md. Only explicit pause, next-step guidance and direct help links are implemented. No monitoring, real-distress inference, guardian notification or reward.",
  "Time-In": "Materials for Millie, Request 2(c); TUTORIAL_NEVER_STUCK_RULES.md not retrieved.",
  "Universal Stone": "Current Story Bible, December 4: wristband and Universal Stone are one device in two forms; all 64 mapped nodes and wearable connections route through the hub.",
  "Codex of Everything": "Materials for Millie, Request 2(f); original Hidden Key source not retrieved.",
  "Architecture equation 10": "Materials for Millie, Request 3; Blueprint equation 10 identified there. Live Blueprint could not be opened during this review.",
  "Current sandbox meter model": "Beth’s 5 December tutorial ruling approves the five-stage shape, intent, breathwork and meditation. Numeric practice tuning remains provisional; the sandbox does not release the platform."
};
 const fresh=()=>({version,page:"landing",uiar:0,guideDone:false,tutorialDone:false,practice:freshPractice(),safe:false,deep:false,visual:"Glasses",hub:"Wristband",kronos:50,orion:50,demonstrated:false,paused:false,help:0,notice:"Welcome to the ORION Global Project."});
 const bounded=(v,lo,hi,d)=>Number.isInteger(v)&&v>=lo&&v<=hi?v:d;
 function restore(x){
  const s=fresh();if(!x||x.version!==version)return s;
  s.uiar=bounded(x.uiar,0,4,0);s.guideDone=s.uiar===4&&x.guideDone===true;
  s.tutorialDone=s.guideDone&&x.tutorialDone===true;
  s.practice=s.guideDone?restorePractice(x.practice):freshPractice();
  s.safe=x.safe===true;s.deep=s.safe&&x.deep===true;s.visual=x.visual==="Lenses"?"Lenses":"Glasses";s.hub=x.hub==="Universal Stone"?"Universal Stone":"Wristband";
  s.kronos=bounded(x.kronos,0,100,50);s.orion=bounded(x.orion,0,100,50);s.demonstrated=s.guideDone&&x.demonstrated===true;s.paused=x.paused===true;s.help=bounded(x.help,0,4,0);
  s.page=["landing","singularity","guide","tutorial"].includes(x.page)?x.page:"landing";
  if(s.page==="guide"&&s.uiar!==4)s.page="singularity";
  if(s.page==="tutorial"&&!s.guideDone)s.page="singularity";
  if(s.page==="tutorial"&&!s.practice.attempt&&s.practice.completed.length===0)s.practice.attempt=beginPractice("light");
  s.notice="Local sandbox progress restored. Existing Connected Worlds data is separate.";
  return s;
 }
 const clamp=n=>Math.max(0,Math.min(100,n));
 const score=s=>Math.max(0,100-Math.abs(s.kronos-50)-Math.abs(s.orion-50));
 const balanced=s=>s.kronos===50&&s.orion===50;
 function reduce(old,action){
  const s={...old};const t=action?.type,v=action?.value;
  const msg=m=>{s.notice=m;return s;};
  if(t==="landing"){s.page="landing";return msg("Returned to the landing page. Progress retained.");}
  if(t==="pause"){s.paused=true;return msg("Paused. Nothing is lost.");}
  if(t==="resume"){s.paused=false;return msg("Resume at your own pace.");}
  if(t==="help"){s.help=Math.min(4,s.help+1);return s;}
  if(t==="show"){s.help=4;return s;}
  if(s.paused)return msg("Resume before continuing the tutorial.");
  if(t==="enter"&&s.page==="landing"){s.page="singularity";return msg("Welcome to your Singularity Room. UIAR comes first.");}
  if(t==="returnRoom"){s.page="singularity";return msg("Returned to the Singularity Room.");}
  if(t==="openGuide"){if(s.page==="singularity"&&s.uiar===4){s.page="guide";s.help=0;return msg("Orion's Guide to the Galaxy is open.");}return msg("Complete the four UIAR introductions first.");}
  if(t==="finishGuide"){if(s.page==="guide"&&s.uiar===4){s.guideDone=true;return msg("Guide orientation complete. You may enter the one tutorial room.");}return msg("Open the Guide after UIAR first.");}
  if(t==="enterTutorial"){if(s.page==="guide"&&s.uiar===4&&s.guideDone){s.page="tutorial";s.help=0;if(!s.practice.attempt&&s.practice.completed.length===0)s.practice={...s.practice,attempt:beginPractice("light")};return msg("One tutorial room: carry your intent through breath, purposeful action and meditation.");}return msg("Complete UIAR and Guide orientation before entering.");}
  if(s.page==="singularity"){
   if(t==="hub"&&["Wristband","Universal Stone"].includes(v)){s.hub=v;return msg("Connection hub form changed. The map and progress are unchanged.");}
   if(t==="deviceDone"&&s.uiar<4&&v===devices[s.uiar].id){s.uiar++;s.help=0;return msg(s.uiar===4?"UIAR introduction complete. Open Orion's Guide to the Galaxy.":"Device introduction complete. Continue to the next device.");}
   if(t==="safe"){s.safe=!s.safe;if(!s.safe)s.deep=false;return msg(s.safe?"Simulated safe location. Deeper visual output can now be demonstrated.":"Map only. Deeper overlay disabled.");}
   if(t==="deep"){s.deep=s.safe&&!s.deep;return msg(s.deep?"Simulated deeper overlay enabled.":"Map only.");}
   if(t==="visual"&&["Glasses","Lenses"].includes(v)){s.visual=v;return msg("Visual output preference changed.");}
  }
  if(s.page==="tutorial"&&["practiceStart","practiceStep","practiceLeave","practiceHelp"].includes(t)){
   const r=practiceAction(s.practice,action);s.practice=r.state;if(r.ok&&(t==="practiceStart"||t==="practiceLeave"||v==="act"||v==="meditate"))s.help=0;return msg(r.message);
  }
  // Retain the earlier free-meter demonstration for old clients and regression history only.
  if(s.page==="tutorial"&&t==="breath"&&["inhale","exhale","hold"].includes(v)){
   if(v==="inhale"){s.kronos=clamp(s.kronos+5);s.orion=clamp(s.orion-2);}
   if(v==="exhale"){s.kronos=clamp(s.kronos-3);s.orion=clamp(s.orion+6);}
   if(v==="hold"){s.kronos=50+Math.trunc((s.kronos-50)/2);s.orion=50+Math.trunc((s.orion-50)/2);}
   if(!balanced(s))s.demonstrated=true;
   if(s.demonstrated&&balanced(s)){s.tutorialDone=true;return msg("The provisional model is at its neutral point. A demonstration is recorded, not canonical completion or a permanent lock.");}
   return msg("Observe the currents. Choose another operation when ready.");
  }
  return msg("That action is not available at this step.");
 }
 return {version,devices,canReviewDevice,displayedDevice,platforms,guide,links,sourceNames,evidence,fresh,restore,reduce,score,balanced};
}
export const S = createSandbox();
