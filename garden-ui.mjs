import { G } from "./garden.mjs";
const all=[...G.hubs,...G.biomes];
const place=s=>all.find(z=>z.id===s.garden.zone);
const healthNames={soil:"Soil",water:"Water",biodiversity:"Biodiversity"};
const plantLabels=["Empty bed","Seed planted","Watered","Ready to harvest"];
const plantActions=["gardenPlant","gardenWater","gardenTend","gardenHarvest"];
const plantButtons=["Plant seed","Water","Tend / hold","Harvest"];
export function gardenTip(s){
 const g=s.garden;
 if(g.zone==="house")return "Choose a path or visit the garden beds. Keepers, Builders and Hybrids may all explore.";
 if(g.zone==="beds")return "Plant, water, tend, and harvest a bed. Restore the garden's soil, water and biodiversity as needed.";
 if(g.zone==="table")return g.project?"Review your recovery window: restore any declining meter before approving the build.":"Bring two raw materials to begin a construction trial.";
 if(g.zone==="campfire")return "Rest when you choose. Your pending skills can be integrated here.";
 if(g.zone==="fence")return "Choose a raspberry portal. Every nested world has a clear exit.";
 return place(s).task;
}
export function renderGardenMap(root,s,{el,button,dispatch}){
 const g=s.garden;root.replaceChildren();const nested=G.biomes.some(z=>z.id===g.zone);
 const banner=el("div",undefined,"garden-banner");banner.append(el("div","GAIANET / "+(nested?"NESTED MICRO-WORLD":"SANCTUARY"),"kicker"),el("h3",place(s).name),el("p",place(s).desc,"muted"));root.append(banner);
 const land=el("div",undefined,"garden-land"+(nested?" micro "+g.zone:"")+(s.standing==="relationship"?" relationship":""));
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 100 100");svg.setAttribute("aria-hidden","true");svg.classList.add("garden-floor");
 // All art is self-contained, authored SVG geometry. No remote assets.
 svg.innerHTML='<defs><radialGradient id="gardenGround"><stop stop-color="#315b49"/><stop offset="1" stop-color="#101e29"/></radialGradient><linearGradient id="gardenRiver"><stop stop-color="#4a9b93"/><stop offset="1" stop-color="#224b65"/></linearGradient></defs><rect width="100" height="100" rx="8" fill="url(#gardenGround)"/><path d="M0 86 Q25 61 45 91 T100 70 V100 H0Z" fill="url(#gardenRiver)" opacity=".7"/><g fill="#234437" stroke="#648364" stroke-width=".3"><circle cx="13" cy="16" r="9"/><circle cx="87" cy="18" r="10"/><circle cx="14" cy="77" r="8"/><circle cx="88" cy="77" r="9"/></g><g fill="none" stroke="#d8b37a" stroke-width="2" opacity=".65"><path d="M50 15 Q39 31 50 48 T50 78M23 48Q37 41 50 48T73 49"/></g><rect x="7" y="7" width="86" height="83" rx="14" fill="none" stroke="#bd8b9b" stroke-width=".6" stroke-dasharray="2 1"/><g fill="#f0a5b8"><circle cx="7" cy="35" r="1.2"/><circle cx="93" cy="35" r="1.2"/><circle cx="7" cy="60" r="1.2"/><circle cx="93" cy="60" r="1.2"/></g><g fill="none" stroke="#bdebd1" stroke-width=".4" stroke-dasharray="1 1.5" class="garden-links"><path d="M50 15L23 48L50 78L73 49Z"/></g>';
 land.append(svg);
 if(nested){const portal=el("div",undefined,"micro-art");portal.append(el("div",place(s).icon,"micro-symbol"),el("b",place(s).name),el("small","Raspberry portal · "+(g.solved.includes(g.zone)?"visited and completed":"explore at your own pace")));land.append(portal);}
 else for(const z of G.hubs){const b=button(z.name,"gardenGo",z.id,"garden-pin",g.zone===z.id);b.style.left=z.x+"%";b.style.top=z.y+"%";b.prepend(el("span",z.icon));b.setAttribute("aria-label",z.name);land.append(b);}
 root.append(land);
 const nav=el("div",undefined,"actions garden-nav");if(nested)nav.append(button("Back to raspberry fence","gardenGo","fence","gold"));else for(const z of G.hubs)nav.append(button(z.name,"gardenGo",z.id,"",g.zone===z.id));nav.append(button("Return to Singularity Room","gardenHome",null,"gold"));root.append(nav);
 const ec=el("div",undefined,"garden-health");for(const k of G.metricKeys){const box=el("div",undefined,"tile");box.append(el("b",healthNames[k]+" · "+g.health[k]));const m=el("meter");m.min=0;m.max=100;m.value=g.health[k];m.setAttribute("aria-label",healthNames[k]);box.append(m);ec.append(box);}root.append(ec);
}
export function renderGardenStation(p,s,{el,button,actions,heading,note,tile,grid,detail}){
 const g=s.garden,z=place(s);heading(p,z.name,z.desc);
 const status=el("div",undefined,"garden-stats");status.append(el("small",g.role+" · "+g.harvests+" harvests · "+g.built.length+" builds · "+g.solved.length+"/4 visits"),el("small","Universal Stone: "+s.inventory.raw+" raw · "+s.inventory.product+" products · "+s.inventory.compost+" compost"));p.append(status);
 const disabled=(b,flag)=>{b.disabled=flag;return b};
 const back=()=>actions(p,button("Return to raspberry fence","gardenGo","fence"),button("Return home","gardenHome",null,"gold"));
 switch(g.zone){
 case "house":{
  note(p,"A garden behind an old house. The fence marks the event horizon; the raspberries are doors to smaller worlds. This is an introductory fictional GaiaNet environment.");
  p.append(el("h3","Choose your path","spaced"));const roles=grid(p,3);for(const role of G.roles){const q=tile(roles,role,({Keeper:"Cultivate and restore",Builder:"Construct and review",Hybrid:"Combine both"})[role]);q.append(button("Choose","gardenRole",role,"",g.role===role));}
  note(p,"Your path is a preference, not a class lock. All roles can use every station.");
  actions(p,button("Visit garden beds","gardenGo","beds","gold"),button("Visit kitchen table","gardenGo","table"),button("Find raspberry portals","gardenGo","fence"));
  detail(p,"World design and science boundary",d=>{d.append(el("p","The original game archive describes a 120-node 600-cell skybox, a separate 64-node character/Filter model, and a 144 dragon morph. The Garden does not merge them or simulate the full skybox. Its map, ecological numbers, projects and puzzles are provisional game mechanics, not measurements of real ecosystems."));});break;}
 case "beds":{
  p.append(el("p","Seed stock: "+g.seeds+" / 3. Each harvest returns its seed. Grow crops by taking actions, never by waiting for real time.","muted"));
  const plots=grid(p,3);g.plots.forEach((stage,i)=>{const q=tile(plots,"Bed "+(i+1),plantLabels[stage]);q.append(el("div",["·","❧","♧","✿"][stage],"plant-symbol"));q.append(disabled(button(plantButtons[stage],plantActions[stage],i,stage===3?"gold":""),stage===0&&g.seeds===0));});
  p.append(el("h3","Care for the land","spaced"));actions(p,button("Restore soil","gardenRestore","soil"),button("Collect rain","gardenRestore","water"),button("Restore habitat","gardenRestore","biodiversity"));
  note(p,"Harvest transfers materials to the existing Universal Stone. Soil, water and biodiversity are fictional 0–100 scores. The three care actions are free, so depleted resources never block recovery.");break;}
 case "table":{
  note(p,"The kitchen table is a miniature construction and review space. This trial adapts Crystal Creek’s Gaia-vote rule: compare all three meters with their pre-build baseline.");
  const project=g.project;
  if(!project){for(const def of G.projects){const built=g.built.includes(def.id),q=tile(p,def.name,built?"Completed":def.desc+" Cost: 2 raw.");q.classList.add("spaced");q.append(disabled(button(built?"Built":"Propose construction","gardenBuild",def.id,"gold"),built||s.inventory.raw<2));}}
  else{
   const def=G.projects.find(x=>x.id===project.id);p.append(el("h3",def.name+" · "+(project.status==="rework"?"Needs rework":project.status==="review"?"Ready for review":"Recovery "+project.steps+"/3"),"spaced"));
   const m=grid(p,3),ds=G.deltas(g);for(const k of G.metricKeys){const delta=ds[k],q=tile(m,healthNames[k],project.baseline[k]+" → "+g.health[k]);q.append(el("b",(delta>0?"+":"")+delta,delta<0?"negative":"positive"));}
   if(project.status==="recovering")actions(p,button("Restore soil","gardenRestore","soil"),button("Collect rain","gardenRestore","water"),button("Restore habitat","gardenRestore","biodiversity"));
   if(project.status==="review")actions(p,button("Review and approve if recovered","gardenReview",null,"gold"));
   if(project.status==="rework")actions(p,button("Begin rework window","gardenRework",null,"gold"));
   actions(p,button("Cancel proposal / recover materials","gardenCancel"));note(p,"The original baseline remains fixed through rework. A build can be approved only when no meter is lower; strictly positive change is reported separately. No real-world environmental validation is implied.");
  }break;}
 case "campfire":
  note(p,"Neutral sanctuary. No combat, timer, penalty or involuntary progression. Rest is a choice.");
  p.append(el("p",s.pending.length+" pending skills can be integrated here.","muted"));actions(p,button("Rest / integrate","gardenRest",null,"gold"),button("Pause","pause"));break;
 case "fence":{
  note(p,"Each raspberry opens a small nested environment. These are first playable interpretations of the named biomes, not the full shared worlds.");
  const portals=grid(p);for(const b of G.biomes){const q=tile(portals,b.icon+" "+b.name,g.solved.includes(b.id)?"Completed · return anytime":b.desc);q.classList.add("portal-tile");q.append(button("Enter portal","gardenGo",b.id,"gold"));}
  break;}
 case "mycelial":{
  note(p,"Two fungal paths have become separated. Restore the connection, rather than removing the network.");
  actions(p,button("Observe network","gardenObserve"));if(g.observed.includes("mycelial"))note(p,"Evidence: a missing bridge separates the two living clusters. Connecting them preserves both.");
  actions(p,disabled(button("Reconnect paths","gardenMycelial","connect","gold"),g.solved.includes("mycelial")),disabled(button("Remove a cluster","gardenMycelial","remove"),g.solved.includes("mycelial")));
  if(g.solved.includes("mycelial"))note(p,"Healing trial complete. Soil restored; discovery recorded once.");back();break;}
 case "storm":{
  note(p,"A four-phase circulation model. Inhale moves +1, exhale −1, hold preserves the phase. This is an authored game rule.");
  p.append(el("div","Phase "+g.stormPhase,"storm-phase"));actions(p,button("Observe field","gardenObserve"));
  if(g.observed.includes("storm"))note(p,"Evidence: the stable target is phase 2. Reach it and choose Hold.");
  actions(p,...[["Inhale +1","inhale"],["Exhale −1","exhale"],["Hold","hold"]].map(([l,v])=>disabled(button(l,"gardenStorm",v),g.solved.includes("storm"))));
  if(g.solved.includes("storm"))note(p,"Circulation trial complete. Your currents were regulated, not maximized.");back();break;}
 case "ghostie":
  note(p,"This quiet grove is an optional fictional remembrance scene. You need not share any personal experience, enter text or complete it. It has no XP or currency reward.");
  if(!g.solved.includes("ghostie"))actions(p,button("Listen quietly","gardenMemorial","Listen quietly"),button("Leave a fictional token","gardenMemorial","Leave a fictional token"));
  else note(p,"Recorded choice: "+g.memorial+". You may stay or leave.");back();break;
 case "pyramid":
  note(p,"Three paths appear identical from the entrance. Observe their relationships before choosing. The future raid system is not implemented.");
  actions(p,button("Observe routes","gardenObserve"));if(g.observed.includes("pyramid"))note(p,"Evidence: the bridge connects both pillars. The other two paths end at disconnected stones.");
  actions(p,...[["Left path","left"],["Bridge","bridge"],["Right path","right"]].map(([l,v])=>disabled(button(l,"gardenPyramid",v),g.solved.includes("pyramid"))));
  if(g.solved.includes("pyramid"))note(p,"Geometry trial complete. The information you gathered made the path distinguishable.");back();break;
 }
}
