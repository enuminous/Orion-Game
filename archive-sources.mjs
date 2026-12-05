// Source registry: references, not a runtime import of historical instructions.
export const archiveCommit="c1aff5a4b0d7c676a90a66da75cadc4c0ddebf2e";
export const archiveRepository="enuminous/The-ORION-Project";
const root="https://github.com/"+archiveRepository+"/blob/"+archiveCommit+"/";
export const archiveTree="https://github.com/"+archiveRepository+"/tree/"+archiveCommit;
export const archiveLock="https://github.com/enuminous/Orion-Game/blob/main/archive/source-lock.json";
const base="ORIONS-GATE/";
export const sourceURL=(path,anchor="")=>root+path.split("/").map(encodeURIComponent).join("/")+(anchor?"#"+anchor:"");
const record=(title,path,anchor="",scope="Historical source; newer direct rulings govern.")=>({title,path:base+path,url:sourceURL(base+path,anchor),scope});
export const shelf=[
 record("Diamond Rules","DIAMOND_RULES.md","","Historical ruling queue, not automatic permission."),
 record("Contradictions Register","CONTRADICTIONS_REGISTER.md","","Open, superseded and unresolved rules."),
 record("Gameplay Mechanics Summary","GAMEPLAY_MECHANICS_SUMMARY.md","","Historical platform specification, not the sandbox release."),
 record("Game Lore Codex","GAME_LORE_CODEX.md","","Proposed narrative content."),
 record("Never-Stuck Tutorial","TUTORIAL_NEVER_STUCK_RULES.md","1-the-help-ladder-checked-in-lean","Help escalates after a failed try."),
 record("Round 24 · Help ladder","RequestProject/RoundTwentyFour/PlaygroundTutorialAndPrivacy.lean","","Lean source inspected; not kernel-replayed."),
 record("Round 19 · Plain-language helper","RequestProject/RoundNineteen/HelperAndMissTChecks.lean","","Source model checks named actions and no metaphors; no real AI helper."),
 record("Don't Panic helper","HOW_TO_NAVIGATE_THE_COSMOS/tutorials/T08_DONT_PANIC_HELPER.md","","Explicit pause and support; no inferred distress or monitoring."),
 record("Round 13 · Platform path and UIAR","RequestProject/RoundThirteen/LaunchPathAndBlurbs.lean","","Platform design separate; safety gate modeled only."),
 record("Round 11 · Translation","RequestProject/RoundEleven/DeepCrawlEleven.lean","","Safety text is always clear; ordinary language requires translation or mastered skill."),
 record("Round 12 · Escape pod","RequestProject/RoundTwelve/FieldCoreAndFieldSpace.lean","","No permanent loss. Source model is not deployed multiplayer."),
 record("Round 23 · Gold lock and drain","RequestProject/RoundTwentyThree/DrainRefillAdultCareAndAdapter.lean","","Historical platform rule; energy movement is not newly earned energy."),
 record("UIAR build handoff","ORION_HANDOFF_FOR_UIARS.md","","Design context only; no authority granted by reading."),
];
const byTitle=new Map(shelf.map(x=>[x.title,x]));
const select=(name)=>byTitle.get(name);
export function guideArchiveSource(name,key){
 if(key==="archive"){
  if(name==="ORION execution gate — witnesses")return record("Orion.Gate","RequestProject/Orion/Gate.lean","","Indexed source; original small archive inspected previously.");
  if(name==="Four-way role separation")return record("Orion.Roles","RequestProject/Orion/Roles.lean","","Indexed source; original small archive inspected previously.");
  if(name==="Consensus texture")return record("Orion.Consensus","RequestProject/Orion/Consensus.lean","","Indexed source; original small archive inspected previously.");
  return select("Game Lore Codex");
 }
 const map={"Never-Stuck tutorial":"Round 24 · Help ladder","One Thing filter":"Never-Stuck Tutorial","Don't Panic":"Don't Panic helper","Time-In":"Never-Stuck Tutorial","Real and magic":"Never-Stuck Tutorial","Translation safety":"Round 11 · Translation","Glasses or lenses":"Round 13 · Platform path and UIAR","How to Navigate the Cosmos":"Never-Stuck Tutorial"};
 return map[name]?select(map[name]):null;
}

// RoundElevenDeepCrawl.understands: deterministic teaching model, not a live translator.
export function understands(kind,podActive,skillGoldLocked){
 return kind==="safety"||kind==="ordinary"&&(podActive===true||skillGoldLocked===true);
}
