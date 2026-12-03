function createGarden(){
 const hubs=[
  {id:"house",name:"Old house",icon:"⌂",x:50,y:15,desc:"GaiaNet sanctuary and field guide"},
  {id:"beds",name:"Garden beds",icon:"✿",x:23,y:48,desc:"Cultivate, harvest and restore"},
  {id:"table",name:"Kitchen table",icon:"◇",x:73,y:49,desc:"Build and observe the recovery window"},
  {id:"campfire",name:"Campfire",icon:"♨",x:50,y:78,desc:"Neutral safe zone; integrate and rest"},
  {id:"fence",name:"Raspberry fence",icon:"◉",x:50,y:48,desc:"Event-horizon portals into nested worlds"}
 ];
 const biomes=[
  {id:"mycelial",name:"Mycelial Gardens",icon:"✣",desc:"Healing and ecological relationships",task:"Find the link that restores the living network."},
  {id:"storm",name:"Toroidal Storms",icon:"⟳",desc:"Regulated currents challenge",task:"Inspect the field, then align its circulation."},
  {id:"ghostie",name:"Ghostie Groves",icon:"✧",desc:"Quiet remembrance; entirely optional",task:"Choose a fictional act of remembrance, or leave freely."},
  {id:"pyramid",name:"Pyramid Nexuses",icon:"△",desc:"A solo introductory geometry trial",task:"Inspect the routes and choose the stable connection."}
 ];
 const roles=["Keeper","Builder","Hybrid"];
 const projects=[{id:"rain",name:"Rain collector",desc:"An installation that restores water to the garden."},{id:"pollinator",name:"Pollinator shelter",desc:"A habitat for fictional garden species."}];
 const metricKeys=["soil","water","biodiversity"];
 const clamp=x=>Math.max(0,Math.min(100,x));
 const count=(n,max=1000000)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
 const valid=(x,arr,def)=>arr.includes(x)?x:def;
 const metric=n=>Number.isInteger(n)&&n>=0&&n<=100?n:72;
 const metrics=x=>Object.fromEntries(metricKeys.map(k=>[k,metric(x?.[k])]));
 function fresh(){return {visited:false,zone:"house",role:"Hybrid",health:metrics(null),plots:[0,0,0],seeds:3,harvests:0,built:[],project:null,solved:[],observed:[],stormPhase:0,memorial:"",turns:0};}
 function restore(x){
  const g=fresh();if(!x||typeof x!=="object")return g;
  g.visited=x.visited===true;g.zone=valid(x.zone,[...hubs,...biomes].map(z=>z.id),"house");g.role=valid(x.role,roles,"Hybrid");
  g.health=metrics(x.health);g.plots=Array.isArray(x.plots)&&x.plots.length===3?x.plots.map(n=>count(n,3)):[0,0,0];g.seeds=Number.isInteger(x.seeds)&&x.seeds>=0&&x.seeds<=3?x.seeds:3;
  // The three starter seeds are recycled, not minted by imported inconsistencies.
  if(g.seeds+g.plots.filter(n=>n>0).length!==3){g.plots=[0,0,0];g.seeds=3;}
  g.harvests=count(x.harvests);g.turns=count(x.turns);g.built=Array.isArray(x.built)?[...new Set(x.built.filter(id=>projects.some(p=>p.id===id)))]:[];
  const p=x.project;if(p&&projects.some(t=>t.id===p.id)&&!g.built.includes(p.id)&&["recovering","review","rework"].includes(p.status)){
   const steps=count(p.steps,3);g.project={id:p.id,baseline:metrics(p.baseline),steps,status:p.status==="rework"?"rework":steps===3?"review":"recovering"};
  }
  g.solved=Array.isArray(x.solved)?[...new Set(x.solved.filter(id=>biomes.some(z=>z.id===id)))]:[];
  g.observed=Array.isArray(x.observed)?[...new Set(x.observed.filter(id=>biomes.some(z=>z.id===id)))]:[];
  g.stormPhase=count(x.stormPhase,3);g.memorial=valid(x.memorial,["Listen quietly","Leave a fictional token"],"");return g;
 }
 const add=(s,k,n)=>{if(s.inventory[k]+n>1000000)return false;s.inventory[k]+=n;return true;};
 const bump=(g,k,n)=>{g.health[k]=clamp(g.health[k]+n);};
 const advance=g=>{g.turns=Math.min(1000000,g.turns+1);};
 function deltas(g){return g.project?Object.fromEntries(metricKeys.map(k=>[k,g.health[k]-g.project.baseline[k]])):null;}
 function reviewable(g){return g.project?.status==="review"&&g.project.steps===3;}
 function reward(s,xp=15,orb=0){s.xp=Math.min(1000000,s.xp+xp);s.orbs=Math.min(1000000,s.orbs+orb);}
 function solve(s,id,note,breath){const g=s.garden;if(g.solved.includes(id)){note(s,"You have already completed this trial. Explore or return freely.");return;}g.solved.push(id);advance(g);if(id!=="ghostie")reward(s,20,1);if(id==="mycelial")bump(g,"soil",8);if(id==="storm")breath(s,"hold");note(s,id==="ghostie"?"A quiet moment in the grove. No reward, assessment or personal disclosure is required.":"Trial complete. Your Universal Stone records the discovery.");}
 function action(s,type,value,ctx){
  const {note,breath}=ctx;const g=s.garden;
  if(type==="gardenHome"){s.world="home";s.station="doors";note(s,"Returned to your Singularity Room. Garden progress is saved.");return true;}
  if(type==="gardenEnter"){
    if(s.paused){note(s,"Resume when ready to enter the Garden.");return true;}
    if(!s.exited){note(s,"Exit the Singularity pod before visiting the Garden.");return true;}
    s.world="garden";g.visited=true;g.zone="house";note(s,"Welcome to Elder's Garden. The way home is always open.");return true;
  }
  if(!type.startsWith("garden"))return false;
  if(s.world!=="garden"){note(s,"Enter Elder's Garden through the destination doors first.");return true;}
  if(type==="gardenGo"){
    const inside=biomes.some(z=>z.id===g.zone);
    if((inside&&value==="fence")||(!inside&&hubs.some(z=>z.id===value))||(g.zone==="fence"&&biomes.some(z=>z.id===value))){
      g.zone=value;note(s,"At "+[...hubs,...biomes].find(z=>z.id===value).name+".");
    }else note(s,"Return through the raspberry fence before entering another micro-world.");return true;
  }
  if(s.paused){note(s,"Paused. No garden actions or resources change.");return true;}
  const at=id=>g.zone===id;
  const need=(id)=>{if(at(id))return true;note(s,"Visit "+[...hubs,...biomes].find(z=>z.id===id).name+" first.");return false;};
  const plot=Number.isInteger(value)&&value>=0&&value<3?value:-1;
  switch(type){
   case "gardenRole":if(need("house")&&roles.includes(value)){g.role=value;note(s,"Path chosen: "+value+". All paths retain access to every activity.");}break;
   case "gardenPlant":if(need("beds")&&plot>=0&&g.plots[plot]===0&&g.seeds>0){g.plots[plot]=1;g.seeds--;advance(g);breath(s,"exhale");note(s,"Seed planted. Water it next.");}break;
   case "gardenWater":if(need("beds")&&plot>=0&&g.plots[plot]===1){if(g.health.water<3){note(s,"Collect rain before watering.");break;}g.plots[plot]=2;bump(g,"water",-3);advance(g);note(s,"Watered. Tend it when ready.");}break;
   case "gardenTend":if(need("beds")&&plot>=0&&g.plots[plot]===2){if(g.health.soil<3){note(s,"Restore the soil before tending.");break;}g.plots[plot]=3;bump(g,"soil",-3);bump(g,"biodiversity",1);advance(g);breath(s,"hold");note(s,"The crop is ready to harvest.");}break;
   case "gardenHarvest":if(need("beds")&&plot>=0&&g.plots[plot]===3){if(s.inventory.raw>999998||s.inventory.compost>=1000000){note(s,"Storage full. Use materials before harvesting.");break;}g.plots[plot]=0;g.seeds++;g.harvests=Math.min(1000000,g.harvests+1);add(s,"raw",2);add(s,"compost",1);advance(g);reward(s,8);breath(s,"inhale");note(s,"Harvested two raw materials and one compost; the seed returns for the next cycle.");}break;
   case "gardenRestore":{
    if(!["beds","table"].includes(g.zone)||!metricKeys.includes(value)){note(s,"Restore soil, water or biodiversity at the beds or table.");break;}
    const p=g.project;if(at("table")&&(!p||p.status!=="recovering")){note(s,"Start or rework a project before taking recovery turns at the table.");break;}
    // Free, explicit restorative actions prevent an empty inventory or depleted meter from trapping a player.
    bump(g,value,8);advance(g);breath(s,"hold");
    if(p?.status==="recovering"){p.steps++;if(p.steps===3)p.status="review";}
    note(s,"Restored "+value+" by up to eight points."+(p?.status==="review"?" Recovery window complete; review at the kitchen table.":""));break;}
   case "gardenBuild":{
    if(!need("table"))break;const def=projects.find(x=>x.id===value);
    if(!def||g.built.includes(value)||g.project){note(s,"Choose an unbuilt project after finishing the current one.");break;}
    if(s.inventory.raw<2){note(s,"Harvest or bring two raw materials to build.");break;}
    const baseline={...g.health};s.inventory.raw-=2;
    g.project={id:value,baseline,steps:0,status:"recovering"};
    // Small, nonnegative, explicitly provisional construction disturbance.
    bump(g,"soil",-4);bump(g,"water",-4);bump(g,"biodiversity",-4);advance(g);breath(s,"exhale");note(s,"Construction proposed. Restore all three health meters over three recovery turns before review.");break;}
   case "gardenReview":{
    if(!need("table")||!reviewable(g)){note(s,"Finish the three recovery turns first.");break;}
    const ds=deltas(g);
    if(metricKeys.every(k=>ds[k]>=0)){
      const id=g.project.id;g.built.push(id);g.project=null;reward(s,30,1);note(s,metricKeys.some(k=>ds[k]>0)?"Gaia's vote: nondeclining on every meter, net-positive overall. You approve the completed build.":"Gaia's vote: all three meters recovered to baseline. You approve the completed build.");
    }else{g.project.status="rework";note(s,"Gaia's vote: at least one meter remains below baseline. Rework the build or cancel; no progress is lost.");}break;}
   case "gardenRework":if(need("table")&&g.project?.status==="rework"){g.project.steps=0;g.project.status="recovering";note(s,"New recovery window. The original pre-build baseline is retained.");}break;
   case "gardenCancel":if(need("table")&&g.project){if(!add(s,"raw",2)){note(s,"Make room in storage before recovering the materials.");break;}g.project=null;note(s,"Proposal cancelled. Materials returned; existing environmental changes remain visible.");}break;
   case "gardenRest":if(need("campfire")){for(const item of s.pending)s.skills[item]=Math.min(1000000,s.skills[item]+1);s.pending=[];breath(s,"hold");note(s,"Rested at the neutral Campfire. Skills integrated and currents settled.");}break;
   case "gardenObserve":{
    if(!biomes.some(z=>z.id===g.zone)){note(s,"Enter a raspberry portal to observe a micro-world.");break;}
    if(!g.observed.includes(g.zone))g.observed.push(g.zone);note(s,"Observation added to your Guide. Inspect the revealed relationships before acting.");break;}
   case "gardenMycelial":if(need("mycelial")){if(!g.observed.includes("mycelial")||value!=="connect"){note(s,"Observe first, then reconnect the separated fungal paths.");break;}solve(s,"mycelial",note,breath);}break;
   case "gardenStorm":{
    if(!need("storm")||g.solved.includes("storm"))break;
    if(value==="inhale"||value==="exhale"){g.stormPhase=(g.stormPhase+(value==="inhale"?1:3))%4;breath(s,value);advance(g);note(s,"Current shifted. Compare with the observed target.");}
    else if(value==="hold"){if(g.observed.includes("storm")&&g.stormPhase===2)solve(s,"storm",note,breath);else{breath(s,"hold");note(s,"Hold preserves the phase. Observe and align to phase two first.");}}break;}
   case "gardenMemorial":if(need("ghostie")&&!g.solved.includes("ghostie")&&["Listen quietly","Leave a fictional token"].includes(value)){g.memorial=value;solve(s,"ghostie",note,breath);}break;
   case "gardenPyramid":if(need("pyramid")){if(!g.observed.includes("pyramid")||value!=="bridge"){note(s,"Inspect the routes first; choose the connected bridge.");break;}solve(s,"pyramid",note,breath);}break;
   default:note(s,"Unknown garden action ignored.");
  }return true;
 }
 return {hubs,biomes,roles,projects,metricKeys,fresh,restore,action,deltas,reviewable};
}
export const G = createGarden();
