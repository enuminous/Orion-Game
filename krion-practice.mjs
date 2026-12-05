// Provisional game tuning. Intent is accomplished by action, not an energy score.
const phase=(id,name,need,change,description)=>({id,name,need,change,description});
const signal=phase("signal","Light the beacon",{spark:1,o:56},{k:-4,o:-4},"Gather a spark and let flow carry it into the beacon.");
const anchor=phase("anchor","Secure the windblown lantern",{spark:1,k:72},{k:-12,o:2},"Use kinetic intent to hold the lantern against the storm.");
const lantern=phase("lantern","Guide the lantern's light",{spark:1,o:60},{k:2,o:-8},"Gather another spark and channel flow into the lantern.");
const relay1=phase("relay1","Connect the first relay",{spark:1,k:60},{k:-10,o:2},"Apply kinetic energy to seat the first relay.");
const relay2=phase("relay2","Connect the second relay",{spark:1,o:60},{k:2,o:-8},"Use flow to carry the signal through the second relay.");
const gate=phase("gate","Open the heavy gate",{spark:2,k:78},{k:-20,o:4},"Build kinetic energy and use two sparks to move the gate.");
const water=phase("water","Guide water through the channel",{spark:1,o:78},{k:4,o:-20},"Favor flow to carry water through the channel.");
const lift=phase("lift","Lift the bridge segment",{spark:1,k:68},{k:-12,o:2},"Gather kinetic energy to lift the bridge segment.");
const guide=phase("guide","Guide the crossing light",{spark:1,o:66},{k:2,o:-12},"Favor flow to bring the light across.");
const seal=phase("seal","Preserve the completed crossing",{spark:1,balanced:true,hold:true},{k:0,o:0},"Gather a reserve spark, steady both currents with Hold, then secure the crossing.");
export const stages=Object.freeze([
 {id:"first",name:"First Breath",title:"A light in the Singularity",intro:"Choose to light a beacon. Learn to gather potential, channel flow, act, and integrate through meditation.",variants:[{id:"light",name:"Light a beacon",k:50,o:50,limit:7,stability:1,phases:[signal],pulses:[]}]},
 {id:"disturb",name:"Disturbance",title:"The lantern in the storm",intro:"A disturbance pulls the currents apart. Complete your intent even while the conditions change.",variants:[{id:"storm",name:"Restore the lantern",k:78,o:26,limit:12,stability:1,phases:[anchor,lantern],pulses:[[3,8,-6]]}]},
 {id:"sustain",name:"Sustained Balance",title:"A signal through the currents",intro:"Two relays need different kinds of action. Steady the signal across both forecast disturbances, then meditate.",variants:[{id:"relay",name:"Link the relays",k:50,o:50,limit:14,stability:2,phases:[relay1,relay2],pulses:[[3,8,-5],[6,-6,8]]}]},
 {id:"purpose",name:"Purposeful Imbalance",title:"Choose your intent",intro:"Favor kinetic energy or flow on purpose. Your goal is the action you chose, not a higher number. Return to balance afterward.",variants:[{id:"kinetic",name:"Open the gate · kinetic",k:50,o:50,limit:9,stability:1,phases:[gate],pulses:[]},{id:"flow",name:"Guide the water · flow",k:50,o:50,limit:10,stability:1,phases:[water],pulses:[]}]},
 {id:"master",name:"Mastery",title:"The crossing",intro:"Bring kinetic action, flow, preservation and meditation together. Complete the crossing through changing conditions.",variants:[{id:"crossing",name:"Complete the crossing",k:38,o:62,limit:20,stability:2,phases:[lift,guide,seal],pulses:[[4,7,-4],[8,-5,7]]}]}
]);
const config=new Map(stages.flatMap((s,i)=>s.variants.map(v=>[v.id,{...v,stage:i}])));
export const variant=id=>config.get(id);
export const operations=Object.freeze(["inhale","exhale","hold","act","meditate"]);
const clamp=x=>Math.min(100,Math.max(0,x));
export const isBalanced=r=>Math.abs(r.k-50)<=4&&Math.abs(r.o-50)<=4;
export const currentIntent=r=>variant(r.id)?.phases[r.phase]??null;
export function begin(id){const v=variant(id);return v?{id,k:v.k,o:v.o,spark:0,phase:0,turn:0,stable:0,last:"",status:"playing",history:[]}:null}
export function actionReason(r,op){
 const v=variant(r?.id);if(!v||r.status!=="playing")return "Start or retry a practice first.";
 if(!operations.includes(op))return "Unknown practice action.";
 if(op==="act"){
  const p=currentIntent(r);if(!p)return "Your intent is complete. Return to balance and meditate.";
  const n=p.need,missing=[];
  if(r.spark<n.spark)missing.push("gather "+n.spark+" spark"+(n.spark===1?"":"s"));
  if(n.k!==undefined&&r.k<n.k)missing.push("favor kinetic energy (Kronos ≥ "+n.k+")");
  if(n.o!==undefined&&r.o<n.o)missing.push("favor flow energy (Orion ≥ "+n.o+")");
  if(n.balanced&&!isBalanced(r))missing.push("regulate both currents");
  if(n.hold&&r.last!=="hold")missing.push("steady the intent with Hold");
  if(missing.length)return "First "+missing.join("; ")+".";
 }
 if(op==="meditate"){
  if(r.phase!==v.phases.length)return "Complete the chosen intent before integrating it.";
  if(!isBalanced(r)||r.stable<v.stability)return "Return to balance"+(v.stability>1?" and steady it for "+v.stability+" practice choices":"")+" first.";
  if(v.pulses.some(([turn])=>turn>r.turn))return "Steady the completed intent through the remaining forecast disturbance first.";
 }
 return null;
}
export function step(r,op){
 if(actionReason(r,op))return null;
 const v=variant(r.id),n={...r,turn:r.turn+1,last:op,history:[...r.history,op]};
 if(op==="inhale"){n.k=clamp(r.k+12);n.o=clamp(r.o-4);n.spark=Math.min(3,r.spark+1)}
 if(op==="exhale"){n.k=clamp(r.k-8);n.o=clamp(r.o+12)}
 if(op==="hold"){n.k=50+Math.trunc((r.k-50)/2);n.o=50+Math.trunc((r.o-50)/2)}
 if(op==="act"){const p=currentIntent(r);n.k=clamp(r.k+p.change.k);n.o=clamp(r.o+p.change.o);n.spark-=p.need.spark;n.phase++}
 if(op==="meditate"){n.status="won";return n}
 for(const [turn,k,o] of v.pulses)if(turn===n.turn){n.k=clamp(n.k+k);n.o=clamp(n.o+o)}
 n.stable=n.phase===v.phases.length&&isBalanced(n)?Math.min(v.stability,r.stable+1):0;
 if(n.turn>=v.limit)n.status="retry";
 return n;
}
// Memoized depth-limited search; no invented automatic completion.
export function solve(r){
 if(!r||r.status==="retry")return null;
 if(r.status==="won")return [];
 const v=variant(r.id),memo=new Set();
 function dfs(a,depth){
  if(a.status==="won")return [];
  if(a.status!=="playing"||!depth)return null;
  const min=v.phases.length-a.phase+1;if(depth<min)return null;
  const key=[depth,a.turn,a.k,a.o,a.spark,a.phase,a.stable,a.last==="hold"?1:0].join(",");
  if(memo.has(key))return null;memo.add(key);
  for(const op of ["meditate","act","hold","inhale","exhale"]){const b=step(a,op);if(!b)continue;const p=dfs(b,depth-1);if(p)return [op,...p]}
  return null;
 }
 for(let d=1;d<=v.limit-r.turn;d++){const result=dfs(r,d);if(result)return result}
 return null;
}
export const helpTop=4;
export const helpLevel=fails=>Math.min(helpTop,Math.max(0,Number.isSafeInteger(fails)?fails:0));
export const practiceHelp=p=>helpLevel(p?.assistance?.[p?.attempt?.id]);
export function freshPractice(){return {completed:[],intents:[],attempt:null,assistance:{},failedTries:{}}}
const validPrefix=completed=>{const prefix=[];for(const s of stages){if(!completed.includes(s.id))break;prefix.push(s.id)}return prefix};
export function restorePractice(raw){
 const p=freshPractice();if(!raw||typeof raw!=="object")return p;
 p.completed=validPrefix(Array.isArray(raw.completed)?raw.completed:[]);
 p.intents=Array.isArray(raw.intents)?[...new Set(raw.intents.filter(x=>["kinetic","flow"].includes(x)&&p.completed.includes("purpose")))]:[];
 for(const id of config.keys()){
  const tries=raw.failedTries?.[id];if(Number.isSafeInteger(tries)&&tries>0)p.failedTries[id]=Math.min(1000000,tries);
  const h=Math.max(helpLevel(raw.assistance?.[id]),helpLevel(p.failedTries[id]));if(h>0)p.assistance[id]=h;
 }
 const a=raw.attempt,v=variant(a?.id);
 if(!v||v.stage>p.completed.length||!Array.isArray(a.history)||a.history.length>v.limit)return p;
 let r=begin(a.id);for(const op of a.history){r=step(r,op);if(!r)return p}
 if(r.status==="won"&&!p.completed.includes(stages[v.stage].id))return p;
 p.attempt=r;return p;
}
export function available(p,id){const v=variant(id);return !!v&&v.stage<=p.completed.length}
export function practiceAction(old,action){
 const p={...old,completed:[...old.completed],intents:[...old.intents],assistance:{...old.assistance},failedTries:{...old.failedTries}},fail=message=>({state:old,ok:false,message});
 const type=action?.type,value=action?.value;
 if(type==="practiceStart"){
  if(!available(p,value))return fail("Complete the preceding practice first.");
  p.attempt=begin(value);return {state:p,ok:true,message:"Choose a breath practice to carry your intent."};
 }
 if(type==="practiceLeave"){p.attempt=null;return {state:p,ok:true,message:"Returned to the practice ladder. Completed learning is retained."}}
 if(type==="practiceHelp"){
  const id=p.attempt?.id;if(!variant(id)||!["more","show"].includes(value))return fail("Choose a practice first.");
  p.assistance[id]=value==="show"?helpTop:helpLevel(practiceHelp(p)+1);
  return {state:p,ok:true,message:"Spark assistance available. You choose every action."};
 }
 if(type!=="practiceStep")return fail("Unknown practice action.");
 const r=p.attempt,reason=actionReason(r,value);if(reason)return fail(reason);
 const n=step(r,value),v=variant(n.id),s=stages[v.stage];p.attempt=n;
 if(n.status==="won"){
  if(!p.completed.includes(s.id))p.completed.push(s.id);
  if(s.id==="purpose"&&!p.intents.includes(n.id))p.intents.push(n.id);
  return {state:p,ok:true,message:s.id==="master"?"Mastery integrated. The sandbox introduction is complete; no platform destination is unlocked.":"Intent accomplished and integrated. Your learning is retained."};
 }
 if(n.status==="retry"){
  p.failedTries[n.id]=Math.min(1000000,(p.failedTries[n.id]??0)+1);
  p.assistance[n.id]=helpLevel(practiceHelp(p)+1);
  return {state:p,ok:true,message:"This practice window ended without integrating the full intent. Earlier learning is retained. Spark has raised the help level for this practice."};
 }
 const pulse=v.pulses.find(([turn])=>turn===n.turn);
 const message=(value==="act"?v.phases[r.phase].name+" — accomplished.":value==="inhale"?"Gathered potential and favored kinetic energy.":value==="exhale"?"Directed breath toward flow.":"Steadied and regulated the currents.")+(pulse?" A forecast disturbance has arrived.":"");
 return {state:p,ok:true,message};
}
