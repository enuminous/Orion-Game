import {dryMass,altar,altarModes,sanctuary,defenseBalance,appleOnce,gaiaVote,gateDecision,effectiveConsensus} from "../../aristotle-mechanics.mjs";
const $=id=>document.getElementById(id);
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const source={
 melon:["Watermelon Phase","GAME_LORE_CODEX.md §3 · RequestProject/RoundFour/Checks.lean: dried_mass_general, dried_mass","Conserves dry mass in a mathematical exercise. No student credential or independent mastery assertion."],
 altar:["Modular Altar","GAME_LORE_CODEX.md §6 · RoundFour.Checks: altar_center_mode, altar_stacked_footprint","Layout fractions only; no actual crafting reward or therapeutic effect."],
 defense:["Sanctuary Defense","GAME_LORE_CODEX.md §5 · RoundFour.Checks: threatDC, beats, sanctuary_balance","Base tabletop proposal without tarot, crystals or Gnome carry-over. Fictional dice, no bets, purchases, permanent loss or XP awarded."],
 apple:["Second Apple","GAME_LORE_CODEX.md §9 · RoundFour.Checks: appleOnce, apple_once_bounded","Integer example of one-use weight transformation; no effect on physical mass or avatar progression."],
 gaia:["Crystal Creek","GAME_LORE_CODEX.md §7 · Crystal Creek sanctuary proposal","Three end-of-window metrics are supplied by the user. No invented ecological trajectory, actual time window, or automatic civic approval."],
 gate:["Governor Trials · Gate","GAME_LORE_CODEX.md §13 · RequestProject/Orion/Gate.lean · orion/gate_reference.py","A synthetic eligibility test on a mock lever. No action is executed; no real emergency, independently verified authority or safety assurance."]
};
let selected="melon",apple={weight:2,used:false},mode="Centre";
function say(text){$("status").textContent=text}
function btn(label,fn,secondary=true){const b=el("button",label,secondary?"secondary":"");b.type="button";b.onclick=fn;return b}
function number(parent,label,v,min,max,step=1){const l=el("label",label),i=el("input");i.type="number";i.value=String(v);i.min=String(min);i.max=String(max);i.step=String(step);l.append(i);parent.append(l);return i}
function value(i){return i.value.trim()===""?NaN:Number(i.value)}
function check(parent,label,v){const l=el("label"),i=el("input");i.type="checkbox";i.checked=v;l.append(i,document.createTextNode(label));parent.append(l);return i}
function heading(p,title,desc){p.append(el("h2",title),el("p",desc,"muted"))}
function randomDie(n){const limit=Math.floor(2**32/n)*n,buf=new Uint32Array(1);do{crypto.getRandomValues(buf)}while(buf[0]>=limit);return 1+buf[0]%n}
function render(){
 const stations=$("stations");stations.replaceChildren();
 Object.entries(source).forEach(([id,info])=>{const b=btn(info[0],()=>{selected=id;render();$("station-"+id)?.focus()});b.id="station-"+id;b.setAttribute("aria-pressed",String(id===selected));stations.append(b)});
 const p=$("activity");p.replaceChildren();$("source").replaceChildren(el("h3",source[selected][0]),el("p",source[selected][1],"info"),el("p",source[selected][2]));say("Choose an action when ready.");
 if(selected==="melon"){
  heading(p,"Watermelon evaporation","A 100 kg melon starts at 99% water. Dry it to 98%. What mass remains?");
  const m=number(p,"Initial kilograms (whole number)",100,1,1000000),a=number(p,"Initial water percentage",99,0,99.99,.01),b=number(p,"Final water percentage",98,0,99.99,.01),guess=number(p,"Your answer in kilograms",0,0,1000000,.01);
  const result=el("p",undefined,"display");
  const submit=()=>{const d=dryMass(value(m),Math.round(value(a)*100),Math.round(value(b)*100));if(!d){say("Choose a valid drying case.");return}const good=Math.abs(value(guess)-d.kilograms)<.005;result.textContent=good?"Answer matches.":"Not yet — the solids remain constant.";say("No XP or credential is awarded.");};
  p.append(btn("Check my answer",submit,false),btn("Hint",()=>say("Initial dry mass = initial mass × dry fraction. The final dry fraction is one minus final water fraction.")),result);
  return;
 }
 if(selected==="altar"){
  heading(p,"Modular Altar","Move four trays together. Work reveals tools, Display reveals the sand garden, Centre shares the table.");
  const choices=el("div",undefined,"actions");for(const m of altarModes)choices.append(btn(m,()=>{mode=m;render()}));p.append(choices);
  const t=el("div",undefined,"tabletop"),trays=el("div",undefined,"trays");
  // Sand is the left half; Work covers it. Display covers the tools on the right.
  trays.style.left=mode==="Work"?"0%":mode==="Centre"?"25%":"50%";
  for(let i=0;i<4;i++)trays.append(el("i"));t.append(el("span","Sand"),el("span","Tools"),trays);p.append(t);
  const a=altar(mode);p.append(el("p",a.mode+" · Tools "+a.toolFraction*100+"% · Sand "+a.sandFraction*100+"%","display"));
  if(mode==="Centre")p.append(el("p","A quarter of the table remains exposed at each end."));
  return;
 }
 if(selected==="defense"){
  heading(p,"Sanctuary Defense","Form your triad and roll the tier, threat and action dice. A natural 20 always wins; a natural 1 always fails.");
  const dr=check(p,"Driver — action",true),pa=check(p,"Passenger — trait",true),fi=check(p,"Filter — grounding",true);
  const t=number(p,"Tier d20",10,1,20),d=number(p,"Threat d6",3,1,6),r=number(p,"Action d20",12,1,20),result=el("p",undefined,"display");
  const play=()=>{const s=sanctuary({tierRoll:value(t),threatLevel:value(d),actionRoll:value(r),triad:{driver:dr.checked,passenger:pa.checked,filter:fi.checked}});result.textContent=s.ok?(s.win?"Sanctuary holds":"Regroup at dawn")+" · "+s.tier.name+" +"+s.tier.bonus+" · target "+s.dc:s.reason==="triad_required"?"Form the complete triad first.":"Invalid dice input.";say(s.ok?"No permanent loss. No XP awarded in this lab.":"No encounter entered.");};
  p.append(btn("Resolve rolls",play,false),btn("Roll all dice",()=>{t.value=randomDie(20);d.value=randomDie(6);r.value=randomDie(20);play()}),result);
  const b=defenseBalance();p.append(el("p","Exact base-rule balance: "+b.wins+" of "+b.trials+" equally likely outcomes ("+Math.round(b.rate*100)+"%).","info"));
  return;
 }
 if(selected==="apple"){
  heading(p,"Second Apple","One fictional weight transformation per life. Repeated use cannot repeatedly square the result.");
  p.append(el("p","Current weight: "+apple.weight+" · "+(apple.used?"Apple used":"Apple available"),"display"));
  const start=number(p,"Example starting weight",2,0,1000000);
  p.append(btn("Start new example",()=>{const w=value(start);if(!Number.isSafeInteger(w)||w<0||w>1000000){say("Choose a whole-number weight from 0 to 1,000,000.");return}apple={weight:w,used:false};render()}));
  p.append(btn("Use Second Apple",()=>{const a=appleOnce(apple);if(!a){say("Invalid weight.");return}const used=apple.used;apple=a;render();say(used?"Already used in this example; weight unchanged.":"One-time transformation recorded.")},false));
  return;
 }
 if(selected==="gaia"){
  heading(p,"Crystal Creek · Gaia's vote","Compare soil, water and biodiversity before construction and at the end of a recovery window.");
  const names=["Soil","Water","Biodiversity"],before=names.map(n=>number(p,n+" · baseline",50,0,100)),after=names.map(n=>number(p,n+" · end of recovery",55,0,100)),result=el("p",undefined,"display");
  p.append(btn("Evaluate recovery",()=>{const a=gaiaVote(before.map(value),after.map(value));result.textContent=a.valid?(a.signal==="REWORK"?"Rework required":"No measured decline")+" · "+a.delta.map(x=>x>=0?"+"+x:String(x)).join(" / "):"Unknown — invalid readings";say("The human guild retains the decision. The lab issues no construction permission.")},false),result);
  return;
 }
 heading(p,"Governor Trials · execution gate","Capability is not authority. Test eligibility for a fictional mapped lever before any action.");
 const plight=check(p,"Independent plight evidence",true),map=check(p,"Attested map",true),residue=check(p,"Residue known",true),standing=check(p,"Standing in U1",true),auth=check(p,"Explicit human authority",false),env=check(p,"Pre-delegated bounded envelope",true);
 const footprint=check(p,"Request also affects U2",false),blast=number(p,"Blast size",2,0,100),rem=number(p,"Residue",0,0,100),time=number(p,"Time (expiry at 100)",10,0,1000),uses=number(p,"Uses so far (limit 2)",0,0,100);
 const result=el("p",undefined,"display");
 p.append(btn("Evaluate eligibility",()=>{const c={plight:plight.checked,attested:map.checked,residueKnown:residue.checked,standingDomains:standing.checked?["U1"]:[],authorized:auth.checked,envelope:env.checked?{actions:["mock-valve"],domains:["U1"],maxBlast:3,maxResidue:0,expiry:100,maxUses:2}:null};
 const r=gateDecision(c,{action:"mock-valve",footprint:footprint.checked?["U1","U2"]:["U1"],blast:value(blast),residue:value(rem),time:value(time),usesSoFar:value(uses)});
 result.textContent=r.verdict.replaceAll("_"," ")+" · "+r.reason.replaceAll("_"," ");say("Eligibility only; no lever executed.")},false),result);
 const rho=number(p,"Assumed shared error correlation (0–1)",.5,0,1,.01);
 p.append(btn("Compare five council seats",()=>{const n=effectiveConsensus(5,value(rho));say(n===null?"Invalid correlation.": "Under equal-correlation assumptions: effective independent count "+n.toFixed(3)+". This is not measured review independence.")}));
}
$("reset").onclick=()=>{apple={weight:2,used:false};mode="Centre";render()};render();
