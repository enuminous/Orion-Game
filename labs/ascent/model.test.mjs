import assert from "node:assert/strict";
import {routes,questions,count,fresh,reduce,record} from "./model.mjs";
let n=0;
function ok(x,msg){assert.ok(x,msg);n++}
const act=(s,type,value)=>reduce(s,{type,value});
for(const id of Object.keys(routes)){
 let s=act(fresh(),"route",id);
 ok(s.route===id,"route switch");
 ok(act(s,"begin").stage==="practice","no assessment before practice");
 ok(!act(s,"practice",0).practicePassed,"wrong practice");
 s=act(s,"practice",24);ok(s.practicePassed,"practice");
 s=act(s,"begin");ok(s.stage==="assessment","common assessment");
 ok(act(s,"help").helpLevel===s.helpLevel,"no assessment hints");
 ok(act(s,"submit",[24]).stage==="assessment","incomplete rejected");
 ok(act(s,"submit",[30,32,NaN]).stage==="assessment","invalid rejected");
 s=act(s,"submit",[30,32,16]);ok(s.stage==="review"&&s.assessment.score===3,"all routes share assessment");
 const r=record(s);ok(r.credential==="NOT_ISSUED"&&r.authority==="NONE"&&r.humanExecution==="UNVERIFIED"&&r.gameProgression==="UNCHANGED","boundary");
 s=act(s,"practiceAgain");ok(s.stage==="practice"&&s.assessment===null,"retry");
 ok(act(s,"reset").practicePassed===false,"reset");
}
let s=fresh();for(let i=0;i<10;i++)s=act(s,"help");
ok(s.helpLevel===4,"help ladder capped");s=act(s,"practice",24);
s=act(s,"route","quest");ok(s.practicePassed&&s.routesVisited.length===2,"route does not erase practice");
s=act(s,"begin");s=act(s,"submit",[30,0,16]);ok(s.assessment.score===2,"incorrect outcome recorded");
ok(act(s,"route","hands").assessment.score===2,"switch retains assessment");
for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++)ok(count([a,b,c])===a*b*c,"count enumeration");
ok(questions.every(q=>count(q.options)===q.answer),"assessment answers");
ok(act(fresh(),"options",[1,0,2]).options.join(",")==="3,4,2","invalid options");
ok(!Object.hasOwn(record(fresh()),"name"),"no identity");
console.log(JSON.stringify({ascentChecks:n,failed:0}));
