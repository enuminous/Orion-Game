import assert from "node:assert/strict";
import { S } from "./sandbox.mjs";
let n=0;const ok=(x,m)=>{assert.ok(x,m);n++},act=(s,type,value)=>S.reduce(s,{type,value});
let s=S.fresh();
ok(s.page==="landing"&&S.platforms.length===5,"landing summaries");
ok(S.platforms[0][1].includes("Zero AI Automation")&&S.platforms[2][1].includes("real-world deployment")&&S.platforms[4][1].includes("ancestral tree"),"published platform definitions");
ok(S.guide.length===37&&S.guide.every(row=>row.length===5&&S.links[row[2]]&&S.sourceNames[row[2]]),"every entry classified and source-linked");
ok(S.guide.some(row=>row[0]==="Universal Stone")&&S.guide.some(row=>row[0]==="Codex of Everything")&&S.guide.some(row=>row[0]==="Architecture equation 10"),"recovered Guide family");
ok(S.guide.some(row=>row[0]==="Architecture equation 10"&&row[4]==="Interpretive architecture"),"interpretive equation separate");
ok(Object.keys(S.evidence).every(name=>S.guide.some(row=>row[0]===name))&&S.evidence["Architecture equation 10"].includes("could not be opened"),"recovered source qualification");
s=act(s,"enterTutorial");ok(s.page==="landing","cannot bypass landing");
s=act(s,"enter");ok(s.page==="singularity","enter room");
s=act(s,"openGuide");ok(s.page==="singularity","UIAR precedes guide");
s=act(s,"deviceDone","pod");ok(s.uiar===0,"cannot skip device");
s=act(s,"deep");ok(!s.deep,"unsafe map only");s=act(s,"safe");s=act(s,"deep");ok(s.deep,"safe simulated overlay");s=act(s,"safe");ok(!s.deep,"unsafe clears");
for(const d of S.devices){s=act(s,"deviceDone",d.id);ok(s.uiar===S.devices.indexOf(d)+1,"device order");}
s=act(s,"enterTutorial");ok(s.page==="singularity","guide first");
s=act(s,"openGuide");ok(s.page==="guide"&&S.guide.length>=19,"encyclopedia open");
s=act(s,"enterTutorial");ok(s.page==="guide","requires orientation");
s=act(s,"finishGuide");s=act(s,"enterTutorial");ok(s.page==="tutorial","ordered release");
s=act(s,"breath","hold");ok(!s.tutorialDone,"balance must be demonstrated");
s=act(s,"breath","inhale");ok(s.demonstrated&&!S.balanced(s),"currents change");
for(let i=0;i<6;i++)s=act(s,"breath","hold");
ok(S.balanced(s)&&s.tutorialDone&&S.score(s)===100,"regulated balance demonstrated");
s=act(s,"breath","exhale");ok(!S.balanced(s)&&s.tutorialDone&&S.score(s)<100,"history is not permanent current balance");
for(let i=0;i<6;i++)s=act(s,"breath","hold");ok(S.balanced(s)&&s.tutorialDone,"re-regulation possible");
const before=s.kronos;s=act(s,"pause");s=act(s,"breath","inhale");ok(s.kronos===before,"pause freezes gameplay");
s=act(s,"landing");ok(s.page==="landing"&&s.tutorialDone,"unrestricted return");
s=act(s,"resume");s=act(s,"enter");s=act(s,"openGuide");ok(s.page==="guide","review guide");
ok(S.restore(JSON.parse(JSON.stringify(s))).tutorialDone,"persist");
ok(S.restore({version:1,page:"tutorial",uiar:0,guideDone:true,tutorialDone:true}).page==="singularity","invalid saved bypass normalized");
for(let k=0;k<=100;k++)for(let o=0;o<=100;o++){
 let p={...S.fresh(),uiar:4,guideDone:true,page:"tutorial",kronos:k,orion:o};
 for(let i=0;i<6;i++)p=act(p,"breath","hold");ok(S.balanced(p),"meter convergence");
}
for(let i=0;i<10;i++)s=act(s,"help");ok(s.help===4,"help capped");s=act(s,"expEnter","garden");ok(s.page==="guide","no expansion route");
console.log(JSON.stringify({sandboxChecks:n,failed:0},null,2));
