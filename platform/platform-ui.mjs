import {ORION,path,canEnter,level,roster,species,archetypes,elements,bodies,skins,abilities,dragonMultiplier,morphNodes,morphBoss,nodeTarget,portalTraining,renderMode,currentStar,geometry,polyKinds,knownGateStages,glossaryReply,evidenceClusters,fibonacciWord} from "../orion-engine.mjs";
import {renderGardenMap,renderGardenStation} from "../garden-ui.mjs";
import {renderExpansion} from "../worlds-ui.mjs";
import {renderPractice} from "../krion-ui.mjs";
const {platform:Engine,modules:{garden:G,worlds:W,rules:R,skybox:SKY,portal:P,practice:K,aristotle:A,ascent:Learn}}=ORION;
const $=id=>document.getElementById(id),key="orion-unified-platform-v1";
let events=[],s=Engine.fresh(),storage=true,homeTab="welcome";
try{const raw=localStorage.getItem(key);if(raw){const q=JSON.parse(raw);const replay=Engine.replay(q.events);if(!replay)throw Error("Invalid journey");s=replay;events=q.events;}}catch{storage=false;}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function save(){try{localStorage.setItem(key,JSON.stringify({version:1,events}));storage=true;}catch{storage=false;}$("storage-note").textContent=(storage?"Saved in this browser.":"Local storage unavailable; export a backup.")+" · "+events.length+" recorded actions. Original sandbox saves are separate.";}
function dispatch(type,value){
 if(type==="navigate"){homeTab=value==="stone"?"stone":"welcome";type="enter";value="home";}
 if(type==="gardenHome"||type==="expHome"){type="escape";value=null;}
 if(events.length>=50000){$("status").textContent="Local journey limit reached. Export it before starting a new journey.";return;}
 const e={type,value:value??null};let r;try{r=Engine.reduce(s,e);}catch(error){$("status").textContent="Action rejected safely: "+error.message;return;}
 if(!r.ok){$("status").textContent=r.reason;return;}
 s=r.state;events.push(e);save();render();
}
const button=(label,type,value,cls="",pressed)=>{const b=el("button",label,cls);b.type="button";b.onclick=()=>dispatch(type,value);if(pressed!==undefined)b.setAttribute("aria-pressed",String(pressed));return b;};
const direct=(label,fn,cls="")=>{const b=el("button",label,cls);b.type="button";b.onclick=fn;return b;};
const off=(b,condition)=>{b.disabled=!!condition;return b;};
const actions=(p,...nodes)=>{const d=el("div",undefined,"actions");d.append(...nodes);p.append(d);return d;};
const heading=(p,t,desc)=>{p.append(el("h2",t));if(desc)p.append(el("p",desc,"muted"));};
const note=(p,t)=>p.append(el("p",t,"notice"));
const grid=(p,n=2)=>{const g=el("div",undefined,"grid"+n);p.append(g);return g;};
const tile=(p,t,sub)=>{const n=el("div",undefined,"tile");n.append(el("b",t),el("small",sub));p.append(n);return n;};
const detail=(p,t,fn)=>{const d=el("details");d.append(el("summary",t));p.append(d);fn(d);};
function labelInput(p,label,val,opts){const l=el("label",label),i=el(opts?"select":"input");if(opts)for(const a of opts){const o=el("option",String(a));o.value=String(a);i.append(o);}i.value=val??"";l.append(i);p.append(l);return i;}
const ctx={el,button,actions,heading,note,tile,grid,detail,dispatch,labelInput};
function panel(p,title,desc){const a=el("section",undefined,"panel");if(title)heading(a,title,desc);p.append(a);return a;}
function inputNumber(p,label,val,lo,hi){const i=labelInput(p,label,String(val));i.type="number";i.min=lo;i.max=hi;i.step="1";return i;}
function tabs(p,list,selected,fn){const bar=el("div",undefined,"platform-tabs");for(const [id,name] of list){const b=direct(name,()=>fn(id));b.setAttribute("aria-pressed",String(id===selected));bar.append(b);}p.append(bar);}
function currentScene(p){
 const mode=renderMode(s),g=geometry(s),box=el("div",undefined,"scene");box.dataset.mode=mode;
 box.append(el("div",undefined));box.firstChild.append(el("strong",mode==="Kronos"?"Kinetic rendering":mode==="Orion"?"Flow rendering":mode==="KRION"?"Balanced rendering":"Raw Feed"),el("small",[g.world,g.zone,g.box,g.position].join(" · ")));
 p.append(box);note(p,"One underlying geometry. The optional UIAR display changes the rendering, not the location or character.");
}
function practiceView(p,r,startType,stepType,startLabel){
 if(!r){actions(p,button(startLabel,startType,null,"gold"));return;}
 const v=K.variant(r.id);
 note(p,"Kronos "+r.k+" · Orion "+r.o+" · gathered "+r.spark+" · choices remaining "+Math.max(0,v.limit-r.turn));
 for(const [i,q] of v.phases.entries())p.append(el("p",(i<r.phase?"✓ ":i===r.phase?"→ ":"○ ")+q.name));
 if(r.status==="playing"){
  const q=K.currentIntent(r),reason=K.actionReason(r,q?"act":"meditate");
  actions(p,...["inhale","exhale","hold"].map(x=>button(x[0].toUpperCase()+x.slice(1),stepType,x)),off(button(q?q.name:"Meditate · integrate",stepType,q?"act":"meditate","gold"),!!reason));
  if(reason)p.append(el("p",reason,"muted"));
  detail(p,"Spark · walkthrough",d=>{const sol=K.solve(r);d.append(el("p",sol?.length?sol.join(" → "):"No complete route remains. Retry the practice."));});
 }else if(r.status==="retry")actions(p,button("Reconsider and retry",startType,null,"gold"));
 else note(p,"Intent accomplished and integrated.");
}
function stone(p){
 heading(p,"Universal Stone","One hub for your progression, map and wearable connections. Character skills are trained, never purchased.");
 const core=s.core,q=core.rules;
 actions(p,...["inhale","exhale","hold"].map(v=>button(v[0].toUpperCase()+v.slice(1),"breath",v)),button("Meditate in safe zone","meditate",null,"gold"));
 const board=el("div",undefined,"node-grid");q.orbs.forEach((o,i)=>{const b=button(String(i+1)+" · "+(o.gold?"✓":o.level+(o.pending?"+"+o.pending:"")),"orbSelect",i,(o.gold?"mastered ":"")+(q.selected===i?"selected":""));b.disabled=o.gold;b.setAttribute("aria-label","Node "+(i+1)+", "+R.group(i)+", level "+o.level+", pending "+o.pending+(o.gold?", gold locked":""));board.append(b)});p.append(board);
 if(q.selected!==null){const i=q.selected,o=q.orbs[i];note(p,"Node "+(i+1)+" · "+R.group(i)+" · "+o.level+"/100 · pending "+o.pending+" · energy "+o.energy+".");if(o.level+o.pending<100){p.append(el("h3","Match "+nodeTarget(i,o.level+o.pending)));actions(p,...elements.map(x=>button(x,"orbTrain",x)));}else note(p,"Meditate with equal currents to lock this completed node.");}
 else note(p,"Choose an unlocked node. One correct training action earns one pending level.");
 detail(p,"Redistribute locked KRION energy",d=>{const from=inputNumber(d,"Source node (1–64)",1,1,64),to=inputNumber(d,"Receiving node (same skill set)",2,1,64),amt=inputNumber(d,"Energy",1,1,R.ENERGY_CAP);actions(d,direct("Transfer",()=>dispatch("orbTransfer",{from:Number(from.value)-1,to:Number(to.value)-1,amount:Number(amt.value)})));d.append(el("p","Energy is conserved; level and gold lock remain. Transfers earn no bonus.","muted"));});
 if(s.rider){note(p,"Level 65 rider: all 64 character nodes locked and integrated. Visit the Sky Wheel in Chronicles for the seed.");actions(p,off(button("Create empty surplus orb","surplusCreate"),s.surplus.length>=1024));s.surplus.forEach((o,i)=>{const b=tile(p,"Surplus orb "+(i+1),o.level+" + "+o.pending+" · "+o.energy+" energy"+(o.gold?" · locked":""));if(o.gold)actions(b,button("Exchange half of surplus energy","surplusExchange",i));else if(o.level+o.pending<100){b.append(el("p","Match "+nodeTarget(i,o.level+o.pending)));actions(b,...elements.map(v=>button(v,"surplusTrain",{index:i,element:v})));}});}
}
function uiar(p){
 heading(p,"UIAR · Universally Integrated Augmented Reality","Assistive technology carrying assistive intelligence. Every connection is optional. No physical devices or sensors are accessed.");
 const pref=s.wear;
 for(const [k,label,opts] of [["hub","Connection hub",["Wristband","Universal Stone"]],["visual","Rendering interface",["None","Glasses","Lenses"]],["muted","Mute a rendering filter",["Neither","Kronos","Orion"]]]){
  p.append(el("h3",label));actions(p,...opts.map(v=>button(k==="hub"?"Use "+v:v,"wear",{key:k,value:v},"",pref[k]===v)));
 }
 actions(p,button("Earpiece: "+(pref.ear?"on":"off"),"wear",{key:"ear",value:!pref.ear}),button("Simulated safe location: "+(pref.safe?"yes":"no"),"wear",{key:"safe",value:!pref.safe}),off(button("Deep rendering: "+(pref.depth?"on":"off"),"wear",{key:"depth",value:!pref.depth}),!pref.safe||pref.visual==="None"),button("Raw Feed: "+(pref.raw?"on":"off"),"wear",{key:"raw",value:!pref.raw}));
 actions(p,button("Disconnect visual layer","wear",{key:"visual",value:"None"}));currentScene(p);
 note(p,"Ordinary foreign message: "+(pref.ear?"Welcome, Catalyst.":"◇◇◇")+" · Safety message: You may pause and return home at any time.");
 p.append(el("p","Local glossary only; do not enter secrets or sensitive information.","muted"));const word=labelInput(p,"Your glossary word",""),meaning=labelInput(p,"Explanation","");actions(p,direct("Remember explanation",()=>dispatch("glossary",{word:word.value,meaning:meaning.value})));for(const x of s.glossary)p.append(el("p",x.word+" — "+x.meaning));
}
function home(p){
 tabs(p,[["welcome","Home"],["stone","Universal Stone"],["practice","KRION practice"],["uiar","UIAR"],["filter","Filter"],["guide","Guide"]],homeTab,k=>{homeTab=k;render()});
 if(homeTab==="stone"){stone(p);return;}
 if(homeTab==="uiar"){uiar(p);return;}
 if(homeTab==="practice"){p.append(renderPractice({practice:s.practice,help:0},(type,value)=>{if(type==="returnRoom"){homeTab="welcome";render()}else dispatch("practice",{type,value});}));return;}
 if(homeTab==="filter"){
  heading(p,"Filter at Layer 6","Three four-way choices: 4³ = 64 configurations. The breath transitions are not extra coordinates.");
  s.valves.forEach((v,i)=>{p.append(el("h3","Valve "+(i+1)));actions(p,...[0,1,2,3].map(n=>button(String(n),"filterSet",{index:i,value:n},"",v===n)));});
  actions(p,button("Observe configuration","filterCheck",null,"gold"));note(p,s.valveDone.length+"/64 configurations observed. Current: "+s.valves.join(" · "));return;
 }
 if(homeTab==="guide"){
  heading(p,"Orion's Guide to the Galaxy","Searchable, source-tagged reference. History is not an authorization.");const input=labelInput(p,"Search the Guide","");const list=el("div");p.append(list);
  const show=()=>{const query=input.value.toLowerCase();list.replaceChildren();for(const [title,desc,key,kind,status] of ORION.sandbox.guide){if(![title,desc,kind,status].join(" ").toLowerCase().includes(query))continue;const a=tile(list,title,kind+" · "+status);a.append(el("p",desc));const link=el("a","Source");link.href=ORION.sandbox.links[key];link.target="_blank";link.rel="noopener";a.append(link);}};input.oninput=show;show();return;
 }
 heading(p,"Your Singularity","A private local home base. Explore, practice or rest at your own pace.");currentScene(p);
 actions(p,button("Meditate","meditate",null,"gold"),button("Inhale","breath","inhale"),button("Exhale","breath","exhale"),button("Hold","breath","hold"));
 p.append(el("h3","Begin the platform journey"),el("p","Engine → Singularity → Elder's Garden → Playground → Ascent or Chronicles → ORION's Gate. The introduction is separate."));
 actions(p,button("Enter Elder's Garden","enter","garden","gold"));
}
function garden(p){
 const map=el("div");p.append(map);renderGardenMap(map,s.core,ctx);const section=el("section",undefined,"panel");p.append(section);renderGardenStation(section,s.core,ctx);
}
function defense(p){
 const b=panel(p,"Sanctuary Defense","Form a local fictional triad. The deterministic dice scenario demonstrates the archived encounter rules, with no wagering or permanent loss.");
 actions(b,...["driver","passenger","filter"].map(x=>button(x[0].toUpperCase()+x.slice(1),"defenseTriad",x,"",s.defense.triad.includes(x))));
 actions(b,off(button("Resolve next encounter","defense",null,"gold"),s.defense.triad.length!==3));
 const r=s.defense.roll;if(r)note(b,"Tier "+r.tier.name+" · rolls "+r.tierRoll+"/"+r.threatLevel+"/"+r.actionRoll+" · target "+r.dc+" · "+(r.win?"Sanctuary holds":"Regroup at dawn"));
}
function playground(p){
 const z=s.core.expansion.zone.playground;
 if(z==="plaza"){
  heading(p,"Resonance plaza","A local creative and social-world preview. No online players or posting.");
  defense(p);const b=panel(p,"ECHOSpiral Bypass","The fictional Anchor feeds on direct confrontation. Route around the obstacle.");
  const seq=["observe","route","bridge"];for(let i=0;i<3;i++)actions(b,off(button(["Observe the obstruction","Lay a detour","Complete the bridge"][i],"bypass",seq[i]),i!==s.bypass.length));note(b,s.bypass.length===3?"Bypass complete.":"Route steps: "+s.bypass.length+"/3");
  const a=panel(p,"Second Apple","One fictional transformation per local life. It cannot be repeatedly applied.");note(a,"Weight "+s.apple.weight);actions(a,off(button("Use Second Apple","apple"),s.apple.used));
  const f=panel(p,"Fibonacci pathway","L → LS, S → L. A procedural route pattern drawn from the archived geometry proposal.");const row=el("div",undefined,"actions");for(const ch of fibonacciWord(6))row.append(el("span",ch,ch==="L"?"tile":"tile positive"));f.append(row);
 }else if(z==="camp"){heading(p,"Campfire","Rest without penalty.");actions(p,button("Meditate","meditate",null,"gold"));}
 else {renderExpansion(p,s.core,ctx);if(z==="workshop"){const b=panel(p,"Educational kit quest","Choose a kit with 3 colors, 4 shapes and 2 materials. Count all independent combinations.");const n=inputNumber(b,"Possible combinations",0,0,4096);actions(b,direct("Assemble kit",()=>dispatch("educationalQuest",Number(n.value)),"gold"));if(s.educationalKit)note(b,"Kit assembled. Shared learning evidence recorded for the Ascent classroom.");}if(z==="arena"){const b=panel(p,"Cumulative Zoo morph chain","Face the ordered combination of the three source animals. No round is skipped.");note(b,s.morphRound===3?"All three cumulative encounters cleared.":"Next: "+morphBoss(s.morphRound+1).join(" + "));if(s.morphRound<3)practiceView(b,s.morphAttempt?.status==="won"?null:s.morphAttempt,"morphBoss","morphBreath","Begin morph encounter");}}
}
function commonLearning(p){
 const q=s.ascent,b=panel(p,"Three learning roads","Direct lesson, educational quest and hands-on route converge on the same sample check. No school enrollment or credential.");
 actions(b,...Object.entries(Learn.routes).map(([id,r])=>button(r.name,"ascent",{type:"route",value:id},"",q.route===id)));
 note(b,Learn.routes[q.route].instruction);
 if(q.stage==="practice"){const n=inputNumber(b,"Independent choices: "+q.options.join(" × "),0,0,4096);actions(b,direct("Check practice",()=>dispatch("ascent",{type:"practice",value:Number(n.value)})),button("More help","ascent",{type:"help"}),off(button("Begin common assessment","ascent",{type:"begin"}),!q.practicePassed));if(q.helpLevel)note(b,Learn.help[q.helpLevel]);}
 else if(q.stage==="assessment"){const fields=Learn.questions.map((x,i)=>inputNumber(b,"Example "+(i+1)+": "+x.options.join(" × "),0,0,4096));actions(b,direct("Check all answers",()=>dispatch("ascent",{type:"submit",value:fields.map(i=>Number(i.value))}),"gold"),button("Return to practice","ascent",{type:"practiceAgain"}));}
 else {note(b,q.assessment.score+" of "+q.assessment.total+" answers match. Human execution unverified; no credential issued.");actions(b,button("Practice again","ascent",{type:"practiceAgain"}));}
}
function ascent(p){
 const z=s.core.expansion.zone.ascent;
 if(z==="camp"){heading(p,"Meditation terrace");actions(p,button("Meditate","meditate",null,"gold"));return;}
 renderExpansion(p,s.core,ctx);
 if(z==="classroom"){const b=panel(p,"Watermelon Phase","100 kg at 99% water dries to 98% water. Conserve dry mass.");const n=inputNumber(b,"New mass in kg",0,0,1000000);actions(b,direct("Check mass",()=>dispatch("watermelon",Number(n.value))));if(s.watermelon)note(b,"Solved. One kilogram of solids remains unchanged.");commonLearning(p);}
}
function spaceport(p){
 heading(p,"Port Sable","A working local trade and crafting port. The story Bible's settings and characters remain Beth's; this is not a rewrite of the novel.");currentScene(p);
 const i=s.core.expansion.identity;
 const choice=labelInput(p,"Permanent species",i.species||"Traveler",["Traveler","Mirath"]);choice.disabled=!!i.species;
 const body=labelInput(p,"Body",i.body,W.bodyTypes),arch=labelInput(p,"Archetype",i.archetype,archetypes);
 actions(p,direct("Save identity",()=>dispatch("identity",{species:choice.value,body:body.value,archetype:arch.value}),"gold"),button("Survey materials","salvage"));
 const b=panel(p,"Modular Altar","Four trays shift between Work, Display and Centre modes. Use the tools and then assemble the portal components.");
 const a=A.altar(s.craft.mode);note(b,a.mode+" · tools "+a.toolFraction*100+"% visible · sand "+a.sandFraction*100+"% visible");
 actions(b,...["Work","Display","Centre"].map(v=>button(v,"altar",v,"",s.craft.mode===v)));
 actions(b,off(button("Craft frame · 2 raw","craft","frame"),s.craft.mode!=="Work"||s.craft.frame),off(button("Craft lens · 1 raw","craft","lens"),s.craft.mode!=="Work"||s.craft.lens),off(button("Assemble frame and lens","craft","assemble","gold"),s.craft.mode!=="Centre"||!s.craft.frame||!s.craft.lens||s.craft.assembled));
 note(b,s.craft.assembled?"Architect/crafter training earned.":"Frame "+(s.craft.frame?"ready":"not made")+" · lens "+(s.craft.lens?"ready":"not made"));
 actions(b,off(button("Shape product","craft","product"),s.craft.mode!=="Work"),button("Recycle product","recycle"),button("Renew compost","renew"));
}
function companions(p){
 heading(p,"POLY sanctuary","Path of the Living Ylem: a program, not a species. The creature is an organism; the pod is its biosphere. A companion's gift belongs to its own nature.");
 for(const [id,name,gift] of polyKinds){const x=s.companions[id],b=panel(p,name,gift);note(b,["In the biosphere","Observed","Nurtured","Learning companion","Ascended · free"][x.care]);
 if(x.care<4){const act=["observe","nurture","teach","listen"][x.care];actions(b,button(act[0].toUpperCase()+act.slice(1),"care",{id,action:act},"gold"),off(button("Voluntary gift","gift",{id}),x.care!==3||x.giftUsed));}
 else {note(b,"Fictional relationship: "+x.choice+". Neither branch compels labor. The companion cannot return to the original pod.");
 actions(b,button("Companion story","companionChoice",{id,choice:"Stay"}),button("Independent story","companionChoice",{id,choice:"Independent"}));if(x.portal)note(b,"Portal "+x.portal+" is registered at the Sky Wheel.");}
 }
}
function dragonPanel(p,d){
 const b=panel(p,d.species+" dragon",morphNodes(d)+"/144 morph nodes · species permanent. 64 character nodes port to the shell; 80 new nodes are trained.");
 note(b,"Body "+d.body+" · skin "+d.skin+" · active elements "+(d.active.join(", ")||"none")+" · provisional strength multiplier "+dragonMultiplier(d).toFixed(3)+". Abilities: "+abilities(d).join(", "));
 if(portalTraining(s).creatureHandler)actions(b,...bodies.map(v=>button(v,"dragonBody",v,"",d.body===v)));
 actions(b,...skins.map(v=>button(v,"dragonSkin",v,"",d.skin===v)));
 if(morphNodes(d)>=65)actions(b,...archetypes.filter(v=>!d.archetypes.includes(v)).map(v=>button("Upgrade "+v,"dragonArchetype",v)));
 const next=elements[d.mastered.length];if(next&&!d.pendingElement)actions(b,button("Learn "+next+" at balance","dragonLearn",next,"gold"));if(d.pendingElement)note(b,d.pendingElement+" pending. Return to a safe meditation zone to integrate.");
 if(d.mastered.length)actions(b,...d.mastered.map((_,i)=>button("Use "+(i+1)+" element"+(i?"s":""),"dragonActive",d.mastered.slice(0,i+1),"",d.active.length===i+1)),off(button(d.onFire?"Douse":"Ignite","dragonFlame"),!d.mastered.includes("Fire")));
 if(d.active.length){
  const i=d.slots.findIndex(x=>!x.gold&&x.level+x.pending<100);
  if(i>=0){const o=d.slots[i];note(b,"Training harmonic node "+(i+65)+": "+o.level+" + "+o.pending+" /100. Match "+d.active[(i+o.level+o.pending)%d.active.length]);actions(b,...d.active.map(v=>button(v,"dragonTrain",{index:i,element:v})));}
  else note(b,morphNodes(d)===144?"All 144 harmonic nodes integrated.":"Meditate to integrate completed node training.");
 }
 if(["planet","orbit"].includes(s.position)){b.append(el("h3","Species and body ability missions"));actions(b,...abilities(d).map(v=>off(button(v,"dragonUse",v),s.dragonSurveys.includes(s.star+":"+v))));}
 if(s.position==="orbit"){
  const n=s.dragonField[s.star]??0;if(n<3){note(b,"Elemental field trial "+(n+1)+" requires "+[1,2,5][n]+" active element(s).");actions(b,button("Resolve elemental field trial","dragonField",null,"gold"));}
  else note(b,"All three elemental field trials complete.");
  if(P.meetsSolarPrerequisites(s.portals,"Catalyst",s.box,s.star)){b.append(el("h3","Your solar-system plan"));actions(b,...["Sanctuary","Survey","Workshop"].map(v=>button(v,"dragonControl",v,"",s.systemPlans[s.star]===v)));}
 }
 const board=el("div",undefined,"node-grid");for(let i=0;i<144;i++){const done=i<64||d.slots[i-64].gold;const cell=el("span",done?"◆":"◇",done?"positive":"");cell.setAttribute("aria-label","Morph node "+(i+1)+(done?", locked":", not locked"));board.append(cell);}b.append(board);
}
function skywheel(p){
 heading(p,"Sky Wheel · portal network","Training opens construction; only the dragon-line quest reaches a landlocked star. A claim and hatched dragon establish dominion.");
 const here=s.portals.boxes.find(x=>x.id===s.box),star=currentStar(s),trained=portalTraining(s),pos=s.position;
 note(p,here.id+" · "+here.kind+" · "+pos+" · "+(star?(P.starHasDominion(s.portals,star.id)?"OPEN":"LANDLOCKED"):"No attached star"));
 if(pos==="planet"){
  const adjacent=s.portals.boxes.filter(b=>b.parent===s.box||here.parent===b.id);actions(p,...adjacent.map(b=>button("Enter "+b.id+" · "+b.kind,"box",b.id)));
  note(p,"Training: creature handler "+(trained.creatureHandler?"earned":"needed")+" · architect/crafter "+(trained.architectCrafter?"earned":"needed"));
  actions(p,...P.kinds.map(v=>off(button("Build "+v+" · 2 raw","portal",v),!P.canCreatePortalSkybox(trained)||s.core.inventory.raw<2)),off(button("Attach star · 1 raw","attach"),s.box==="root"||s.core.inventory.raw<1));
  actions(p,...s.portals.stars.filter(x=>x.box===s.box).map(x=>button(x.id+(P.starHasDominion(s.portals,x.id)?" · open":" · landlocked"),"star",x.id,"",s.star===x.id)));
  if(s.rider&&!s.portals.eggs.length)actions(p,button("Earn golden egg","seed",null,"gold"));
  if(star){
   actions(p,off(button("Begin dragon-line quest","routeStart",null,"gold"),!s.rider||star.claimedBy!==null||!s.portals.eggs.some(x=>x.star===null&&!x.hatched)),off(button("Return by earned star route","routeReturn"),!P.canReachStarViaQuest(s.portals,"Catalyst",star.id)),off(button("Travel off planet","travel"),!P.canTravelOffPlanet(s.portals,s.box,star.id)));
   if(s.route){
    const q=s.route;note(p,"600-cell vertex "+q.node+" · marked target "+SKY.target+" · graph distance "+SKY.distance(q.node,SKY.target));
    const map=el("div",undefined,"sky-grid");for(let i=0;i<120;i++)map.append(el("span",String(i),(i===q.node?"here ":i===SKY.target?"target ":"")+(q.visited.includes(i)?"seen":"")));p.append(map);
    actions(p,...SKY.adj[q.node].map(i=>button("Vertex "+i+(i===SKY.hint(q.node)?" · toward target":""),"routeMove",i)),off(button("Reach star","routeFinish",null,"gold"),q.node!==SKY.target));
   }
  }
 }else if(pos==="star"&&star){
  const egg=s.portals.eggs.find(e=>e.id===star.egg);
  if(!star.claimedBy)actions(p,button("Claim unoccupied star","claim",null,"gold"));
  else if(egg&&!egg.hatched&&!egg.incubated){const b=panel(p,"Stellar incubation","The prototype uses a kinetic/flow practice to represent fictional work; no physical energy law is claimed.");practiceView(b,s.incubation?.run,"incubationStart","incubationStep","Begin stellar practice");}
  else if(egg?.incubated&&!egg.hatched){const select=labelInput(p,"Permanent dragon species","DRAGON",species);actions(p,direct("Hatch chosen dragon",()=>dispatch("hatch",select.value),"gold"));}
  if(P.starHasDominion(s.portals,star.id))actions(p,button("Enter orbital sky","travel",null,"gold"));actions(p,button("Land","land"));
 }else if(pos==="orbit"){
  note(p,"Open orbital sky · "+(s.orbitSite||"inner")+" region. This is a local scene, not a hosted solar system.");
  actions(p,...["inner","outer","rim"].map(v=>button("Survey "+v,"orbitSite",v)),button("Black-hole lobby","lobby",null,"gold"),button("Land","land"));
 }else if(pos==="lobby"){note(p,"Black-hole player lobby · local preview. No networked players.");actions(p,button("Return to planet","land"));}
 if(star&&s.dragons[star.id])dragonPanel(p,s.dragons[star.id]);
}
function chronicles(p){
 const z=s.core.expansion.zone.chronicles;
 if(z==="spaceport")spaceport(p);else if(z==="city")renderExpansion(p,s.core,ctx);else if(z==="pods")companions(p);else if(z==="skybox")skywheel(p);else{heading(p,"Sanctuary","Return safely and integrate earned abilities.");actions(p,button("Meditate","meditate",null,"gold"));}
}
function gate(p){
 if(s.core.expansion.zone.gate==="camp"){heading(p,"Safe return pavilion");actions(p,button("Meditate","meditate",null,"gold"));return;}
 const g=s.gauntlet;
 heading(p,"Thirteen-stage Gauntlet","Evidence and decision trials; no real-world authority granted.");
 if(g.stage<13){const q=knownGateStages[g.stage];note(p,(g.stage+1)+"/13 · "+q[0]+" · "+q[1]);actions(p,button("Observe evidence","gateObserve"));if(g.seen){p.append(el("h3",q[2]));actions(p,...q[3].map((v,i)=>button(v,"gateAnswer",i)));}if(g.attempts>=4)note(p,"Walkthrough: "+q[3][q[4]]);return;}
 const a=s.evidence,b=panel(p,"Council · local evidence review","Record fictional evidence by independent cluster, not by number of repeated votes.");
 note(b,"Revision "+a.revision+" · "+evidenceClusters(a.items)+" positive clusters · "+(a.approved?"locally approved":"not approved"));
 const n=inputNumber(b,"Cluster ID",1,1,5);actions(b,...["pass","fail","veto"].map(v=>direct("Record "+v,()=>dispatch("evidence",{cluster:Number(n.value),outcome:v}))));
 for(const x of a.items)b.append(el("p","Cluster "+x.cluster+" · "+x.outcome));actions(b,...a.votes.map((v,i)=>button(["Prism","Blade","Matriarch","Compass","Auditor"][i]+": "+(v?"yes":"not yet"),"vote",i)));
 actions(b,button("Human decision · approve locally","publish",true,"gold"),button("Rework revision","rework"));
 const c=panel(p,"Governor Trials","Test the source execution-gate predicate on a mock valve. This exercise never actuates anything.");
 const checks={};for(const [k,v] of [["plight","Plight established"],["map","Map attested"],["residue","Residue known"],["standing","Standing covers footprint"],["authority","Explicit human authority"]]){const l=el("label",v),i=el("input");i.type="checkbox";checks[k]=i;l.append(i);c.append(l);}
 actions(c,direct("Evaluate eligibility",()=>dispatch("governor",Object.fromEntries(Object.entries(checks).map(([k,i])=>[k,i.checked])))));if(s.governor)note(c,s.governor.verdict+" · "+s.governor.reason+" · no execution");
}
function render(){
 const c=s.core,w=c.expansion;const root=$("view");root.replaceChildren();
 $("title").textContent=path.find(x=>x[0]===s.region)?.[1]||"ORION";$("subtitle").textContent=s.region==="engine"?"Begin a separate local platform journey. The introductory sandbox is unchanged.":"One character, shared inventory, earned progression and safe return.";
 $("status").textContent=s.notice;const hud=$("hud");hud.replaceChildren();for(const [name,val] of [["Kronos",c.kronos],["Orion",c.orion],["Gold nodes",R.lockedCount(c.rules)+"/64"],["Level",level(s)],["Materials",c.inventory.raw]]){const d=el("div");d.append(el("small",name),el("b",String(val)));hud.append(d);}
 const nav=$("path");nav.replaceChildren();for(const [id,name] of path){const b=button(name,"enter",id,"",s.region===id);b.disabled=id==="engine"||!canEnter(s,id)||c.paused;nav.append(b);}
 if(s.region!=="engine")nav.append(button("Escape pod · home","escape",null,"gold"));
 $("pause").textContent=c.paused?"Resume":"Don't Panic";
 if(c.paused){const p=panel(root,"Paused","No actions or timers advance. Choose Resume when ready.");actions(p,button("Resume","resume",null,"gold"));return;}
 if(s.region==="engine"){const b=panel(root,"Welcome to ORION","Explore a playable local implementation of Beth's connected platform design. Nothing here releases the live platform.");actions(b,button("Enter Singularity","enter","home","gold"));return;}
 const p=panel(root);
 if(s.region==="home")home(p);
 else if(s.region==="garden")garden(p);
 else{
  const zs=W.worlds[s.region].zones.filter(x=>x[0]!=="sun"&&x[0]!=="market");
  tabs(p,zs.map(([id,name])=>[id,name]),w.zone[s.region],id=>dispatch("expGo",id));
  if(s.region==="playground")playground(p);else if(s.region==="ascent")ascent(p);else if(s.region==="chronicles")chronicles(p);else if(s.region==="gate")gate(p);
 }
}
$("pause").onclick=()=>dispatch(s.core.paused?"resume":"pause");
$("export").onclick=()=>{const blob=new Blob([JSON.stringify({version:1,events},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="ORION local journey.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),500);};
$("import").onchange=async e=>{try{const f=e.target.files[0];if(!f||f.size>4000000)throw Error("Invalid or oversized file");const q=JSON.parse(await f.text());if(q.version!==1)throw Error("Unsupported journey");const next=Engine.replay(q.events);if(!next)throw Error("Action replay rejected");s=next;events=q.events;save();render();}catch(e){$("status").textContent="Import rejected: "+e.message;}};
$("reset").onclick=()=>{if(!confirm("Start a new local journey? Export your current journey first if you want to retain it."))return;s=Engine.fresh();events=[];homeTab="welcome";save();render();};
save();render();
