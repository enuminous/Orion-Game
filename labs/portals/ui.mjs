import {fresh,step,canCreatePortalSkybox,meetsSolarPrerequisites,meetsLobbyPrerequisites,canReachStarViaQuest,starHasDominion,canTravelOffPlanet} from "../../portal-rules.mjs";
const $=id=>document.getElementById(id);let s=fresh();
const actor=()=>$("actor").value;
const training=()=>({creatureHandler:$("handler").checked,architectCrafter:$("crafter").checked});
function fill(id,rows){const p=$(id),old=p.value;p.replaceChildren();for(const [value,label] of rows){const o=document.createElement("option");o.value=value;o.textContent=label;p.append(o)}if(rows.some(x=>x[0]===old))p.value=old}
function render(){const a=actor();fill("parent",s.boxes.map(b=>[b.id,b.id+" · "+b.kind+(b.owner?" · "+b.owner:"")]));fill("star",s.stars.map(x=>[x.id,x.id+" · "+x.box+(x.dragon?" · dragon hatched":x.claimedBy?" · claimed by "+x.claimedBy:" · unoccupied")]));fill("egg",s.eggs.filter(e=>e.owner===a).map(e=>[e.id,e.id+(e.star?" · "+e.star:" · unassigned")]));
 $("creation").textContent=canCreatePortalSkybox(training())?"Training gate satisfied; dragon is not required.":"Both training findings are required.";
 const selected=s.stars.find(x=>x.id===$("star").value);
 $("quest-status").textContent="Actor's quest route to selected star: "+(selected&&canReachStarViaQuest(s,a,selected.id)?"EARNED":"NOT EARNED");
 $("travel").textContent="Selected star: "+(!selected?"NO STAR":canTravelOffPlanet(s,selected.box,selected.id)?"OPEN — ordinary traversal": "LANDLOCKED — quest route only");
 $("solar").textContent="Selected star solar-system control prerequisites: "+(selected&&meetsSolarPrerequisites(s,a,selected.box,selected.id)?"MET":"NOT MET");
 $("lobby").textContent="Black hole lobby prerequisites: "+(meetsLobbyPrerequisites(s,a)?"MET":"NOT MET");
 $("tree").replaceChildren();for(const b of s.boxes){const d=document.createElement("div");d.className="tree-row";d.textContent=b.id+" · "+b.kind+" · parent: "+(b.parent??"none")+" · owner: "+(b.owner??"fixture")+" · stars: "+s.stars.filter(x=>x.box===b.id).length;for(const x of s.stars.filter(x=>x.box===b.id)){const p=document.createElement("p");p.textContent=x.id+" — "+(x.dragon??(x.claimedBy?"claimed by "+x.claimedBy:"unoccupied"))+" · "+(starHasDominion(s,x.id)?"OPEN":"LANDLOCKED");d.append(p)}$("tree").append(d)}
}
function send(type,params={}){const r=step(s,{type,actor:actor(),...params});s=r.state;render();$("result").textContent=(r.ok?"Accepted: ":"Blocked: ")+r.reason.replaceAll("_"," ")+(r.id?" · "+r.id:"");}
$("create").onclick=()=>send("createPortal",{training:training(),parent:$("parent").value,kind:$("kind").value,hostPermission:$("host").checked});
$("attach").onclick=()=>send("attachStar",{box:$("parent").value,hostPermission:$("host").checked});
$("register").onclick=()=>send("registerEgg",{eligible:$("eggEligible").checked});
$("quest").onclick=()=>{const x=s.stars.find(v=>v.id===$("star").value);send("completeDragonQuest",{box:x?.box,star:$("star").value,questEligible:$("questEligible").checked,questCompleted:$("questCompleted").checked})};
$("travel-test").onclick=()=>{const x=s.stars.find(v=>v.id===$("star").value);send("travelOffPlanet",{box:x?.box,star:$("star").value})};
$("claim").onclick=()=>send("claimStar",{star:$("star").value,egg:$("egg").value});
$("incubate").onclick=()=>send("incubate",{star:$("star").value,incubationComplete:$("incubation").checked});
$("hatch").onclick=()=>send("hatch",{star:$("star").value});
for(const id of ["actor","handler","crafter","parent","star"])$(id).onchange=render;
$("reset").onclick=()=>{s=fresh();for(const id of ["handler","crafter","host","eggEligible","incubation","questEligible","questCompleted"])$(id).checked=false;render();$("result").textContent="Fixture reset."};render();
