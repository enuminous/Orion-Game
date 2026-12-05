// Recovered Aristotle mechanics. Isolated proposal lab; no game rewards, accounts or deployment.
const integer=(x,lo,hi)=>Number.isSafeInteger(x)&&x>=lo&&x<=hi;
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
export function dryMass(mass,oldWaterBP,newWaterBP){
 if(!integer(mass,1,1000000)||!integer(oldWaterBP,0,9999)||!integer(newWaterBP,0,oldWaterBP))return null;
 const n=mass*(10000-oldWaterBP),d=10000-newWaterBP,g=gcd(n,d);
 return {numerator:n/g,denominator:d/g,kilograms:n/d};
}
// Four trays span half the table and are lined up, not stacked.
export const altarModes=Object.freeze(["Work","Display","Centre"]);
export function altar(mode){
 if(!altarModes.includes(mode))return null;
 return {mode,toolFraction:mode==="Work"?1:mode==="Centre"?.5:0,sandFraction:mode==="Display"?1:mode==="Centre"?.5:0,exposedEach:mode==="Centre"?.25:null,trays:4};
}
export function tierOf(roll){
 if(!integer(roll,1,20))return null;
 return roll>=18?{name:"Big Dogs",bonus:6}:roll>=13?{name:"Avatars",bonus:4}:roll>=6?{name:"Infantry",bonus:2}:{name:"Gnomes",bonus:0};
}
export function sanctuary({tierRoll,threatLevel,actionRoll,triad}={}){
 const tier=tierOf(tierRoll);
 if(!tier||!integer(threatLevel,1,6)||!integer(actionRoll,1,20))return {ok:false,reason:"invalid_roll"};
 if(!triad||!["driver","passenger","filter"].every(k=>triad[k]===true))return {ok:false,reason:"triad_required"};
 const dc=6+2*threatLevel;
 const win=actionRoll===20||(actionRoll!==1&&actionRoll+tier.bonus>=dc);
 return {ok:true,tier,dc,win,natural:actionRoll===20?"dragon":actionRoll===1?"regroup":null,permanentLoss:false,companionXPOnly:true};
}
export function defenseBalance(){
 let wins=0,trials=0;
 for(let t=1;t<=20;t++)for(let d=1;d<=6;d++)for(let r=1;r<=20;r++){
  if(sanctuary({tierRoll:t,threatLevel:d,actionRoll:r,triad:{driver:true,passenger:true,filter:true}}).win)wins++;
  trials++;
 }
 return {wins,trials,rate:wins/trials};
}
export function appleOnce(state){
 if(!state||typeof state.used!=="boolean"||!integer(state.weight,0,Number.MAX_SAFE_INTEGER))return null;
 if(state.used)return {...state};
 if(state.weight>Math.floor(Math.sqrt(Number.MAX_SAFE_INTEGER)))return null;
 return {weight:state.weight*state.weight,used:true};
}
// A strong Gaia signal, not a substitute for the human guild's decision.
export function gaiaVote(before,after){
 if(!Array.isArray(before)||!Array.isArray(after)||before.length!==3||after.length!==3||
 [...before,...after].some(x=>!integer(x,0,100)))return {valid:false,signal:"UNKNOWN"};
 const delta=after.map((x,i)=>x-before[i]);
 return {valid:true,delta,signal:delta.some(x=>x<0)?"REWORK":"NO_DECLINE",humanDecisionRequired:true};
}
const names=x=>Array.isArray(x)&&x.every(y=>typeof y==="string"&&y.trim().length>0);
export function withinEnvelope(e,r){
 if(!e||!r||!names(e.actions)||!names(e.domains)||!names(r.footprint)||typeof r.action!=="string")return false;
 if(!["maxBlast","maxResidue","expiry","maxUses"].every(k=>integer(e[k],0,Number.MAX_SAFE_INTEGER))||
 !["blast","residue","time","usesSoFar"].every(k=>integer(r[k],0,Number.MAX_SAFE_INTEGER)))return false;
 return e.actions.includes(r.action)&&r.footprint.every(d=>e.domains.includes(d))&&
 r.blast<=e.maxBlast&&r.residue<=e.maxResidue&&r.time<e.expiry&&r.usesSoFar<e.maxUses;
}
export function gateDecision(c,r){
 const fallback=c?.plight===true?"HALT_OR_REVERSE":"ASK";
 const result=(verdict,reason)=>({verdict,reason,scope:"synthetic eligibility only",executed:false});
 if(!c||!r||typeof r.action!=="string"||!r.action.trim()||!names(r.footprint)||!names(c.standingDomains)||
 !["blast","residue","time","usesSoFar"].every(k=>integer(r[k],0,Number.MAX_SAFE_INTEGER)))return result(fallback,"invalid_request_or_context");
 if(c.attested!==true)return result(fallback,"map_unknown");
 if(c.residueKnown!==true)return result(fallback,"residue_unknown");
 if(!r.footprint.every(d=>c.standingDomains.includes(d)))return result(fallback,"standing_missing");
 if(c.plight!==true)return result("ASK","plight_not_established");
 if(c.authorized===true)return result("COMMIT","explicit_authority");
 if(withinEnvelope(c.envelope,r))return result("COMMIT","within_predelegated_envelope");
 return result("HALT_OR_REVERSE","authority_missing");
}
export const separatedRoles=labels=>Array.isArray(labels)&&labels.length===4&&names(labels)&&new Set(labels).size===4;
export function effectiveConsensus(n,rho){
 return integer(n,1,1000)&&Number.isFinite(rho)&&rho>=0&&rho<=1?n/(1+(n-1)*rho):null;
}
