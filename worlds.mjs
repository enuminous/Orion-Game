function createWorlds(SKY,R){
 const worlds={
 playground:{name:"Playground",energy:"KRION",zones:[["plaza","Resonance plaza","✦"],["arena","Polygon Arena","⬡"],["workshop","Build workshop","◇"],["camp","Campfire","♨"]]},
 ascent:{name:"The Ascent",energy:"Orion / Lightning",zones:[["classroom","Quantum classroom","✧"],["forge","KRION Action Forge","⊞"],["codex","Codex archive","▤"],["camp","Meditation terrace","♨"]]},
 chronicles:{name:"The Orion Chronicles",energy:"Kronos / Fire",zones:[["spaceport","Port Sable","◉"],["city","Crystal Creek Valley","⌂"],["pods","Poly sanctuary","✣"],["market","Transmutation bank","◈"],["skybox","Sky Wheel","◎"],["sun","Solar boundary","☉"],["camp","Sanctuary","♨"]]},
 gate:{name:"ORION's Gate",energy:"KRION",zones:[["threshold","Thirteen-stage gauntlet","⊛"],["camp","Safe return pavilion","♨"]]},
 uiar:{name:"UIAR",energy:"Tutorial only",zones:[["kit","Wearable simulator","⌘"],["consent","Consent laboratory","✓"],["camp","Rest station","♨"]]}
 };
 const lessons=[
 ["Watermelon paradox","100 kg of fruit is 99% water. At 98% water, with dry mass unchanged, what is the total mass?",["98 kg","50 kg","99 kg"],1,"Dry mass is 1 kg; at 2% of the new mass, it implies 50 kg."],
 ["Representation","Two different targets share one observed value. Can a decoder always recover both?",["Yes, from observation alone","No, obtain a distinguishing observation","Always use more compute"],1,"If both observations coincide but targets differ, one output cannot fit both."],
 ["Loop Meeting","Two synchronized loops have lengths 4 and 9. How many distinct pairs are reached?",["9","13","36"],2,"The least common multiple of 4 and 9 is 36."],
 ["Skybox geometry","How many vertices does the regular 600-cell have?",["64","120","144"],1,"120 vertices; the character and dragon counts belong to different systems."],
 ["Human authority","A helper drafts an action. Who makes the final decision?",["The human Catalyst","The helper","The first voter"],0,"Capability does not confer authority."],
 ["Energy transfer","A locked orb transfers 10 earned units to another. How much total energy is created?",["10","5","0"],2,"Redistribution preserves total energy."],
 ["Safe progression","When can pending levels become integrated?",["During any action","During safe-zone meditation","By crafting"],1,"Adventure produces potential; meditation integrates it."],
 ["Gated skybox","What opens a gated skybox?",["Enough crafted rockets","Cosmetic skin","Earned quest escape or key"],2,"Crafting cannot bypass the quest/key gate."]
 ];
 const stages=[
 ["Empty Mirror","Origins","Inspect the mirror; identify the missing distinction.",["Reflection alone","Additional evidence","Force a lock"],1],
 ["Duality","First Other","Inspect two paths; choose the one linking both observers.",["Shared link","Erase the other","Ignore evidence"],0],
 ["Hourglass","Circulation","Choose the operation that preserves a configuration.",["Exhale","Inhale","Hold"],2],
 ["Box Trap","Representation","Two objects look alike; inspect before selecting.",["Guess","Recover distinguishing evidence","Delete both"],1],
 ["Diamond","Integration","Which action integrates pending skill?",["Craft","Transfer","Safe meditation"],2],
 ["Blueprint","Construction","Which design leaves all three health measures nondeclining?",["Soil +2, water -1, habitat +3","All three at baseline or above","Highest short-term yield"],1],
 ["Filter","Choice","Three four-way valves: how many configurations?",["64","192","144"],0],
 ["Skybox","Geometry","Choose the actual 600-cell vertex count.",["144","64","120"],2],
 ["Cube","Preservation","Which escape preserves progress?",["Erase inventory","Return to safe zone","Force another trial"],1],
 ["Merkaba","Reconciliation","An advisory council disagrees; who decides?",["Engine alone","Random seat","Catalyst"],2],
 ["Compost","Renewal","Which route returns materials into circulation?",["Recycle then renew","Discard permanently","Duplicate currency"],0],
 ["Eternal Breath","Regulation","Which state is balanced in this sandbox?",["100, 0","50, 50","0, 100"],1],
 ["Shell","Return","What is required before a dragon can hatch?",["All 64 gold locks and a sun reached via a quest/key","Craft a rocket only","Enter the home pod"],0]
 ];
 const buildings=[["cantina","Cantina",2],["medlab","Medical lab",2],["hall","City Hall",3],["museum","Archival museum",3],["zoo","Biological sanctuary",3],["plaza","Central plaza",3]];
 const pods=[["linguistic","Linguistic Poly","Translation"],["weaver","Orb Weaver","Silk"],["lithovore","Lithovore","Mineral gathering"]];
 const bodyTypes=["Human-form","Luminous","Scaled","Synthetic"];
 const archetypes=["HIVE","PULSE","SHEPHERD"];
 const dragonTypes=["Dragon","Phoenix","Bat","Hedgehog","Crocodile"];
 const clean=(x,max=48)=>typeof x==="string"?x.trim().slice(0,max):"";
 const valid=(x,a,d)=>a.includes(x)?x:d;
 const num=(x,m=1000000)=>Number.isSafeInteger(x)&&x>=0&&x<=m?x:0;
 const arr=(x,a)=>Array.isArray(x)?[...new Set(x.filter(v=>a.includes(v)))]:[];
 const clamp=n=>Math.max(0,Math.min(100,n));
 const healthKeys=["soil","water","biodiversity"];
 const health=x=>Object.fromEntries(healthKeys.map(k=>[k,Number.isInteger(x?.[k])&&x[k]>=0&&x[k]<=100?x[k]:70]));
 const newPod=()=>({care:0,stage:0,name:"",choice:"",rewarded:false});
 function fresh(){return {visited:[],zone:{playground:"plaza",ascent:"classroom",chronicles:"spaceport",gate:"threshold",uiar:"kit"},arena:{x:0,y:0,round:0,seen:false,completed:0},study:{index:0,done:[],seen:false},gate:{stage:0,seen:false,attempts:0},city:{health:health(),built:[],proposal:null,charter:false},pods:Object.fromEntries(pods.map(x=>[x[0],newPod()])),schematic:Array(25).fill("empty"),forge:[],codex:false,coins:0,purchases:0,sky:{node:0,visited:[0],quest:false,atSun:false},dragon:{species:"",skin:"Crystal",active:"Fire",mastered:["Fire"],selected:null,slots:Array.from({length:144},()=>({level:0,pending:0,gold:false})),morphed:false},uiar:{safe:false,deep:false,port:"Console",votes:[false,false,false,false,false],record:false},identity:{species:"",body:"Human-form",archetype:"SHEPHERD"},civicVotes:[false,false,false,false,false],gardenVotes:[false,false,false,false,false],gardenCapstone:false};}
 const validZones=id=>worlds[id]?.zones.map(z=>z[0])||[];
 const rank=w=>w.city.built.length>=6?"Metropolis":w.city.built.length>=4?"Township":w.city.built.length>=3?"Settlement":w.city.built.length>0?"Outpost":"Unsettled";
 const eligible=(id,s)=>id==="uiar"?s.exited===true:R.eligible(id,{home:s.exited===true,garden:s.garden.visited===true,playground:s.expansion.visited.includes("playground"),ascent:s.expansion.visited.includes("ascent"),chronicles:s.expansion.visited.includes("chronicles")});
 const dragonLocks=w=>w.dragon.slots.filter(o=>o.gold).length;
 const earnedSeed=s=>R.lockedCount(s.rules)===64;
 const hasSun=s=>s.expansion.sky.quest&&s.expansion.sky.atSun;
 const availableSpecies=w=>["Mirath","Traveler",...pods.filter(p=>w.pods[p[0]].stage===3).map(p=>p[1])];
 const gridTarget=round=>[[2,1],[3,3],[4,0]][round%3];
 const arenaTarget=round=>["Water","Air","Earth"][round%3];
 function restore(x){
  const w=fresh();if(!x||typeof x!=="object")return w;
  w.visited=arr(x.visited,Object.keys(worlds));
  for(const id of Object.keys(worlds))w.zone[id]=valid(x.zone?.[id],validZones(id),w.zone[id]);
  const a=x.arena||{};w.arena={x:num(a.x,4),y:num(a.y,4),round:num(a.round,3),seen:a.seen===true,completed:num(a.completed,3)};w.arena.round=w.arena.completed;
  const st=x.study||{};w.study.done=arr(st.done,lessons.map((_,i)=>i));w.study.index=num(st.index,lessons.length-1);w.study.seen=st.seen===true;
  const gt=x.gate||{};w.gate={stage:num(gt.stage,13),seen:gt.seen===true,attempts:num(gt.attempts)};
  w.city.health=health(x.city?.health);w.city.built=arr(x.city?.built,buildings.map(b=>b[0]));w.city.charter=x.city?.charter===true;
  const pr=x.city?.proposal;if(pr&&buildings.some(b=>b[0]===pr.id)&&!w.city.built.includes(pr.id)){w.city.proposal={id:pr.id,baseline:health(pr.baseline),steps:num(pr.steps,3),rework:pr.rework===true};}
  for(const [id] of pods){const p=x.pods?.[id]||{},care=num(p.care,9);w.pods[id]={care,stage:Math.min(num(p.stage,3),care>=9?3:care>=6?2:care>=3?1:0),name:clean(p.name,32),choice:valid(p.choice,["Stay","Independent"],""),rewarded:p.rewarded===true};if(w.pods[id].stage<3)w.pods[id].choice="";}
  if(Array.isArray(x.schematic)&&x.schematic.length===25)w.schematic=x.schematic.map(t=>valid(t,["empty","path","garden","shelter","water"],"empty"));
  w.forge=arr(x.forge,Array.from({length:64},(_,i)=>i)).slice(0,3);w.codex=x.codex===true;
  w.coins=num(x.coins);w.purchases=num(x.purchases);
  const sk=x.sky||{};w.sky={node:num(sk.node,119),visited:arr(sk.visited,Array.from({length:120},(_,i)=>i)),quest:sk.quest===true,atSun:sk.quest===true&&sk.atSun===true};if(!w.sky.visited.includes(w.sky.node))w.sky.visited.push(w.sky.node);
  const dr=x.dragon||{};w.dragon.species=w.sky.atSun?valid(dr.species,dragonTypes,""):"";w.dragon.skin=valid(dr.skin,["Crystal","Obsidian","Aurora"],"Crystal");w.dragon.mastered=arr(dr.mastered,["Fire","Water","Air","Earth","Lightning"]);if(!w.dragon.mastered.includes("Fire"))w.dragon.mastered.unshift("Fire");w.dragon.active=valid(dr.active,w.dragon.mastered,"Fire");
  if(w.dragon.species&&Array.isArray(dr.slots)){w.dragon.slots=w.dragon.slots.map((_,i)=>{const o=dr.slots[i]||{},level=num(o.level,100);return {level,pending:Math.min(num(o.pending,100),100-level),gold:o.gold===true&&level===100};});}
  w.dragon.selected=Number.isInteger(dr.selected)&&dr.selected>=0&&dr.selected<144&&!w.dragon.slots[dr.selected].gold?dr.selected:null;
  w.dragon.morphed=!!w.dragon.species&&dr.morphed===true&&dragonLocks(w)===144;
  w.uiar={safe:x.uiar?.safe===true,deep:x.uiar?.safe===true&&x.uiar?.deep===true,port:valid(x.uiar?.port,["Console","Wearable demo","Neural-link diagram"],"Console"),votes:Array.from({length:5},(_,i)=>x.uiar?.votes?.[i]===true),record:x.uiar?.record===true};
  w.identity={species:valid(x.identity?.species,availableSpecies(w),""),body:valid(x.identity?.body,bodyTypes,"Human-form"),archetype:valid(x.identity?.archetype,archetypes,"SHEPHERD")};
  for(const k of ["civicVotes","gardenVotes"])w[k]=Array.from({length:5},(_,i)=>x[k]?.[i]===true);
  w.gardenCapstone=x.gardenCapstone===true;return w;
 }
 function mediateDragon(s,ctx){const w=s.expansion;if(!w.dragon.species||s.paused)return;let n=0,k=0;for(const o of w.dragon.slots){n+=o.pending;o.level+=o.pending;o.pending=0;if(!o.gold&&o.level===100&&R.goldBalance(s)){o.gold=true;k++;}}if(w.dragon.selected!==null&&w.dragon.slots[w.dragon.selected].gold)w.dragon.selected=null;if(n||k)ctx.note(s,s.last+" | Dragon nodes: "+n+" integrated, "+k+" locked.");}
 function action(s,type,v,ctx){
  if(typeof type!=="string"||!type.startsWith("exp"))return false;
  const {note,breath,integrate}=ctx,w=s.expansion,id=s.world,z=w.zone[id];
  const done=(m)=>{note(s,m);return true;};
  const reward=(xp=15,orb=0)=>{s.xp=Math.min(1000000,s.xp+xp);s.orbs=Math.min(1000000,s.orbs+orb);};
  const need=(a,b)=>id===a&&z===b;
  if(type==="expHome"){s.world="home";s.station="doors";return done("Returned home. Every destination preserves your profile.");}
  if(type==="expEnter"){if(s.paused)return done("Resume when ready.");if(!Object.hasOwn(worlds,v)||!eligible(v,s))return done("Follow the destination prerequisites; the home route remains open.");s.world=v;if(!w.visited.includes(v))w.visited.push(v);return done("Entered "+worlds[v].name+". Local single-player environment.");}
  if(type==="expGo"){if(worlds[id]&&validZones(id).includes(v)){if(v==="sun"&&!w.sky.atSun)return done("Reach the sun from the Sky Wheel through the earned quest route.");w.zone[id]=v;return done("At "+worlds[id].zones.find(t=>t[0]===v)[1]+".");}return done("Invalid destination station.");}
  if(s.paused)return done("Paused. No world progression changes.");
  if(type==="expGardenVote"&&id==="garden"&&s.garden.zone==="house"){if(Number.isInteger(v)&&v>=0&&v<5)w.gardenVotes[v]=!w.gardenVotes[v];return done("Simulated swarm vote updated.");}
  if(type==="expGardenCapstone"&&id==="garden"&&s.garden.zone==="house"){if(!w.gardenCapstone&&["mycelial","storm","pyramid"].every(k=>s.garden.solved.includes(k))&&R.canCapstone(w.gardenVotes)){w.gardenCapstone=true;reward(30,1);return done("Local capstone demonstration passed; no real swarm consent claimed.");}return done("Capstone requires the three non-optional trials and every simulated seat's yes. The exit remains open.");}
  if(!worlds[id])return done("Visit an expansion destination first.");
  switch(type){
   case "expRest":if(z==="camp"){for(const k of s.pending)s.skills[k]=Math.min(1000000,s.skills[k]+1);s.pending=[];breath(s,"hold");note(s,"Rested in a safe zone. Skills integrated.");integrate(s);mediateDragon(s,ctx);return true;}break;
   case "expMove":if(need("playground","arena")&&w.arena.round<3){const d={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]}[v];if(!d)break;const x=w.arena.x+d[0],y=w.arena.y+d[1];if(x<0||x>4||y<0||y>4)return done("Arena boundary. Choose another direction.");w.arena.x=x;w.arena.y=y;return done("Moved to "+x+", "+y+".");}break;
   case "expArenaObserve":if(need("playground","arena")&&w.arena.round<3){w.arena.seen=true;return done("Target position and matching element revealed.");}break;
   case "expArenaCast":if(need("playground","arena")&&w.arena.round<3){const t=gridTarget(w.arena.round);if(!w.arena.seen||w.arena.x!==t[0]||w.arena.y!==t[1]||v!==arenaTarget(w.arena.round))return done("Observe the target, move to its tile and choose its element.");if(s.pending.length<100&&Object.hasOwn(s.skills,v))s.pending.push(v);R.train(s.rules,true);breath(s,"exhale");w.arena.completed++;w.arena.round=w.arena.completed;w.arena.seen=false;reward(25,1);return done("Arena round complete. No combat with other players.");}break;
   case "expBuildTile":if(need("playground","workshop")&&Number.isInteger(v?.i)&&v.i>=0&&v.i<25&&["empty","path","garden","shelter","water"].includes(v?.tile)){w.schematic[v.i]=v.tile;return done("Personal schematic edited. No original design or other player's world changed.");}break;
   case "expStudyChoose":if(need("ascent","classroom")&&Number.isInteger(v)&&v>=0&&v<lessons.length){w.study.index=v;w.study.seen=false;return done("Lesson selected.");}break;
   case "expStudyRead":if(need("ascent","classroom")){w.study.seen=true;breath(s,"inhale");return done("Lesson evidence available.");}break;
   case "expStudyAnswer":if(need("ascent","classroom")){const i=w.study.index;if(!w.study.seen||v!==lessons[i][3])return done("Review the worked explanation and try again.");if(!w.study.done.includes(i)){w.study.done.push(i);reward(20,1);}R.train(s.rules,true);return done("Correct. Practice may add one pending orb level; lesson reward is one-time.");}break;
   case "expForge":if(need("ascent","forge")&&Array.isArray(v)&&v.length===3&&new Set(v).size===3&&v.every(i=>R.isIndex(i)&&s.rules.orbs[i].gold)){w.forge=v.slice();return done("Three mastered nodes assembled into a local ability schematic.");}break;
   case "expForgeUse":if(need("ascent","forge")&&w.forge.length===3&&w.forge.every(i=>s.rules.orbs[i].gold)){breath(s,"hold");return done("Forged regulation ability used. No new energy or lock awarded.");}break;
   case "expCodex":if(need("ascent","codex")&&v==="5036120"&&[0,2,3].every(i=>w.study.done.includes(i))){w.codex=true;return done("Hidden Key decoded. The Codex grants knowledge, not authority.");}break;
   case "expIdentity":if(need("chronicles","spaceport")&&v&&typeof v==="object"){if(!w.identity.species&&availableSpecies(w).includes(v.species))w.identity.species=v.species;w.identity.body=valid(v.body,bodyTypes,w.identity.body);w.identity.archetype=valid(v.archetype,archetypes,w.identity.archetype);return done("Character identity saved. Species cannot be overwritten; skin is separate. Body/archetype ability balance is deferred.");}break;
   case "expHarvest":if(need("chronicles","spaceport")&&s.inventory.raw<=999998){s.inventory.raw+=2;breath(s,"inhale");return done("Two local survey materials recovered. No timer or loot loss.");}break;
   case "expCharter":if(need("chronicles","city")){w.city.charter=true;return done("Sanctuary charter adopted: neutral ground, no combat, environmental review.");}break;
   case "expCivicVote":if(need("chronicles","city")&&Number.isInteger(v)&&v>=0&&v<5){w.civicVotes[v]=!w.civicVotes[v];return done("Local council simulation vote recorded; human approval remains necessary.");}break;
   case "expCityBuild":if(need("chronicles","city")){const b=buildings.find(b=>b[0]===v),c=w.city;if(!b||c.proposal||c.built.includes(v)||!c.charter||s.inventory.raw<b[2])return done("Adopt the charter, gather materials and finish the current project.");s.inventory.raw-=b[2];c.proposal={id:v,baseline:{...c.health},steps:0,rework:false};for(const k of healthKeys)c.health[k]=clamp(c.health[k]-4);return done("Proposal opened. Restore all three environmental measures before council review.");}break;
   case "expCityRestore":if(need("chronicles","city")&&healthKeys.includes(v)){const c=w.city;c.health[v]=clamp(c.health[v]+8);if(c.proposal&&!c.proposal.rework&&c.proposal.steps<3)c.proposal.steps++;return done("Environmental recovery action recorded.");}break;
   case "expCityReview":if(need("chronicles","city")){const c=w.city,p=c.proposal;if(!p||p.steps!==3||p.rework)return done("Finish the three recovery actions first.");if(!healthKeys.every(k=>c.health[k]>=p.baseline[k])){p.rework=true;return done("Gaia's vote declines the proposal. Rework or cancel.");}if(w.civicVotes.filter(Boolean).length<4)return done("At least four of five simulated council seats must support; the player still makes the final call.");c.built.push(p.id);c.proposal=null;reward(30,1);return done("Human-approved construction complete. Settlement: "+rank(w)+".");}break;
   case "expCityRework":if(need("chronicles","city")&&w.city.proposal?.rework){w.city.proposal.rework=false;w.city.proposal.steps=0;return done("New recovery window, same baseline.");}break;
   case "expCityCancel":if(need("chronicles","city")&&w.city.proposal){const b=buildings.find(b=>b[0]===w.city.proposal.id);if(s.inventory.raw+b[2]>1000000)return done("Make room in inventory before cancelling.");s.inventory.raw+=b[2];w.city.proposal=null;return done("Proposal cancelled; materials returned.");}break;
   case "expPodCare":if(need("chronicles","pods")&&Object.hasOwn(w.pods,v)){const p=w.pods[v];if(p.stage===3)return done("Ascended companions do not perform labor.");p.care=Math.min(9,p.care+1);p.stage=Math.floor(p.care/3);if(p.stage===3){p.choice="Independent";return done("Sapience Ascension reached. This fictional companion is free; its pod becomes a portal. It cannot labor.");}return done("Care and learning recorded. No real creature is involved.");}break;
   case "expPodName":if(need("chronicles","pods")&&Object.hasOwn(w.pods,v?.id)){w.pods[v.id].name=clean(v.name,32);return done("Companion name recorded.");}break;
   case "expPodChoice":if(need("chronicles","pods")&&Object.hasOwn(w.pods,v?.id)&&w.pods[v.id].stage===3&&["Stay","Independent"].includes(v.choice)){w.pods[v.id].choice=v.choice;return done("Fictional relationship path updated. No labor, ownership or return to the pod.");}break;
   case "expPodWork":if(need("chronicles","pods")&&Object.hasOwn(w.pods,v)&&w.pods[v].stage===2){const p=w.pods[v];if(!p.rewarded&&s.inventory.raw<1000000){p.rewarded=true;s.inventory.raw++;return done("One scripted cooperative resource demonstration. No labor after ascension.");}return done("Demonstration already completed.");}break;
   case "expSell":if(need("chronicles","market")&&s.inventory.product>0&&w.coins<=999902){s.inventory.product--;w.coins+=98;return done("Sold fictional product for 100 credits: 98 retained, 2 allocated to the simulated market pool.");}break;
   case "expBuy":if(need("chronicles","market")&&w.coins>=25&&s.inventory.raw<1000000){w.coins-=25;s.inventory.raw++;w.purchases=Math.min(1000000,w.purchases+1);return done("Bought one raw material for 25 fictional credits.");}break;
   case "expSkyMove":if(need("chronicles","skybox")&&Number.isInteger(v)&&SKY.adj[w.sky.node].includes(v)){w.sky.node=v;if(!w.sky.visited.includes(v))w.sky.visited.push(v);return done("Traversed a 600-cell edge. Survey saved.");}break;
   case "expSkyQuest":if(need("chronicles","skybox")&&w.sky.node===SKY.target){w.sky.quest=true;return done("Quest escape feature earned by reaching the marked boundary vertex.");}break;
   case "expSun":if(need("chronicles","skybox")&&R.canEnterSkybox("gated",0,0,w.sky.quest,false)){w.sky.atSun=true;w.zone.chronicles="sun";return done("Solar boundary reached through the earned quest route.");}break;
   case "expHatch":if(need("chronicles","sun")&&hasSun(s)&&earnedSeed(s)&&!w.dragon.species&&dragonTypes.includes(v)){w.dragon.species=v;return done("Dragon hatched at the sun. Species build is permanent. No room egg was created.");}break;
   case "expDragonSkin":if(need("chronicles","sun")&&w.dragon.species&&["Crystal","Obsidian","Aurora"].includes(v)){w.dragon.skin=v;return done("Cosmetic skin updated; abilities unchanged.");}break;
   case "expDragonElement":if(need("chronicles","sun")&&w.dragon.species&&["Fire","Water","Air","Earth","Lightning"].includes(v)){if(!w.dragon.mastered.includes(v))return done("Master the next element through the solar lesson first.");w.dragon.active=v;return done("Active dragon element selected.");}break;
   case "expDragonLearn":if(need("chronicles","sun")&&w.dragon.species){const order=["Fire","Water","Air","Earth","Lightning"],next=order[w.dragon.mastered.length];if(next&&v===next&&R.goldBalance(s)){w.dragon.mastered.push(next);return done("Next elemental lesson mastered at regulated balance. Single active element in this prototype.");}return done("Regulate to balance and choose the next elemental lesson.");}break;
   case "expDragonSelect":if(need("chronicles","sun")&&w.dragon.species&&Number.isInteger(v)&&v>=0&&v<144&&!w.dragon.slots[v].gold){w.dragon.selected=v;return done("Dragon training node selected.");}break;
   case "expDragonTrain":if(need("chronicles","sun")&&w.dragon.species&&w.dragon.selected!==null){const o=w.dragon.slots[w.dragon.selected];if(o.gold||o.level+o.pending>=100)return done("Integrate at the Sanctuary before further training.");if(v!==w.dragon.active)return done("Match the active element.");o.pending++;breath(s,"exhale");return done("One pending dragon-node level earned. Integrate in sanctuary.");}break;
   case "expMorph":if(need("chronicles","sun")&&w.dragon.species&&dragonLocks(w)===144){w.dragon.morphed=true;return done("144-node morph milestone achieved. Harmonic character progression, not a skybox count.");}break;
   case "expGateObserve":if(need("gate","threshold")&&w.gate.stage<13){w.gate.seen=true;return done("Trial evidence revealed.");}break;
   case "expGateAnswer":if(need("gate","threshold")&&w.gate.stage<13){const g=w.gate;if(!g.seen||v!==stages[g.stage][4]){g.attempts=Math.min(1000000,g.attempts+1);return done("Inspect the evidence and try again. Full answer is visible after four attempts.");}g.stage++;g.seen=false;g.attempts=0;reward(25,1);return done(g.stage===13?"All thirteen trials completed. Return freely.":"Trial passed. Next stage opened.");}break;
   case "expUIARPort":if(need("uiar","kit")&&["Console","Wearable demo","Neural-link diagram"].includes(v)){w.uiar.port=v;return done("Simulation port selected. No devices or identity requested.");}break;
   case "expUIARSafe":if(need("uiar","kit")){w.uiar.safe=!w.uiar.safe;if(!w.uiar.safe)w.uiar.deep=false;return done("Simulated safety gate updated.");}break;
   case "expUIARDeep":if(need("uiar","kit")){w.uiar.deep=w.uiar.safe&&!w.uiar.deep;return done(w.uiar.deep?"Deep overlay demo enabled.":"Map only.");}break;
   case "expUIARVote":if(need("uiar","consent")&&Number.isInteger(v)&&v>=0&&v<5){w.uiar.votes[v]=!w.uiar.votes[v];return done("Simulated consent updated.");}break;
   case "expUIARRecord":if(need("uiar","consent")){w.uiar.record=!w.uiar.record;return done("Recording permission model only. Nothing is recorded.");}break;
  }return done("Action unavailable here or prerequisites unmet.");
 }
 return {worlds,lessons,stages,buildings,pods,bodyTypes,archetypes,dragonTypes,healthKeys,fresh,restore,eligible,rank,dragonLocks,earnedSeed,hasSun,availableSpecies,gridTarget,arenaTarget,mediateDragon,action,SKY};
}
import { SKY } from "./skybox.mjs";
import { R } from "./rules.mjs";
export const W = createWorlds(SKY,R);
