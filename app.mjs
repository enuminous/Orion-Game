import { installLocalRoom } from "./local-room.mjs";
import { R } from "./rules.mjs";
import { W } from "./worlds.mjs";
import { renderExpansionMap, renderExpansion, expansionTip, renderGardenCapstone } from "./worlds-ui.mjs";
import { renderOrbPanel } from "./rules-ui.mjs";
import { renderGardenMap, renderGardenStation, gardenTip } from "./garden-ui.mjs";
import { E } from "./engine.mjs";
const $=id=>document.getElementById(id), KEY="orion-first-breath-v1";
const el=(tag,content,cls)=>{const n=document.createElement(tag);if(content!==undefined)n.textContent=content;if(cls)n.className=cls;return n;};
let storageAvailable=true, book={active:"default",profiles:{default:E.fresh()}};
try{const raw=localStorage.getItem(KEY);if(raw){const b=JSON.parse(raw);const profiles={};for(const [id,p] of Object.entries(b.profiles||{}).slice(0,50)){if(/^[a-z0-9-]{1,80}$/i.test(id)&&id!=="__proto__"&&id!=="constructor"){try{profiles[id]=E.restore(p)}catch{}}}if(Object.keys(profiles).length)book={active:Object.hasOwn(profiles,b.active)?b.active:Object.keys(profiles)[0],profiles};}}catch{storageAvailable=false}
let s=book.profiles[book.active];
function persist(){book.profiles[book.active]=s;try{localStorage.setItem(KEY,JSON.stringify(book));storageAvailable=true}catch{storageAvailable=false} $("saveStatus").textContent=storageAvailable?"Saved locally":"Not saved — export backup";}
function dispatch(type,value,focus=false){s=E.reduce(s,{type,value});persist();render();if(focus)$("stationContent").querySelector("h2")?.focus();}
function button(label,type,value,cls="",pressed){const b=el("button",label,cls);b.type="button";if(pressed!==undefined)b.setAttribute("aria-pressed",String(pressed));b.addEventListener("click",()=>dispatch(type,value));return b;}
function actions(parent,...items){const d=el("div",undefined,"actions spaced");for(const item of items)d.append(item);parent.append(d);return d;}
function heading(p,t,desc){const h=el("h2",t);h.tabIndex=-1;p.append(h);if(desc)p.append(el("p",desc,"muted"));}
function note(p,t){p.append(el("p",t,"notice"));}
function labelInput(p,label,val,options){const l=el("label",label),i=el(options?"select":"input");if(options)for(const o of options){const opt=el("option",o);opt.value=o;i.append(opt)}i.value=val;if(!options){i.maxLength=32;i.autocomplete="off";}l.append(i);p.append(l);return i;}
function tile(parent,title,sub){const d=el("div",undefined,"tile");d.append(el("b",title),el("small",sub));parent.append(d);return d;}
function grid(parent,n=2){const g=el("div",undefined,"grid"+n);parent.append(g);return g;}
function detail(parent,label,fn){const d=el("details");d.append(el("summary",label));parent.append(d);fn(d);}
const elementIcons={Fire:"△",Water:"≈",Air:"≋",Earth:"◇"};
function render(){
 const l=E.lesson(s), inGarden=s.world==="garden", inExpansion=Object.hasOwn(W.worlds,s.world);
 for(const k of ["kronos","orion"]){$(k).value=s[k];$(k+"Val").textContent=s[k]}
 $("krion").value=E.balance(s);$("krionVal").textContent=E.balance(s);$("identity").textContent=s.avatar.name;$("xp").textContent=s.xp+" XP · "+s.orbs+" Krion orbs · "+R.lockedCount(s.rules)+"/64 locks";
 $("standing").textContent=s.standing==="structure"?"Structure view":"Relationship view";$("standing").setAttribute("aria-pressed",String(s.standing==="relationship"));$("room").classList.toggle("relationship",s.standing==="relationship"||s.kit.deep);
 $("event").textContent=s.last+(s.paused?" (Paused)":"");
 $("worldLabel").textContent=inExpansion?"ORION · "+W.worlds[s.world].energy:inGarden?"GAIANET · ELDER'S GARDEN":"LAYER 0 · PERSONAL HOME";
 $("worldTitle").textContent=inExpansion?W.worlds[s.world].name:inGarden?"Elder's Garden":"Singularity Room";
 $("room").hidden=inGarden||inExpansion;$("gardenMap").hidden=!inGarden;$("expansionMap").hidden=!inExpansion;$("quick").hidden=inGarden||inExpansion;
 $("progress").textContent=E.completed(s)+"/"+E.lessons.length;$("lessonProgress").max=E.lessons.length;$("lessonProgress").value=E.completed(s);
 $("objective").textContent=l?l[1]:E.completed(s)===E.lessons.length?"The First Breath complete":"Free exploration";
 const help=["", " Nudge: ", " Example: ", " First step: ", " Full walkthrough: "];
 let tip=l?l[2]:E.completed(s)===E.lessons.length?"You achieved KRION balance by choice. Your home remains open.":"Your home remains open. Choose any station.";
 if(l&&s.help>0)tip+=help[s.help]+(s.help===1?l[3]:s.help===2?l[4]:s.help===3?"Go to "+E.stations.find(x=>x[0]===l[0])[1]+". "+l[3]:walkthrough(l[5]));
 $("guideText").textContent=tip;$("guideMemory").textContent="Spark knows only this local profile's lesson progress, selected station, choices and puzzle results. Spark has no access to other apps or accounts. Completed: "+(s.done.join(", ")||"none")+".";
 const gb=$("guideButtons");gb.replaceChildren();if(l){gb.append(button("Go to station","navigate",l[0],"gold"),button("More help","help"),button("I'm stuck, show me","show"),button("Explore freely","skip"));}else if(s.skipped)gb.append(button("Resume Guide","resumeGuide",null,"gold"));gb.append(button("Study / inhale","study"));
 if(inGarden){renderGardenMap($("gardenMap"),s,{el,button,dispatch});$("objective").textContent="Elder’s Garden · "+s.garden.role;$("guideText").textContent=gardenTip(s);$("guideMemory").textContent="Spark knows this local profile’s garden choices and discoveries. No outside access. The First Breath progress is retained.";$("progress").textContent=s.garden.solved.length+"/4 micro-worlds";$("lessonProgress").max=4;$("lessonProgress").value=s.garden.solved.length;gb.replaceChildren(button("Return home","gardenHome",null,"gold"),button("Study / inhale","study"));}
 else if(inExpansion){renderExpansionMap($("expansionMap"),s,{el,button,dispatch});$("objective").textContent=W.worlds[s.world].name;$("guideText").textContent=expansionTip(s);$("guideMemory").textContent="Spark knows only local expansion discoveries, choices and progress. No live AI or shared account.";$("progress").textContent=s.expansion.visited.length+"/5 destinations";$("lessonProgress").max=5;$("lessonProgress").value=s.expansion.visited.length;gb.replaceChildren(button("Return home","expHome",null,"gold"),button("Escape to safe zone","escapePod"));}
 else for(const target of ["stations","quick"]){const box=$(target);box.replaceChildren();for(const st of E.stations){const b=el("button",target==="quick"?st[1]:undefined,target==="stations"?"station":"");b.type="button";b.setAttribute("aria-label",st[1]);b.setAttribute("aria-pressed",String(s.station===st[0]));if(target==="stations"){b.style.left=st[3]+"%";b.style.top=st[4]+"%";b.append(el("span",st[2]),el("div",st[1]));if(l&&l[0]===st[0])b.classList.add("objective");}b.onclick=()=>dispatch("navigate",st[0],true);box.append(b);}}
 const st=E.stations.find(x=>x[0]===s.station);$("playerMarker").style.left=st[3]+"%";$("playerMarker").style.top=(st[4]+5)+"%";
 const p=$("stationContent");p.replaceChildren();if(s.paused){heading(p,"Paused","The room is idle. No timer, penalty or automatic action.");actions(p,button("Resume game","resume",null,"gold"));}
 else if(inGarden){renderGardenStation(p,s,{el,button,actions,heading,note,tile,grid,detail});if(s.garden.zone==="house")renderGardenCapstone(p,s,{el,button,actions,note});}
 else if(inExpansion)renderExpansion(p,s,{el,button,actions,heading,note,tile,grid,detail,dispatch,labelInput});
 else renderStation(p);
}
function walkthrough(id){
 const f=s.filter;
 return ({exit:"At the pod, select Exit pod.",avatar:"At the mirror, enter a name if desired, select any form and palette, then Save avatar.",council:"Read each advisory seat. Select Investigate first, Proceed with caution, or Stop and rest. Your choice is final.",stone:"Open the Stone and select Inspect inventory.",practice:"Select "+E.elements[s.practiceTarget%4]+" on the practice floor.",meditate:"Select Meditate. Your practiced element is integrated.",kit:"Choose Glasses or Lenses. Set simulated location to safe; enable deeper overlay; select Complete lesson.",polyPuzzle:"Select Translate, then select Phrase B (welcome).",stonePuzzle:"Select Inspect tags, then select Item C (repair).",filter3:"Select Reveal target. Current: "+f.valves.join(", ")+". Target: "+E.targets[f.visit].join(", ")+". All active valves move one position per inhale (+1) or exhale (-1). Start each visit at zero. Visit 1: inhale twice; Visit 2: inhale once; Visit 3: exhale once. If already moved, compare the current and target first. Select Check target.",dragonLore:"Open the Guide. Read the five stages in the dragon ladder, then select Read dragon ladder. The egg is earned in the MMO, not here.",firstBreath:"Go to Meditation. Select Regulate / hold. Repeat when ready until Kronos and Orion both read 50 and KRION reads 100. No timer or penalty."})[id]||"Choose the highlighted action.";
}
function renderStation(p){
 switch(s.station){
 case "pod":
  heading(p,"The Singularity","Your black poly pod: private navigation hub and home.");
  p.append(el("div","◉","pod-art"));
  note(p,"The luminous outer disc and the room are fictional ORION world design. This is a two-dimensional interactive representation.");
  actions(p,button(s.exited?"Return to room":"Exit pod","exit",null,"gold"),button("Meet Spark","navigate","guide"));break;
 case "guide":
  heading(p,"Orion's Guide to the Galaxy","Spark is a scripted guide dragon. Read one task at a time; ask for the full walkthrough whenever needed.");
  actions(p,button("Study / inhale","study"),button("I'm stuck, show me","show",null,"gold"));
  const lore=el("section",undefined,"lore-panel spaced");
  lore.append(el("h3","The dragon ladder — MMO progression"),el("p","ORION fiction · Tier 2. The dragon egg is earned in the wider world, not found or hatched in the Singularity Room.","muted"));
  const stages=el("ol",undefined,"ladder");for(const stage of ["Organism","Sentient species","Sapient species","Sapient planet","Sapient solar system"])stages.append(el("li",stage));lore.append(stages);
  note(lore,"Gold-lock all 64 progression nodes through KRION to earn the dragon seed. Reach a sun at the shell boundary to hatch it. No sun, no dragon. The starting Poly remains your room companion.");
  actions(lore,button(s.done.includes("dragonLore")?"Review dragon ladder":"Read dragon ladder","dragonLore",null,"gold"));p.append(lore);
  detail(p,"Real-world science vs ORION fiction",d=>{d.append(el("p","Real-world mathematics: 4 × 4 × 4 = 64. ORION fiction: the valves, currents, Poly, dragon and room. The transition law is a game design choice, not a validated physical equation."));const a=el("a","Check the mathematical research");a.href="https://github.com/enuminous/MMP";d.append(a);});break;
 case "mirror":{
  heading(p,"Avatar mirror","Appearance is expression, never advantage. Exchange forms freely.");
  const art=el("div",({"Human":"♙","Luminous":"✧","Scaled":"◇","Synthetic":"⬡"})[s.avatar.form],"avatar-art");art.style.color=({Gold:"#f4c46f",Teal:"#87e1c7",Violet:"#c0b6ff",Silver:"#e5edf6"})[s.avatar.palette];p.append(art);
  const name=labelInput(p,"Avatar name",s.avatar.name),form=labelInput(p,"Form",s.avatar.form,["Human","Luminous","Scaled","Synthetic"]),pal=labelInput(p,"Palette",s.avatar.palette,["Gold","Teal","Violet","Silver"]);
  const b=el("button","Save avatar","gold");b.onclick=()=>dispatch("avatar",{name:name.value,form:form.value,palette:pal.value});p.append(b);break;}
 case "council":{
  heading(p,"The five-seat council","Ghost Rider: you are the Catalyst, the Driver. The Engine advises, never takes the wheel.");
  for(let i=0;i<E.roles.length;i++){const r=E.roles[i],t=tile(p,r[0]+" · "+r[1],s.council[i].enabled?r[2]:"Seat muted by you.");t.classList.add("spaced");t.append(button(s.council[i].enabled?"Mute":"Enable","copilot",i,"",s.council[i].enabled))}
  p.append(el("p","Tutorial decision: a new door appears, but evidence about its destination is incomplete.","notice"));actions(p,...["Investigate first","Proceed with caution","Stop and rest"].map(x=>button(x,"council",x)));
  if(s.decision)p.append(el("p","Your last decision: "+s.decision,"muted"));note(p,"Scripted advisory seats only; no live agents, independent approval, or separate persistent AI memories are implemented.");break;}
 case "stone":{
  heading(p,"Universal Stone","Character statistics, inventory, progression and ledger.");
  const g=grid(p);tile(g,s.xp+" XP",E.completed(s)+" lessons complete");tile(g,s.orbs+" Krion orbs","Earned through practice");tile(g,s.inventory.raw+" raw",s.inventory.product+" products · "+s.inventory.compost+" compost");tile(g,s.pending.length+" pending","Integrate in meditation");
  actions(p,button("Inspect inventory","stone",null,"gold"),button("Map","navigate","doors"));detail(p,"Skills and ledger",d=>{for(const [k,v] of Object.entries(s.skills))d.append(el("p",k+": "+v));for(const entry of s.log.slice(-5).reverse())d.append(el("p",entry));});
  p.append(el("h3","Representation puzzle — inventory","spaced"),el("p","Find the item tagged repair. All three appear as identical stones until inspected.","muted"));
  actions(p,button("Inspect tags","inspect"));const q=grid(p,3);["build","archive","repair"].forEach((tag,i)=>{const t=tile(q,"◇ Stone "+String.fromCharCode(65+i),s.reveal.stone?tag:"Unrecognized");t.append(button("Choose","stonePuzzle",i));});
  if(s.puzzles.stone)note(p,"Solved: tags supplied the missing distinction.");
  renderOrbPanel(p,s,{el,button,actions,note,tile,grid,detail,dispatch});
  detail(p,"Resource-cycle practice",d=>{d.append(el("p","A bounded room demonstration, not the full Tier 2 economy. Raw → product → compost → raw."));actions(d,button("Craft","craft"),button("Recycle","recycle"),button("Renew","renew"));});break;}
 case "practice":{
  heading(p,"Elemental practice","Match the target element. Practice earns XP and a Krion orb; meditation integrates skills.");
  note(p,"Target: "+elementIcons[E.elements[s.practiceTarget%4]]+" "+E.elements[s.practiceTarget%4]);
  note(p,s.rules.selected===null?"No skill orb in the training slot. Regular practice still works; select an orb at the Universal Stone to earn orb progress.":"Training orb "+(s.rules.selected+1)+" · "+s.rules.orbs[s.rules.selected].level+" integrated + "+s.rules.orbs[s.rules.selected].pending+" pending.");
  const g=grid(p);for(const name of E.elements)g.append(button(elementIcons[name]+" "+name,"practice",name,"element"));
  p.append(el("p",s.pending.length+" practice actions awaiting integration.","muted"));break;}
 case "meditation":
  heading(p,"Meditation safe zone","Hold, preserve, integrate. Rest is never a failure state.");
  note(p,s.pending.length+" pending skills. Meditation brings each current halfway toward the provisional neutral target of 50, rounded toward neutral.");
  note(p,"Skill-orb meditation integrates pending levels. A level-100 orb gold-locks only when both currents are neutral. Locks remain permanent.");
  actions(p,button("Meditate / integrate","meditate",null,"gold"),button("Pause and rest","pause"));
  if(E.readyForFirstBreath(s)){
    const complete=s.done.includes("firstBreath");
    p.append(el("h3",complete?"First Breath complete":"Your first regulated breath","spaced"));
    const g=grid(p,3);tile(g,String(s.kronos),"Kronos");tile(g,String(s.orion),"Orion");tile(g,String(E.balance(s)),"KRION");
    note(p,complete?"You chose balance. Your home remains open; no dragon is awarded here.":"Choose a hold to regulate both currents. When both reach 50, KRION reaches 100. This is a game convention, not a biometric measurement.");
    actions(p,button("Regulate / hold","regulate",null,"gold"));
  }else note(p,"The Guide will unlock the closing regulated-breath lesson after the other lessons. Meditation is always available.");
  break;
 case "kit":{
  heading(p,"UIAR kit bench","Simulated wearable tutorial only. No sensors, biometric collection, audio capture or device permissions.");
  const g=grid(p);for(const [title,desc] of [["Watch","Room map and routing"],["Earpiece","Translation and immersion"],["Glasses / lenses","Visual interface"],["Poly pod","Physical anchor"]])tile(g,title,desc);
  actions(p,button("Watch map","kitWatch",null,"",s.kit.watch),button("Earpiece","kitEar",null,"",s.kit.ear));
  if(s.kit.watch)p.append(el("p","Watch: currently at "+E.stations.find(x=>x[0]===s.station)[1]+". Select any room station to route there.","notice"));
  if(s.kit.ear)p.append(el("p","Earpiece enabled in simulation. Try Poly translations.","notice"));
  actions(p,...["Glasses","Lenses"].map(x=>button(x,"kitVisual",x,"",s.kit.visual===x)));
  actions(p,button("Simulated location: "+(s.kit.safe?"safe":"not safe"),"kitSafe",null,"",s.kit.safe),button("Deeper overlay","kitDeep",null,"",s.kit.deep));
  note(p,s.kit.safe?"Safe simulated location: deeper rendering permitted.":"Not safe: map only. Deeper UIAR rendering is blocked.");
  detail(p,"Future wearable policy — not implemented",d=>{d.append(el("p","Beth's December 2 design: under 13, no hardware biometrics; ages 13–17, wearables only with parental consent, data tied to the parent account rather than the individual child, no embedded biometrics; adults choose for themselves. This is a proposed Tier 2 policy, not a verified privacy guarantee. The sandbox requests no age, identity, or biometric data."));});
  actions(p,button("Complete lesson","kit",null,"gold"));break;}
 case "poly":{
  heading(p,"Poly alcove","The Poly is the organism; the pod is its biosphere. Your scripted linguistic companion lives here.");
  p.append(el("div","≈ ◉ ≈","pod-art"));const n=labelInput(p,"Poly name",s.poly.name);const b=el("button","Name Poly");b.onclick=()=>dispatch("polyName",n.value);actions(p,b,button("Spend time together","polyCare"));
  p.append(el("p","Care interactions: "+s.poly.care+". Growth, telepathic bond and wider Pod Protocol belong to Tier 2.","muted"));
  detail(p,"Guide: the Poly's future",d=>{d.append(el("p","ORION fiction: translated conversations feed the Poly's growth. A mature Poly bonds mind to mind, frees the ear slot and may travel alongside the player. Liberation and companion choice belong to the later platform; no growth or capture system is simulated here."));});
  p.append(el("h3","Representation puzzle — translation","spaced"),el("p","Two identical-looking phrases. Identify the one meaning welcome.","muted"));
  actions(p,button("Translate with Poly","translate",null,"gold"));const g=grid(p);["wait","welcome"].forEach((t,i)=>{const d=tile(g,"Phrase "+String.fromCharCode(65+i)+" · ⟐⟐⟐",s.reveal.poly?t:"Untranslated");d.append(button("Choose phrase","polyPuzzle",i));});if(s.puzzles.poly)note(p,"Solved. Safety text is always plain and never garbled.");break;}
 case "filter":{
  const f=s.filter;heading(p,"Filter console","Three four-way choices: 64 configurations. Breath operations move configurations; they are not additional states.");
  note(p,"Visit "+(f.visit+1)+" of 3 · "+(f.solved?"complete":(f.visit+1)+" active valves"));
  const g=grid(p,3);for(let i=0;i<3;i++){const d=tile(g,String(f.valves[i]),"Valve "+(i+1)+(i>f.visit?" · inactive":""));d.classList.add("valve")}
  p.append(el("p","Configuration index: "+E.filterIndex(f.valves)+" / 63","muted"));
  if(!f.solved){p.append(el("p","Both candidate readings initially look identical. Reveal the relationship target before choosing.","muted"));actions(p,button("Reveal target","filterReveal"));note(p,f.revealed?"Target: "+E.targets[f.visit].join(" · "):"Target: ◇ · ◇ · ◇");
  actions(p,button("Inhale +1","filterOp","inhale"),button("Exhale −1","filterOp","exhale"),button("Hold","filterOp","hold"));actions(p,button("Check target","filterCheck",null,"gold"));}
  else note(p,"All three visits completed. No geometry or physics claim follows.");
  detail(p,"Implementation rule",d=>{d.append(el("p","Provisional game rule: each active valve cycles together modulo four, inhale +1, exhale −1, hold unchanged. Three visits activate one, two, then three valves. Standing is represented by your choice, not an inferred mental state. This is not Beth's final quantitative coupling law."));});break;}
 case "doors":{
  heading(p,"Destination doors","All six destinations have local playable slices. Follow the launch route; no multiplayer server is connected.");
  for(const d of E.destinations){
    const id=R.portId(d==="Ascent"?"The Ascent":d),eligible=id==="garden"?R.eligible(id,R.unlocked(s)):W.eligible(id,s);
    const t=tile(p,d,(eligible?"Open · local playable":"Locked · follow launch route")+" · "+(R.energy(id)||"Unassigned"));t.classList.add("spaced");
    const b=button("Enter "+d,id==="garden"?"gardenEnter":"expEnter",id,"gold");b.disabled=!eligible;t.append(b);
    if(!eligible)t.append(el("small",id==="garden"||id==="uiar"?"Exit the pod first.":id==="playground"?"Visit Elder's Garden first.":id==="gate"?"Visit Playground and Ascent or Chronicles first.":"Visit Playground first."));
  }
  note(p,"The Singularity Room stays your home. Garden → Playground → Ascent or Chronicles → ORION’s Gate. UIAR is a standalone simulation. Every destination permits a return home.");break;}
 }
}
const rel=$("relationships");for(const st of E.stations){if(st[0]==="pod")continue;const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d","M50 50 L"+st[3]+" "+st[4]);rel.append(path);}
$("standing").onclick=()=>dispatch("standing");
$("escapePod").onclick=()=>dispatch("escapePod",null,true);
$("panic").onclick=()=>{dispatch("pause");const l=E.lesson(s);$("nextStep").textContent="2. "+(s.world!=="home"?"Choose Return home or rest when ready.":l?l[2]:"Choose a room station when ready.");$("panicDialog").showModal();};
$("continue").onclick=()=>{$("panicDialog").close();dispatch("resume");};
$("rest").onclick=()=>$("panicDialog").close();
$("panicDialog").addEventListener("cancel",()=>{persist()});
function profileUI(){
 const box=$("profileList");box.replaceChildren();
 for(const [id,p] of Object.entries(book.profiles)){const row=el("div",undefined,"profile-row"),b=el("button",p.name+(id===book.active?" (active)":""));b.onclick=()=>{persist();book.active=id;s=book.profiles[id];persist();render();profileUI();};row.append(b);box.append(row);}
}
function newId(){return "profile-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9);}
$("profiles").onclick=()=>{profileUI();$("profileMessage").textContent="";$("profileDialog").showModal()};
$("closeProfiles").onclick=()=>$("profileDialog").close();
$("createProfile").onclick=()=>{if(Object.keys(book.profiles).length>=50){$("profileMessage").textContent="Profile limit reached.";return}persist();const id=newId();book.profiles[id]=E.fresh($("newProfile").value);book.active=id;s=book.profiles[id];$("newProfile").value="";persist();render();profileUI();$("profileMessage").textContent="Profile created."};
$("exportProfile").onclick=()=>{const blob=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),u=URL.createObjectURL(blob),a=el("a");a.href=u;a.download="orion-profile.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),500);};
$("importProfile").onchange=async ev=>{const f=ev.target.files[0];try{if(!f||f.size>200000||Object.keys(book.profiles).length>=50)throw Error("Invalid file or profile limit reached.");const p=E.restore(JSON.parse(await f.text()));persist();const id=newId();book.profiles[id]=p;book.active=id;s=p;persist();render();profileUI();$("profileMessage").textContent="Profile imported."}catch(e){$("profileMessage").textContent="Import rejected: "+e.message}ev.target.value="";};
persist();render();

installLocalRoom(document.querySelector("footer").parentNode.insertBefore(document.createElement("div"),document.querySelector("footer")));
