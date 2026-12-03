function createSandbox(){
 const version=1;
 const devices=[
 {id:"watch",name:"Watch",description:"The UIAR map: route, heading and distance. The full hardware also includes vitals. No vitals are collected here.",demo:"Preview room map"},
 {id:"earpiece",name:"Earpiece",description:"Audio, translation through the Poly and the deeper-immersion toggle. This lesson uses text, not live audio.",demo:"Preview translation"},
 {id:"glasses",name:"Glasses or lenses",description:"Visual output through glasses or contact lenses. Choose a simulated safe location before enabling the deeper overlay.",demo:"Preview visual overlay"},
 {id:"pod",name:"Poly pod",description:"The kit’s physical anchor. The Poly is the organism; the pod is its biosphere. The starter linguistic Poly helps with translation.",demo:"Preview pod"}
 ];
 const platforms=[
 ["The Ascent","Education, skill lines, classrooms, lessons, tests and training quests."],
 ["The Orion Chronicles","The planned role-playing MMO: character development, exploration, crafting, cities and community projects."],
 ["ORION's Gate","The thirteen-stage gauntlet."],
 ["The Playground","The social and interactive platform, including shared activities and the Polygon Arena."],
 ["Elder's Garden","The ancestral tree, attached to the opening ceremonies and real game tutorials."]
 ];
 const guide=[
 ["ORION Global Project","The larger platform encompasses The Ascent, The Orion Chronicles, ORION's Gate, The Playground and Elder's Garden. This starter sandbox is only the landing page, Singularity Room and one meter tutorial room.","Beth's 3 December 2026 sequence","Platform"],
 ["Singularity Room","The player's private navigation and personal home environment. UIAR is taught here first, followed by orientation to the Guide.","Starter Sandbox Design §5; Beth's 3 December correction","Platform"],
 ["UIAR","Universally Integrated Augmented Reality: the kit, helper agents and world-state they connect to. The browser sandbox teaches the kit without collecting biometric or hardware data.","Starter Sandbox Design §11","Technology"],
 ["Watch","Map and routing, including heading and distance; vitals belong to future hardware, not this sandbox.","Starter Sandbox Design §11","Technology"],
 ["Earpiece","Audio, Poly translation and the deeper-immersion toggle.","Starter Sandbox Design §11","Technology"],
 ["Glasses and lenses","Alternative visual output interfaces. In the simulation, an unsafe location permits map output only.","Starter Sandbox Design §11; Aristotle RoundThirteen.unsafe_map_only","Technology"],
 ["Poly and pod","The Poly is the organism and the pod its biosphere. Linguistic Polys translate; safety messages must always remain understandable. Growth and ascension belong to the real game.","Starter Sandbox Design §12; Aristotle RoundElevenDeepCrawl.gold_locked_needs_no_pod","ORION fiction"],
 ["Kronos","The kinetic current: spread, appetite, motion and the push that scatters. It is not a moral faction.","Starter Sandbox Design §9; Story Bible §3b","ORION game lore"],
 ["Orion","The structuring current: lock, pattern, form and the pull that holds. It is not a moral faction.","Starter Sandbox Design §9; Story Bible §3b","ORION game lore"],
 ["KRION","Regulated balance between Kronos and Orion, held by choice rather than maximizing one current. The exact numerical balance rule for the final game is not recovered here.","Starter Sandbox Design §9; Story Bible §3b","ORION game lore"],
 ["Inhale, exhale and hold","Inhale gathers and learns; exhale creates and releases; hold preserves and integrates. These are operations, not additional valve configurations.","Starter Sandbox Design §3 and §13","ORION game lore"],
 ["Standing","Different renderings can expose different relationships in the same environment. Evidence is still required; a different view does not automatically prove truth.","Starter Sandbox Design §4","ORION game lore"],
 ["Catalyst and council","Five advisory seats support the human Catalyst: Prism, Blade, Matriarch, Compass and Auditor. The human holds the final call. The sandbox has no live AI.","Starter Sandbox Design §7; Story Bible §3c","Governance"],
 ["Dragon progression","The dragon egg belongs to high-level MMO progression: organism, sentient species, sapient species, sapient planet, sapient solar system. All 64 character nodes must be gold-locked to earn the dragon seed; hatching requires a sun. No egg or hatch exists in this sandbox.","Starter Sandbox Design §7 and §20; Story Bible §3d","ORION fiction"],
 ["The Ascent",platforms[0][1],"Story Bible §3a","Future platform"],
 ["The Orion Chronicles",platforms[1][1],"Story Bible §3a","Future platform"],
 ["ORION's Gate",platforms[2][1],"Starter Sandbox Design §15; Beth's 3 December correction","Future platform"],
 ["The Playground",platforms[3][1],"Story Bible §3a","Future platform"],
 ["Elder's Garden",platforms[4][1]+" Not part of the starter sandbox.","Beth's 3 December correction","Future platform"]
 ];
 const fresh=()=>({version,page:"landing",uiar:0,guideDone:false,tutorialDone:false,safe:false,deep:false,visual:"Glasses",kronos:50,orion:50,demonstrated:false,paused:false,help:0,notice:"Welcome to the ORION Global Project."});
 const bounded=(v,lo,hi,d)=>Number.isInteger(v)&&v>=lo&&v<=hi?v:d;
 function restore(x){
  const s=fresh();if(!x||x.version!==version)return s;
  s.uiar=bounded(x.uiar,0,4,0);s.guideDone=s.uiar===4&&x.guideDone===true;
  s.tutorialDone=s.guideDone&&x.tutorialDone===true;
  s.safe=x.safe===true;s.deep=s.safe&&x.deep===true;s.visual=x.visual==="Lenses"?"Lenses":"Glasses";
  s.kronos=bounded(x.kronos,0,100,50);s.orion=bounded(x.orion,0,100,50);s.demonstrated=s.guideDone&&x.demonstrated===true;s.paused=x.paused===true;s.help=bounded(x.help,0,4,0);
  s.page=["landing","singularity","guide","tutorial"].includes(x.page)?x.page:"landing";
  if(s.page==="guide"&&s.uiar!==4)s.page="singularity";
  if(s.page==="tutorial"&&!s.guideDone)s.page="singularity";
  s.notice="Local sandbox progress restored. Existing Connected Worlds data is separate.";
  return s;
 }
 const clamp=n=>Math.max(0,Math.min(100,n));
 const score=s=>Math.max(0,100-Math.abs(s.kronos-50)-Math.abs(s.orion-50));
 const balanced=s=>s.kronos===50&&s.orion===50;
 function reduce(old,action){
  const s={...old};const t=action?.type,v=action?.value;
  const msg=m=>{s.notice=m;return s;};
  if(t==="landing"){s.page="landing";return msg("Returned to the landing page. Progress retained.");}
  if(t==="pause"){s.paused=true;return msg("Paused. Nothing is lost.");}
  if(t==="resume"){s.paused=false;return msg("Resume at your own pace.");}
  if(t==="help"){s.help=Math.min(4,s.help+1);return s;}
  if(t==="show"){s.help=4;return s;}
  if(s.paused)return msg("Resume before continuing the tutorial.");
  if(t==="enter"&&s.page==="landing"){s.page="singularity";return msg("Welcome to your Singularity Room. UIAR comes first.");}
  if(t==="returnRoom"){s.page="singularity";return msg("Returned to the Singularity Room.");}
  if(t==="openGuide"){if(s.page==="singularity"&&s.uiar===4){s.page="guide";return msg("Orion's Guide to the Galaxy is open.");}return msg("Complete the four UIAR introductions first.");}
  if(t==="finishGuide"){if(s.page==="guide"&&s.uiar===4){s.guideDone=true;return msg("Guide orientation complete. You may enter the one tutorial room.");}return msg("Open the Guide after UIAR first.");}
  if(t==="enterTutorial"){if(s.page==="guide"&&s.uiar===4&&s.guideDone){s.page="tutorial";return msg("One tutorial room: observe how Kronos and Orion regulate into KRION.");}return msg("Complete UIAR and Guide orientation before entering.");}
  if(s.page==="singularity"){
   if(t==="deviceDone"&&s.uiar<4&&v===devices[s.uiar].id){s.uiar++;s.help=0;return msg(s.uiar===4?"UIAR introduction complete. Open Orion's Guide to the Galaxy.":"Device introduction complete. Continue to the next device.");}
   if(t==="safe"){s.safe=!s.safe;if(!s.safe)s.deep=false;return msg(s.safe?"Simulated safe location. Deeper visual output can now be demonstrated.":"Map only. Deeper overlay disabled.");}
   if(t==="deep"){s.deep=s.safe&&!s.deep;return msg(s.deep?"Simulated deeper overlay enabled.":"Map only.");}
   if(t==="visual"&&["Glasses","Lenses"].includes(v)){s.visual=v;return msg("Visual output preference changed.");}
  }
  if(s.page==="tutorial"&&t==="breath"&&["inhale","exhale","hold"].includes(v)){
   if(v==="inhale"){s.kronos=clamp(s.kronos+5);s.orion=clamp(s.orion-2);}
   if(v==="exhale"){s.kronos=clamp(s.kronos-3);s.orion=clamp(s.orion+6);}
   if(v==="hold"){s.kronos=50+Math.trunc((s.kronos-50)/2);s.orion=50+Math.trunc((s.orion-50)/2);}
   if(!balanced(s))s.demonstrated=true;
   if(s.demonstrated&&balanced(s)){s.tutorialDone=true;return msg("You have demonstrated regulated KRION balance. This completes the current sandbox; no future world opens.");}
   return msg("Observe the currents. Choose another operation when ready.");
  }
  return msg("That action is not available at this step.");
 }
 return {version,devices,platforms,guide,fresh,restore,reduce,score,balanced};
}
export const S = createSandbox();
