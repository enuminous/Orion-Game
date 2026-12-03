import { E } from "./engine.mjs";
import { R } from "./rules.mjs";
import assert from "node:assert/strict";
let n=0;const ok=(v,m)=>{assert.ok(v,m);n++};
const act=(s,type,value)=>E.reduce(s,{type,value});
const snapshot=x=>JSON.stringify(x);
// Bounded exhaustive checks for boolean policies and all index pairs.
for(let mask=0;mask<64;mask++){
 const [home,garden,playground,ascent,chronicles,gate]=Array.from({length:6},(_,i)=>!!(mask&(1<<i)));
 const u={home,garden,playground,ascent,chronicles,gate};
 ok(R.eligible("gate",u)===(home&&garden&&playground&&(ascent||chronicles)),"gate prerequisites");
 ok(R.eligible("playground",u)===(home&&garden),"playground prerequisites");
 ok(R.eligible("ascent",u)===(home&&garden&&playground),"ascent prerequisites");
 ok(R.eligible("chronicles",u)===(home&&garden&&playground),"chronicles prerequisites");
}
for(let mask=0;mask<32;mask++){
 const votes=Array.from({length:5},(_,i)=>!!(mask&(1<<i)));
 ok(R.canCapstone(votes)===(mask===31),"unanimous capstone");
 ok(R.canRecord(true,votes)===(mask===31),"recording requires all yes");
 ok(!R.canRecord(false,votes),"recording disabled");
}
ok(!R.canCapstone([])&&!R.canRecord(true,[])&&!R.canRecord(true,[true,1]),"fail closed");
for(let mask=0;mask<8;mask++){
 const [s,p,g]=Array.from({length:3},(_,i)=>!!(mask&(1<<i)));
 ok(R.understands(s,p,g)===(s||p||g),"translation policy");
}
for(let i=0;i<65;i++){
 ok(R.helpLevel(i)>=R.helpLevel(i-1)&&R.helpLevel(i)===Math.min(4,i),"help monotonic");
}
for(const quest of [true,false])for(const key of [true,false]){
 ok(R.canEnterSkybox("gated",1000,0,quest,key)===(quest||key),"gated access only quest or key");
}
ok(R.canEnterSkybox("open",0,10,false,false)&&!R.canEnterSkybox("level",9,10,false,false)&&R.canEnterSkybox("level",10,10,false,false),"skybox types");
ok(R.energy("garden")==="KRION"&&R.energy("playground")==="KRION"&&R.energy("gate")==="KRION"&&R.energy("ascent")==="Orion / Lightning"&&R.energy("chronicles")==="Kronos / Fire","energy classes");
let q=R.fresh();
ok(q.orbs.length===64&&R.matrix(q).every(x=>x===null),"empty lock matrix");
ok(!R.train(q,true)&&R.total(q)===0,"slot required");
for(let i=0;i<64;i++){
 ok(R.select(q,i)&&!R.train(q,false),"cannot train outside valid practice");
 for(let j=0;j<100;j++)ok(R.train(q,true),"accepted training");
 ok(!R.train(q,true)&&q.orbs[i].level===0&&q.orbs[i].pending===100,"cap and pending");
 const old=snapshot(q);R.meditate(q,false,true);ok(snapshot(q)===old,"unsafe meditation no changes");
 R.meditate(q,true,false);ok(!q.orbs[i].gold&&q.orbs[i].level===100,"max level without balance insufficient");
 R.meditate(q,true,true);ok(q.orbs[i].gold&&R.matrix(q)[i]===i,"safe balanced lock");
}
ok(R.lockedCount(q)===64&&R.total(q)===6400,"all locks after 6400 earned events");
for(let i=0;i<64;i++)for(let j=0;j<64;j++){
 const old=R.restore(q),before=R.total(old),set=R.group(i),sub=R.groupTotal(old,set);
 const moved=R.transfer(old,i,j,1),allowed=i!==j&&R.group(i)===R.group(j);
 ok(moved===allowed,"transfer admission");
 ok(R.total(old)===before&&R.groupTotal(old,set)===sub&&R.lockedCount(old)===64,"transfer conservation and permanence");
 if(!allowed)ok(snapshot(old)===snapshot(q),"refused transfer unchanged");
}
for(let i=0;i<1000;i++){ok(R.transfer(q,0,1,1),"out");ok(R.transfer(q,1,0,1),"back");}
ok(R.total(q)===6400&&q.orbs[0].energy===100&&q.orbs[1].energy===100,"no energy pumping loop");
ok(!R.transfer(q,0,1,-1)&&!R.transfer(q,0,1,101)&&!R.transfer(q,0,1,0.5),"invalid amounts refused");
let s=E.fresh("Rule test");s=act(s,"exit");s=act(s,"navigate","stone");s=act(s,"orbSelect",0);
s=act(s,"navigate","practice");s=act(s,"practice","wrong");ok(R.total(s.rules)===0,"wrong practice no reward");
for(let i=0;i<100;i++)s=act(s,"practice",E.elements[s.practiceTarget%4]);
ok(s.rules.orbs[0].pending===100&&s.rules.orbs[0].level===0&&R.total(s.rules)===100,"live practice pending");
s=act(s,"meditate");ok(s.rules.orbs[0].level===0,"wrong station no orb integration");
s=act(s,"navigate","meditation");for(let i=0;i<8;i++)s=act(s,"meditate");
ok(s.rules.orbs[0].gold&&R.lockedCount(s.rules)===1,"live safe meditation lock");
s=act(s,"navigate","stone");s=act(s,"orbTransfer",{from:0,to:1,amount:40});
ok(s.rules.orbs[0].energy===60&&s.rules.orbs[1].energy===40&&s.rules.orbs[0].gold,"live transfer");
s=act(s,"orbSelect",1);s=act(s,"navigate","practice");s=act(s,"practice",E.elements[s.practiceTarget%4]);
s=act(s,"navigate","meditation");s=act(s,"gardenRest");
ok(s.rules.orbs[1].level===0&&s.rules.orbs[1].pending===1,"wrong-world campfire action cannot integrate");
s=act(s,"gardenEnter");s=act(s,"gardenGo","campfire");s=act(s,"gardenRest");
ok(s.rules.orbs[1].level===1&&s.rules.orbs[1].pending===0,"Campfire integration");
s=act(s,"gardenGo","beds");s=act(s,"gardenPlant",0);s=act(s,"pause");
const saved=snapshot({rules:s.rules,inventory:s.inventory,garden:s.garden,pending:s.pending,skills:s.skills,xp:s.xp,orbs:s.orbs});
s=act(s,"escapePod");ok(s.world==="home"&&s.station==="meditation"&&s.paused,"escape available while paused");
ok(snapshot({rules:s.rules,inventory:s.inventory,garden:s.garden,pending:s.pending,skills:s.skills,xp:s.xp,orbs:s.orbs})===saved,"no escape loss");
s=act(s,"resume");const before=snapshot(s.rules);s=act(s,"avatar",{name:"Test",form:"Scaled",palette:"Gold"});ok(snapshot(s.rules)===before,"cosmetic changes preserve orbs");
const loaded=E.restore(JSON.parse(JSON.stringify(s)));ok(loaded.version===5&&snapshot(loaded.rules)===snapshot(s.rules)&&loaded.garden.plots[0]===1,"v4 roundtrip");
const v3=E.restore({...s,version:3,rules:undefined});ok(v3.version===5&&v3.garden.plots[0]===1&&R.total(v3.rules)===0&&v3.xp===s.xp,"v3 migration preserves garden, no fabricated locks");
const bad=R.restore({selected:99,orbs:[{level:0,pending:101,energy:-1,gold:true}]});ok(bad.selected===null&&!bad.orbs[0].gold&&bad.orbs[0].pending===0&&bad.orbs[0].energy===0,"malformed save");
console.log(JSON.stringify({ruleChecks:n,failed:0},null,2));
