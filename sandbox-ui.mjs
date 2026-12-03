import { S } from "./sandbox.mjs";
const $=id=>document.getElementById(id);
const KEY="orion-authorized-sandbox-v1";
let s=S.fresh(),saved=true;
try{const raw=localStorage.getItem(KEY);if(raw)s=S.restore(JSON.parse(raw));}catch{saved=false;}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function persist(){try{localStorage.setItem(KEY,JSON.stringify(s));saved=true}catch{saved=false}}
function send(type,value){s=S.reduce(s,{type,value});persist();render();}
function button(label,type,value,secondary=false,disabled=false){const b=el("button",label,secondary?"secondary":"");b.type="button";b.disabled=disabled;b.onclick=()=>send(type,value);return b;}
function actions(p,...buttons){const a=el("div",undefined,"actions");a.append(...buttons);p.append(a);return a;}
function note(p,msg){p.append(el("p",msg,"notice"));}
function title(p,text,desc){p.append(el("h2",text));if(desc)p.append(el("p",desc,"muted"));}
function render(){
 const root=$("view");root.replaceChildren();const route=$("route");route.replaceChildren();route.className="route";
 const steps=[["Landing page",s.page==="landing",s.page!=="landing"],["Singularity · UIAR",s.page==="singularity"&&s.uiar<4,s.uiar===4],["Orion's Guide",s.page==="guide"||s.page==="singularity"&&s.uiar===4,s.guideDone],["KRION tutorial room",s.page==="tutorial",s.tutorialDone]];
 for(const [label,active,done] of steps)route.append(el("span",label,active?"current":done?"done":""));
 $("notice").textContent=s.notice+(saved?" · Saved in this browser.":" · Browser storage unavailable; progress may not persist.");
 if(s.paused){const p=el("section",undefined,"panel");title(p,"Paused","No gameplay changes until you resume.");actions(p,button("Resume","resume"),button("Landing page","landing",null,true));root.append(p);return;}
 if(s.page==="landing"){
  const hero=el("section",undefined,"panel hero"),copy=el("div");copy.append(el("span","THE ORION GLOBAL PROJECT","overline"),el("h1","Begin in the Singularity."),el("p","Explore the planned platforms below. The current sandbox introduces UIAR, Orion's Guide to the Galaxy, and one KRION tutorial room."));actions(copy,button("Open Singularity Room","enter"));hero.append(copy,el("div",undefined,"orb"));root.append(hero);
  const sec=el("section",undefined,"section");title(sec,"Future platforms","Overview only. These are not playable destinations in this sandbox.");const grid=el("div",undefined,"grid");for(const [name,desc] of S.platforms){const card=el("article",undefined,"tile");card.append(el("h3",name),el("p",desc),el("small","Future platform"));grid.append(card);}sec.append(grid);root.append(sec);return;
 }
 if(s.page==="singularity"){
  const p=el("section",undefined,"panel");title(p,"Singularity Room","Private home · UIAR introduction first. All hardware demonstrations are simulated.");
  const steps=el("div",undefined,"device-steps");S.devices.forEach((d,i)=>steps.append(el("span",String(i+1)+". "+d.name,i===s.uiar?"active":i<s.uiar?"done":"")));p.append(steps);
  if(s.uiar===4){title(p,"UIAR introduction complete","The next step is the encyclopedia, not a new destination.");actions(p,button("Open Orion's Guide to the Galaxy","openGuide"));root.append(p);return;}
  const d=S.devices[s.uiar];title(p,d.name,d.description);
  const demo=el("div",undefined,"demo");
  if(d.id==="watch"){demo.append(el("strong","Simulated watch map"),el("p","You are in the Singularity Room. Route to the UIAR introduction and Guide station.","muted"));const map=el("div",undefined,"map-demo");map.append(el("span","◉ You are here"),el("span","⌘ UIAR"),el("span","▤ Guide"),el("span","↩ Landing"));demo.append(map);}
  if(d.id==="earpiece"){demo.append(el("strong","Poly translation demonstration"),el("p","Untranslated: ◇◇◇"),el("p","Translated example: Welcome. Safety text is always clear."));}
  if(d.id==="glasses"){demo.append(el("strong","Visual output and frequency-filter demonstration"));actions(demo,button("Glasses","visual","Glasses",s.visual!=="Glasses"),button("Lenses","visual","Lenses",s.visual!=="Lenses"));actions(demo,button("Simulated location: "+(s.safe?"safe":"not safe"),"safe",null,true),button("Toggle deeper overlay","deep",null,true));demo.append(el("div",s.deep?"Deeper rendering · simulated safe location":"Map overlay only",s.deep?"overlay-demo":"notice"));demo.append(el("small","No real biometric reading or sensor access."));}
  if(d.id==="pod"){demo.append(el("strong","The Poly and its pod"),el("div","◉","orb"),el("p","The organism lives in its biosphere. This is an educational preview, not a live companion or growth system.","muted"));}
  p.append(demo);actions(p,button("Continue","deviceDone",d.id));if(s.help>0)note(p,s.help===4?"Full walkthrough: read this device entry, then choose Continue.":d.description);actions(p,button("More help","help",null,true),button("I'm stuck, show me","show",null,true));root.append(p);return;
 }
 if(s.page==="guide"){
  const p=el("section",undefined,"panel");title(p,"Orion's Guide to the Galaxy","Searchable encyclopedia of ORION lore and definitions. This initial index is limited to recovered source material; the full canonical encyclopedia still needs its original source.");
  const search=el("input");search.type="search";search.placeholder="Search lore, technology or platforms";search.setAttribute("aria-label","Search encyclopedia");p.append(search);
  const list=el("div");function entries(){const q=search.value.trim().toLowerCase();list.replaceChildren();let n=0;for(const [name,desc,source,kind] of S.guide){if(![name,desc,kind].some(t=>t.toLowerCase().includes(q)))continue;n++;const e=el("article",undefined,"entry");e.append(el("h3",name),el("small",kind),el("p",desc),el("small","Source: "+source));list.append(e);}if(!n)list.append(el("p","No matching entry in the recovered index."));}search.oninput=entries;entries();p.append(list);
  const sources=el("details");sources.append(el("summary","Source shelf"));for(const [label,url] of [["Starter design","https://drive.google.com/file/d/11WnS0eoztrYxrnJr0LKnFEYeQrQqBzpt/view"],["Aristotle theorem catalogue","https://aristotle.harmonic.fun/projects/17da0589-2bfc-44c4-8169-dbdb61676da2?view=code"]]){const a=el("a",label);a.href=url;a.target="_blank";a.rel="noopener";const line=el("p");line.append(a);sources.append(line);}p.append(sources);
  note(p,"Orientation is a player acknowledgment, not an examination. The Guide remains available from the Singularity Room.");
  actions(p,button(s.guideDone?"Guide orientation complete":"Finish Guide orientation","finishGuide",null,false,s.guideDone),button("Enter tutorial room","enterTutorial",null,false,!s.guideDone),button("Return to Singularity","returnRoom",null,true));root.append(p);return;
 }
 if(s.page==="tutorial"){
  const p=el("section",undefined,"panel");title(p,"KRION tutorial room","One room. Learn how Kronos and Orion respond to your choices and return toward regulated balance.");
  const row=el("div",undefined,"meterrow");for(const [name,value,desc] of [["Kronos",s.kronos,"Kinetic"],["Orion",s.orion,"Structuring"],["KRION",S.score(s),"Provisional balance score"]]){const card=el("div",undefined,"tile"),m=el("meter");m.min=0;m.max=100;m.value=value;m.setAttribute("aria-label",name);card.append(el("small",name),el("b",String(value)),m,el("small",desc));row.append(card);}p.append(row);
  note(p,s.tutorialDone?"Regulated balance demonstrated. The starter sandbox ends here.":!s.demonstrated?"Choose inhale or exhale to see how the currents change.":"Choose operations and observe their effects. Hold moves both currents toward the provisional neutral point.");
  actions(p,button("Inhale","breath","inhale"),button("Exhale","breath","exhale"),button("Hold","breath","hold"));if(s.help>0)note(p,s.help>=4?"Full walkthrough: choose Inhale once, then Hold repeatedly until both meters read 50.":"Observe how the two meters change; Hold moves them toward neutral.");actions(p,button("More help","help",null,true),button("I'm stuck, show me","show",null,true),button("Return to Singularity","returnRoom",null,true));const d=el("details");d.append(el("summary","Technical note"),el("p","Existing prototype convention: inhale +5/−2, exhale −3/+6, hold halves the distance to 50, rounded toward neutral; values clamped 0–100. KRION score is 100 minus absolute distances to 50. These numbers are not Beth's confirmed final equation, physiological measurements or a physical model."));p.append(d);root.append(p);
 }
}
$("home").onclick=()=>send("landing");$("brand").onclick=e=>{e.preventDefault();send("landing")};
$("panic").onclick=()=>{send("pause");$("pauseDialog").showModal()};
$("resume").onclick=()=>{$("pauseDialog").close();send("resume")};
$("stay").onclick=()=>$("pauseDialog").close();
$("leave").onclick=()=>{$("pauseDialog").close();send("landing");};
persist();render();
