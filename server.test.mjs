import assert from "node:assert/strict";
import { createRoomServer } from "./server.mjs";
const server=createRoomServer();
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
let n=0;const ok=(x,m)=>{assert.ok(x,m);n++};
async function req(path,method="GET",body,auth,extra={}){
 const r=await fetch(base+path,{method,headers:{"Content-Type":"application/json",...(auth?{Authorization:"Bearer "+auth}:{}),...extra},...(body===undefined?{}:{body:JSON.stringify(body)})});
 return [r.status,await r.json()];
}
try{
 const [sa,a]=await req("/api/session","POST",{name:"A"}),[sb,b]=await req("/api/session","POST",{name:"B"});
 ok(sa===201&&sb===201&&a.token!==b.token&&a.id!==b.id,"isolated sessions");
 ok((await req("/api/state"))[0]===401,"authentication required");
 ok((await req("/api/join","POST",{},a.token))[0]===403,"server pod exit required");
 for(const x of [a,b])ok((await req("/api/action","POST",{seq:1,action:{type:"exit"}},x.token))[0]===200,"server executes reducer");
 ok((await req("/api/action","POST",{seq:1,action:{type:"exit"}},a.token))[0]===409,"replay rejected");
 ok((await req("/api/action","POST",{seq:2,action:{type:"expHatch",value:"Dragon"}},a.token))[0]===400,"allowlist rejects unsupported action");
 let r=await req("/api/join","POST",{},a.token);ok(r[1].members.length===1&&!r[1].allConsent,"join fails closed");
 r=await req("/api/consent","POST",{yes:true},a.token);ok(r[1].allConsent&&!r[1].recording,"unanimity predicate only, no recording");
 r=await req("/api/join","POST",{},b.token);ok(r[1].members.length===2&&!r[1].allConsent,"membership change resets consent");
 await req("/api/consent","POST",{yes:true},a.token);r=await req("/api/consent","POST",{yes:true},b.token);ok(r[1].allConsent&&!r[1].recording,"two live sessions unanimous");
 r=await req("/api/consent","POST",{yes:false},a.token);ok(!r[1].allConsent,"one no stops permission");
 r=await req("/api/leave","POST",{},b.token);ok(r[1].members.length===1&&!r[1].allConsent,"leave resets consent");
 const q=await req("/api/action","POST",{seq:2,action:{type:"gardenEnter"}},a.token);
 ok(q[1].state.world==="garden"&&(await req("/api/state","GET",undefined,b.token))[1].state.world==="home","state isolation");
 ok((await req("/api/consent","POST",{yes:true},a.token,{Origin:"https://example.invalid"}))[0]===403,"cross-origin blocked");
 await req("/api/logout","POST",{},a.token);ok((await req("/api/state","GET",undefined,a.token))[0]===401,"logout revokes session");
 console.log(JSON.stringify({serverChecks:n,failed:0},null,2));
}finally{await new Promise(r=>server.close(r));}
