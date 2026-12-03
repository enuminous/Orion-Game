import { R } from "./rules.mjs";
export function renderOrbPanel(parent,s,{el,button,actions,note,tile,grid,detail,dispatch}){
 const q=s.rules,sec=el("section",undefined,"orb-panel spaced");
 sec.append(el("h3","64-node skill progression"),el("p","Skill orbs are separate from Krion Orb currency. Select an orb for training; successful elemental practice creates pending levels. Integrate at Meditation or the Campfire. Level 100 and balanced currents in safe-zone meditation are required for a permanent gold lock.","muted"));
 const totals=grid(sec,3);tile(totals,R.lockedCount(q)+"/64","Gold locks");tile(totals,String(R.total(q)),"Earned energy");tile(totals,q.selected===null?"None":String(q.selected+1),"Training slot");
 for(let set=0;set<4;set++){
  sec.append(el("h4",R.zoneNames[set]+" · "+R.groupTotal(q,R.zoneNames[set])+" energy","orb-zone-title"));
  const row=el("div",undefined,"orb-grid");
  for(let i=set*16;i<(set+1)*16;i++){
   const o=q.orbs[i],b=button((i+1)+" · "+(o.gold?"LOCK":o.level+(o.pending?"+"+o.pending:"")),"orbSelect",i,o.gold?"orb-gold":"",q.selected===i);
   b.disabled=o.gold;b.title="Orb "+(i+1)+", level "+o.level+", pending "+o.pending+", energy "+o.energy+(o.gold?", gold-locked":"");b.setAttribute("aria-label",b.title);row.append(b);
  }sec.append(row);
 }
 note(sec,q.selected===null?"Choose an unsealed orb, then train on the Practice floor.":"Active orb "+(q.selected+1)+": "+q.orbs[q.selected].level+"/100 integrated; "+q.orbs[q.selected].pending+" pending; "+q.orbs[q.selected].energy+" energy.");
 actions(sec,button("Practice floor","navigate","practice","gold"),button("Meditation","navigate","meditation"));
 detail(sec,"Redistribute energy within a skill set",d=>{
  const locked=q.orbs.map((o,i)=>o.gold?i:null).filter(i=>i!==null);
  d.append(el("p","A gold-locked orb can transfer earned energy to another orb in the same set without losing its level or lock. Transfers create no energy and earn no bonus."));
  if(!locked.length){note(d,"No gold-locked source orb yet.");return;}
  const make=(label,opts)=>{const l=el("label",label),x=el("select");for(const [v,t] of opts){const o=el("option",t);o.value=String(v);x.append(o);}l.append(x);d.append(l);return x;};
  const source=make("From",locked.map(i=>[i,"Orb "+(i+1)+" ("+R.group(i)+") — "+q.orbs[i].energy]));
  const target=make("To",[]);
  function refresh(){const i=Number(source.value);target.replaceChildren();for(let j=0;j<64;j++)if(i!==j&&R.group(i)===R.group(j)){const o=el("option","Orb "+(j+1)+" — "+q.orbs[j].energy);o.value=String(j);target.append(o);}}
  source.onchange=refresh;refresh();
  const l=el("label","Energy amount"),amount=el("input");amount.type="number";amount.min="1";amount.max=String(R.ENERGY_CAP);amount.step="1";amount.value="1";l.append(amount);d.append(l);
  const b=el("button","Transfer energy");b.type="button";b.onclick=()=>dispatch("orbTransfer",{from:Number(source.value),to:Number(target.value),amount:Number(amount.value)});d.append(b);
 });
 detail(sec,"Rules and evidence",d=>{
  d.append(el("p","Catalogue: RoundTwenty.lock_needs_gold_and_max; RoundTwenty.locked_stays_locked; RoundTwentyThree.drain_keeps_total; RoundTwentyThree.locked_forever; RoundFiveRulings.locked_only_by_meditation. Four sets of sixteen indexed orbs and one energy point per training event are provisional game conventions. Unlocked cells are candidate training targets, not occupied gold-lock matrix slots. No dragon seed, hatching, trading or earned-energy bonus is implemented."));
  const l=el("a","Aristotle theorem catalogue");l.href="https://aristotle.harmonic.fun/projects/17da0589-2bfc-44c4-8169-dbdb61676da2?view=code";l.target="_blank";l.rel="noopener";d.append(l);
 });
 parent.append(sec);
}
