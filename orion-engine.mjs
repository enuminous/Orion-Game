// Unified local platform rules, separate from the introductory sandbox.
import {E} from "./engine.mjs";
import {G} from "./garden.mjs";
import {W} from "./worlds.mjs";
import {R} from "./rules.mjs";
import {SKY} from "./skybox.mjs";
import * as P from "./portal-rules.mjs";
import * as K from "./krion-practice.mjs";
import * as A from "./aristotle-mechanics.mjs";
import * as Learn from "./labs/ascent/model.mjs";
import {S} from "./sandbox.mjs";

export const roster=Object.freeze(["TORTOISE","OWL","OCTOPUS","GECKO","HIVE","EAGLE","CRAB","SHEPHERD","PULSE","CAT","FOX","SPIDER","RAVEN","DOLPHIN","ANT","MOTH","SHARK","PENGUIN","BAT","HEDGEHOG","CROCODILE","DRAGON","TURTLE","MAGPIE","WOLF","ELEPHANT","CHAMELEON","JELLYFISH","BEAVER","MANTIS","BISON","WEASEL","SALMON","ORCA","MOLE","LYNX","HORSE","TERMITE","PHOENIX","COBRA","WHALE","FALCON","RHINO","BONOBO","AXOLOTL","BUTTERFLY"]);
export const archetypes=Object.freeze(["HIVE","PULSE","SHEPHERD"]);
export const species=Object.freeze(roster.filter(x=>!archetypes.includes(x)));
export const elements=Object.freeze(["Fire","Water","Air","Earth","Lightning"]);
export const bodies=Object.freeze(["Plain","Winged","Armored","Aquatic"]);
export const skins=Object.freeze(["Crystal","Obsidian","Aurora"]);
export const path=Object.freeze([["engine","Engine",[]],["home","Singularity",["engine"]],["garden","Elder's Garden",["home"]],["playground","Playground",["garden"]],["ascent","The Ascent",["playground"]],["chronicles","Orion Chronicles",["playground"]],["gate","ORION's Gate",["ascent","chronicles"]]]);
const platformNames=Object.fromEntries(path.map(([k,v])=>[k,v]));
const localActor="Catalyst";
const finite=(x,lo,hi)=>Number.isSafeInteger(x)&&x>=lo&&x<=hi;
const limit=x=>Math.max(0,Math.min(100,x));
const plain=(s,max)=>typeof s==="string"?s.trim().slice(0,max):"";
const trainingTasks=Object.freeze(["observe","nurture","teach","listen"]);
export const polyKinds=Object.freeze([["linguistic","Linguistic companion","Translation"],["weaver","Orb Weaver","Fiber and weaving"],["lithovore","Lithovore","Mineral survey"]]);
const clone=x=>structuredClone(x);
export const getRegion=s=>s.core.world;
export const level=s=>s.rider?65:R.lockedCount(s.core.rules);
export const currentStar=s=>s.portals.stars.find(x=>x.id===s.star&&x.box===s.box);
export const knownGateStages=W.stages.map((x,i)=>i===12?["Shell","Return","What opens a landlocked system to ordinary travel?",["Complete the dragon-line quest, claim the star, incubate and hatch","Craft a rocket","Own a biome"],0]:x);
export const morphChain=Object.freeze(["BAT","HEDGEHOG","CROCODILE"]);
export const morphBoss=k=>morphChain.slice(0,k);
export const nodeTarget=(i,level)=>["Fire","Water","Air","Earth","Lightning"][(i+level)%5];
const routes=["lesson","quest","hands"];
const safe=s=>s.core.world==="home"||s.core.world==="garden"&&s.core.garden.zone==="campfire"||s.core.expansion.zone[s.core.world]==="camp";
const at=(s,region,zone)=>s.core.world===region&&(!zone||s.core.expansion.zone[region]===zone);
const noActive=s=>!s.intent||s.intent.status!=="playing";
const normalized=(s,op)=>{if(op==="inhale"){s.core.kronos=limit(s.core.kronos+12);s.core.orion=limit(s.core.orion-4)}else if(op==="exhale"){s.core.kronos=limit(s.core.kronos-8);s.core.orion=limit(s.core.orion+12)}else{s.core.kronos=50+Math.trunc((s.core.kronos-50)/2);s.core.orion=50+Math.trunc((s.core.orion-50)/2)}};
// RoundTwenty.Meters.isGold: equality; sandbox practice retains its own provisional neutral band.
const exactGold=s=>s.core.kronos===s.core.orion;
const training=s=>({creatureHandler:Object.values(s.companions).some(x=>x.care===4),architectCrafter:s.craft.assembled});
export const portalTraining=training;
export const canEnter=(s,id)=>id==="home"||path.some(([p,,requirements])=>p===id&&p!=="engine"&&requirements.some(x=>s.visited.includes(x)));
const defaults={hub:"Wristband",visual:"None",ear:false,safe:false,depth:false,raw:false,muted:"Neither"};
const newNode=()=>({level:0,pending:0,gold:false,energy:0});
const newDragon=(kind)=>({species:kind,body:"Plain",skin:"Crystal",archetypes:[],mastered:kind==="PHOENIX"?["Fire"]:[],pendingElement:null,active:kind==="PHOENIX"?["Fire"]:[],onFire:kind==="PHOENIX",slots:Array.from({length:80},newNode),selected:null});
export const morphNodes=d=>64+d.slots.filter(x=>x.gold).length;
const aquatic=new Set(["OCTOPUS","CRAB","DOLPHIN","SHARK","PENGUIN","CROCODILE","TURTLE","JELLYFISH","SALMON","ORCA","WHALE","AXOLOTL"]);
const aerial=new Set(["OWL","EAGLE","RAVEN","MOTH","BAT","MAGPIE","PHOENIX","FALCON","BUTTERFLY","DRAGON"]);
export function abilities(d){
 if(!d||!species.includes(d.species))return [];
 return [...new Set([aquatic.has(d.species)?"Dive":aerial.has(d.species)?"Glide":"Survey land",...({Plain:[],Winged:["Glide"],Armored:["Guard"],Aquatic:["Dive"]}[d.body]??[]),...d.archetypes.map(x=>({HIVE:"Build",PULSE:"Read currents",SHEPHERD:"Shelter"})[x])])];
}
export const phoenixPower=k=>finite(k,1,5)?(45-k)/40:null;
export const dragonMultiplier=d=>d.active.length?(d.species==="PHOENIX"?phoenixPower(d.active.length):1/(1+0.05*(d.active.length-1))):0;
export const renderMode=s=>s.wear.raw||s.wear.visual==="None"||!s.wear.depth||!s.wear.safe?"Raw Feed":s.core.kronos>s.core.orion&&s.wear.muted!=="Kronos"?"Kronos":s.core.orion>s.core.kronos&&s.wear.muted!=="Orion"?"Orion":"KRION";
export const geometry=s=>({world:s.core.world,zone:s.core.expansion.zone[s.core.world]??s.core.garden.zone,box:s.box,star:s.star,position:s.position});
export const fibonacciWord=n=>{if(!finite(n,0,12))return "";let w="L";for(let i=0;i<n;i++)w=Array.from(w,c=>c==="L"?"LS":"L").join("");return w;};
export const glossaryReply=(history,word)=>history.find(x=>x.word===word)?.meaning??null;
export const evidenceClusters=items=>new Set(items.filter(x=>x.outcome==="pass").map(x=>x.cluster)).size;
export function fresh(){
 const core=E.fresh();core.world="home";
 return {version:1,core,region:"engine",visited:["engine"],rider:false,surplus:[],surplusSelected:null,
  wear:{...defaults},companions:Object.fromEntries(polyKinds.map(([id])=>[id,{care:0,choice:null,giftUsed:false,portal:null}])),
  craft:{mode:"Display",frame:false,lens:false,assembled:false},portals:P.fresh(),box:"root",star:null,position:"planet",route:null,dragons:{},incubation:null,intent:null,
  orbGoal:null,dragonSurveys:[],systemPlans:{},dragonField:{},morphRound:0,morphAttempt:null,defense:{round:0,roll:null,won:0,triad:[]},bypass:[],apple:{weight:2,used:false},
  ascent:Learn.fresh(),learnedCommon:false,gauntlet:{stage:0,seen:false,attempts:0},
  evidence:{items:[],votes:Array(5).fill(false),approved:false,revision:1},glossary:[],valves:[0,0,0],valveDone:[],
  practice:K.freshPractice(),log:[],notice:"Enter the Engine to begin a separate local platform journey."};
}
const legacyGarden=new Set(["gardenRole","gardenGo","gardenPlant","gardenWater","gardenTend","gardenHarvest","gardenRestore","gardenBuild","gardenReview","gardenRework","gardenCancel","gardenRest","gardenObserve","gardenMycelial","gardenStorm","gardenMemorial","gardenPyramid"]);
const legacyExpansion=new Set(["expGo","expRest","expMove","expArenaObserve","expArenaCast","expBuildTile","expStudyChoose","expStudyRead","expStudyAnswer","expForge","expForgeUse","expCodex","expCharter","expCivicVote","expCityBuild","expCityRestore","expCityReview","expCityRework","expCityCancel"]);
const note=(s,m)=>{s.notice=m;s.log=[...s.log,m].slice(-25);return {ok:true,state:s,reason:m}};
const invalid=(s,m)=>({ok:false,state:s,reason:m});
function applyPortal(s,event){const r=P.step(s.portals,{actor:localActor,...event});if(r.ok)s.portals=r.state;return r;}
function addRaw(s,n){s.core.inventory.raw=Math.min(1000000,s.core.inventory.raw+n);}
function spendRaw(s,n){if(s.core.inventory.raw<n)return false;s.core.inventory.raw-=n;return true;}
function meditation(s){
 if(!safe(s))return false;
 normalized(s,"hold");
 const c=s.core;R.meditate(c.rules,true,exactGold(s));
 for(const item of c.pending)c.skills[item]=Math.min(1000000,c.skills[item]+1);c.pending=[];
 for(const o of s.surplus){o.level+=o.pending;o.pending=0;if(o.level===100&&exactGold(s))o.gold=true;}
 for(const d of Object.values(s.dragons)){
  for(const o of d.slots){o.level+=o.pending;o.pending=0;if(o.level===100&&exactGold(s))o.gold=true;}
  if(d.pendingElement&&exactGold(s)){d.mastered.push(d.pendingElement);d.pendingElement=null;}
 }
 if(R.lockedCount(c.rules)===64)s.rider=true;
 return true;
}
export function reduce(old,event){
 const fail=m=>invalid(old,m);
 if(!event||typeof event.type!=="string")return fail("Invalid action.");
 const t=event.type,v=event.value,s=clone(old),c=s.core,w=c.expansion,ok=m=>note(s,m);
 if(t==="pause"){c.paused=true;return ok("Paused. Progress retained.")}
 if(t==="resume"){c.paused=false;return ok("Resumed.")}
 if(c.paused)return fail("Resume first.");
 if(t==="enter"){
  if(!canEnter(s,v))return fail("Follow the platform route in order.");
  if(v==="home"){c.exited=true;c.world="home";c.station="meditation";}
  else if(v==="garden"){c.world="garden";c.garden.visited=true;c.garden.zone="house";}
  else {c.world=v;if(!w.visited.includes(v))w.visited.push(v);}
  if(!s.visited.includes(v))s.visited.push(v);
  s.region=v;s.position="planet";s.route=null;s.intent=null;s.incubation=null;s.morphAttempt=null;return ok("Entered "+platformNames[v]+".");
 }
 if(t==="escape"){
  if(s.region==="engine")return fail("Enter the Singularity first.");
  c.world="home";c.station="meditation";s.region="home";s.position="planet";s.route=null;s.incubation=null;s.intent=null;s.morphAttempt=null;return ok("Returned safely to the Singularity. Integrated and pending progress retained.");
 }
 if(s.region==="engine")return fail("Enter the Singularity first.");
 if(t==="breath"){if(!K.operations.slice(0,3).includes(v))return fail("Choose a breath practice.");normalized(s,v);return ok("Currents regulated.")}
 if(t==="meditate"){if(!meditation(s))return fail("Go to the Singularity or a Campfire to integrate.");return ok("Safe meditation integrated pending progress. Gold locks require equal currents.")}
 if(t==="orbSelect"){if(!R.select(c.rules,v))return fail("Choose an unlocked character node.");return ok("Training node "+(v+1)+" selected.")}
 if(t==="orbTrain"){
  const i=c.rules.selected,o=R.selected(c.rules);
  if(s.position!=="planet"||!o||v!==nodeTarget(i,o.level+o.pending)||!R.train(c.rules,true))return fail("Select an available node and match the displayed element.");
  normalized(s,"exhale");return ok("One training level pending. Meditate in a safe zone to integrate.");
 }
 if(t==="orbTransfer"){
  if(!R.transfer(c.rules,v?.from,v?.to,v?.amount))return fail("Use a locked source and another node in the same skill set. No transfer bonus.");
  return ok("Energy moved; level, lock and total energy preserved.");
 }
 if(t==="surplusCreate"){
  if(!s.rider||s.surplus.length>=1024)return fail("Complete the 64-node grid first. This local storage has a finite capacity of 1,024 extra orbs.");
  s.surplus.push(newNode());s.surplusSelected=s.surplus.length-1;return ok("An empty surplus orb is available for training.");
 }
 if(t==="surplusTrain"){
  const i=v?.index,o=finite(i,0,s.surplus.length-1)?s.surplus[i]:null;if(!o||o.gold||o.level+o.pending>=100||v.element!==nodeTarget(i,o.level+o.pending))return fail("Match the surplus orb's training element.");
  o.pending++;o.energy++;return ok("Surplus training pending.");
 }
 if(t==="surplusExchange"){
  const o=finite(v,0,s.surplus.length-1)?s.surplus[v]:null;if(!o?.gold||!s.rider)return fail("Only a surplus locked orb can be exchanged.");
  if(c.rules.orbs[0].energy+Math.ceil(o.energy/2)>R.ENERGY_CAP)return fail("Receiving orb storage full.");
  c.rules.orbs[0].energy+=Math.ceil(o.energy/2);s.surplus.splice(v,1);s.surplusSelected=null;return ok("Surplus energy exchanged at half, rounded up; the 64-node grid remains locked.");
 }
 if(t==="wear"){
  if(!v||!Object.hasOwn(defaults,v.key))return fail("Unknown UIAR preference.");
  const options={hub:["Wristband","Universal Stone"],visual:["None","Glasses","Lenses"],muted:["Neither","Kronos","Orion"]};
  if(Object.hasOwn(options,v.key)?!options[v.key].includes(v.value):typeof v.value!=="boolean")return fail("Invalid UIAR preference.");
  s.wear[v.key]=v.value;if(!s.wear.safe||s.wear.visual==="None")s.wear.depth=false;
  return ok("Assistive interface preference changed; character and map geometry unchanged.");
 }
 if(t==="glossary"){
  const word=plain(v?.word,48),meaning=plain(v?.meaning,200);if(!word||!meaning||s.glossary.length>=100||glossaryReply(s.glossary,word)!==null)return fail("Enter a new word and explanation; existing answers are retained.");
  s.glossary.push({word,meaning});return ok("Explanation retained. No need to ask twice.");
 }
 if(t==="practice"){
  if(!safe(s))return fail("Return to a safe practice room.");
  const r=K.practiceAction(s.practice,v);if(!r.ok)return fail(r.message);s.practice=r.state;return ok(r.message);
 }
 if(t==="filterSet"){
  if(!at(s,"home")||!finite(v?.index,0,2)||!finite(v?.value,0,3))return fail("Choose one of the three four-way valves at home.");
  s.valves[v.index]=v.value;return ok("Valve selected. Three independent choices give 64 configurations.");
 }
 if(t==="filterCheck"){
  if(!at(s,"home"))return fail("Use the Filter at the Singularity.");
  const id=s.valves[0]*16+s.valves[1]*4+s.valves[2];if(!s.valveDone.includes(id))s.valveDone.push(id);return ok("Observed configuration "+id+". Discovery, not automatic skill or authority.");
 }
 if(t==="identity"){
  if(!at(s,"chronicles","spaceport"))return fail("Visit Port Sable.");
  const p=w.identity;if(!p.species){if(!["Mirath","Traveler"].includes(v?.species))return fail("Choose an available species.");p.species=v.species;}
  if(!W.bodyTypes.includes(v?.body)||!archetypes.includes(v?.archetype))return fail("Choose a reachable body and archetype.");
  p.body=v.body;p.archetype=v.archetype;return ok("Identity updated; underlying species retained.");
 }
 if(legacyGarden.has(t)||legacyExpansion.has(t)){
  if(legacyGarden.has(t)&&s.region!=="garden")return fail("Enter Elder's Garden first.");
  if(legacyExpansion.has(t)&&!["playground","ascent","chronicles","gate"].includes(s.region))return fail("Enter a platform destination first.");
  if(t==="expGo"&&(v==="sun"||v==="market"))return fail("Use the current portal rules or the local workshop; historical routes are inactive.");
  if(t==="expGo"&&s.region==="chronicles"&&s.position!=="planet")return fail("Land before visiting another station.");
  if(t==="expRest"||t==="gardenRest"){if(!meditation(s))return fail("Rest at a safe zone.");return ok("Pending character and dragon training integrated.")}
  // A few legitimate idempotent controls must remain usable on revisits.
  if(t==="expGo"&&w.zone[s.region]===v)return ok("Already at this station.");
  if(t==="expStudyChoose"&&at(s,"ascent","classroom")&&v===w.study.index&&!w.study.seen)return ok("Lesson selected.");
  if(t==="expForgeUse"&&at(s,"ascent","forge")&&w.forge.length===3&&w.forge.every(i=>c.rules.orbs[i]?.gold)){
   normalized(s,"hold");return ok("Forged regulation ability used. No energy minted.");
  }
  // Historical modules execute only the compatible local actions. No old hatching or marketplace routes.
  const prev=JSON.stringify(c,(k,v)=>["last","log"].includes(k)?undefined:v);
  let next;try{next=E.reduce(c,{type:t,value:v})}catch{return fail("Invalid station action.")}
  if(JSON.stringify(next,(k,v)=>["last","log"].includes(k)?undefined:v)===prev)return fail(next.last||"Action unavailable.");
  s.core=next;return ok(next.last);
 }
 if(t==="educationalQuest"){
  if(!at(s,"playground","workshop")||s.ascent.stage!=="practice"||v!==Learn.count([3,4,2]))return fail("At the workshop, count 3 colors × 4 shapes × 2 materials before assembling a kit.");
  let q=Learn.reduce(s.ascent,{type:"route",value:"quest"});q=Learn.reduce(q,{type:"options",value:[3,4,2]});q=Learn.reduce(q,{type:"practice",value:v});s.ascent=q;s.educationalKit=true;
  return ok("Educational kit assembled. The same learning record is available in the Ascent; no school enrollment or credential.");
 }
 if(t==="watermelon"){
  if(!at(s,"ascent","classroom")||!finite(v,0,1000000)||v!==A.dryMass(100,9900,9800).kilograms)return fail("Conserve the 1 kg dry mass in the new 2% dry fraction.");
  if(!s.watermelon){s.watermelon=true;R.train(c.rules,true);}return ok("Watermelon Phase solved. The dry mass is unchanged.");
 }
 if(t==="ascent"){
  if(!at(s,"ascent","classroom"))return fail("Use the Ascent classroom.");
  if(!v||!["route","help","options","practice","begin","practiceAgain","submit"].includes(v.type))return fail("Invalid learning action.");
  const next=Learn.reduce(s.ascent,v);s.ascent=next;
  if(next.assessment?.score===Learn.questions.length)s.learnedCommon=true;
  return ok(next.notice);
 }
 if(t==="defenseTriad"){
  if(!at(s,"playground","plaza")||!["driver","passenger","filter"].includes(v))return fail("Choose a triad role in the Playground.");
  if(s.defense.triad.includes(v))s.defense.triad=s.defense.triad.filter(x=>x!==v);else s.defense.triad.push(v);return ok("Triad formation updated.");
 }
 if(t==="defense"){
  if(!at(s,"playground","plaza")||s.defense.triad.length!==3)return fail("Form Driver, Passenger and Filter first.");
  // Deterministic dice fixture cycles: replay-safe; no wagering, purchases or online randomness claims.
  const n=s.defense.round,tierRoll=1+(n*7+9)%20,threatLevel=1+(n*5+2)%6,actionRoll=1+(n*13+5)%20;
  const r=A.sanctuary({tierRoll,threatLevel,actionRoll,triad:{driver:true,passenger:true,filter:true}});
  s.defense.round++;s.defense.roll={tierRoll,threatLevel,actionRoll,...r};if(r.win)s.defense.won++;
  return ok(r.win?"Sanctuary holds.":"Regroup at dawn. No permanent loss.");
 }
 if(t==="bypass"){
  if(!at(s,"playground","plaza"))return fail("Visit the Playground.");
  const next=["observe","route","bridge"][s.bypass.length];if(v!==next)return fail("Inspect the obstruction and build a route around it in order.");
  s.bypass.push(v);if(s.bypass.length===3)addRaw(s,2);return ok(s.bypass.length===3?"Bypass complete: route around chaos, don't duplicate it.":"Bypass step complete.");
 }
 if(t==="apple"){
  if(!at(s,"playground","plaza")||s.apple.used)return fail("The Second Apple is used once per local life.");
  s.apple=A.appleOnce(s.apple);return ok("One-time fictional weight transformation recorded.");
 }
 if(t==="morphBoss"||t==="morphBreath"){
  if(!at(s,"playground","arena")||s.morphRound>=3)return fail("Visit the Polygon Arena and face the next cumulative morph round.");
  if(t==="morphBoss"){
   const next=["storm","relay","crossing"][s.morphRound];
   s.morphAttempt=K.begin(next);
   return ok("Challenge: "+morphBoss(s.morphRound+1).join(" + ")+". Complete its intent and meditate.");
  }
  const a=s.morphAttempt,r=a&&K.step(a,v);if(!r)return fail("Start the next morph encounter or choose an available practice action.");
  s.morphAttempt=r;
  if(r.status==="won"){s.morphRound++;R.train(c.rules,true);return ok("Cumulative encounter cleared: "+morphBoss(s.morphRound).join(" + ")+".");}
  return ok(r.status==="retry"?"Regroup. The previous morph rounds remain cleared.":"Encounter currents changed.");
 }
 if(t==="care"||t==="companionChoice"||t==="gift"){
  if(!at(s,"chronicles","pods"))return fail("Visit the POLY sanctuary.");
  if(!Object.hasOwn(s.companions,v?.id))return fail("Choose a companion on the POLY path.");const p=s.companions[v.id];
  if(t==="care"){
   if(trainingTasks[p.care]!==v.action)return fail("Complete the next care activity.");
   if(p.care===3&&s.portals.boxes.length>=101)return fail("The local skybox registry is full.");
   p.care++;
   if(p.care===4){p.choice="Independent";const r=applyPortal(s,{type:"lockAscendedPod",parent:"root",pod:v.id,ascensionComplete:true});if(!r.ok)return fail(r.reason);p.portal=r.id;return ok("Sapience: the fictional companion is free, and its original pod is now a lower-tier portal.");}
   return ok("Care activity complete.");
  }
  if(t==="companionChoice"){if(p.care!==4||!["Stay","Independent"].includes(v.choice))return fail("Choose an offered relationship after ascension.");p.choice=v.choice;return ok("Fictional relationship outcome recorded; no compelled labor.")}
  if(t==="gift"){if(p.care!==3||p.giftUsed)return fail("Only the once-only cooperative demonstration before ascension is available.");p.giftUsed=true;addRaw(s,1);return ok("A voluntary resource demonstration completed.")}
  return fail("Unknown companion action.");
 }
 if(t==="salvage"||t==="altar"||t==="craft"||t==="recycle"||t==="renew"){
  if(!at(s,"chronicles","spaceport"))return fail("Visit the Port Sable workshop.");
  if(t==="salvage"){addRaw(s,2);return ok("Surveyed two raw materials.")}
  if(t==="altar"){if(!A.altar(v))return fail("Choose Work, Display or Centre.");s.craft.mode=v;return ok("Altar shifted.")}
  if(t==="recycle"){if(c.inventory.product<=0||c.inventory.compost>=1000000)return fail("No product to recycle or storage full.");c.inventory.product--;c.inventory.compost++;return ok("Product returned to compost.")}
  if(t==="renew"){if(c.inventory.compost<=0||c.inventory.raw>=1000000)return fail("No compost to renew or storage full.");c.inventory.compost--;c.inventory.raw++;return ok("Compost returned to raw material.")}
  if(v==="frame"||v==="lens"){if(s.craft.mode!=="Work"||s.craft[v]||!spendRaw(s,v==="frame"?2:1))return fail("Expose the tools in Work mode and bring the needed material.");s.craft[v]=true;return ok("Crafted "+v+".")}
  if(v==="assemble"){if(s.craft.mode!=="Centre"||!s.craft.frame||!s.craft.lens||s.craft.assembled)return fail("Craft the frame and lens, then assemble in Centre mode.");s.craft.assembled=true;return ok("Architect/crafter training demonstrated.")}
  if(v==="product"&&s.craft.mode==="Work"&&c.inventory.product<1000000&&spendRaw(s,1)){c.inventory.product++;return ok("One raw material shaped into a product.");}
  return fail("Crafting prerequisites not met.");
 }
 if(t==="portal"||t==="box"||t==="attach"||t==="star"||t==="seed"||t==="routeStart"||t==="routeMove"||t==="routeFinish"||t==="routeReturn"||t==="claim"||t==="incubationStart"||t==="incubationStep"||t==="hatch"||t==="travel"||t==="orbitSite"||t==="lobby"||t==="land"){
  if(!at(s,"chronicles","skybox"))return fail("Visit the Sky Wheel.");
  const x=currentStar(s),pos=s.position;
  if(t==="portal"){if(pos!=="planet"||s.portals.boxes.length>=101||!spendRaw(s,2))return fail("Build from a planet with two materials; local capacity 100 boxes.");
   const r=applyPortal(s,{type:"createPortal",parent:s.box,kind:v,training:training(s)});return r.ok?ok("Built "+r.id+" without a dragon."):fail(r.reason);}
  if(t==="box"){
   const b=s.portals.boxes.find(b=>b.id===v),here=s.portals.boxes.find(b=>b.id===s.box);
   if(pos!=="planet"||!b||!(b.parent===s.box||here?.parent===b.id))return fail("Enter an adjacent portal door from the planet.");
   s.box=b.id;s.star=s.portals.stars.find(a=>a.box===b.id)?.id??null;s.route=null;return ok("Entered "+b.kind+".");
  }
  if(t==="attach"){if(pos!=="planet"||s.box==="root"||s.portals.stars.length>=200||!spendRaw(s,1))return fail("Enter a built skybox with one material; local capacity 200 stars.");
   const r=applyPortal(s,{type:"attachStar",box:s.box});if(!r.ok)return fail(r.reason);s.star=r.id;return ok("An unoccupied star is attached; its system is landlocked.");}
  if(t==="star"){if(pos!=="planet"||!s.portals.stars.some(a=>a.id===v&&a.box===s.box))return fail("Select a star in the current skybox.");s.star=v;s.route=null;return ok("Star selected.");}
  if(t==="seed"){if(!s.rider||R.lockedCount(c.rules)!==64||s.portals.eggs.length!==0)return fail("Complete the 64-node grid and safe rider meditation. One earned seed is supported per local profile.");
   const r=applyPortal(s,{type:"registerEgg",eligible:true});return r.ok?ok("Golden egg earned."):fail(r.reason);}
  if(t==="routeStart"){if(!x||pos!=="planet"||!s.rider||x.claimedBy!==null||!s.portals.eggs.some(g=>g.star===null&&!g.hatched))return fail("Select an unoccupied star after earning the dragon seed.");
   s.route={star:x.id,node:0,visited:[0]};return ok("Dragon-line quest: traverse the 600-cell edges to the marked boundary.");}
  if(t==="routeMove"){if(!x||s.route?.star!==x.id||!SKY.adj[s.route.node]?.includes(v))return fail("Choose an adjacent quest vertex.");s.route.node=v;if(!s.route.visited.includes(v))s.route.visited.push(v);return ok("Traversed one edge.");}
  if(t==="routeFinish"){if(!x||s.route?.star!==x.id||s.route.node!==SKY.target||!s.rider)return fail("Reach the boundary through the dragon-line quest.");
   const r=applyPortal(s,{type:"completeDragonQuest",box:s.box,star:x.id,questEligible:true,questCompleted:true});if(!r.ok)return fail(r.reason);s.route=null;s.position="star";return ok("Quest route earned. Ordinary travel remains closed.");}
  if(t==="routeReturn"){if(!x||pos!=="planet"||!P.canReachStarViaQuest(s.portals,localActor,x.id))return fail("Earn this star's quest route first.");s.position="star";return ok("Returned through the earned quest route.");}
  if(t==="claim"){if(!x||pos!=="star")return fail("Reach the star along the dragon-line quest.");const egg=s.portals.eggs.find(g=>g.star===null&&!g.hatched);
   const r=applyPortal(s,{type:"claimStar",star:x.id,egg:egg?.id});return r.ok?ok("Star claimed. Incubate before hatching."):fail(r.reason);}
  if(t==="incubationStart"){const egg=s.portals.eggs.find(g=>g.id===x?.egg);if(!x||pos!=="star"||x.claimedBy!==localActor||!egg||egg.hatched||egg.incubated)return fail("Claim an unhatched egg's star first.");
   s.incubation={star:x.id,run:K.begin("crossing")};return ok("Stellar incubation practice: complete the kinetic/flow crossing and integrate.");}
  if(t==="incubationStep"){if(!x||pos!=="star"||s.incubation?.star!==x.id)return fail("Start incubation at the claimed star.");const run=K.step(s.incubation.run,v);if(!run)return fail(K.actionReason(s.incubation.run,v));s.incubation.run=run;
   if(run.status==="won"){const r=applyPortal(s,{type:"incubate",star:x.id,incubationComplete:true});if(!r.ok)return fail(r.reason);return ok("Incubation completed through the practice. Choose a dragon species.");}
   return ok(run.status==="retry"?"Incomplete incubation. Retry without losing the claim.":"Incubation current changed.");}
  if(t==="hatch"){if(!x||pos!=="star"||!species.includes(v))return fail("Choose one of the 43 species at the incubated star.");const r=applyPortal(s,{type:"hatch",star:x.id});if(!r.ok)return fail(r.reason);s.dragons[x.id]=newDragon(v);return ok("Dragon hatched. Its species is permanent. This exact system is now traversable.");}
  if(t==="travel"){if(!x||!["planet","star"].includes(pos))return fail("Choose a star from the planet or quest chamber.");const r=applyPortal(s,{type:"travelOffPlanet",box:s.box,star:x.id});if(!r.ok)return fail("Landlocked until this star has dragon dominion.");s.position="orbit";return ok("Ordinary off-planet travel is open.");}
  if(t==="orbitSite"){if(!x||pos!=="orbit"||!P.canTravelOffPlanet(s.portals,s.box,x.id)||!["inner","outer","rim"].includes(v))return fail("Enter the open solar system.");s.orbitSite=v;return ok("Surveyed the "+v+" orbital region.");}
  if(t==="lobby"){if(!x||pos!=="orbit"||x.claimedBy!==localActor||!P.starHasDominion(s.portals,x.id))return fail("The claim holder needs dominion and orbital access.");s.position="lobby";return ok("Local black-hole lobby reached. No other players or online service connected.");}
  if(t==="land"){s.position="planet";s.route=null;s.incubation=null;return ok("Returned to the planet safely.");}
 }
 if(t.startsWith("dragon")){
  if(!at(s,"chronicles","skybox"))return fail("Visit the Sky Wheel.");
  const x=currentStar(s),d=x&&s.dragons[x.id];if(!d||!P.starHasDominion(s.portals,x.id))return fail("Unlock this star's dragon first.");
  if(t==="dragonBody"){if(!bodies.includes(v)||!training(s).creatureHandler)return fail("Body curation requires creature handling.");d.body=v;return ok("Body ability changed; species retained.")}
  if(t==="dragonSkin"){if(!skins.includes(v))return fail("Unknown skin.");d.skin=v;return ok("Cosmetic skin changed.")}
  if(t==="dragonArchetype"){if(!archetypes.includes(v)||d.archetypes.includes(v)||morphNodes(d)<65)return fail("Integrate a new dragon node to unlock an archetype.");d.archetypes.push(v);return ok("Archetype upgraded.")}
  if(t==="dragonLearn"){const next=elements[d.mastered.length];if(!next||v!==next||!exactGold(s)||d.pendingElement)return fail("Regulate at balance and learn the next element in order.");d.pendingElement=v;return ok("Element pending. Integrate in a safe zone.")}
  if(t==="dragonActive"){if(!Array.isArray(v)||new Set(v).size!==v.length||v.length<1||v.some((e,i)=>e!==d.mastered[i]))return fail("Select only mastered elements.");d.active=[...v];d.onFire=d.onFire&&v.includes("Fire");return ok("Mastered elements selected.")}
  if(t==="dragonFlame"){if(!d.mastered.includes("Fire"))return fail("Learn Fire first.");d.onFire=!d.onFire;return ok("Flame state changed, species and capabilities unchanged.")}
  if(t==="dragonUse"){
   if(!abilities(d).includes(v)||!["planet","orbit"].includes(s.position))return fail("Use a reachable ability in this dragon's system.");
   const key=x.id+":"+v;if(s.dragonSurveys.includes(key))return fail("That ability mission is already complete.");
   s.dragonSurveys.push(key);addRaw(s,1);return ok(v+" mission complete. One local material recovered.");
  }
  if(t==="dragonControl"){
   if(s.position!=="orbit"||!P.meetsSolarPrerequisites(s.portals,localActor,s.box,x.id)||!["Sanctuary","Survey","Workshop"].includes(v))return fail("Only the dominion holder in this solar-system skybox may set its local plan.");
   s.systemPlans[x.id]=v;return ok("Solar-system plan set to "+v+". No external ownership is conferred.");
  }
  if(t==="dragonField"){
   if(s.position!=="orbit")return fail("Enter this dragon's open orbit.");
   const missions=[["Fire"],["Fire","Water"],["Fire","Water","Air","Earth","Lightning"]];
   const i=s.dragonField[x.id]??0;if(i>=missions.length)return fail("All elemental field trials complete.");
   if(d.active.length!==missions[i].length||missions[i].some(e=>!d.active.includes(e))||dragonMultiplier(d)<.8)return fail("Select the required active elemental prefix; learn and meditate before advancing.");
   s.dragonField[x.id]=i+1;addRaw(s,2);return ok("Elemental field trial "+(i+1)+" complete. Actual play-earned resources added.");
  }
  if(t==="dragonTrain"){const i=v?.index,o=finite(i,0,79)?d.slots[i]:null;if(!o||o.gold||o.level+o.pending>=100||!d.active.includes(v.element)||v.element!==d.active[(i+o.level+o.pending)%d.active.length])return fail("Match the displayed active element for this node.");o.pending++;o.energy++;return ok("Dragon node training pending. Meditate in a safe zone.");}
  return fail("Unknown dragon action.");
 }
 if(t==="gateObserve"||t==="gateAnswer"){
  if(!at(s,"gate","threshold")||s.gauntlet.stage>=13)return fail("Visit an unfinished Gauntlet trial.");
  const g=s.gauntlet;if(t==="gateObserve"){g.seen=true;return ok("Trial evidence revealed.");}
  if(!g.seen)return fail("Observe the evidence first.");
  if(v!==knownGateStages[g.stage][4]){g.attempts++;return ok("Reconsider the evidence. No progress lost.");}
  g.stage++;g.seen=false;g.attempts=0;return ok("Trial passed. Next stage is available.");
 }
 if(t==="evidence"||t==="vote"||t==="publish"||t==="rework"||t==="governor"){
  if(!at(s,"gate","threshold")||s.gauntlet.stage!==13)return fail("Complete the thirteen local trials first.");
  const g=s.evidence;
  if(t==="governor"){
   const request={action:"mock-valve",footprint:["U1"],blast:2,residue:0,time:10,usesSoFar:0};
   const result=A.gateDecision({plight:v?.plight===true,attested:v?.map===true,residueKnown:v?.residue===true,standingDomains:v?.standing===true?["U1"]:[],authorized:v?.authority===true},request);
   s.governor=result;return ok(result.verdict+" — "+result.reason+". No action executed.");
  }
  if(t==="rework"){g.revision++;g.items=[];g.votes.fill(false);g.approved=false;return ok("Rework opened a new local revision. Previous publication is not current.");}
  if(g.approved)return fail("Rework before changing an approved revision.");
  if(t==="evidence"){if(!finite(v?.cluster,1,5)||!["pass","fail","veto"].includes(v?.outcome)||g.items.length>=30)return fail("Record a bounded fictional evidence result.");g.items.push({cluster:v.cluster,outcome:v.outcome});g.votes.fill(false);return ok("Evidence recorded; earlier votes reset for this revision.")}
  if(t==="vote"){if(!finite(v,0,4))return fail("Choose a hypothetical council seat.");g.votes[v]=!g.votes[v];return ok("Local fictional council choice recorded.")}
  if(!g.items.length||evidenceClusters(g.items)<2||!g.votes.every(Boolean)||v!==true)return fail("Prototype gate requires two positive evidence clusters, unanimous simulated seats and explicit human approval.");
  g.approved=true;return ok("Local fictional proposal approved. No real publication or external authority.");
 }
 return fail("Action unavailable in the unified platform.");
}
// A journal is replayed through the engine, never imported as a granted state.
export function replay(events){
 if(!Array.isArray(events)||events.length>50000)return null;
 let s=fresh();for(const event of events){const r=reduce(s,event);if(!r.ok)return null;s=r.state;}return s;
}
export const ORION=Object.freeze({sandbox:S,platform:{fresh,reduce,replay},source:{roster,species,archetypes},modules:{garden:G,worlds:W,rules:R,skybox:SKY,portal:P,practice:K,aristotle:A,ascent:Learn}});
