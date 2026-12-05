import assert from "node:assert/strict";
import {ORION,roster,species,archetypes,path,canEnter,level,nodeTarget,portalTraining,currentStar,abilities,phoenixPower,dragonMultiplier,morphNodes,renderMode,geometry,evidenceClusters,fibonacciWord,knownGateStages,glossaryReply} from "./orion-engine.mjs";
const {platform:E,modules:{rules:R,portal:P,skybox:SKY,practice:K,worlds:W}}=ORION;
let checks=0,s=E.fresh(),events=[];
function ok(v,m){assert.ok(v,m);checks++}
function equal(a,b,m){assert.deepEqual(a,b,m);checks++}
function doIt(type,value=null){const ev={type,value},r=E.reduce(s,ev);ok(r.ok,type+": "+r.reason);s=r.state;events.push(ev);return s;}
function deny(type,value=null){const before=s,r=E.reduce(s,{type,value});ok(!r.ok,type+" should deny");ok(r.state===before,"denial is atomic");}
function calm(){for(let i=0;i<7;i++)doIt("breath","hold");}
function rest(){calm();doIt("meditate");}
function travel(id){doIt("enter",id)}
function zone(id){doIt("expGo",id)}
function solveRun(run,type){const sol=K.solve(run);ok(Array.isArray(sol),"solvable "+run.id);for(const x of sol)doIt(type,x);}
ok(roster.length===46&&species.length===43&&new Set(roster).size===46,"exact source roster split");
ok(archetypes.every(x=>!species.includes(x))&&species.includes("WHALE")&&species.includes("PHOENIX"),"distinct archetypes");
for(let i=1;i<=5;i++)equal(phoenixPower(i),(45-i)/40,"phoenix taper");
equal(fibonacciWord(4),"LSLLSLSL","Fibonacci substitution");
equal(evidenceClusters([{cluster:1,outcome:"pass"},{cluster:1,outcome:"pass"},{cluster:2,outcome:"fail"}]),1,"correlated evidence deduplicates");
deny("enter","garden");deny("enter","playground");deny("enter","gate");deny("orbSelect",0);
travel("home");deny("enter","chronicles");deny("enter","gate");
const geom=geometry(s);doIt("wear",{key:"hub",value:"Universal Stone"});doIt("wear",{key:"visual",value:"Glasses"});
doIt("wear",{key:"depth",value:true});equal(renderMode(s),"Raw Feed","unsafe overlay denied");
doIt("wear",{key:"safe",value:true});doIt("wear",{key:"depth",value:true});doIt("breath","inhale");equal(renderMode(s),"Kronos","kinetic overlay");equal(geometry(s),geom,"rendering cannot change geometry");
doIt("wear",{key:"visual",value:"None"});equal(renderMode(s),"Raw Feed","off switch");equal(geometry(s),geom,"disconnect preserves location");
doIt("glossary",{word:"example",meaning:"local label"});deny("glossary",{word:"example",meaning:"overwrite"});equal(glossaryReply(s.glossary,"example"),"local label","answer retained");
for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){[a,b,c].forEach((v,i)=>doIt("filterSet",{index:i,value:v}));doIt("filterCheck");}
equal(s.valveDone.length,64,"all 64 Filter configurations reachable");equal(R.lockedCount(s.core.rules),0,"observation does not mint skill");
doIt("practice",{type:"practiceStart",value:"light"});for(const op of K.solve(s.practice.attempt))doIt("practice",{type:"practiceStep",value:op});
equal(s.practice.completed,["first"],"shared practice uses approved model");deny("practice",{type:"practiceStart",value:"crossing"});
travel("garden");deny("enter","gate");doIt("gardenGo","beds");for(const t of ["gardenPlant","gardenWater","gardenTend","gardenHarvest"])doIt(t,0);
equal(s.core.garden.harvests,1,"cultivation works");
doIt("gardenGo","table");doIt("gardenBuild","rain");doIt("gardenRestore","soil");doIt("gardenRestore","soil");doIt("gardenRestore","soil");doIt("gardenReview");equal(s.core.garden.project.status,"rework","declining Gaia signal blocks build");
doIt("gardenRework");for(const k of ["soil","water","biodiversity"])doIt("gardenRestore",k);doIt("gardenReview");ok(s.core.garden.built.includes("rain"),"environmental recovery required");
doIt("gardenGo","fence");doIt("gardenGo","mycelial");doIt("gardenObserve");doIt("gardenMycelial","connect");ok(s.core.garden.solved.includes("mycelial"),"micro-world discovery");
travel("playground");deny("enter","gate");deny("defense");
for(const v of ["driver","passenger","filter"])doIt("defenseTriad",v);doIt("defense");ok(s.defense.roll.ok&&!s.defense.roll.permanentLoss,"triad defense");
deny("bypass","bridge");for(const x of ["observe","route","bridge"])doIt("bypass",x);equal(s.bypass.length,3,"bypass sequence");
doIt("apple");equal(s.apple,{weight:4,used:true},"once-only transform");deny("apple");
zone("arena");doIt("expArenaObserve");doIt("expMove","E");doIt("expMove","E");doIt("expMove","S");doIt("expArenaCast","Water");equal(s.core.expansion.arena.completed,1,"arena movement and casting");
for(let i=0;i<3;i++){doIt("morphBoss");solveRun(s.morphAttempt,"morphBreath");equal(s.morphRound,i+1,"sequential cumulative morph battle");}
deny("morphBoss");
zone("workshop");doIt("expBuildTile",{i:0,tile:"path"});equal(s.core.expansion.schematic[0],"path","schematic retained");deny("educationalQuest",12);doIt("educationalQuest",24);ok(s.educationalKit&&s.ascent.practicePassed,"world quest transfers practice record");
travel("ascent");doIt("watermelon",50);ok(s.watermelon,"dry mass puzzle");
for(let i=0;i<W.lessons.length;i++){doIt("expStudyChoose",i);doIt("expStudyRead");doIt("expStudyAnswer",W.lessons[i][3]);}
equal(s.core.expansion.study.done.length,8,"eight local lessons");
for(const route of ["quest","hands","lesson"])doIt("ascent",{type:"route",value:route});
doIt("ascent",{type:"practice",value:24});doIt("ascent",{type:"begin"});doIt("ascent",{type:"submit",value:[30,32,16]});ok(s.learnedCommon,"common self-check");
zone("codex");doIt("expCodex","5036120");ok(s.core.expansion.codex,"knowledge gate");
travel("chronicles");doIt("identity",{species:"Traveler",body:"Human-form",archetype:"HIVE"});doIt("identity",{species:"Mirath",body:"Scaled",archetype:"PULSE"});equal(s.core.expansion.identity.species,"Traveler","species immutable");
zone("skybox");deny("portal","planet");deny("seed");deny("expHatch","DRAGON");deny("expGo","sun");
zone("pods");for(const action of ["observe","nurture","teach","listen"])doIt("care",{id:"linguistic",action});
ok(portalTraining(s).creatureHandler,"earned handling");ok(!!s.companions.linguistic.portal,"ascended pod locked into portal");
deny("gift",{id:"linguistic"});doIt("companionChoice",{id:"linguistic",choice:"Stay"});deny("care",{id:"linguistic",action:"listen"});
zone("spaceport");for(let i=0;i<5;i++)doIt("salvage");deny("craft","frame");doIt("altar","Work");doIt("craft","frame");doIt("craft","lens");deny("craft","assemble");doIt("altar","Centre");doIt("craft","assemble");ok(portalTraining(s).architectCrafter,"craft training earned");
zone("city");doIt("expCharter");doIt("expCityBuild","cantina");for(const k of ["soil","water","biodiversity"])doIt("expCityRestore",k);for(let i=0;i<4;i++)doIt("expCivicVote",i);doIt("expCityReview");ok(s.core.expansion.city.built.includes("cantina"),"city recovery and explicit review");
zone("skybox");doIt("portal","solar-system");const system=s.portals.boxes.at(-1).id;doIt("box",system);doIt("attach");const first=s.star;doIt("portal","planet");const nested=s.portals.boxes.at(-1).id;doIt("box",nested);doIt("attach");const second=s.star;deny("travel");doIt("box",system);doIt("star",first);deny("travel");deny("routeStart");deny("claim");
doIt("escape");equal(s.region,"home","safe return");
let trained=0;
for(let i=0;i<64;i++){
 doIt("orbSelect",i);
 for(let j=0;j<100;j++){const o=s.core.rules.orbs[i];doIt("orbTrain",nodeTarget(i,o.level+o.pending));trained++;}
 // Pending levels must be integrated, and equal-current meditation locks a max node.
 rest();
 ok(s.core.rules.orbs[i].gold,"trained node "+i+" gold");
}
equal(trained,6400,"all character levels earned by actual reducer actions");
equal(R.lockedCount(s.core.rules),64,"matrix complete");equal(level(s),65,"safe rider meditation");
const energy=R.total(s.core.rules);doIt("orbTransfer",{from:0,to:1,amount:7});equal(R.total(s.core.rules),energy,"transfer conservation");deny("orbTransfer",{from:0,to:16,amount:1});ok(s.core.rules.orbs[0].gold,"drain preserves lock");
doIt("surplusCreate");for(let j=0;j<100;j++){const o=s.surplus[0];doIt("surplusTrain",{index:0,element:nodeTarget(0,o.level+o.pending)});}rest();ok(s.surplus[0].gold,"surplus lock");doIt("surplusExchange",0);equal(s.surplus.length,0,"only surplus exchanged");equal(R.lockedCount(s.core.rules),64,"grid preserved");
travel("ascent");zone("forge");doIt("expForge",[0,1,2]);doIt("expForgeUse");equal(s.core.expansion.forge,[0,1,2],"mastered-node forge");
travel("chronicles");zone("skybox");if(s.box!==system){doIt("box",system);}doIt("star",first);doIt("seed");deny("seed");deny("travel");doIt("routeStart");deny("routeMove",SKY.target);
let hops=0;while(s.route.node!==SKY.target){doIt("routeMove",SKY.hint(s.route.node));hops++;ok(hops<20,"route finite");}
doIt("routeFinish");deny("travel");doIt("claim");deny("travel");deny("hatch","PHOENIX");
doIt("incubationStart");solveRun(s.incubation.run,"incubationStep");deny("travel");deny("hatch","HIVE");doIt("hatch","PHOENIX");ok(P.starHasDominion(s.portals,first),"hatch establishes exact star dominion");ok(!P.starHasDominion(s.portals,second),"no inheritance");deny("hatch","WHALE");
let d=s.dragons[first];ok(d.onFire&&d.mastered[0]==="Fire","phoenix hatches active");equal(morphNodes(d),64,"64 base plus 80 new nodes");const ab=abilities(d);doIt("dragonSkin","Aurora");equal(abilities(s.dragons[first]),ab,"skin cosmetic");doIt("dragonBody","Aquatic");ok(abilities(s.dragons[first]).includes("Dive"),"body changes ability");
doIt("travel");doIt("dragonUse","Dive");deny("dragonUse","Dive");doIt("dragonControl","Sanctuary");equal(s.systemPlans[first],"Sanctuary","system control gated");doIt("dragonField");equal(s.dragonField[first],1,"active element actual mission");doIt("lobby");equal(s.position,"lobby","black-hole local access");doIt("land");doIt("box",nested);doIt("star",second);deny("travel");deny("routeReturn");deny("lobby");doIt("box",system);doIt("star",first);
for(let i=1;i<5;i++){
 calm();doIt("dragonLearn",["Fire","Water","Air","Earth","Lightning"][i]);deny("dragonActive",["Fire",["Fire","Water","Air","Earth","Lightning"][i]]);
 zone("camp");rest();zone("skybox");ok(s.dragons[first].mastered.length===i+1,"element integrated only in safe zone");
}
doIt("dragonActive",["Fire","Water"]);doIt("travel");doIt("dragonField");doIt("dragonActive",["Fire","Water","Air","Earth","Lightning"]);doIt("dragonField");equal(s.dragonField[first],3,"field trials complete");doIt("land");equal(dragonMultiplier(s.dragons[first]),1,"phoenix taper at five");
let dragonTrained=0;
for(let i=0;i<80;i++){for(let j=0;j<100;j++){const d=s.dragons[first],o=d.slots[i];doIt("dragonTrain",{index:i,element:d.active[(i+o.level+o.pending)%d.active.length]});dragonTrained++;}
 // Node integration at a safe station; no active star visit is needed after landing.
 zone("camp");rest();zone("skybox");
 ok(s.dragons[first].slots[i].gold,"harmonic lock "+i);}
equal(dragonTrained,8000,"80 new harmonic nodes earned");
equal(morphNodes(s.dragons[first]),144,"full dragon morph");doIt("dragonArchetype","HIVE");ok(abilities(s.dragons[first]).includes("Build"),"archetype capability");doIt("dragonUse","Build");equal(s.dragons[first].species,"PHOENIX","species remains permanent");
travel("gate");deny("publish",true);
for(let i=0;i<13;i++){deny("gateAnswer",knownGateStages[i][4]);doIt("gateObserve");doIt("gateAnswer",knownGateStages[i][4]);}
equal(s.gauntlet.stage,13,"ordered Gauntlet");
doIt("evidence",{cluster:1,outcome:"pass"});doIt("evidence",{cluster:1,outcome:"pass"});for(let i=0;i<5;i++)doIt("vote",i);deny("publish",true);
doIt("evidence",{cluster:2,outcome:"pass"});for(let i=0;i<5;i++)doIt("vote",i);deny("publish",false);doIt("publish",true);ok(s.evidence.approved,"local explicit council and human decision");doIt("rework");ok(!s.evidence.approved&&s.evidence.revision===2,"rework retracts approval");
doIt("governor",{plight:true,map:true,residue:true,standing:true,authority:false});equal(s.governor.verdict,"HALT_OR_REVERSE","capability not authority");
doIt("governor",{plight:true,map:true,residue:true,standing:true,authority:true});equal(s.governor.verdict,"COMMIT","bounded eligibility");equal(s.governor.executed,false,"no real execution");
doIt("pause");deny("enter","home");deny("breath","hold");doIt("resume");doIt("escape");
const last=s;const restored=E.replay(events);equal(restored,last,"complete journey reconstructed from actions");
equal(E.replay([{type:"enter",value:"gate"}]),null,"invalid journal rejected");
equal(E.replay([{type:"enter",value:"home"},{type:"hatch",value:"DRAGON"}]),null,"no imported hatch grant");
console.log(JSON.stringify({unifiedChecks:checks,failed:0,characterTrainingActions:trained,dragonTrainingActions:dragonTrained,journeyActions:events.length,characterLocks:R.lockedCount(s.core.rules),dragonMorph:morphNodes(s.dragons[first]),platforms:s.visited.length,gauntlet:s.gauntlet.stage,starRouteHops:hops},null,2));
