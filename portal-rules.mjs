// Beth's 5 Dec 2026 ruling: creation and hatching are separate.
export const canCreatePortalSkybox = training =>
  training?.creatureHandler === true && training?.architectCrafter === true;
export const kinds = Object.freeze(["biome","planet","solar-system"]);
const validActor=a=>typeof a==="string"&&/^[A-Za-z0-9_-]{1,32}$/.test(a);
const find=(items,id)=>items.find(x=>x.id===id);
export function fresh(){
 return {boxes:[{id:"root",parent:null,owner:null,kind:"container"}],stars:[],eggs:[],questRoutes:[]};
}
// A quest route belongs to one actor and one specific star, never its ancestors or siblings.
export function canReachStarViaQuest(s,actor,starId){
 return validActor(actor)&&!!find(s.stars,starId)&&Array.isArray(s.questRoutes)&&
 s.questRoutes.some(q=>q.actor===actor&&q.star===starId);
}
export function starHasDominion(s,starId){
 const x=find(s.stars,starId);
 const g=x&&find(s.eggs,x.egg);
 return !!x&&validActor(x.claimedBy)&&canReachStarViaQuest(s,x.claimedBy,x.id)&&
 !!g&&g.owner===x.claimedBy&&g.star===x.id&&g.incubated===true&&g.hatched===true&&
 x.dragon==="dragon-"+g.id;
}
// Ordinary travel is a system property, distinct from the claim holder's control.
// For multiple attached stars each target has its own gate. No inherited dominion.
export function canTravelOffPlanet(s,boxId,starId){
 const box=find(s.boxes,boxId),x=find(s.stars,starId);
 return !!box&&!!x&&x.box===box.id&&starHasDominion(s,x.id);
}
export function meetsSolarPrerequisites(s,actor,boxId,starId){
 const box=find(s.boxes,boxId);
 return !!box&&box.kind==="solar-system"&&s.stars.some(x=>x.box===boxId&&
 (starId===undefined||x.id===starId)&&x.claimedBy===actor&&starHasDominion(s,x.id));
}
export function meetsLobbyPrerequisites(s,actor){
 return validActor(actor)&&s.stars.some(x=>x.claimedBy===actor&&starHasDominion(s,x.id));
}
// These are model prerequisites, not real authority. No live lobby or world.
export function step(old,e){
 const fail=reason=>({ok:false,reason,state:old});
 if(!validActor(e?.actor))return fail("invalid_actor");
 const s=structuredClone(old),a=e.actor;
 const pass=(reason,id=null)=>({ok:true,reason,id,state:s});
 const box=id=>find(s.boxes,id),star=id=>find(s.stars,id),egg=id=>find(s.eggs,id);
 const allowedHost=b=>b&& (b.owner===null||b.owner===a||e.hostPermission===true);
 switch(e.type){
  case "lockAscendedPod":{
   // Distinct from crafted portal creation: the organism's existing biosphere becomes a door.
   if(typeof e.pod!=="string"||!validActor(e.pod)||e.ascensionComplete!==true)return fail("ascension_evidence_required");
   if(s.boxes.some(b=>b.originPod===e.pod&&b.owner===a))return fail("pod_already_locked");
   const p=box(e.parent);if(!allowedHost(p))return fail("host_permission_unresolved");
   const id="box-"+s.boxes.length;
   s.boxes.push({id,parent:p.id,owner:a,kind:"biome",originPod:e.pod});
   return pass("ascended_pod_environment_locked",id);
  }
  case "createPortal":{
   if(!canCreatePortalSkybox(e.training))return fail("training_required");
   if(!kinds.includes(e.kind))return fail("invalid_kind");
   const p=box(e.parent);
   if(!p)return fail("unknown_parent");
   if(!allowedHost(p))return fail("host_permission_unresolved");
   const id="box-"+s.boxes.length;
   s.boxes.push({id,parent:p.id,owner:a,kind:e.kind});
   return pass("portal_created_no_dragon_required",id);
  }
  case "attachStar":{
   const b=box(e.box);
   if(!b)return fail("unknown_skybox");
   if(!allowedHost(b))return fail("host_permission_unresolved");
   const id="star-"+s.stars.length;
   s.stars.push({id,box:b.id,claimedBy:null,egg:null,dragon:null});
   return pass("unoccupied_star_attached",id);
  }
  case "registerEgg":{
   // Fixture for an already eligible egg, not an egg-earning mechanic.
   if(e.eligible!==true)return fail("eligible_egg_required");
   const id="egg-"+s.eggs.length;
   s.eggs.push({id,owner:a,star:null,incubated:false,hatched:false});
   return pass("eligible_egg_fixture_registered",id);
  }
  case "completeDragonQuest":{
   const x=star(e.star);
   if(!x||x.box!==e.box)return fail("star_not_in_selected_skybox");
   if(e.questEligible!==true)return fail("dragon_line_eligibility_required");
   if(e.questCompleted!==true)return fail("dragon_line_completion_required");
   if(!canReachStarViaQuest(s,a,x.id))s.questRoutes.push({actor:a,star:x.id});
   return pass("quest_route_to_specific_star_earned",x.id);
  }
  case "travelOffPlanet":{
   if(!canTravelOffPlanet(s,e.box,e.star))return fail("landlocked_dragon_dominion_required");
   return pass("ordinary_system_travel_permitted",e.star);
  }
  case "claimStar":{
   const x=star(e.star),g=egg(e.egg);
   if(!x||!g||g.owner!==a)return fail("owned_eligible_egg_and_star_required");
   if(x.claimedBy!==null||x.egg!==null||x.dragon!==null)return fail("star_occupied");
   if(g.star!==null||g.hatched)return fail("egg_already_assigned");
   if(!canReachStarViaQuest(s,a,x.id))return fail("dragon_line_quest_required_for_star");
   x.claimedBy=a;x.egg=g.id;g.star=x.id;
   return pass("star_claimed_for_incubation",x.id);
  }
  case "incubate":{
   const x=star(e.star),g=x&&egg(x.egg);
   if(!x||x.claimedBy!==a||!g||g.owner!==a||g.hatched)return fail("claimed_egg_required");
   // No duration, energy threshold or stellar physics invented.
   if(e.incubationComplete!==true)return fail("incubation_evidence_required");
   if(!canReachStarViaQuest(s,a,x.id))return fail("dragon_line_quest_required_for_star");
   g.incubated=true;return pass("incubation_fixture_recorded",x.id);
  }
  case "hatch":{
   const x=star(e.star),g=x&&egg(x.egg);
   if(!x||x.claimedBy!==a||!g||g.owner!==a)return fail("claimed_egg_required");
   if(x.dragon!==null||g.hatched)return fail("star_already_has_dragon");
   if(!canReachStarViaQuest(s,a,x.id))return fail("dragon_line_quest_required_for_star");
   if(!g.incubated)return fail("incubation_required");
   x.dragon="dragon-"+g.id;g.hatched=true;
   return pass("one_dragon_hatched_at_claimed_star",x.dragon);
  }
  default:return fail("unknown_action");
 }
}
