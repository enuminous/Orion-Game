import { ORION } from "./orion-engine.mjs";
const S=ORION.sandbox;
import { renderPractice } from "./krion-ui.mjs";
import { archiveTree,archiveLock,shelf,guideArchiveSource,understands } from "./archive-sources.mjs";
const $=id=>document.getElementById(id);
const KEY="orion-authorized-sandbox-v1";
let s=S.fresh(),saved=true,reviewDevice=null;
try{const raw=localStorage.getItem(KEY);if(raw)s=S.restore(JSON.parse(raw));}catch{saved=false;}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function persist(){try{localStorage.setItem(KEY,JSON.stringify(s));saved=true}catch{saved=false}}
function send(type,value){const focus=document.activeElement?.id;s=S.reduce(s,{type,value});if(["enter","returnRoom","landing","deviceDone"].includes(type))reviewDevice=null;persist();render();if(focus?.startsWith("kr-")){const same=$(focus);if(same&&!same.disabled)same.focus();else {const next=$("kr-purpose")&&!$("kr-purpose").disabled?$("kr-purpose"):$("kr-next")||$("kr-choose-kinetic")||$("kr-retry")||$("kr-inhale")||$("kr-ladder");next?.focus();}}}
function button(label,type,value,secondary=false,disabled=false){const b=el("button",label,secondary?"secondary":"");b.type="button";b.disabled=disabled;b.onclick=()=>send(type,value);return b;}
function actions(p,...buttons){const a=el("div",undefined,"actions");a.append(...buttons);p.append(a);return a;}
function note(p,msg){p.append(el("p",msg,"notice"));}
function title(p,text,desc){p.append(el("h2",text));if(desc)p.append(el("p",desc,"muted"));}
function render(){
 const root=$("view");root.replaceChildren();const route=$("route");route.replaceChildren();route.className="route";
 const steps=[["Landing page",s.page==="landing",s.page!=="landing"],["Singularity · UIAR",s.page==="singularity"&&s.uiar<4,s.uiar===4],["Orion's Guide",s.page==="guide"||s.page==="singularity"&&s.uiar===4,s.guideDone],["KRION tutorial room",s.page==="tutorial",s.practice.completed.length===5]];
 for(const [label,active,done] of steps)route.append(el("span",label,active?"current":done?"done":""));
 $("notice").textContent=s.notice+(saved?" · Saved in this browser.":" · Browser storage unavailable; progress may not persist.");
 if(s.paused){const p=el("section",undefined,"panel");title(p,"Paused","No gameplay changes until you resume.");actions(p,button("Resume","resume"),button("Landing page","landing",null,true));root.append(p);return;}
 if(s.page==="landing"){
  const hero=el("section",undefined,"panel hero"),copy=el("div");copy.append(el("span","THE ORION GLOBAL PROJECT","overline"),el("h1","Begin in the Singularity."),el("p","Explore the planned platforms below. The current sandbox introduces UIAR, Orion's Guide to the Galaxy, and one KRION tutorial room."));actions(copy,button("Open Singularity Room","enter"));hero.append(copy,el("div",undefined,"orb"));root.append(hero);
  const sec=el("section",undefined,"section");title(sec,"Separate platform progression","Engine → Singularity → Elder’s Garden → Playground → Ascent or Chronicles → ORION’s Gate. This future progression is separate from the sandbox introduction; its destinations are not active here.");const grid=el("div",undefined,"grid");for(const [name,desc] of S.platforms){const card=el("article",undefined,"tile");card.append(el("h3",name),el("p",desc),el("small","Future platform"));
if(name==="The Ascent"){
 const more=el("details");more.append(el("summary","Three learning roads · one verification process"));
 for(const [heading,copy] of [["Ascent lessons","Structured learning in the independent school."],["Educational access quests","Optional future game activities that carry learning evidence into the school."],["Real-world alternatives","Hands-on work followed by the same verification process."]]){
  const entry=el("p");entry.append(el("strong",heading+": "),document.createTextNode(copy));more.append(entry);
 }
 more.append(el("p","Education is optional for players; gameplay is optional for learners. No active school, credential, child enrollment or educational access port exists in this sandbox.","muted"));
 const a=el("a","Read the Ascent design and implementation boundaries");a.href=S.links.ascent;a.target="_blank";a.rel="noopener";more.append(a);card.append(more);
}
grid.append(card);}sec.append(grid);const authority=el("article",undefined,"tile");authority.append(el("h3","The ORION Engine"),el("p","The umbrella framework coordinates the platforms while preserving their distinct purposes. Capability does not automatically become authority: learning, testing and improvement do not grant deployment rights."));const source=el("a","Read Beth’s ORION Global Project definitions");source.href=S.links.global;source.target="_blank";source.rel="noopener";authority.append(source);sec.append(authority);root.append(sec);return;
 }
 if(s.page==="singularity"){
  const p=el("section",undefined,"panel");title(p,"Sovereign Singularity","Intended private home and navigation hub. UIAR is optional, removable assistive technology carrying assistive intelligence. Screen access remains available; the human holds the wheel. This sandbox stores progress locally and does not provide encrypted accounts or hardware.");
  const current=S.displayedDevice(s,reviewDevice);
  const steps=el("div",undefined,"device-steps");steps.setAttribute("role","group");steps.setAttribute("aria-label","Choose a UIAR device");
  S.devices.forEach((d,i)=>{const b=el("button",String(i+1)+". "+d.name,"secondary device-tab"+(i===current?" active":"")+(i<s.uiar?" done":""));b.id="device-tab-"+i;b.type="button";b.disabled=!S.canReviewDevice(s,i);b.setAttribute("aria-pressed",String(i===current));b.title=i>s.uiar?"Complete the earlier introductions first":i<s.uiar?"Review this device":"Current introduction";b.onclick=()=>{if(!S.canReviewDevice(s,i))return;reviewDevice=i;render();$("device-tab-"+i)?.focus()};steps.append(b)});p.append(steps);
  p.append(el("p",s.uiar===4?"All four devices are introduced. Select any tab to review, or open the Guide.":"Select an introduced device to review it. Continue through the first introductions in order.","muted"));
  if(s.uiar===4)actions(p,button("Open Orion's Guide to the Galaxy","openGuide"));
  const d=S.devices[current];title(p,d.name,d.description);
  const demo=el("div",undefined,"demo");
  if(d.id==="watch"){demo.append(el("strong",s.hub+" · shared connection hub"),el("p","The wristband and pocket Universal Stone route the same map and wearable connections. You are in the Singularity Room.","muted"));actions(demo,button("Wristband","hub","Wristband",s.hub!=="Wristband"),button("Universal Stone","hub","Universal Stone",s.hub!=="Universal Stone"));const map=el("div",undefined,"map-demo");map.append(el("span","◉ You are here"),el("span","⌘ UIAR"),el("span","▤ Guide"),el("span","↩ Landing"));demo.append(map);}
  if(d.id==="earpiece"){
   demo.append(el("strong","Poly translation demonstration"),el("p","Try the translation rules. These are fictional language samples; no microphone or real translator is used.","muted"));
   const ordinary=el("p"),safety=el("p"),controls=el("div",undefined,"actions");
   ordinary.id="translation-ordinary";safety.id="translation-safety";ordinary.setAttribute("aria-live","polite");safety.setAttribute("aria-live","polite");
   let pod=true,mastered=false;
   const podButton=el("button",undefined,"secondary"),skillButton=el("button",undefined,"secondary");
   podButton.id="translation-pod";skillButton.id="translation-skill";podButton.type=skillButton.type="button";
   function show(){
    podButton.textContent="Poly translation: "+(pod?"on":"off");podButton.setAttribute("aria-pressed",String(pod));
    skillButton.textContent="Sample mastered language: "+(mastered?"yes":"no");skillButton.setAttribute("aria-pressed",String(mastered));
    ordinary.textContent="Ordinary message: "+(understands("ordinary",pod,mastered)?"Welcome to the Singularity.":"◇◇◇");
    safety.textContent="Safety message: "+(understands("safety",pod,mastered)?"You may pause or leave at any time.":"Unavailable");
   }
   podButton.onclick=()=>{pod=!pod;show()};skillButton.onclick=()=>{mastered=!mastered;show()};
   controls.append(podButton,skillButton);demo.append(controls,ordinary,safety,el("small","Neither switch awards skill or changes your actual progress."));show();
  }
  if(d.id==="glasses"){demo.append(el("strong","Visual output and frequency-filter demonstration"));actions(demo,button("Glasses","visual","Glasses",s.visual!=="Glasses"),button("Lenses","visual","Lenses",s.visual!=="Lenses"));actions(demo,button("Simulated location: "+(s.safe?"safe":"not safe"),"safe",null,true),button("Toggle deeper overlay","deep",null,true));demo.append(el("div",s.deep?"Deeper rendering · simulated safe location":"Map overlay only",s.deep?"overlay-demo":"notice"));demo.append(el("small","No real biometric reading or sensor access."));}
  if(d.id==="pod"){demo.append(el("strong","The Poly and its pod"),el("div","◉","orb"),el("p","The organism lives in its biosphere. In the updated story, the modern pods inspire portal-door skyboxes. This preview provides no live companion, growth or portal creation.","muted"));}
  p.append(demo);
  if(current===s.uiar){actions(p,button("Continue","deviceDone",d.id));}
  else if(s.uiar<4){const back=el("button","Return to current introduction");back.onclick=()=>{reviewDevice=null;render();$("device-tab-"+s.uiar)?.focus()};actions(p,back);}
  else actions(p,button("Continue to Guide","openGuide"));
  if(s.help>0){const hints=["","Nudge: look at the demonstration for "+d.name+".","Worked example: "+d.description,"First step: the current device’s demonstration is already open for you.","Full walkthrough: read the displayed device explanation, examine its simulation, then choose Continue when on the current introduction."];note(p,hints[s.help]);}actions(p,button("More help","help",null,true),button("I'm stuck, show me","show",null,true));root.append(p);return;
 }
 if(s.page==="guide"){
  const p=el("section",undefined,"panel");title(p,"Orion's Guide to the Galaxy","How to Navigate the Cosmos · a searchable reference work, not a piece of equipment. The records confirm that a complete canonical encyclopedia has not yet been compiled. This recovered index is organized from existing design material; gaps remain open.");
  const search=el("input");search.type="search";search.placeholder="Search lore, technology or platforms";search.setAttribute("aria-label","Search encyclopedia");p.append(search);
  const filterLabel=el("label","Browse by topic"),filter=el("select");filter.setAttribute("aria-label","Filter encyclopedia topics");for(const category of ["All topics",...new Set(S.guide.map(row=>row[3]))]){const o=el("option",category);o.value=category;filter.append(o);}filterLabel.append(filter);p.append(filterLabel);
  const count=el("p",undefined,"muted");count.setAttribute("aria-live","polite");p.append(count);
  const list=el("div");function entries(){const q=search.value.trim().toLowerCase();list.replaceChildren();let n=0;for(const [name,desc,key,kind,status] of S.guide){if(filter.value!=="All topics"&&filter.value!==kind)continue;if(![name,desc,kind,status].some(t=>t.toLowerCase().includes(q)))continue;n++;const e=el("article",undefined,"entry");e.append(el("h3",name),el("small",kind+" · "+status,"source-label"),el("p",desc));if(S.evidence[name])e.append(el("p",S.evidence[name],"muted"));const archive=guideArchiveSource(name,key);const link=el("a",archive?"Pinned source · "+archive.title:(S.evidence[name]?"Related source · ":"Check this · ")+S.sourceNames[key]);link.href=archive?.url??S.links[key];link.target="_blank";link.rel="noopener";e.append(link);if(archive)e.append(el("small",archive.scope));list.append(e);}count.textContent=n+" recovered entries";if(!n)list.append(el("p","No matching entry. This is an open source gap, not permission to invent."));}search.oninput=entries;filter.onchange=entries;entries();p.append(list);
  const sources=el("details");sources.append(el("summary","Source shelf and memory card"));sources.append(el("p","Spark's visible memory: this browser remembers only the four UIAR steps, Guide acknowledgment, KRION practice choices, integrated tutorial progress, earlier meter demonstration history, help level, per-practice failed attempts and pause state. No account, external records, personal secrets or live AI access."));for(const [key,url] of Object.entries(S.links)){const link=el("a",S.sourceNames[key]);link.href=url;link.target="_blank";link.rel="noopener";const line=el("p");line.append(link);sources.append(line);}sources.append(el("p","The complete upstream repository tree is pinned as a reference corpus: 4,180 tracked files including 135 Lean files. Individual content review is partial; inclusion does not make a historical proposal canon or open a destination. No archived code executes here."));
  for(const [name,url] of [["Full ORION archive · pinned revision",archiveTree],["Technical source registry and inventory",archiveLock]]){const line=el("p"),a=el("a",name);a.href=url;a.target="_blank";a.rel="noopener";line.append(a);sources.append(line);}
  for(const item of shelf){const line=el("p"),a=el("a",item.title);a.href=item.url;a.target="_blank";a.rel="noopener";line.append(a,el("small",item.scope));sources.append(line);}
  sources.append(el("p","Lean model sources are available; no original archive kernel replay or full content audit is claimed."));p.append(sources);
  note(p,"Orientation is a player acknowledgment, not an examination. The Guide remains available from the Singularity Room.");
  actions(p,button(s.guideDone?"Guide orientation complete":"Finish Guide orientation","finishGuide",null,false,s.guideDone),button("Enter tutorial room","enterTutorial",null,false,!s.guideDone),button("Return to Singularity","returnRoom",null,true));root.append(p);return;
 }
 if(s.page==="tutorial"){root.append(renderPractice(s,send));return;}

}
$("home").onclick=()=>send("landing");$("brand").onclick=e=>{e.preventDefault();send("landing")};
$("panic").onclick=()=>{const next=s.page==="landing"?"Open the Singularity when ready.":s.page==="singularity"?(s.uiar<4?"Read the current device description.":"Open Orion’s Guide."):s.page==="guide"?"Read one encyclopedia entry.":"Read your current intent, or choose a breath practice when ready."; $("panicStep").textContent=next;send("pause");$("pauseDialog").showModal()};
$("resume").onclick=()=>{$("pauseDialog").close();send("resume")};
$("stay").onclick=()=>$("pauseDialog").close();
$("leave").onclick=()=>{$("pauseDialog").close();send("landing");};
persist();render();
