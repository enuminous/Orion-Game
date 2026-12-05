import assert from "node:assert/strict";
import { S } from "./sandbox.mjs";
let n=0;const ok=(x,m)=>{assert.ok(x,m);n++},act=(s,type,value)=>S.reduce(s,{type,value});
let s=S.fresh();
ok(s.page==="landing"&&S.platforms.length===5,"landing summaries");
ok(S.platforms[0][1].includes("Zero AI Automation")&&S.platforms[2][1].includes("real-world deployment")&&S.platforms[4][1].includes("ancestral tree"),"published platform definitions");
ok(S.guide.length===70&&S.guide.every(row=>row.length===5&&S.links[row[2]]&&S.sourceNames[row[2]]),"every entry classified and source-linked");
ok(S.guide.some(row=>row[0]==="Universal Stone")&&S.guide.some(row=>row[0]==="Codex of Everything")&&S.guide.some(row=>row[0]==="Architecture equation 10"),"recovered Guide family");
ok(S.guide.some(row=>row[0]==="Architecture equation 10"&&row[4]==="Interpretive architecture"),"interpretive equation separate");
ok(Object.keys(S.evidence).every(name=>S.guide.some(row=>row[0]===name))&&S.evidence["Architecture equation 10"].includes("could not be opened"),"recovered source qualification");
ok(S.guide.filter(r=>r[3]==="Education").length===6,"six Ascent entries");
ok(S.guide.filter(r=>r[2]==="archive").length===20,"twenty archive entries");
ok(S.guide.filter(r=>r[2]==="archive").every(r=>S.evidence[r[0]]),"direct archive traceability");
ok(S.platforms[0][1].includes("independently accessible"),"school and game independent");
ok(S.guide.some(r=>r[0]==="Educational access port"&&r[1].includes("No port is active")),"port remains future");
ok(S.guide.some(r=>r[0]==="Human mastery and authorization"&&r[1].includes("not grant execution")),"authority distinct");
ok(S.guide.some(r=>r[0]==="Learner safeguarding"&&r[1].includes("No minor accounts")),"no live child service");
s=act(s,"ascent");ok(s.page==="landing","no Ascent destination added");
ok(S.guide.some(r=>r[0]==="Genesis Portal — training gate"&&r[1].includes("superseded")&&r[2]==="ruling5dec"),"new creation ruling");
ok(S.guide.some(r=>r[0]==="UIAR"&&r[1].includes("removable assistive technology")),"assistive UIAR");
ok(S.guide.some(r=>r[0]==="Gaia — consciousness"&&r[4]==="ORION theological cosmology"),"theology explicitly attributed");
s=act(s,"createPortal");ok(s.page==="landing","portal is not a new active sandbox destination");
ok(S.guide.some(r=>r[0]==="Dragon dominion — landlocked travel"&&r[1].includes("sole pre-dominion road")),"landlocked travel ruling");
s=act(s,"travelOffPlanet");ok(s.page==="landing","no ordinary travel destination in sandbox");
s=act(s,"enterTutorial");ok(s.page==="landing","cannot bypass landing");
s=act(s,"enter");ok(s.page==="singularity","enter room");
ok(S.canReviewDevice(s,0)&&!S.canReviewDevice(s,1)&&S.displayedDevice(s,3)===0,"first introduction ordered");
s=act(s,"openGuide");ok(s.page==="singularity","UIAR precedes guide");
s=act(s,"deviceDone","pod");ok(s.uiar===0,"cannot skip device");
s=act(s,"deep");ok(!s.deep,"unsafe map only");s=act(s,"safe");s=act(s,"deep");ok(s.deep,"safe simulated overlay");s=act(s,"safe");ok(!s.deep,"unsafe clears");
for(const d of S.devices){s=act(s,"deviceDone",d.id);ok(s.uiar===S.devices.indexOf(d)+1,"device order");ok(S.canReviewDevice(s,0)&&S.displayedDevice(s,0)===0,"earlier device review available");ok(S.displayedDevice(s,null)===Math.min(s.uiar,3),"default next introduction");}
for(let i=0;i<4;i++)ok(S.canReviewDevice(s,i)&&S.displayedDevice(s,i)===i,"all introduced device tabs available");
const reviewed=act(s,"deviceDone","watch");ok(reviewed.uiar===4,"review does not advance or reset");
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


import {stages,variant,begin,step,solve,available,isBalanced,actionReason,restorePractice,freshPractice,practiceAction} from "./krion-practice.mjs";
let kc=0;
const check=(x,m)=>{assert.ok(x,m);kc++};
const run=(p,t,v)=>practiceAction(p,{type:t,value:v});
let p=freshPractice();
check(!available(p,"crossing")&&!run(p,"practiceStart","crossing").ok,"mastery initially locked");
const wins=[];
for(const stage of stages){
 for(const v of stage.variants){
  check(available(p,v.id),"ordered availability "+v.id);
  p=run(p,"practiceStart",v.id).state;
  check(!run(p,"practiceStep","meditate").ok,"no integration before intent");
  check(!run(p,"practiceStep","act").ok,"no action without potential");
  let path=solve(p.attempt);
  check(Array.isArray(path)&&path.length<=v.limit,"finite solution "+v.id);
  for(const op of path){
   const prev=p.attempt, result=run(p,"practiceStep",op);
   check(result.ok,"legal path "+v.id+" "+op);
   p=result.state;
   check(p.attempt.k>=0&&p.attempt.k<=100&&p.attempt.o>=0&&p.attempt.o<=100&&p.attempt.spark>=0&&p.attempt.spark<=3,"bounded currents and potential");
   check(p.attempt.phase>=prev.phase&&p.attempt.phase<=v.phases.length,"intent progression");
   check(JSON.stringify(restorePractice(JSON.parse(JSON.stringify(p))))===JSON.stringify(p),"save/replay roundtrip");
  }
  check(p.attempt.status==="won"&&p.attempt.phase===v.phases.length&&isBalanced(p.attempt)&&p.attempt.last==="meditate","purpose and meditation required");
  check(p.completed.includes(stage.id),"stage integrated");
  check(!run(p,"practiceStep","inhale").ok,"completed attempt terminal");
  wins.push({practice:v.id,choices:path.length,budget:v.limit});
 }
}
check(p.completed.length===5&&p.intents.length===2,"five stages both intents");
let failed=run(p,"practiceStart","light").state;
for(let i=0;i<variant("light").limit;i++)failed=run(failed,"practiceStep","hold").state;
check(failed.attempt.status==="retry","hold alone cannot win");
check(failed.completed.length===5&&failed.intents.length===2,"retry retains integrated learning");
check(run(failed,"practiceStart","light").state.attempt.turn===0,"retry at own pace");
check(restorePractice({completed:["master"],attempt:{id:"crossing",history:[]}}).completed.length===0,"invalid stage prefix rejected");
let onboard=S.fresh();
check(S.reduce(onboard,{type:"practiceStart",value:"light"}).practice.attempt===null,"no onboarding bypass");
onboard=S.reduce(onboard,{type:"enter"});
for(const d of S.devices)onboard=S.reduce(onboard,{type:"deviceDone",value:d.id});
for(const type of ["openGuide","finishGuide","enterTutorial"])onboard=S.reduce(onboard,{type});
check(onboard.practice.attempt.id==="light","first practice starts after Guide");
onboard=S.reduce(onboard,{type:"pause"});const beforePractice=JSON.stringify(onboard.practice);
onboard=S.reduce(onboard,{type:"practiceStep",value:"inhale"});check(JSON.stringify(onboard.practice)===beforePractice,"pause blocks practice choices");
onboard=S.reduce(onboard,{type:"resume"});
for(const op of solve(onboard.practice.attempt))onboard=S.reduce(onboard,{type:"practiceStep",value:op});
check(onboard.practice.completed[0]==="first","sandbox reducer integrates actual intent");
for(const type of ["expEnter","createPortal","travelOffPlanet","ascent"])check(S.reduce(onboard,{type,value:"garden"}).page==="tutorial","platform remains separate");
check(S.restore(JSON.parse(JSON.stringify(onboard))).practice.completed[0]==="first","integrated progress survives restore");
console.log(JSON.stringify({krionChecks:kc,failed:0,wins},null,2));


import {helpLevel,practiceHelp} from "./krion-practice.mjs";
import {archiveCommit,archiveTree,sourceURL,guideArchiveSource,shelf,understands} from "./archive-sources.mjs";
import {readFileSync} from "node:fs";
let archiveChecks=0;
const verify=(x,m)=>{assert.ok(x,m);archiveChecks++};
const lock=JSON.parse(readFileSync(new URL("./archive/source-lock.json",import.meta.url),"utf8"));
verify(lock.commit===archiveCommit&&archiveTree.endsWith(archiveCommit),"pinned complete tree");
verify(lock.treeComplete===true&&lock.trackedFiles===4180&&lock.leanFiles===135,"expected inventory");
verify(Object.values(lock.groups).reduce((n,x)=>n+x.files,0)===lock.trackedFiles,"all root groups accounted for");
verify(Object.values(lock.groups).reduce((n,x)=>n+x.bytes,0)===lock.trackedBytes,"byte inventory reconciles");
verify(lock.technicalCatalog.filter(x=>x.path.endsWith(".lean")).length===135,"all Lean paths indexed");
verify(new Set(lock.technicalCatalog.map(x=>x.path)).size===lock.technicalCatalog.length,"unique technical paths");
const refs=new Set(lock.technicalCatalog.map(x=>x.path));
for(const x of shelf)verify(refs.has(x.path)&&x.url.startsWith("https://github.com/"+lock.repository+"/blob/"+archiveCommit+"/"),"source shelf exact path and pin");
for(const name of ["Never-Stuck tutorial","One Thing filter","Don't Panic","Translation safety","Glasses or lenses"]){
 const r=guideArchiveSource(name,"starter");verify(r&&refs.has(r.path),"specific Guide source: "+name);
}
for(const name of ["ORION execution gate — witnesses","Four-way role separation","Consensus texture"]){
 const r=guideArchiveSource(name,"archive");verify(r&&refs.has(r.path),"formal source in registry");
}
verify(sourceURL("ORION Platform Project Files/a b.md").includes("ORION%20Platform%20Project%20Files/a%20b.md"),"path encoded");
for(const pod of [false,true])for(const mastered of [false,true]){
 verify(understands("safety",pod,mastered),"safety always clear");
 verify(understands("ordinary",pod,mastered)===(pod||mastered),"translation truth table");
}
verify(!understands("invalid",true,true),"unknown kind rejected");
for(let i=0;i<=12;i++)verify(helpLevel(i)===Math.min(i,4),"Round 24 saturating ladder");
let assisted=run(freshPractice(),"practiceStart","light").state;
for(let attempt=1;attempt<=6;attempt++){
 for(let j=0;j<variant("light").limit;j++)assisted=run(assisted,"practiceStep","hold").state;
 verify(assisted.attempt.status==="retry"&&practiceHelp(assisted)===Math.min(attempt,4),"one rung per unsuccessful attempt");
 verify(assisted.failedTries.light===attempt&&assisted.completed.length===0,"record failure without awarding mastery");
 assisted=restorePractice(JSON.parse(JSON.stringify(assisted)));
 verify(practiceHelp(assisted)===Math.min(attempt,4),"restore retains help");
 assisted=run(assisted,"practiceStart","light").state;
 verify(practiceHelp(assisted)===Math.min(attempt,4)&&assisted.attempt.turn===0,"retry retains assistance");
}
const early=run(run(freshPractice(),"practiceStart","light").state,"practiceHelp","show").state;
verify(practiceHelp(early)===4&&early.attempt.turn===0,"skip to walkthrough without performing actions");
const manual=run(early,"practiceHelp","more").state;
verify(practiceHelp(manual)===4,"manual help does not lower top rung");
const restored=restorePractice({completed:[],intents:[],attempt:{id:"light",history:[]}});
verify(practiceHelp(restored)===0,"old save migrates");
let center=S.restore({version:1,uiar:4,guideDone:true,page:"tutorial"});
center=act(center,"practiceHelp","show");
verify(practiceHelp(center.practice)===4,"sandbox integrates manual help");
center=act(center,"pause");const prior=JSON.stringify(center.practice);center=act(center,"practiceStep","hold");
verify(JSON.stringify(center.practice)===prior,"pause retains attempt");
console.log(JSON.stringify({archiveChecks,failed:0}));
