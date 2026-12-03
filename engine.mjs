import { W } from "./worlds.mjs";
import { R } from "./rules.mjs";
import { G } from "./garden.mjs";
function createEngine(){
  const version=5;
  const stations=[
    ["pod","Singularity","◉",50,50],["guide","Guide / Spark","✦",50,12],["mirror","Avatar mirror","◇",78,20],["council","Council circle","⬡",50,35],["stone","Universal Stone","◈",91,48],["practice","Practice floor","△",76,77],["meditation","Meditation","◎",50,88],["kit","UIAR kit bench","⌘",24,77],["poly","Poly alcove","≈",9,48],["filter","Filter console","⊞",50,66],["doors","Destination doors","⇥",88,10]
  ];
  const destinations=["Elder's Garden","Playground","Ascent","The Orion Chronicles MMO","ORION's Gate","UIAR"];
  const roles=[["Prism","Architect","I can design an approach."],["Blade","Consistency","I can trim what does not hold."],["Matriarch","Heart","I can ask what the plan overlooks."],["Compass","Claim lanes","I can distinguish fact, interpretation and speculation."],["Auditor","Silent Chair","I can advise a Hard Stop; the Catalyst decides whether to proceed."]];
  const lessons=[
    ["pod","Exit the Singularity pod","Step out of the black poly pod.","Choose Exit pod.","The room opens when you select Exit pod.","exit"],
    ["mirror","Create your avatar","Choose an appearance and save your avatar.","Use the mirror's Save avatar button.","Appearance has no gameplay advantage.","avatar"],
    ["council","Meet the five seats","Hear the council and make your own decision.","Select a decision after reviewing the seats.","You are the Catalyst; the five voices advise.","council"],
    ["stone","Open the Universal Stone","Inspect your character interface.","Select Inspect inventory.","The Stone holds your items and progression.","stone"],
    ["practice","Train an element","Complete one practice exercise.","Match the requested symbol, then release it.","Read the target element and choose its matching button.","practice"],
    ["meditation","Integrate your skill","Rest and integrate the practice.","Select Meditate.","Meditation settles the currents without penalty.","meditate"],
    ["kit","Try the UIAR kit","Choose a visual interface and try the safety gate.","Select glasses or lenses, then complete the simulation.","The demo only permits deep rendering in a simulated safe location.","kit"],
    ["poly","Meet your Poly","Translate a phrase, then solve the phrase puzzle.","Translate the phrases to reveal their meanings.","Use the revealed translation, not the identical visible symbols.","polyPuzzle"],
    ["stone","Look again at the Stone","Solve the inventory representation puzzle.","Inspect the objects to reveal their tags.","Find the item whose revealed tag matches the request.","stonePuzzle"],
    ["filter","Visit the Filter","Solve three increasingly coupled valve challenges.","Reveal the target, then use inhale or exhale.","Each unlocked valve moves together in the selected direction; hold preserves it.","filter3"],
    ["guide","Learn the dragon ladder","Read the Guide's five-step dragon progression lesson.","Open the Guide and select Read dragon ladder.","The egg is earned in the MMO and hatched at a sun. Nothing hatches in this room.","dragonLore"],
    ["meditation","Your first regulated breath","Choose to regulate your breath until Kronos and Orion are in KRION balance.","Select Regulate / hold in the Meditation safe zone.","Each deliberate hold moves both currents toward balance. The sandbox uses 50/50 as its provisional neutral target.","firstBreath"]
  ];
  const clamp=n=>Math.max(0,Math.min(100,n));
  const clone=x=>JSON.parse(JSON.stringify(x));
  const string=(x,max=32)=>typeof x==="string"?x.trim().slice(0,max):"";
  const int=(n,min,max,fallback=min)=>Number.isInteger(n)&&n>=min&&n<=max?n:fallback;
  const allowed=(v,options,fallback=options[0])=>options.includes(v)?v:fallback;
  function fresh(name="Catalyst"){
    return {version,name:string(name)||"Catalyst",avatar:{name:"Catalyst",form:"Human",palette:"Gold"},station:"pod",world:"home",garden:G.fresh(),rules:R.fresh(),expansion:W.fresh(),exited:false,standing:"structure",kronos:50,orion:50,xp:0,orbs:0,inventory:{raw:3,product:0,compost:0},skills:{Fire:0,Water:0,Air:0,Earth:0},pending:[],council:roles.map(x=>({name:x[0],enabled:true})),decision:"",poly:{name:"Poly",care:0,translated:false},kit:{visual:"Glasses",safe:false,deep:false,watch:false,ear:false},filter:{valves:[0,0,0],visit:0,revealed:false,solved:false},puzzles:{poly:false,stone:false},reveal:{poly:false,stone:false},done:[],skipped:false,attempts:{},help:0,paused:false,practiceTarget:0,last:"Welcome to ORION. Exit the pod to begin.",log:[]};
  }
  function restore(x){
    if(!x||typeof x!=="object"||![1,2,3,4,version].includes(x.version))throw Error("Unsupported or invalid profile.");
    const legacy=x.version===1;
    const s=fresh(x.name), a=x.avatar||{}, p=x.poly||{}, k=x.kit||{}, f=x.filter||{};
    s.avatar={name:string(a.name)||"Catalyst",form:allowed(a.form,["Human","Luminous","Scaled","Synthetic"]),palette:allowed(a.palette,["Gold","Teal","Violet","Silver"])};
    s.station=legacy&&x.station==="egg"?"guide":allowed(x.station,stations.map(v=>v[0]),"pod");s.exited=x.exited===true;s.standing=allowed(x.standing,["structure","relationship"]);
    for(const key of ["kronos","orion"])s[key]=int(x[key],0,100,50);
    for(const key of ["xp","orbs","practiceTarget"])s[key]=int(x[key],0,1000000,0);
    for(const key of ["raw","product","compost"])s.inventory[key]=int(x.inventory?.[key],0,1000000,0);
    for(const key of Object.keys(s.skills))s.skills[key]=int(x.skills?.[key],0,1000000,0);
    s.pending=Array.isArray(x.pending)?x.pending.filter(y=>Object.hasOwn(s.skills,y)).slice(0,100):[];
    s.council=roles.map((r,i)=>({name:r[0],enabled:x.council?.[i]?.enabled!==false}));
    s.decision=string(x.decision,80);s.poly={name:string(p.name)||"Poly",care:int(p.care,0,1000000,0),translated:p.translated===true};
    s.kit={visual:allowed(k.visual,["Glasses","Lenses"]),safe:k.safe===true,deep:k.safe===true&&k.deep===true,watch:k.watch===true,ear:k.ear===true};
    s.filter={valves:Array.isArray(f.valves)&&f.valves.length===3?f.valves.map(v=>int(v,0,3,0)):[0,0,0],visit:int(f.visit,0,2,0),revealed:f.revealed===true,solved:f.solved===true};
    s.puzzles={poly:x.puzzles?.poly===true,stone:x.puzzles?.stone===true};s.reveal={poly:x.reveal?.poly===true,stone:x.reveal?.stone===true};
    s.done=Array.isArray(x.done)?[...new Set(x.done.filter(y=>lessons.some(l=>l[5]===y)&&(!legacy||!["dragonLore","firstBreath"].includes(y))))]:[];
    s.skipped=x.skipped===true;s.paused=x.paused===true;s.help=legacy?0:int(x.help,0,4,0);
    for(const l of lessons){s.attempts[l[5]]=int(x.attempts?.[l[5]],0,1000000,0);}
    s.log=Array.isArray(x.log)?x.log.filter(v=>typeof v==="string").slice(-25).map(v=>v.slice(0,180)):[];
    s.last=string(x.last,180)||"Profile loaded.";
    s.garden=x.version>=3?G.restore(x.garden):G.fresh();
    s.rules=x.version>=4?R.restore(x.rules):R.fresh();
    s.expansion=x.version===version?W.restore(x.expansion):W.fresh();
    s.world=x.version>=3&&x.world==="garden"&&s.exited&&s.garden.visited?"garden":"home";
    if(x.version===version&&Object.hasOwn(W.worlds,x.world)&&s.exited&&s.expansion.visited.includes(x.world)&&W.eligible(x.world,s))s.world=x.world;
    // A malformed imported snapshot cannot bypass the dragon prerequisites.
    if(!W.earnedSeed(s)||!W.hasSun(s)){const d=W.fresh().dragon;s.expansion.dragon=d;}
    if(legacy){
      s.log=s.log.filter(v=>!/(egg|hatch|shell cracks|creature looks out|companion name saved)/i.test(v));
      note(s,"Profile upgraded: the dragon arc now belongs to the MMO. Your room, avatar, resources and completed lessons are preserved.");
    }
    if(!lessons.slice(0,-1).every(l=>s.done.includes(l[5])))s.done=s.done.filter(id=>id!=="firstBreath");
    return s;
  }
  const lesson=s=>s.skipped?null:lessons.find(l=>!s.done.includes(l[5]))||null;
  const completed=s=>lessons.filter(l=>s.done.includes(l[5])).length;
  function note(s,msg){s.last=msg;s.log=[...s.log,msg].slice(-25);}
  function mark(s,id){if(!s.done.includes(id)){s.done.push(id);s.help=0;}}
  function breath(s,op){
    if(op==="inhale"){s.kronos=clamp(s.kronos+5);s.orion=clamp(s.orion-2);}
    if(op==="exhale"){s.kronos=clamp(s.kronos-3);s.orion=clamp(s.orion+6);}
    if(op==="hold"){s.kronos=50+Math.trunc((s.kronos-50)/2);s.orion=50+Math.trunc((s.orion-50)/2);}
  }
  function balance(s){return Math.max(0,100-Math.abs(s.kronos-50)-Math.abs(s.orion-50));}
  function fail(s,id,msg){s.attempts[id]=(s.attempts[id]||0)+1;s.help=Math.max(s.help,R.helpLevel(s.attempts[id]));note(s,msg);}
  const targets=[[2,0,0],[1,1,0],[3,3,3]];
  const elements=["Fire","Water","Air","Earth"];
  const filterIndex=v=>16*v[0]+4*v[1]+v[2];
  function shift(v,op,count){const d=op==="inhale"?1:op==="exhale"?3:0;return v.map((x,i)=>i<count?(x+d)%4:x);}
  function readyForFirstBreath(s){return lessons.slice(0,-1).every(l=>s.done.includes(l[5]));}
  function integrateOrbs(s){const result=R.meditate(s.rules,R.safeZone(s),R.goldBalance(s));if(result.integrated||result.locked)note(s,s.last+" | Skill orbs: "+result.integrated+" levels integrated, "+result.locked+" gold locks.");}
  function reduce(old,action){
    const s=clone(old);const type=action.type,v=action.value;
    if(type==="pause"){s.paused=true;note(s,"Paused. No time or score is lost.");return s;}
    if(type==="resume"){s.paused=false;note(s,"Welcome back. Choose your next action.");return s;}
    if(type==="navigate"){if(stations.some(x=>x[0]===v)){s.world="home";s.station=v;note(s,"At "+stations.find(x=>x[0]===v)[1]+".");}return s;}
    if(type==="skip"){s.skipped=true;note(s,"Free exploration. Resume the Guide whenever you want.");return s;}
    if(type==="resumeGuide"){s.skipped=false;note(s,"Guide resumed.");return s;}
    if(type==="help"){s.help=Math.min(4,s.help+1);return s;}
    if(type==="show"){s.help=4;return s;}
    if(type==="escapePod"){
      s.world="home";s.station="meditation";note(s,"Escape pod: returned safely. All inventory, pending abilities, skill levels, gold locks and garden progress retained.");return s;
    }
    if(type==="gardenEnter"&&!R.eligible("garden",R.unlocked(s))){note(s,"Exit the Singularity pod before visiting the Garden.");return s;}
    if(W.action(s,type,v,{note,breath,integrate:integrateOrbs}))return s;
    if(typeof type==="string"&&G.action(s,type,v,{note,breath})){
      if(type==="gardenRest"&&s.world==="garden"&&s.garden.zone==="campfire"&&R.safeZone(s))integrateOrbs(s);
      return s;
    }
    if(s.paused){note(s,"Paused. Resume before changing game state.");return s;}
    switch(type){
      case "orbSelect":if(s.world==="home"&&s.station==="stone"&&R.select(s.rules,v))note(s,"Training slot: orb "+(v+1)+" ("+R.group(v)+").");else note(s,"Choose an unlocked training orb at the Universal Stone.");break;
      case "orbTransfer":if(s.world==="home"&&s.station==="stone"&&R.transfer(s.rules,v?.from,v?.to,v?.amount))note(s,"Energy redistributed. Total energy and gold locks unchanged; no transfer bonus.");else note(s,"Transfer refused. Select a gold-locked source and another orb in the same skill set, with sufficient energy.");break;
      case "exit": s.exited=true;mark(s,"exit");note(s,"You step into your Singularity Room.");break;
      case "avatar": {const a=v||{};s.avatar={name:string(a.name)||"Catalyst",form:allowed(a.form,["Human","Luminous","Scaled","Synthetic"]),palette:allowed(a.palette,["Gold","Teal","Violet","Silver"])};mark(s,"avatar");note(s,"Avatar saved. Appearance changes no stats.");break;}
      case "copilot": {const i=int(v,0,4,-1);if(i>=0){s.council[i].enabled=!s.council[i].enabled;note(s,"Advisory seat preference saved.");}break;}
      case "council":s.decision=allowed(v,["Investigate first","Proceed with caution","Stop and rest"]);mark(s,"council");note(s,"Your decision is recorded. The Engine has not acted for you.");break;
      case "study":breath(s,"inhale");note(s,"Studied one entry. Inhale.");break;
      case "standing":s.standing=s.standing==="structure"?"relationship":"structure";note(s,"Rendering changed. A different view is not automatically true.");break;
      case "stone":mark(s,"stone");note(s,"Universal Stone opened.");break;
      case "practice":{
        const target=elements[s.practiceTarget%4];
        if(v!==target){fail(s,"practice","That is not the requested element. Read the target and try again.");break;}
        if(s.pending.length>=100){note(s,"Integrate your pending practice in meditation first.");break;}
        s.pending.push(target);s.practiceTarget=(s.practiceTarget+1)%1000000;s.xp=Math.min(1000000,s.xp+10);s.orbs=Math.min(1000000,s.orbs+1);breath(s,"exhale");mark(s,"practice");note(s,target+" practiced. Meditate to integrate it.");if(R.train(s.rules,R.trainingZone(s)))note(s,s.last+" One pending skill-orb level and one earned energy point recorded.");break;}
      case "meditate":for(const item of s.pending)s.skills[item]=Math.min(1000000,s.skills[item]+1);s.pending=[];breath(s,"hold");if(s.done.includes("practice"))mark(s,"meditate");note(s,"Skills integrated; currents settled. Rest as long as you choose.");integrateOrbs(s);break;
      case "kitVisual":s.kit.visual=allowed(v,["Glasses","Lenses"]);note(s,"Visual interface selected (simulation only).");break;
      case "kitSafe":s.kit.safe=!s.kit.safe;if(!s.kit.safe)s.kit.deep=false;note(s,"Simulated location is "+(s.kit.safe?"safe":"not safe")+".");break;
      case "kitDeep":s.kit.deep=s.kit.safe&&!s.kit.deep;note(s,s.kit.safe?"Overlay changed.":"Map only: simulated safety gate blocks deeper immersion.");break;
      case "kitWatch":s.kit.watch=!s.kit.watch;note(s,"Watch map preference changed.");break;
      case "kitEar":s.kit.ear=!s.kit.ear;note(s,"Earpiece preference changed.");break;
      case "kit":if(s.kit.safe&&s.kit.deep){mark(s,"kit");note(s,"Kit tutorial complete. No hardware or biometrics accessed.");}else fail(s,"kit","Set the simulated location to safe and enable the deeper overlay first.");break;
      case "polyName":s.poly.name=string(v)||"Poly";note(s,"Poly named.");break;
      case "polyCare":s.poly.care=Math.min(1000000,s.poly.care+1);note(s,"You spend time with your Poly. It stays by choice in this scripted lesson.");break;
      case "translate":s.poly.translated=true;s.reveal.poly=true;note(s,"Translation distinguishes two otherwise identical phrases.");break;
      case "polyPuzzle":if(s.reveal.poly&&v===1){s.puzzles.poly=true;mark(s,"polyPuzzle");note(s,"Correct. Translation supplied the missing distinction.");}else fail(s,"polyPuzzle",s.reveal.poly?"Find the phrase that means welcome.":"Reveal the translations before answering.");break;
      case "inspect":s.reveal.stone=true;note(s,"Inspection reveals different item tags.");break;
      case "stonePuzzle":if(s.reveal.stone&&v===2){s.puzzles.stone=true;mark(s,"stonePuzzle");note(s,"Correct. The tag resolved the inventory ambiguity.");}else fail(s,"stonePuzzle",s.reveal.stone?"Find the item tagged repair.":"Inspect the items first.");break;
      case "craft":if(s.inventory.raw>0&&s.inventory.product<1000000){s.inventory.raw--;s.inventory.product++;breath(s,"exhale");note(s,"One raw material became one product.");}else note(s,"No material available or storage full.");break;
      case "recycle":if(s.inventory.product>0&&s.inventory.compost<1000000){s.inventory.product--;s.inventory.compost++;note(s,"Product recovered as compost.");}else note(s,"No product available or storage full.");break;
      case "renew":if(s.inventory.compost>0&&s.inventory.raw<1000000){s.inventory.compost--;s.inventory.raw++;breath(s,"inhale");note(s,"Compost returned to raw material.");}else note(s,"No compost available or storage full.");break;
      case "filterReveal":s.filter.revealed=true;note(s,"Relationship view identifies the target configuration.");break;
      case "filterOp":if(["inhale","exhale","hold"].includes(v)&&!s.filter.solved){s.filter.valves=shift(s.filter.valves,v,s.filter.visit+1);breath(s,v);note(s,"Valve operation: "+v+".");}break;
      case "filterCheck":{
        const f=s.filter;
        if(f.solved){note(s,"All three Filter visits complete.");break;}
        if(!f.revealed||f.valves.some((x,i)=>x!==targets[f.visit][i])){fail(s,"filter3",f.revealed?"Compare the three values with the revealed target.":"Reveal the relationship target first.");break;}
        s.xp=Math.min(1000000,s.xp+15);
        if(f.visit===2){f.solved=true;mark(s,"filter3");note(s,"All three coupled Filter challenges solved.");}else{f.visit++;f.valves=[0,0,0];f.revealed=false;note(s,"Visit complete. Next challenge activates another valve.");}break;}
      case "dragonLore":mark(s,"dragonLore");note(s,"Dragon ladder learned. The egg is earned through MMO progression; hatching requires a sun.");break;
      case "regulate":{
        if(s.station!=="meditation"){note(s,"Visit the Meditation safe zone to regulate your breath.");break;}
        if(!readyForFirstBreath(s)){note(s,"Finish the introductory lessons first. You can meditate freely at any time.");break;}
        if(s.done.includes("firstBreath")){breath(s,"hold");note(s,"Your First Breath is complete. Continue regulating at your own pace.");break;}
        breath(s,"hold");
        if(s.kronos===50&&s.orion===50){
          mark(s,"firstBreath");note(s,"KRION balance achieved by your choice. The First Breath is complete. Your Singularity Room remains your home.");
        }else{note(s,"Regulated hold. Choose another hold when ready to bring the currents toward balance.");}
        break;}
      default:note(s,"Unknown action ignored.");
    }return s;
  }
  return {version,stations,destinations,roles,lessons,elements,targets,fresh,restore,lesson,completed,reduce,balance,filterIndex,shift,readyForFirstBreath,G,R,W};
}
export const E = createEngine();
