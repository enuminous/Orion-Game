import http from "node:http";
import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
import { E } from "./engine.mjs";
const root=dirname(fileURLToPath(import.meta.url));
const assets=new Set(["index.html","style.css","app.mjs","engine.mjs","rules.mjs","rules-ui.mjs","garden.mjs","garden-ui.mjs","skybox.mjs","worlds.mjs","worlds-ui.mjs","local-room.mjs","sandbox.mjs","sandbox-ui.mjs","sandbox.css"]);
const mime=p=>p.endsWith(".mjs")?"text/javascript; charset=utf-8":p.endsWith(".css")?"text/css; charset=utf-8":"text/html; charset=utf-8";
const token=()=>randomBytes(24).toString("hex");
const id=()=>randomBytes(8).toString("hex");
const MAX_SESSIONS=32,MAX_BODY=8192;
const safeName=x=>typeof x==="string"?x.trim().slice(0,24):"";
const allowedActions=new Set(["exit","navigate","gardenEnter","gardenHome","gardenGo","expEnter","expGo","expHome","escapePod","pause","resume","standing","study","practice","meditate","orbSelect","orbTransfer","gardenRole","gardenPlant","gardenWater","gardenTend","gardenHarvest","gardenRestore","gardenBuild","gardenReview","gardenRework","gardenCancel","gardenRest","gardenObserve","gardenMycelial","gardenStorm","gardenMemorial","gardenPyramid","expRest","expMove","expArenaObserve","expArenaCast","expStudyChoose","expStudyRead","expStudyAnswer","expGateObserve","expGateAnswer","expSkyMove","expSkyQuest","expSun"]);
export function createRoomServer(){
 const sessions=new Map(), room=new Set();
 let revision=0;
 const snapshot=()=>({revision,members:[...room].map(t=>sessions.get(t)).filter(Boolean).map(s=>({id:s.id,name:s.name,world:s.state.world,consent:s.consent})),allConsent:room.size>0&&[...room].every(t=>sessions.get(t)?.consent===true),recording:false});
 function send(res,status,value){
  res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});res.end(JSON.stringify(value));
 }
 async function read(req){
  let size=0,parts=[];for await(const p of req){size+=p.length;if(size>MAX_BODY)throw Error("body too large");parts.push(p);}return JSON.parse(Buffer.concat(parts).toString("utf8")||"{}");
 }
 const server=http.createServer(async(req,res)=>{
  try{
   const u=new URL(req.url,"http://127.0.0.1");
   // Reject browser cross-origin mutations (same-origin frontend only).
   const origin=req.headers.origin;
   if(origin&&origin!=="http://"+req.headers.host)return send(res,403,{error:"same-origin only"});
   if(req.method==="GET"&&!u.pathname.startsWith("/api/")){
    const p=u.pathname==="/"?"index.html":u.pathname.slice(1);if(!assets.has(p))return send(res,404,{error:"not found"});
    const data=await readFile(resolve(root,p));res.writeHead(200,{"Content-Type":mime(p),"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});return res.end(data);
   }
   if(req.method==="POST"&&u.pathname==="/api/session"){
    if(sessions.size>=MAX_SESSIONS)return send(res,503,{error:"local session limit"});
    const b=await read(req),t=token(),s={id:id(),name:safeName(b.name)||"Explorer",state:E.fresh(),consent:false,seq:0};sessions.set(t,s);return send(res,201,{token:t,id:s.id,state:s.state,seq:s.seq});
   }
   const t=(req.headers.authorization||"").replace(/^Bearer /,""),s=sessions.get(t);if(!s)return send(res,401,{error:"invalid session"});
   if(req.method==="GET"&&u.pathname==="/api/state")return send(res,200,{state:s.state,seq:s.seq,room:snapshot()});
   if(req.method==="POST"&&u.pathname==="/api/action"){
    const b=await read(req);if(b.seq!==s.seq+1)return send(res,409,{error:"sequence mismatch",seq:s.seq});
    if(!b.action||!allowedActions.has(b.action.type))return send(res,400,{error:"action outside development allowlist"});
    // The client sends only an action. Reducer is executed on server-owned state.
    s.state=E.reduce(s.state,b.action);s.seq++;revision++;return send(res,200,{state:s.state,seq:s.seq,room:snapshot()});
   }
   if(req.method==="POST"&&u.pathname==="/api/join"){
    if(!s.state.exited)return send(res,403,{error:"exit the pod on this server profile first"});
    if(!room.has(t)){room.add(t);for(const member of room)sessions.get(member).consent=false;revision++;}
    return send(res,200,snapshot());
   }
   if(req.method==="POST"&&u.pathname==="/api/consent"){
    if(!room.has(t))return send(res,403,{error:"join first"});
    const b=await read(req);if(typeof b.yes!=="boolean")return send(res,400,{error:"explicit boolean required"});
    s.consent=b.yes;revision++;return send(res,200,snapshot());
   }
   if(req.method==="POST"&&u.pathname==="/api/leave"){if(room.delete(t)){for(const member of room)sessions.get(member).consent=false;revision++;}s.consent=false;return send(res,200,snapshot());}
   if(req.method==="POST"&&u.pathname==="/api/logout"){room.delete(t);sessions.delete(t);for(const member of room)sessions.get(member).consent=false;revision++;return send(res,200,snapshot());}
   return send(res,404,{error:"not found"});
  }catch(err){if(!res.headersSent)send(res,400,{error:"invalid request"});else res.end();}
 });
 return server;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const port=Number(process.env.PORT||8787);
 createRoomServer().listen(port,"127.0.0.1",()=>console.log("ORION development room: http://127.0.0.1:"+port));
}
