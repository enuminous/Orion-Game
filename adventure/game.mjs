import {trials,trainingIds,morphTrials,trial,start,advance,balance} from "./krion.mjs";
import {SKY} from "../skybox.mjs";
import * as P from "../portal-rules.mjs";
import {gaiaVote,sanctuary,dryMass} from "../aristotle-mechanics.mjs";

export const regions=[
 ["center","Singularity","First Breath • the KRION challenge room"],
 ["garden","Elder's Garden","Cultivate a sanctuary and restore Gaia's balance"],
 ["playground","Playground","Navigate the Polygon Arena and defend the sanctuary"],
 ["ascent","The Ascent","Optional learning and the Hidden Key"],
 ["chronicles","Orion Chronicles","POLY sanctuary, forge, skyboxes and the dragon line"],
 ["gate","ORION's Gate","Thirteen evidence trials"]
];
export const study=[
 ["Watermelon Phase","100 kg, 99% water, dried to 98%. What is the mass?",["98 kg","50 kg","99 kg"],1,"One kilogram of solids is 2% of the final mass."],
 ["Representation","Two different targets produce the same observation. What can help distinguish them?",["A louder assertion","An additional distinguishing observation","Nothing else is needed"],1,"A shared observation alone cannot identify both."],
 ["Loop Meeting","Loops of lengths 4 and 9 synchronize. How many different paired positions occur?",["9","13","36"],2,"Their least common multiple is 36."],
 ["Skybox geometry","How many vertices does a regular 600-cell have?",["64","120","144"],1,"120 is the skybox count, not character or morph nodes."],
 ["Human authority","Who makes the final decision after helpers advise?",["The Catalyst","The helper","The first vote"],0,"Capability does not confer authority."],
 ["Transfer","Redistribute 10 existing units. How many new units appear?",["10","5","0"],2,"A transfer conserves total energy."],
 ["Safe progression","Where is pending training integrated?",["Anywhere automatically","At safe meditation","At a shop"],1,"Adventure earns potential; rest integrates it."],
 ["Landlocked system","What opens ordinary off-planet travel?",["Craft a rocket","A completed dragon-line quest alone","Quest, star claim and unlocked dragon"],2,"The quest is the road; the claim is the key; dominion opens the system."]
];
export const gauntlet=[
 ["Empty Mirror","Two distinct objects share a rendering. What resolves the ambiguity?",["Trust the reflection","Seek distinguishing evidence","Erase one"],1],
 ["Duality","Which action connects observers rather than removing one?",["Share a link","Erase the other","Ignore evidence"],0],
 ["Hourglass","Which breath operation preserves or regulates?",["Exhale","Inhale","Hold"],2],
 ["Box Trap","Two doors look alike. What should you do?",["Guess","Inspect the distinguishing feature","Destroy both"],1],
 ["Diamond","What integrates earned pending skill?",["Craft","Transfer","Safe meditation"],2],
 ["Blueprint","Which recovery outcome passes Gaia's vote?",["Soil +2, water −1, biodiversity +3","All three nondeclining","Only maximum yield"],1],
 ["Filter","Three independent four-way choices yield how many configurations?",["64","192","144"],0],
 ["Skybox","Which count belongs to the regular 600-cell?",["144","64","120"],2],
 ["Cube","Which escape preserves progress?",["Erase inventory","Return to sanctuary","Force another trial"],1],
 ["Merkaba","A council disagrees. Who holds the final decision?",["Engine","Random seat","Catalyst"],2],
 ["Compost","What keeps material circulating?",["Recycle and renew","Discard it","Duplicate currency"],0],
 ["Eternal Breath","In this prototype, what is the illustrative neutral point?",["100/0","50/50","0/100"],1],
 ["Shell","What actually establishes dragon dominion?",["Complete dragon quest, claim star, incubate and hatch","Craft a rocket","Own a biome"],0]
];
export const walls=Object.freeze([6,12,18]), beacons=Object.freeze([7,14,24]);
export const polyTasks=Object.freeze(["observe","feed","teach","offerChoice"]);
export const forms=Object.freeze(["Dragon","Phoenix","Bat","Hedgehog","Crocodile"]);
export const actor="player";
const number=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const cap=x=>Math.min(999,x);
export function fresh(){
 return {version:1,region:"center",paused:false,run:null,best:{},wins:0,earned:[],gold:[],morphEarned:[],morphGold:[],
  inventory:{raw:2,fiber:1,seeds:2},garden:{crop:0,harvests:0,health:[70,70,70],plan:null,built:false},
  arena:{position:0,beacons:[],defended:false,encounters:0},study:[],codex:false,gate:0,
  poly:0,altar:"Display",frame:false,lens:false,architect:false,portals:P.fresh(),box:"root",star:null,
  quest:null,position:"planet",orbitSite:"inner",surveyed:[],forms:{},eggCycles:0,notice:"Welcome, Catalyst. Build a bridge from the two currents."};
}
export const goldCount=s=>s.gold.length*8;
export const morphCount=s=>s.morphGold.length*12;
export const training=s=>({creatureHandler:s.poly===polyTasks.length,architectCrafter:s.architect});
export const hasDragon=s=>s.portals.stars.some(x=>P.starHasDominion(s.portals,x.id));
export const campaignWon=s=>hasDragon(s)&&s.gate===gauntlet.length;
export const accessible=(s,id)=>id==="center"||id==="ascent"||
 id==="garden"&&s.earned.includes("master")||
 id==="playground"&&s.earned.includes("roots")||
 id==="chronicles"&&s.earned.includes("polygon")||
 id==="gate"&&s.earned.includes("polygon")&&(s.study.length===study.length||s.earned.includes("forge"));
const currentStar=s=>s.portals.stars.find(x=>x.id===s.star&&x.box===s.box);
export const eligibleTrial=(s,id)=>{
 const i=trainingIds.indexOf(id);
 if(i>=0){
  if(i<5)return s.region==="center"&&(i===0||s.earned.includes(trainingIds[i-1]));
  if(i===5)return s.region==="garden"&&s.garden.built;
  if(i===6)return s.region==="playground"&&s.arena.beacons.length===3;
  return s.region==="chronicles"&&s.poly===polyTasks.length&&s.architect&&s.earned.includes("polygon");
 }
 if(id==="stellar"){
  const x=currentStar(s),g=x&&s.portals.eggs.find(e=>e.id===x.egg);
  return s.region==="chronicles"&&s.position==="star"&&x?.claimedBy===actor&&g&&!g.hatched;
 }
 const j=morphTrials.findIndex(x=>x.id===id);
 return j>=0&&s.region==="chronicles"&&hasDragon(s)&&(j===0||s.morphEarned.includes(morphTrials[j-1].id));
};
function updatePortal(s,e){
 const r=P.step(s.portals,{...e,actor});
 if(r.ok)s.portals=r.state;
 return r;
}
function moveGrid(pos,dir){
 const xy={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]}[dir];
 if(!xy)return null;const x=pos%5+xy[0],y=Math.floor(pos/5)+xy[1];
 if(x<0||x>4||y<0||y>4||walls.includes(y*5+x))return null;return y*5+x;
}
export function gridHint(s){
 const q=[[s.arena.position,[]]],seen=new Set([s.arena.position]);
 for(let i=0;i<q.length;i++){const [p,path]=q[i];if(beacons.includes(p)&&!s.arena.beacons.includes(p))return path;
  for(const d of ["N","E","S","W"]){const next=moveGrid(p,d);if(next!==null&&!seen.has(next)){seen.add(next);q.push([next,[...path,d]])}}}
 return [];
}
// Only the reducer can earn rewards; failed actions have no effects.
export function act(old,e){
 const fail=reason=>({ok:false,state:old,reason});
 if(!e||typeof e.type!=="string")return fail("Invalid action.");
 const s=structuredClone(old),t=e.type,v=e.value;
 const pass=reason=>{s.notice=reason;return {ok:true,state:s,reason}};
 const add=(raw,fiber,seeds=0)=>{s.inventory.raw=cap(s.inventory.raw+raw);s.inventory.fiber=cap(s.inventory.fiber+fiber);s.inventory.seeds=cap(s.inventory.seeds+seeds)};
 const spend=(raw,fiber)=>{if(s.inventory.raw<raw||s.inventory.fiber<fiber)return false;s.inventory.raw-=raw;s.inventory.fiber-=fiber;return true};
 if(t==="pause"){s.paused=true;return pass("Paused. Nothing is lost.")}
 if(t==="resume"){s.paused=false;return pass("Welcome back, Catalyst.")}
 if(s.paused)return fail("Resume before playing.");
 if(t==="go"){
  if(!accessible(s,v))return fail("This route is not open yet.");
  if(s.region!==v){s.run=null;s.position="planet";s.quest=null;}
  s.region=v;return pass("Arrived at "+regions.find(x=>x[0]===v)[1]+".");
 }
 if(t==="abandon"){s.run=null;return pass("Trial left safely. Earned progress is retained.")}
 if(t==="trial"){
  if(!eligibleTrial(s,v))return fail("Complete the preceding objective first.");
  s.run=start(v,v==="stellar"?s.star:null);
  return pass("Trial begins. Read the goal and forecast before your next move.");
 }
 if(t==="breath"){
  if(!s.run||!eligibleTrial(s,s.run.id))return fail("Choose an available trial.");
  const r=advance(s.run,v);if(!r)return fail("That breath is unavailable. Gather a spark before shaping; restart after the trial ends.");
  s.run=r;
  if(r.status==="won"){
   s.wins++;
   s.best[r.id]=Math.min(s.best[r.id]??Infinity,r.turn);
   if(trainingIds.includes(r.id)&&!s.earned.includes(r.id)){s.earned.push(r.id);add(2,1);return pass("Trial won! Eight nodes await meditation, and materials were earned.")}
   if(morphTrials.some(x=>x.id===r.id)&&!s.morphEarned.includes(r.id)){s.morphEarned.push(r.id);return pass("Twelve harmonic nodes earned. Meditate to integrate them.")}
   if(r.id==="stellar"){
    const x=currentStar(s);if(!x||x.id!==r.target)return fail("Return to the egg's claimed star.");
    const a=updatePortal(s,{type:"incubate",star:x.id,incubationComplete:true});if(!a.ok)return fail(a.reason);
    return pass("Incubation complete. Hatch your dragon when ready.");
   }
   return pass("Trial won! Best record updated; no duplicate first-clear reward.");
  }
  return pass(r.status==="lost"?"The turn budget is spent. Regroup and try again; no inventory or skill is lost.":"Currents changed. Choose your next breath.");
 }
 if(s.run?.status==="playing")return fail("Finish or leave the active trial before another activity.");
 if(t==="meditate"){
  const n=s.earned.length-s.gold.length,m=s.morphEarned.length-s.morphGold.length;
  s.gold=[...s.earned];s.morphGold=[...s.morphEarned];
  return pass(n||m?"Safe meditation integrated "+(8*n+12*m)+" nodes.":"Rested safely. All earned nodes are already integrated.");
 }
 if(s.region==="garden"){
  const g=s.garden;
  if(t==="plant"){if(g.crop||!s.inventory.seeds)return fail("An empty bed and a seed are needed.");s.inventory.seeds--;g.crop=1;return pass("Seed planted. Tend it to grow.");}
  if(t==="tend"){if(g.crop!==1)return fail("Plant a seed first.");g.crop=2;return pass("The root network is ready for harvest.");}
  if(t==="harvest"){if(g.crop!==2)return fail("Tend the crop first.");g.crop=0;g.harvests++;add(3,2,2);return pass("Harvested materials and returned seeds to circulation.");}
  if(t==="gardenPlan"){
   if(!g.harvests||g.built||g.plan||!["living","quick"].includes(v)||!spend(2,1))return fail("Harvest, then choose a new proposal with two raw materials and one fiber.");
   g.plan={kind:v,before:[...g.health],recovered:false};g.health=v==="living"?[72,71,73]:[75,65,72];return pass("Proposal built. Inspect the recovery window before approval.");
  }
  if(t==="recover"){
   if(!g.plan||g.plan.recovered)return fail("No pending recovery window.");
   g.plan.recovered=true;return pass("Recovery readings available. Compare all three measures.");
  }
  if(t==="restoreGarden"){
   if(!g.plan?.recovered||gaiaVote(g.plan.before,g.health).signal!=="REWORK")return fail("A completed declining proposal is required.");
   g.health=[...g.plan.before];g.plan=null;add(2,1);return pass("Proposal returned for rework. Materials recovered.");
  }
  if(t==="approveGarden"){
   if(!g.plan?.recovered||gaiaVote(g.plan.before,g.health).signal!=="NO_DECLINE")return fail("Gaia's vote requires nondeclining recovery readings.");
   g.built=true;g.plan=null;return pass("You approved the living sanctuary after recovery. Rootweave is available.");
  }
 }
 if(s.region==="playground"){
  if(t==="move"){
   const p=moveGrid(s.arena.position,v);if(p===null)return fail("That edge is blocked. Choose another direction.");
   s.arena.position=p;const fresh=beacons.includes(p)&&!s.arena.beacons.includes(p);if(fresh)s.arena.beacons.push(p);
   return pass(fresh?"Relay beacon recovered.":"Moved across the arena.");
  }
  if(t==="defend"){
   if(s.arena.beacons.length!==3)return fail("Recover all three relay beacons to form the triad.");
   if(s.arena.defended)return fail("Sanctuary already defended in this expedition.");
   const a=sanctuary({...v,triad:{driver:true,passenger:true,filter:true}});if(!a.ok)return fail("Invalid dice.");
   s.arena.encounters++;
   if(a.win){s.arena.defended=true;add(2,2)}
   return pass(a.tier.name+" · target "+a.dc+" · "+(a.win?"Sanctuary holds! Materials recovered.":"Regroup at dawn. No loss; try again."));
  }
 }
 if(s.region==="ascent"){
  if(t==="study"){
   const i=s.study.length;if(i>=study.length)return fail("Learning trail complete.");
   if(!number(v,0,2)||v!==study[i][3])return fail("Not yet. "+study[i][4]);
   s.study.push(i);return pass("Demonstration recorded. "+study[i][4]);
  }
  if(t==="codex"){
   if(s.study.length!==study.length||v!=="5036120")return fail("Complete the lessons, then concatenate the Watermelon mass, Loop Meeting count, and skybox vertex count.");
   s.codex=true;return pass("Hidden Key decoded. Knowledge gained, no execution authority.");
  }
 }
 if(s.region==="chronicles"){
  if(t==="care"){
   if(polyTasks[s.poly]!==v)return fail("Choose the next care activity.");
   s.poly++;return pass(s.poly===polyTasks.length?"The fictional companion chooses its own future. Creature-handler training recorded.":"Care activity complete.");
  }
  if(t==="salvage"){add(2,1);return pass("Recovered two raw materials and one fiber.")}
  if(t==="altar"){if(!["Work","Display","Centre"].includes(v))return fail("Unknown altar mode.");s.altar=v;return pass("Altar shifted to "+v+".")}
  if(t==="frame"){if(s.altar!=="Work"||s.frame||!spend(2,0))return fail("Use Work mode and two raw materials to craft one frame.");s.frame=true;return pass("Portal frame crafted.")}
  if(t==="lens"){if(s.altar!=="Work"||s.lens||!spend(1,2))return fail("Use Work mode, one raw material and two fiber to craft one lens.");s.lens=true;return pass("Portal lens crafted.")}
  if(t==="assemble"){if(s.architect||s.altar!=="Centre"||!s.frame||!s.lens)return fail("Craft both components and use Centre mode.");s.architect=true;return pass("Architect/crafter training recorded. Portal construction is available.")}
  if(t==="portal"){
   if(s.position!=="planet"||s.portals.boxes.length>=101||!spend(2,1))return fail("Build at a planet or hub, with two raw and one fiber; local demo capacity is 100 boxes.");
   const a=updatePortal(s,{type:"createPortal",parent:s.box,kind:v,training:training(s)});if(!a.ok)return fail("Both training lines are required. "+a.reason);
   return pass("Portal door "+a.id+" built. No dragon was required.");
  }
  if(t==="box"){
   const b=s.portals.boxes.find(x=>x.id===v),here=s.portals.boxes.find(x=>x.id===s.box);
   if(!b||!here||s.position!=="planet"||!(b.parent===here.id||here.parent===b.id))return fail("Use an adjacent portal door while on the planet.");
   s.box=b.id;s.star=s.portals.stars.find(x=>x.box===s.box)?.id??null;s.quest=null;return pass("Entered "+b.kind+" through the portal door.");
  }
  if(t==="attach"){
   if(s.box==="root"||s.position!=="planet"||s.portals.stars.length>=200||!spend(1,0))return fail("Build a skybox first; attach a star from its planet with one raw material.");
   const a=updatePortal(s,{type:"attachStar",box:s.box});if(!a.ok)return fail(a.reason);s.star=a.id;return pass("Unoccupied star attached. Its system remains landlocked.");
  }
  if(t==="selectStar"){
   if(s.position!=="planet"||!s.portals.stars.some(x=>x.id===v&&x.box===s.box))return fail("Select a star belonging to this skybox from the planet.");
   s.star=v;s.quest=null;return pass("Selected the target star.");
  }
  if(t==="egg"){
   if(goldCount(s)!==64||s.eggCycles>=1||s.portals.eggs.some(x=>!x.hatched))return fail("Integrate all 64 nodes to earn this profile's first egg.");
   const a=updatePortal(s,{type:"registerEgg",eligible:true});if(!a.ok)return fail(a.reason);s.eggCycles++;return pass("Golden egg earned from the 64-node matrix.");
  }
  if(t==="extraEgg"){
   if(!hasDragon(s)||morphCount(s)!==144||s.eggCycles>=2)return fail("Complete and integrate the 144-node morph to earn the optional second egg.");
   const a=updatePortal(s,{type:"registerEgg",eligible:true});if(!a.ok)return fail(a.reason);s.eggCycles++;return pass("A second golden egg earned from the completed morph.");
  }
  const x=currentStar(s);
  if(t==="quest"){
   if(goldCount(s)!==64||!x||x.claimedBy!==null||s.position!=="planet"||!s.portals.eggs.some(e=>!e.hatched&&e.star===null))return fail("The dragon-line quest requires 64 integrated nodes, an available egg and the selected unoccupied star.");
   s.quest={star:x.id,node:0,visited:[0],moves:0};return pass("Dragon-line route begins. Traverse actual 600-cell edges toward the marked boundary.");
  }
  if(t==="questMove"){
   const q=s.quest;if(!x||!q||q.star!==x.id||!SKY.adj[q.node]?.includes(v))return fail("Choose an adjacent vertex on the active quest.");
   q.node=v;q.moves++;if(!q.visited.includes(v))q.visited.push(v);return pass("Traversed an edge. Distance to boundary: "+SKY.distance(v,SKY.target)+".");
  }
  if(t==="questFinish"){
   if(!x||s.quest?.star!==x.id||s.quest.node!==SKY.target||goldCount(s)!==64)return fail("Reach the marked boundary through the dragon-line route.");
   const a=updatePortal(s,{type:"completeDragonQuest",box:s.box,star:x.id,questEligible:true,questCompleted:true});
   if(!a.ok)return fail(a.reason);s.quest=null;s.position="star";return pass("Quest route earned to this star. You reached the stellar chamber; ordinary travel is still closed.");
  }
  if(t==="questReturn"){
   if(!x||s.position!=="planet"||!P.canReachStarViaQuest(s.portals,actor,x.id))return fail("Earn this star's route first.");
   s.position="star";s.quest=null;return pass("Returned to the star along your earned quest route.");
  }
  if(t==="claim"){
   if(!x||s.position!=="star")return fail("Reach the selected star along the quest.");
   const egg=s.portals.eggs.find(e=>!e.hatched&&e.star===null);
   const a=updatePortal(s,{type:"claimStar",star:x.id,egg:egg?.id});if(!a.ok)return fail(a.reason);return pass("Star claimed. Complete Stellar Incubation; the system remains landlocked.");
  }
  if(t==="hatch"){
   if(!x||s.position!=="star"||!forms.includes(v))return fail("Choose a dragon form at the claimed star.");
   const a=updatePortal(s,{type:"hatch",star:x.id});if(!a.ok)return fail(a.reason);s.forms[x.id]=v;return pass(v+" hatched. Dragon dominion opens this system to ordinary traversal!");
  }
  if(t==="travel"){
   if(!x||!["planet","star"].includes(s.position))return fail("Return from orbit first.");
   const a=updatePortal(s,{type:"travelOffPlanet",box:s.box,star:x.id});if(!a.ok)return fail("Landlocked: complete the dragon-line quest, claim the star, and unlock the dragon.");
   s.position="orbit";s.orbitSite="inner";return pass("Entered the open system's orbital sky. Ordinary off-planet travel is available.");
  }
  if(t==="orbitSite"){
   if(!x||s.position!=="orbit"||!P.canTravelOffPlanet(s.portals,s.box,x.id)||!["inner","outer","rim"].includes(v))return fail("Enter the open orbital sky first.");
   s.orbitSite=v;
   const key=x.id+":"+v;if(!s.surveyed.includes(key)){s.surveyed.push(key);add(1,1);return pass("Orbital survey complete. One raw material and fiber recovered.");}
   return pass("Returned to the surveyed orbital site.");
  }
  if(t==="lobby"){
   if(!x||s.position!=="orbit"||!P.starHasDominion(s.portals,x.id)||x.claimedBy!==actor||!P.meetsLobbyPrerequisites(s.portals,actor))return fail("The claim holder must establish dragon dominion and enter orbit.");
   s.position="lobby";return pass("Entered the local black-hole lobby preview. No live players or networking.");
  }
  if(t==="land"){s.position="planet";s.quest=null;return pass("Returned safely to the planet or portal hub.")}
 }
 if(s.region==="gate"&&t==="gate"){
  const i=s.gate;if(i>=gauntlet.length)return fail("The Gauntlet is complete.");
  if(!number(v,0,2)||v!==gauntlet[i][3])return fail("Inspect the evidence and reconsider. No progress is lost.");
  s.gate++;
  return pass(s.gate===gauntlet.length?"All thirteen trials completed. ORION's fictional Gate stands open; no real-world authority granted.":"Evidence trial passed. Next gate revealed.");
 }
 return fail("That action is not available here.");
}
export function replay(events){
 if(!Array.isArray(events)||events.length>30000)return null;
 let s=fresh();for(const e of events){const r=act(s,e);if(!r.ok)return null;s=r.state}
 return s;
}
