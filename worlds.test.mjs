import { E } from "./engine.mjs";
import { W } from "./worlds.mjs";
import { R } from "./rules.mjs";
import assert from "node:assert/strict";
let n=0;const ok=(x,m)=>{assert.ok(x,m);n++},act=(s,type,value)=>E.reduce(s,{type,value}),snap=x=>JSON.stringify(x);
let s=E.fresh("Explorer");s=act(s,"expEnter","playground");ok(s.world==="home","garden prereq");s=act(s,"exit");s=act(s,"gardenEnter");s=act(s,"expEnter","playground");ok(s.world==="playground","playground opens after garden");s=act(s,"expGo","arena");
for(let round=0;round<3;round++){
 s=act(s,"expArenaCast",W.arenaTarget(round));ok(s.expansion.arena.completed===round,"evidence and position required");s=act(s,"expArenaObserve");
 const [x,y]=W.gridTarget(round);while(s.expansion.arena.x<x)s=act(s,"expMove","E");while(s.expansion.arena.x>x)s=act(s,"expMove","W");while(s.expansion.arena.y<y)s=act(s,"expMove","S");while(s.expansion.arena.y>y)s=act(s,"expMove","N");
 s=act(s,"expArenaCast",W.arenaTarget(round));ok(s.expansion.arena.completed===round+1,"round complete");
}
s=act(s,"expGo","workshop");s=act(s,"expBuildTile",{i:0,tile:"garden"});ok(s.expansion.schematic[0]==="garden","schematic persistence");
s=act(s,"expEnter","gate");ok(s.world==="playground","branch prereq");s=act(s,"expEnter","ascent");ok(s.world==="ascent","branch open");
for(let i=0;i<W.lessons.length;i++){s=act(s,"expStudyChoose",i);s=act(s,"expStudyRead");s=act(s,"expStudyAnswer",W.lessons[i][3]);ok(s.expansion.study.done.includes(i),"lesson solved");}
s=act(s,"expGo","codex");s=act(s,"expCodex","wrong");ok(!s.expansion.codex,"key required");s=act(s,"expCodex","5036120");ok(s.expansion.codex,"codex decoded");
s=act(s,"expEnter","gate");s=act(s,"expGo","threshold");for(let i=0;i<13;i++){s=act(s,"expGateAnswer",W.stages[i][4]);ok(s.expansion.gate.stage===i,"no unseen skip");s=act(s,"expGateObserve");s=act(s,"expGateAnswer",W.stages[i][4]);ok(s.expansion.gate.stage===i+1,"gauntlet stage");}
ok(s.expansion.gate.stage===13,"complete gauntlet");
s=act(s,"expEnter","chronicles");ok(s.world==="chronicles","chronicles accessible");s=act(s,"expIdentity",{species:"Mirath",body:"Scaled",archetype:"HIVE"});s=act(s,"expIdentity",{species:"Traveler",body:"Luminous",archetype:"PULSE"});ok(s.expansion.identity.species==="Mirath"&&s.expansion.identity.body==="Luminous","species immutable");
s=act(s,"expHarvest");s=act(s,"expGo","city");s=act(s,"expCharter");s=act(s,"expCityBuild","cantina");for(let i=0;i<3;i++)s=act(s,"expCityRestore","soil");s=act(s,"expCityReview");ok(s.expansion.city.proposal.rework,"Gaia rejects decline");s=act(s,"expCityRework");for(const k of W.healthKeys)s=act(s,"expCityRestore",k);s=act(s,"expCityReview");ok(!!s.expansion.city.proposal,"council required");for(let i=0;i<4;i++)s=act(s,"expCivicVote",i);s=act(s,"expCityReview");ok(s.expansion.city.built.includes("cantina")&&!s.expansion.city.proposal,"approved build");
s=act(s,"expGo","pods");for(let i=0;i<9;i++)s=act(s,"expPodCare","linguistic");ok(s.expansion.pods.linguistic.stage===3&&W.availableSpecies(s.expansion).includes("Linguistic Poly"),"ascended species");const raw=s.inventory.raw;s=act(s,"expPodWork","linguistic");ok(s.inventory.raw===raw,"no post-ascension labor");
s=act(s,"expGo","skybox");s=act(s,"expSun");ok(!s.expansion.sky.atSun,"quest gate");let limit=0;while(s.expansion.sky.node!==W.SKY.target&&limit++<120)s=act(s,"expSkyMove",W.SKY.hint(s.expansion.sky.node));ok(s.expansion.sky.node===W.SKY.target,"reachable quest vertex");s=act(s,"expSkyQuest");s=act(s,"expSun");ok(W.hasSun(s),"solar access");s=act(s,"expHatch","Dragon");ok(!s.expansion.dragon.species,"64 locks required");
for(const o of s.rules.orbs){o.level=100;o.gold=true;} // fixture: original rules.test exercises the 6400-event path.
s=act(s,"expHatch","Dragon");s=act(s,"expHatch","Phoenix");ok(s.expansion.dragon.species==="Dragon","hatch once, permanent species");
s=act(s,"expDragonSelect",0);s=act(s,"expDragonTrain","Fire");ok(s.expansion.dragon.slots[0].pending===1,"dragon pending");s=act(s,"expGo","camp");s=act(s,"expRest");ok(s.expansion.dragon.slots[0].level===1,"safe dragon integration");
s=act(s,"expGo","sun");s=act(s,"expMorph");ok(!s.expansion.dragon.morphed,"no premature morph");for(const o of s.expansion.dragon.slots){o.level=100;o.pending=0;o.gold=true;}s=act(s,"expMorph");ok(s.expansion.dragon.morphed,"144 locks required");
s=act(s,"expEnter","uiar");s=act(s,"expUIARDeep");ok(!s.expansion.uiar.deep,"unsafe gate");s=act(s,"expUIARSafe");s=act(s,"expUIARDeep");ok(s.expansion.uiar.deep,"safe demo");s=act(s,"expUIARSafe");ok(!s.expansion.uiar.deep,"unsafe clears");s=act(s,"expGo","consent");s=act(s,"expUIARRecord");ok(!R.canRecord(s.expansion.uiar.record,s.expansion.uiar.votes),"no unanimity");
const before=snap(s.expansion);s=act(s,"pause");s=act(s,"expUIARVote",0);ok(snap(s.expansion)===before,"paused no progression");s=act(s,"escapePod");ok(s.world==="home"&&s.paused&&snap(s.expansion)===before,"escape preserves all");
const restored=E.restore(JSON.parse(JSON.stringify(s)));ok(restored.version===5&&restored.expansion.dragon.morphed&&restored.expansion.gate.stage===13,"v5 roundtrip");const old=E.restore({...s,version:4,expansion:undefined});ok(old.version===5&&R.lockedCount(old.rules)===64&&old.garden.visited&&!old.expansion.visited.length,"v4 migration");
ok(W.SKY.vertices.length===120&&W.SKY.adj.every(a=>a.length===12)&&W.SKY.adj.reduce((n,a)=>n+a.length,0)===1440,"600-cell degree/count");
for(let i=0;i<120;i++){ok(Math.abs(W.SKY.vertices[i].reduce((n,x)=>n+x*x,0)-1)<1e-9,"unit vertex");ok(Number.isFinite(W.SKY.distance(0,i)),"connected graph");for(const j of W.SKY.adj[i])ok(W.SKY.adj[j].includes(i),"symmetric edge");}
console.log(JSON.stringify({worldChecks:n,failed:0},null,2));
