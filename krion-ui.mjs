import {stages,variant,actionReason,currentIntent,isBalanced,available,solve,step,practiceHelp,begin} from "./krion-practice.mjs";

const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const labels={inhale:"Inhale",exhale:"Exhale",hold:"Hold",act:"Carry out intent",meditate:"Meditate"};
const symbols={signal:"✧",anchor:"⚓",lantern:"✦",relay1:"◇",relay2:"◇",gate:"▥",water:"≈",lift:"▰",guide:"✦",seal:"⊙"};
function button(label,send,type,value,{secondary=false,disabled=false,id}={}){
 const b=el("button",label,secondary?"secondary":"");b.type="button";b.disabled=disabled;if(id)b.id=id;b.onclick=()=>send(type,value);return b;
}
function controls(parent,...buttons){const row=el("div",undefined,"actions kr-actions");row.append(...buttons);parent.append(row);}
function meter(label,description,value,kind){
 const card=el("div",undefined,"kr-current "+kind),head=el("div",undefined,"kr-current-head");
 head.append(el("strong",label),el("span",String(value),"kr-value"));
 const track=el("div",undefined,"kr-track"),fill=el("div",undefined,"kr-fill"),zone=el("span",undefined,"kr-zone");
 fill.style.width=value+"%";track.append(fill,zone);track.setAttribute("role","meter");track.setAttribute("aria-label",label+" — "+description);track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");track.setAttribute("aria-valuenow",String(value));card.append(head,track,el("small",description));return card;
}
function hints(s,r,v){
 const level=practiceHelp(s.practice);if(!level||r.status==="won")return null;
 const p=el("div",undefined,"kr-hint");p.setAttribute("role","status");p.append(el("span","SPARK · "+["","Nudge","Worked example","First step","Walkthrough"][level]+" · "+level+"/4","overline"));
 const base=r.status==="retry"?begin(r.id):r;
 const name=(a,op)=>op==="act"?currentIntent(a)?.name||"Carry out intent":op==="meditate"?"Meditate · integrate":labels[op];
 if(level===1){
  const intent=currentIntent(base);p.append(el("p",intent?actionReason(base,"act")||"Tap "+intent.name+".":actionReason(base,"meditate")||"Tap Meditate · integrate."));
 }else{
  const path=solve(base);
  if(!path?.length){p.append(el("p","Tap Reconsider & retry to begin a new attempt. Your learning stays saved."));}
  else if(level===2){
   const sample=begin("light"),next=step(sample,"inhale");p.append(el("p","Example: tap Inhale with no gathered sparks. You get "+next.spark+" spark. Check which current your task needs."));
  }else if(level===3){
   const next=step(base,path[0]);p.append(el("p","First step, worked out: tap "+name(base,path[0])+". This leaves Kronos at "+next.k+", Orion at "+next.o+" and "+next.spark+" gathered spark"+(next.spark===1?"":"s")+". You still choose the action."));
  }else{
   if(r.status==="retry")p.append(el("p","Tap Reconsider & retry before following these steps."));
   const list=el("ol");let state=base;for(const op of path){list.append(el("li","Tap "+name(state,op)+"."));state=step(state,op)}
   p.append(el("p","Follow these "+path.length+" steps, one at a time. You choose each action."),list);
  }
 }
 return p;
}
function nextPractice(parent,s,send){
 const n=s.practice.completed.length;if(n===stages.length){
  parent.append(el("div","The sandbox introduction is complete. You may revisit any practice. The separate platform progression has not been unlocked.","kr-success"));return;
 }
 const next=stages[n];
 if(next.variants.length===1)controls(parent,button("Continue to "+next.name,send,"practiceStart",next.variants[0].id,{id:"kr-next"}));
 else{
  parent.append(el("h3","Choose your next intent"),el("p","Favor one current to accomplish something. Both paths teach Purposeful Imbalance.","muted"));
  controls(parent,...next.variants.map(v=>button(v.name,send,"practiceStart",v.id,{id:"kr-choose-"+v.id})));
 }
}
export function renderPractice(s,send){
 const p=el("section",undefined,"panel kr-panel"),progress=s.practice,attempt=progress.attempt;
 p.append(el("span","SANDBOX · INTENT PRACTICE","overline"),el("h2","KRION tutorial room"),el("p","Kronos is kinetic energy. Orion is flow energy. Practice directing them through breath, purposeful action and meditation.","kr-lead"));
 const ladder=el("div",undefined,"kr-ladder");ladder.setAttribute("aria-label","Practice progression");
 stages.forEach((stage,i)=>{const done=progress.completed.includes(stage.id),active=attempt?variant(attempt.id).stage===i:i===progress.completed.length;const tile=el("div",undefined,"kr-step"+(done?" done":"")+(active?" active":""));tile.append(el("span",done?"✓":String(i+1),"kr-step-number"),el("div",stage.name),el("small",done?"Integrated":active?"Current":i>progress.completed.length?"Later":"Available"));ladder.append(tile)});
 p.append(ladder);
 if(!attempt){
  p.append(el("h3","Choose a practice"),el("p","Revisit integrated learning or continue in order. No platform destinations are part of this room.","muted"));
  for(const stage of stages){const card=el("article",undefined,"kr-practice-card");card.append(el("h3",stage.name),el("p",stage.intro,"muted"));controls(card,...stage.variants.map(v=>button(v.name+(progress.intents.includes(v.id)?" · integrated":""),send,"practiceStart",v.id,{secondary:!available(progress,v.id),disabled:!available(progress,v.id),id:"kr-select-"+v.id})));p.append(card);}
 }else{
  const r=attempt,v=variant(r.id),stage=stages[v.stage],intent=currentIntent(r),balanced=isBalanced(r);
  const header=el("div",undefined,"kr-mission-head");header.append(el("div",stage.title,"kr-mission-title"),el("span","Choices remaining: "+Math.max(0,v.limit-r.turn),"kr-budget"));
  p.append(header,el("p",stage.intro,"muted"));
  const scene=el("div",undefined,"kr-scene"+(balanced?" balanced":r.k>r.o?" kinetic":" flow"));scene.setAttribute("aria-label","Intent scene: "+v.name);
  const orbit=el("div",undefined,"kr-orbit");orbit.setAttribute("aria-hidden","true");orbit.append(el("div",undefined,"kr-orbit-inner"));scene.append(orbit);
  const objects=el("div",undefined,"kr-objects");
  v.phases.forEach((phase,i)=>{const accomplished=i<r.phase,node=el("div",undefined,"kr-object"+(accomplished?" lit":i===r.phase?" selected":""));const icon=el("span",symbols[phase.id]||"◇","kr-symbol");icon.setAttribute("aria-hidden","true");node.append(icon,el("small",phase.name),el("span",accomplished?"Accomplished":i===r.phase?"Your intent":"Next","kr-object-status"));objects.append(node)});
  scene.append(objects,el("div",balanced?"Both currents in balance":r.k>r.o?"Kinetic current favored":"Flow current favored","kr-scene-caption"));p.append(scene);
  const meters=el("div",undefined,"kr-meters");meters.append(meter("Kronos","Kinetic energy",r.k,"kronos"),meter("Orion","Flow energy",r.o,"orion"));
  const sparks=el("div",undefined,"kr-sparks");sparks.append(el("strong","Gathered potential"));const dots=el("div",undefined,"kr-spark-dots");dots.setAttribute("aria-label",r.spark+" of 3 sparks gathered");for(let i=0;i<3;i++)dots.append(el("span",i<r.spark?"✦":"◇",i<r.spark?"charged":""));sparks.append(dots,el("small",r.spark+" of 3 sparks"));meters.append(sparks);p.append(meters);
  if(r.status==="playing"){
   const upcoming=v.pulses.find(([turn])=>turn>r.turn);
   if(upcoming)p.append(el("p","Forecast · a disturbance arrives at choice "+upcoming[0]+". Steady the completed intent through the changing conditions.","kr-forecast"));
   const target=el("div",undefined,"kr-intent");target.append(el("span",intent?"PURPOSE":"INTEGRATION","overline"),el("h3",intent?intent.name:"Meditate on the completed intent"),el("p",intent?intent.description:"Your action is accomplished. Return to balance and let the learning settle."));
   const reason=actionReason(r,intent?"act":"meditate");
   target.append(el("p",reason||"Ready when you are.",reason?"muted":"kr-ready"));
   const act=button(intent?intent.name:"Meditate · integrate",send,"practiceStep",intent?"act":"meditate",{disabled:!!reason,id:"kr-purpose"});target.append(act);p.append(target);
   p.append(el("h3","Choose a breath practice"));
   const breath=el("div",undefined,"kr-breath-controls");
   for(const [op,detail] of [["inhale","Gather · favor kinetic energy"],["exhale","Direct · favor flow energy"],["hold","Steady · regulate the currents"]]){
    const b=button(labels[op],send,"practiceStep",op,{secondary:true,id:"kr-"+op});b.append(el("small",detail));breath.append(b);
   }p.append(breath);
   if(!intent&&v.stability>1)p.append(el("small","Integrated-intent steadiness: "+r.stable+" of "+v.stability+" balanced choices required."));
   const help=hints(s,r,v);if(help)p.append(help);
   controls(p,button("More help",send,"practiceHelp","more",{secondary:true,id:"kr-help"}),button("Show walkthrough",send,"practiceHelp","show",{secondary:true,id:"kr-show"}));
  }else if(r.status==="won"){
   p.append(el("div",undefined,"kr-success"));const success=p.children[p.children.length-1];success.append(el("h3","Intent accomplished · learning integrated"),el("p","You carried your chosen intent through action, returned to balance and meditated. This is local tutorial progress, not a credential or deployment right."));
   nextPractice(p,s,send);
   controls(p,button("Practice again",send,"practiceStart",r.id,{secondary:true,id:"kr-retry"}));
  }else{
   const fail=el("div",undefined,"kr-reconsider");fail.append(el("h3","Reconsider your approach"),el("p","The practice window has ended without completing and integrating the full intent. Earlier learning is retained. There is no death or penalty. Retry this practice when you choose."));p.append(fail);
   const help=hints(s,r,v);if(help)p.append(help);
   controls(p,button("Reconsider & retry",send,"practiceStart",r.id,{id:"kr-retry"}),button("Show walkthrough",send,"practiceHelp","show",{secondary:true,id:"kr-show"}));
  }
  controls(p,button("Practice ladder",send,"practiceLeave",null,{secondary:true,id:"kr-ladder"}));
 }
 p.append(el("p","These are fictional, self-paced controls. No actual breath timing or breath-holding is required; breathe normally. There are no sensors, scores, timers or physiological measurements.","kr-safety"));
 controls(p,button("Return to Singularity",send,"returnRoom",null,{secondary:true,id:"kr-return"}));
 const d=el("details");d.append(el("summary","Provisional game tuning and scope"),el("p","Each breath choice adjusts the fictional 0–100 currents. Inhale adds 12 kinetic units, subtracts 4 flow units and gathers a spark (maximum 3). Exhale subtracts 8 kinetic units and adds 12 flow units. Hold moves both halfway toward 50, rounded toward neutral. Purposeful actions use gathered sparks and may change either current. Balance is both currents within 4 units of 50; meditation integrates completed intent after required steadiness and disturbances. Practice choice limits and all numerical thresholds are provisional balancing decisions. They are not canonical physics or respiratory instructions."),el("p","Sandbox: landing → Singularity → UIAR → Guide → KRION tutorial. Separate future platform: Engine → Singularity → Elder's Garden → Playground → Ascent or Chronicles → ORION's Gate. Tutorial completion does not open those destinations."));p.append(d);
 return p;
}
