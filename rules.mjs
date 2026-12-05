import { canCreatePortalSkybox, canReachStarViaQuest, starHasDominion, canTravelOffPlanet, meetsSolarPrerequisites, meetsLobbyPrerequisites } from "./portal-rules.mjs";
function createRules(){
 const zoneNames=["Iron","Gold","Copper","Silver"];
 const ports=[["home","Singularity Room","HUB"],["garden","Elder's Garden","KRION"],["playground","Playground","KRION"],["ascent","The Ascent","Orion / Lightning"],["chronicles","The Orion Chronicles MMO","Kronos / Fire"],["gate","ORION's Gate","KRION"],["uiar","UIAR","Tutorial only"]];
 const MAX=100, ENERGY_CAP=1000000;
 const isIndex=x=>Number.isInteger(x)&&x>=0&&x<64;
 const bounded=(x,lo,hi,def=lo)=>Number.isSafeInteger(x)&&x>=lo&&x<=hi?x:def;
 const group=i=>isIndex(i)?zoneNames[Math.floor(i/16)]:null;
 const fresh=()=>({selected:null,orbs:Array.from({length:64},()=>({level:0,pending:0,energy:0,gold:false}))});
 function restore(x){
  const q=fresh();if(!x||typeof x!=="object")return q;
  q.selected=isIndex(x.selected)?x.selected:null;
  if(Array.isArray(x.orbs))q.orbs=q.orbs.map((o,i)=>{
   const a=x.orbs[i]||{},level=bounded(a.level,0,MAX),pending=bounded(a.pending,0,MAX-level);
   return {level,pending,energy:bounded(a.energy,0,ENERGY_CAP),gold:a.gold===true&&level===MAX};
  });
  if(q.selected!==null&&q.orbs[q.selected].gold)q.selected=null;
  return q;
 }
 const selected=q=>isIndex(q.selected)?q.orbs[q.selected]:null;
 const lockedCount=q=>q.orbs.reduce((n,o)=>n+Number(o.gold),0);
 const matrix=q=>q.orbs.map((o,i)=>o.gold?i:null);
 const total=q=>q.orbs.reduce((n,o)=>n+o.energy,0);
 const groupTotal=(q,z)=>q.orbs.reduce((n,o,i)=>n+(group(i)===z?o.energy:0),0);
 const safeZone=s=>!s.paused&&((s.world==="home"&&s.station==="meditation")||(s.world==="garden"&&s.garden.zone==="campfire")||s.expansion?.zone?.[s.world]==="camp");
 const trainingZone=s=>!s.paused&&s.world==="home"&&s.station==="practice";
 const goldBalance=s=>s.kronos===50&&s.orion===50;
 function select(q,i){if(!isIndex(i)||q.orbs[i].gold)return false;q.selected=i;return true;}
 function train(q,validTraining){
  const o=selected(q);
  if(!validTraining||!o||o.gold||o.level+o.pending>=MAX||o.energy>=ENERGY_CAP)return false;
  o.pending++;o.energy++;return true;
 }
 function meditate(q,safe,balanced){
  if(!safe)return {integrated:0,locked:0};
  let integrated=0,locked=0;
  for(const o of q.orbs){integrated+=o.pending;o.level+=o.pending;o.pending=0;
   if(!o.gold&&o.level===MAX&&balanced){o.gold=true;locked++;}
  }
  if(selected(q)?.gold)q.selected=null;
  return {integrated,locked};
 }
 function transfer(q,from,to,amount){
  if(!isIndex(from)||!isIndex(to)||from===to||group(from)!==group(to)||!Number.isSafeInteger(amount)||amount<=0)return false;
  const a=q.orbs[from],b=q.orbs[to];if(!a.gold||a.energy<amount||b.energy+amount>ENERGY_CAP)return false;
  a.energy-=amount;b.energy+=amount;return true;
 }
 // Eligibility is not deployment: no unbuilt destination is made playable by this model.
 function eligible(id,u){
  if(id==="home")return true;
  if(id==="uiar")return !!u.home;
  if(id==="garden")return !!u.home;
  if(id==="playground")return !!(u.home&&u.garden);
  if(id==="ascent"||id==="chronicles")return !!(u.home&&u.garden&&u.playground);
  if(id==="gate")return !!(u.home&&u.garden&&u.playground&&(u.ascent||u.chronicles));
  return false;
 }
 const unlocked=s=>({home:s.exited===true,garden:s.exited===true&&s.garden.visited===true,playground:s.expansion?.visited?.includes("playground")===true,ascent:s.expansion?.visited?.includes("ascent")===true,chronicles:s.expansion?.visited?.includes("chronicles")===true,gate:s.expansion?.visited?.includes("gate")===true});
 const portId=name=>ports.find(p=>p[1]===name)?.[0]||null;
 const energy=id=>ports.find(p=>p[0]===id)?.[2]||null;
 const unanimous=v=>Array.isArray(v)&&v.length>0&&v.every(x=>x===true);
 const canRecord=(enabled,v)=>enabled===true&&unanimous(v);
 const canCapstone=v=>unanimous(v);
 const canEnterSkybox=(kind,level,required,quest,key)=>kind==="open"||(kind==="level"&&Number.isSafeInteger(level)&&Number.isSafeInteger(required)&&level>=0&&required>=0&&level>=required)||(kind==="gated"&&(quest===true||key===true));
 const understands=(safety,hasPod,goldLanguage)=>safety===true||hasPod===true||goldLanguage===true;
 const helpLevel=attempts=>Math.min(4,Math.max(0,Number.isSafeInteger(attempts)?attempts:0));
 return {zoneNames,ports,MAX,ENERGY_CAP,isIndex,group,fresh,restore,selected,lockedCount,matrix,total,groupTotal,safeZone,trainingZone,goldBalance,select,train,meditate,transfer,eligible,unlocked,portId,energy,unanimous,canRecord,canCapstone,canEnterSkybox,canCreatePortalSkybox,canReachStarViaQuest,starHasDominion,canTravelOffPlanet,meetsSolarPrerequisites,meetsLobbyPrerequisites,understands,helpLevel};
}
export const R = createRules();
