import { E } from "./engine.mjs";
function runTests(E){
  let count=0;
  const ok=(b,name)=>{if(!b)throw Error("FAIL "+name);count++};
  const act=(s,type,value)=>E.reduce(s,{type,value});
  let s=E.fresh("Test");
  ok(s.kronos===50&&s.orion===50&&E.balance(s)===100,"initial meters");
  ok(E.lesson(s)[5]==="exit","initial lesson");
  s=act(s,"exit");s=act(s,"avatar",{name:"Pilot",form:"Scaled",palette:"Teal"});s=act(s,"council","Investigate first");s=act(s,"stone");
  ok(s.avatar.name==="Pilot"&&E.lesson(s)[5]==="practice","profile onboarding");
  for(let i=0;i<4;i++)s=act(s,"practice","wrong");
  ok(s.help===4&&s.xp===0,"never stuck ladder");
  s=act(s,"practice","Fire");ok(s.pending.length===1&&s.orbs===1,"practice");
  s=act(s,"meditate");ok(s.skills.Fire===1&&s.pending.length===0,"integration");
  s=act(s,"kitDeep");ok(!s.kit.deep,"unsafe gate");
  s=act(s,"kitSafe");s=act(s,"kitDeep");s=act(s,"kit");ok(s.done.includes("kit"),"safe kit lesson");
  s=act(s,"kitSafe");ok(!s.kit.deep,"unsafe resets");
  s=act(s,"polyPuzzle",1);ok(!s.puzzles.poly,"no lucky guess before evidence");
  s=act(s,"translate");s=act(s,"polyPuzzle",1);ok(s.puzzles.poly,"poly puzzle");
  s=act(s,"inspect");s=act(s,"stonePuzzle",2);ok(s.puzzles.stone,"stone puzzle");
  ok(!E.canHatch(s),"premature hatch");
  for(const ops of [["inhale","inhale"],["inhale"],["exhale"]]){
    s=act(s,"filterReveal");
    for(const op of ops)s=act(s,"filterOp",op);
    s=act(s,"filterCheck");
  }
  ok(s.filter.solved&&E.canHatch(s),"all filter visits");
  s=act(s,"egg","Welcome, friend");ok(s.egg.hatched&&E.completed(s)===E.lessons.length,"onboarding complete");
  const xp=s.xp;s=act(s,"egg","Who are you?");ok(s.xp===xp&&s.egg.greeting==="Welcome, friend","no duplicate hatch");
  s=act(s,"pause");const before=JSON.stringify(s.inventory);s=act(s,"craft");ok(JSON.stringify(s.inventory)===before,"paused action blocked");
  s=act(s,"resume");const sum=Object.values(s.inventory).reduce((a,b)=>a+b,0);for(const op of ["craft","recycle","renew"])s=act(s,op);ok(Object.values(s.inventory).reduce((a,b)=>a+b,0)===sum,"resource conservation");
  s=act(s,"skip");ok(E.lesson(s)===null,"skip guide");
  s=act(s,"resumeGuide");ok(E.completed(s)===11,"resume progress");
  const enc=new Set();
  for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
    const v=[a,b,c];enc.add(E.filterIndex(v));
    for(let n=1;n<=3;n++){
      ok(JSON.stringify(E.shift(E.shift(v,"inhale",n),"exhale",n))===JSON.stringify(v),"inverse operation");
      ok(JSON.stringify(E.shift(v,"hold",n))===JSON.stringify(v),"hold operation");
      let t=v;for(let i=0;i<4;i++)t=E.shift(t,"inhale",n);ok(JSON.stringify(t)===JSON.stringify(v),"four-step cycle");
    }
  }
  ok(enc.size===64,"exactly 64 configs");
  const back=E.restore(JSON.parse(JSON.stringify(s)));ok(back.egg.hatched&&back.avatar.name==="Pilot"&&back.filter.solved,"round trip");
  const dirty=E.restore({...s,kronos:999,kit:{safe:false,deep:true},filter:{valves:[-1,4,2],visit:5}});ok(dirty.kronos===50&&!dirty.kit.deep&&dirty.filter.valves.join(",")==="0,0,2","input validation");
  let bad=false;try{E.restore({version:999})}catch{bad=true}ok(bad,"reject unsupported version");
  for(let i=0;i<250;i++)s=act(s,"study");ok(s.kronos===100&&s.orion===0,"meter clamp");
  return {passed:count,failed:0};
}
console.log(JSON.stringify(runTests(E),null,2));
