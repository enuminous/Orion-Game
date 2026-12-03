import { W } from "./worlds.mjs";
import { R } from "./rules.mjs";
const zone=s=>W.worlds[s.world].zones.find(z=>z[0]===s.expansion.zone[s.world]);
const elementIcons={Fire:"△",Water:"≈",Air:"≋",Earth:"◇",Lightning:"ϟ"};
const mark=(b,disabled)=>{b.disabled=!!disabled;return b};
export function expansionTip(s){
 const z=zone(s),w=s.expansion;
 if(s.world==="playground"&&z[0]==="arena")return "Observe the target, move to its tile, then cast its matching element. No permanent loss.";
 if(s.world==="ascent"&&z[0]==="classroom")return "Read a lesson, inspect its worked evidence and answer. Wrong answers have no penalty.";
 if(s.world==="chronicles"&&z[0]==="skybox")return "Traverse adjacent vertices toward the marked quest vertex. The map highlights a shortest next step.";
 if(s.world==="gate"&&z[0]==="threshold")return "Observe and answer each stage in order. Four failed tries reveal the answer. Leave at any time.";
 return "Explore "+z[1]+". The Escape Pod always returns you safely.";
}
export function renderExpansionMap(root,s,{el,button}){
 const w=s.expansion,world=W.worlds[s.world],current=zone(s);root.replaceChildren();
 const title=el("div",undefined,"garden-banner world-banner");title.append(el("div",world.energy+" · LOCAL WORLD","kicker"),el("h3",current[1]),el("p","Choose a location. All progression is saved locally.","muted"));root.append(title);
 const board=el("div",undefined,"world-map "+s.world);const cx=50,cy=50;
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 100 100");svg.setAttribute("aria-hidden","true");svg.classList.add("world-floor");
 const cols={playground:["#243b61","#11192d"],ascent:["#384476","#17223d"],chronicles:["#68513d","#252536"],gate:["#5a376d","#15182e"],uiar:["#285b61","#142436"]}[s.world];
 svg.innerHTML='<defs><radialGradient id="worldgrad"><stop stop-color="'+cols[0]+'"/><stop offset="1" stop-color="'+cols[1]+'"/></radialGradient></defs><rect width="100" height="100" rx="10" fill="url(#worldgrad)"/><circle cx="50" cy="50" r="37" fill="none" stroke="#c2b99e" stroke-width=".4" stroke-dasharray="2 1"/><circle cx="50" cy="50" r="22" fill="none" stroke="#a3c5d4" stroke-width=".3"/>';
 for(let i=0;i<world.zones.length;i++){
  const z=world.zones[i],ang=-Math.PI/2+2*Math.PI*i/world.zones.length,x=cx+33*Math.cos(ang),y=cy+33*Math.sin(ang);
  const line=document.createElementNS("http://www.w3.org/2000/svg","line");for(const [k,v] of Object.entries({x1:50,y1:50,x2:x,y2:y,stroke:"#9dd9c0","stroke-width":s.standing==="relationship"?.65:.18}))line.setAttribute(k,v);svg.append(line);
  const b=button(z[1],"expGo",z[0],"garden-pin",current[0]===z[0]);b.style.left=x+"%";b.style.top=y+"%";b.prepend(el("span",z[2]));if(z[0]==="sun"&&!w.sky.atSun)b.disabled=true;board.append(b);
 }
 board.prepend(svg);const center=el("div",current[2],"world-center");board.append(center);root.append(board);
 const nav=el("div",undefined,"actions garden-nav");for(const z of world.zones)nav.append(mark(button(z[1],"expGo",z[0],"",current[0]===z[0]),z[0]==="sun"&&!w.sky.atSun));nav.append(button("Return to Singularity Room","expHome",null,"gold"));root.append(nav);
}
export function renderGardenCapstone(p,s,{el,button,actions,note}){
 const w=s.expansion;const sec=el("section",undefined,"lore-panel spaced");sec.append(el("h3","Garden collective capstone"),el("p","Optional local demonstration of unanimous swarm support. These are hypothetical seat choices, not actual people or agents.","muted"));
 actions(sec,...w.gardenVotes.map((v,i)=>button("Seat "+(i+1)+": "+(v?"Yes":"No"),"expGardenVote",i,"",v)));
 actions(sec,mark(button(w.gardenCapstone?"Capstone complete":"Review capstone","expGardenCapstone",null,"gold"),w.gardenCapstone));note(sec,"Requires Mycelial, Storm and Pyramid trials plus all five hypothetical votes. Ghostie Groves remains optional. No exit is ever blocked.");p.append(sec);
}
export function renderExpansion(p,s,{el,button,actions,heading,note,tile,grid,detail,dispatch,labelInput}){
 const w=s.expansion,id=s.world,z=zone(s)[0],sub=zone(s)[1];heading(p,sub,W.worlds[id].name+" · "+W.worlds[id].energy);
 const small=el("p","Shared Stone: "+s.inventory.raw+" raw · "+s.inventory.product+" products · "+s.inventory.compost+" compost · "+w.coins+" local credits","muted");p.append(small);
 const call=(label,type,value,cls="")=>button(label,type,value,cls);
 if(z==="camp"){note(p,"Safe zone. Rest integrates pending character abilities and eligible skill/dragon-node levels; no timer, combat or forced action.");actions(p,call("Meditate / integrate","expRest",null,"gold"),call("Pause","pause"),call("Return home","expHome"));return;}
 if(id==="playground"){
  if(z==="plaza"){note(p,"The Playground is a local social-space prototype. No other players or network services are connected.");actions(p,call("Polygon Arena","expGo","arena","gold"),call("Build workshop","expGo","workshop"));return;}
  if(z==="arena"){
   const a=w.arena;note(p,a.completed===3?"All three arena rounds complete. Explore other destinations freely.":"Round "+(a.round+1)+"/3. Observe a target, move to its position and cast its matching element.");
   const t=W.gridTarget(a.round),b=el("div",undefined,"arena-grid");for(let y=0;y<5;y++)for(let x=0;x<5;x++){const isP=a.x===x&&a.y===y,isT=a.seen&&a.round<3&&t[0]===x&&t[1]===y;const cell=el("div",isP?"✦":isT?"◎":"·","arena-cell"+(isP?" player":"")+(isT?" target":""));cell.setAttribute("aria-label","Position "+x+", "+y+(isP?", player":"")+(isT?", target":""));b.append(cell);}p.append(b);
   if(a.round<3){actions(p,call("Observe target","expArenaObserve",null,"gold"));if(a.seen)note(p,"Target ("+t.join(", ")+") · "+W.arenaTarget(a.round));actions(p,...[["North","N"],["South","S"],["West","W"],["East","E"]].map(([l,v])=>call(l,"expMove",v)));actions(p,...["Fire","Water","Air","Earth"].map(v=>call(elementIcons[v]+" "+v,"expArenaCast",v)));}return;
  }
  if(z==="workshop"){note(p,"A personal 5 × 5 schematic. Click cells to cycle path, garden, shelter, water and empty. Your design belongs to this local profile; it is not published.");const types=["empty","path","garden","shelter","water"],icons=["·","▰","✿","⌂","≈"],b=el("div",undefined,"arena-grid");w.schematic.forEach((v,i)=>{const x=call(icons[types.indexOf(v)],"expBuildTile",{i,tile:types[(types.indexOf(v)+1)%types.length]},"build-cell "+v);x.setAttribute("aria-label","Cell "+(i+1)+": "+v+". Cycle tile.");b.append(x);});p.append(b);return;}
 }
 if(id==="ascent"){
  if(z==="classroom"){
   const l=W.lessons[w.study.index];note(p,w.study.done.length+"/"+W.lessons.length+" lessons completed. Select a lesson.");const list=grid(p);W.lessons.forEach((x,i)=>list.append(button((w.study.done.includes(i)?"✓ ":"")+x[0],"expStudyChoose",i,"",w.study.index===i)));
   p.append(el("h3",l[0],"spaced"),el("p",l[1]));actions(p,call("Read worked evidence","expStudyRead",null,"gold"));if(w.study.seen)note(p,l[4]);actions(p,...l[2].map((x,i)=>call(x,"expStudyAnswer",i)));note(p,"Successful practice trains the selected skill orb; lesson XP is awarded once.");return;
  }
  if(z==="forge"){note(p,"Combine three distinct gold-locked nodes into a provisional regulation ability. No crafted ability creates energy or unlocks a gated skybox.");const locks=s.rules.orbs.map((x,i)=>x.gold?i:null).filter(x=>x!==null);if(locks.length<3){note(p,"At least three gold locks required. Train at the Universal Stone.");actions(p,call("Universal Stone","navigate","stone"));return;}const choices=Array.from({length:3},(_,i)=>{const l=el("label","Node "+(i+1)),select=el("select");for(const k of locks){const o=el("option",String(k+1));o.value=String(k);select.append(o);}select.value=String(w.forge[i]??locks[i]);l.append(select);p.append(l);return select;});const b=el("button","Forge schematic","gold");b.onclick=()=>dispatch("expForge",choices.map(x=>Number(x.value)));p.append(b);if(w.forge.length===3){note(p,"Mastered nodes: "+w.forge.map(i=>i+1).join(", "));actions(p,call("Use regulation ability","expForgeUse"));}return;}
  if(z==="codex"){note(p,"Hidden Key: concatenate the Watermelon answer, Loop Meeting pair count and skybox vertex count, in that order. Complete those lessons first.");const input=labelInput(p,"Hidden Key","");const b=el("button","Decode","gold");b.onclick=()=>dispatch("expCodex",input.value.trim());p.append(b);if(w.codex){note(p,"Codex unlocked. Knowledge, never authority.");for(const l of W.lessons)tile(p,l[0],l[4]).classList.add("spaced");}return;}
 }
 if(id==="chronicles"){
  if(z==="spaceport"){
   note(p,"A local preview of The Orion Chronicles, not a connected MMO. Choose a permanent species identity, a body and an archetype. Skin is cosmetic; full species/body ability balance is deferred.");
   const species=labelInput(p,"Species",w.identity.species||W.availableSpecies(w)[0],W.availableSpecies(w));species.disabled=!!w.identity.species;
   const body=labelInput(p,"Body",w.identity.body,W.bodyTypes),arch=labelInput(p,"Archetype",w.identity.archetype,W.archetypes);const b=el("button","Save identity","gold");b.onclick=()=>dispatch("expIdentity",{species:species.value,body:body.value,archetype:arch.value});p.append(b);
   actions(p,call("Survey local materials","expHarvest"),call("Visit Crystal Creek","expGo","city","gold"),call("Sky Wheel","expGo","skybox"));return;
  }
  if(z==="city"){
   const c=w.city;note(p,"Crystal Creek · "+W.rank(w)+". Charter, environmental recovery window, local council simulation and explicit human approval.");
   const metrics=grid(p,3);for(const k of W.healthKeys)tile(metrics,k,String(c.health[k]));
   actions(p,mark(call(c.charter?"Charter adopted":"Adopt sanctuary charter","expCharter",null,"gold"),c.charter));actions(p,...W.healthKeys.map(k=>call("Restore "+k,"expCityRestore",k)));
   if(c.proposal){const pr=c.proposal;note(p,pr.id+" · "+pr.steps+"/3 recovery actions"+(pr.rework?" · rework needed":""));const m=grid(p,3);for(const k of W.healthKeys)tile(m,k,pr.baseline[k]+" → "+c.health[k]);actions(p,...w.civicVotes.map((v,i)=>button("Seat "+(i+1)+": "+(v?"Yes":"No"),"expCivicVote",i,"",v)));actions(p,call("Review and approve","expCityReview",null,"gold"),call("Rework","expCityRework"),call("Cancel / recover materials","expCityCancel"));}
   else for(const [k,name,cost] of W.buildings){const built=c.built.includes(k),t=tile(p,name,built?"Built":cost+" raw materials");t.classList.add("spaced");t.append(mark(call(built?"Built":"Propose","expCityBuild",k),built||!c.charter||s.inventory.raw<cost));}
   return;
  }
  if(z==="pods"){note(p,"Scripted creature care and evolution. Fictional companions remain free after ascension; no forced labor or return to pods. Each species can ascend once and becomes available as a species option for an uninitialized character.");
   for(const [k,name,task] of W.pods){const c=w.pods[k],t=tile(p,c.name||name,["Incubating","Learning","Companion-capable","Ascended / free"][c.stage]+" · care "+c.care+"/9");t.classList.add("spaced");const input=labelInput(t,"Name",c.name);const b=el("button","Save name");b.onclick=()=>dispatch("expPodName",{id:k,name:input.value});actions(t,b,mark(call("Care / learn","expPodCare",k),c.stage===3),mark(call(task+" demo","expPodWork",k),c.stage!==2||c.rewarded));if(c.stage===3){note(t,"Relationship: "+c.choice+". These are story branches, not real autonomous consent.");actions(t,call("Companion story","expPodChoice",{id:k,choice:"Stay"}),call("Independent story","expPodChoice",{id:k,choice:"Independent"}));}}
   return;
  }
  if(z==="market"){note(p,"Local fictional exchange. Sell one crafted product at 100 credits, receive 98. Buy one raw for 25. No real money, trading between accounts or gambling.");actions(p,mark(call("Sell product","expSell"),s.inventory.product===0),mark(call("Buy raw","expBuy"),w.coins<25),call("Universal Stone / craft","navigate","stone"));return;}
  if(z==="skybox"){
   const sk=w.sky,S=W.SKY;note(p,"120 vertices, 720 adjacency edges. Current vertex "+(sk.node+1)+" · quest vertex "+(S.target+1)+" · shortest distance "+S.distance(sk.node,S.target)+". The projection is schematic, not a 4D physical universe.");
   const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 220 190");svg.setAttribute("role","img");svg.setAttribute("aria-label","Projected 600-cell graph with current and target vertices");svg.classList.add("sky-view");
   const xy=S.vertices.map(([a,b,c,d])=>[110+66*(a+.35*c-.25*d),95+62*(b+.35*d+.2*c)]);
   const node=(tag,attrs)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);};
   for(let i=0;i<120;i++)for(const j of S.adj[i])if(i<j)node("line",{x1:xy[i][0],y1:xy[i][1],x2:xy[j][0],y2:xy[j][1],stroke:"#7293ac","stroke-width":i===sk.node||j===sk.node?1:.35,opacity:i===sk.node||j===sk.node?.8:.19});
   for(let i=0;i<120;i++)node("circle",{cx:xy[i][0],cy:xy[i][1],r:i===sk.node||i===S.target?4:1.35,fill:i===sk.node?"#9fe0ca":i===S.target?"#ffd18c":sk.visited.includes(i)?"#e2e9ef":"#7897b0"});p.append(svg);
   actions(p,...S.adj[sk.node].map(i=>call("Vertex "+(i+1)+(i===S.hint(sk.node)?" · hint":""),"expSkyMove",i)));
   actions(p,mark(call(sk.quest?"Quest route earned":"Claim quest escape","expSkyQuest",null,"gold"),sk.node!==S.target||sk.quest),mark(call("Travel to sun","expSun",null,"gold"),!sk.quest));return;
  }
  if(z==="sun"){const d=w.dragon;note(p,"No sun, no dragon. Gold locks: "+R.lockedCount(s.rules)+"/64. The quest route is earned; crafting cannot bypass it.");
   if(!d.species){actions(p,...W.dragonTypes.map(v=>mark(call("Hatch "+v,"expHatch",v,"gold"),!W.earnedSeed(s)||!W.hasSun(s))));return;}
   note(p,d.species+" · "+d.skin+" · "+d.active+" active. Permanent species, changeable skin. This subset uses one active element; Phoenix multi-element distinctions are not implemented.");
   actions(p,...["Crystal","Obsidian","Aurora"].map(v=>call(v,"expDragonSkin",v)));
   actions(p,...d.mastered.map(v=>call(v,"expDragonElement",v)));const next=["Fire","Water","Air","Earth","Lightning"][d.mastered.length];if(next)actions(p,call("Learn "+next+" at balance","expDragonLearn",next),call("Sanctuary","expGo","camp"));
   p.append(el("h3","144-node morph progression","spaced"));note(p,W.dragonLocks(w)+"/144 gold-locked. Select a candidate slot, train matching element, integrate in Sanctuary. These additional nodes are a provisional local mechanic, not the 120-vertex skybox.");
   const b=el("div",undefined,"dragon-grid");d.slots.forEach((o,i)=>{const x=button(o.gold?"◆":String(i+1),"expDragonSelect",i,o.gold?"orb-gold":"",d.selected===i);x.disabled=o.gold;x.title="Node "+(i+1)+": "+o.level+" + "+o.pending;x.setAttribute("aria-label",x.title);b.append(x);});p.append(b);
   if(d.selected!==null){const o=d.slots[d.selected];note(p,"Node "+(d.selected+1)+": "+o.level+" integrated, "+o.pending+" pending");actions(p,call("Train "+d.active,"expDragonTrain",d.active,"gold"));}
   actions(p,mark(call(d.morphed?"Morph complete":"Achieve 144 morph","expMorph",null,"gold"),W.dragonLocks(w)!==144||d.morphed));return;}
 }
 if(id==="gate"&&z==="threshold"){const g=w.gate;note(p,g.stage+"/13 trials complete. Sequential local gauntlet; no mandatory risk, no loss on exit.");const tiles=el("div",undefined,"gate-grid");W.stages.forEach((q,i)=>{const b=el("div",(i+1)+" · "+q[0],"gate-step"+(i<g.stage?" passed":i===g.stage?" current":""));tiles.append(b);});p.append(tiles);if(g.stage<13){const q=W.stages[g.stage];p.append(el("h3",q[0]+" · "+q[1],"spaced"),el("p",q[2]));actions(p,call("Observe evidence","expGateObserve",null,"gold"));if(g.seen||g.attempts>=4)note(p,"Use the principle in the question. "+(g.attempts>=4?"Full walkthrough: choose Observe evidence, then "+q[3][q[4]]+".":"All attempts are free."));actions(p,...q[3].map((v,i)=>call(v,"expGateAnswer",i)));}return;}
 if(id==="uiar"){
  if(z==="kit"){note(p,"Console is the baseline. Wearable and neural-link choices are diagrams only: no sensor permissions, age, biometric, identity or hardware data.");actions(p,...["Console","Wearable demo","Neural-link diagram"].map(v=>button(v,"expUIARPort",v,"",w.uiar.port===v)));actions(p,button("Simulated safe location","expUIARSafe",null,"",w.uiar.safe),button("Deeper overlay","expUIARDeep",null,"",w.uiar.deep));note(p,w.uiar.deep?"Simulated deep overlay":"Map only / deeper overlay disabled");return;}
  if(z==="consent"){note(p,"Hypothetical five-seat consent model. No recording or real consent is collected. All seats must agree and recording toggle must be on.");actions(p,...w.uiar.votes.map((v,i)=>button("Seat "+(i+1)+": "+(v?"Yes":"No"),"expUIARVote",i,"",v)));actions(p,button("Recording toggle: "+(w.uiar.record?"On":"Off"),"expUIARRecord",null,"",w.uiar.record));note(p,R.canRecord(w.uiar.record,w.uiar.votes)?"Permission model: allowed. Nothing recorded.":"Permission model: denied.");return;}
 }
}
