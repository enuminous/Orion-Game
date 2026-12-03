// Optional loopback development transport, intentionally separate from browser profile storage.
export function installLocalRoom(root){
 if(!["localhost","127.0.0.1"].includes(location.hostname))return;
 const make=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const section=make("section");section.className="lore-panel spaced";section.append(make("h3","Local shared-room lab"),make("p","Optional loopback server. Separate temporary server profile; no cloud account, recording or production MMO. Open two browser tabs to test membership and consent."));
 const status=make("p","Disconnected"),name=make("input");name.placeholder="Fictional display name";name.maxLength=24;
 let session=null,busy=false;
 async function req(path,method="GET",body){const r=await fetch("/api/"+path,{method,headers:{"Content-Type":"application/json",...(session?{Authorization:"Bearer "+session.token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});const j=await r.json();if(!r.ok)throw Error(j.error||r.status);return j;}
 function run(fn){return async()=>{if(busy)return;busy=true;try{await fn()}catch(e){status.textContent="Local server: "+e.message;}finally{busy=false;}}}
 function b(label,fn){const x=make("button",label);x.onclick=run(fn);return x;}
 function display(room){status.textContent=room.members.length+" live sessions · unanimous consent: "+(room.allConsent?"yes":"no")+" · recording: off";members.replaceChildren();for(const m of room.members)members.append(make("li",m.name+" · "+m.world+" · "+(m.consent?"yes":"no")));}
 const members=make("ul");
 section.append(name,b("Connect",async()=>{if(session)await req("logout","POST",{});session=await req("session","POST",{name:name.value});const a=await req("action","POST",{seq:1,action:{type:"exit"}});session.seq=a.seq;display(await req("join","POST",{}));}),b("Refresh members",async()=>display((await req("state")).room)),b("Consent yes",async()=>display(await req("consent","POST",{yes:true}))),b("Consent no",async()=>display(await req("consent","POST",{yes:false}))),b("Leave",async()=>{if(session){display(await req("logout","POST",{}));session=null;status.textContent="Disconnected";}}),status,members);
 root.append(section);
}
