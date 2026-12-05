import assert from "node:assert/strict";
// Exercise the real UI callbacks in a deliberately minimal DOM fixture; not visual browser QA.
class N {
 constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.textContent="";this.value="";this.disabled=false;this.style={};this.dataset={};this.classList={add(){},toggle(){}};this.id="";}
 append(...a){this.children.push(...a);}
 prepend(...a){this.children.unshift(...a);}
 replaceChildren(...a){this.children=[...a];}
 get firstChild(){return this.children[0];}
 setAttribute(k,v){this.attributes[k]=String(v);}
 focus(){}
}
const ids=["title","subtitle","hud","path","status","view","pause","export","import","reset","storage-note"];
const roots=Object.fromEntries(ids.map(id=>{const e=new N("root");e.id=id;return [id,e]}));
const all=n=>n instanceof N?[n,...n.children.flatMap(all)]:[];
globalThis.document={createElement:t=>new N(t),createElementNS:(_,t)=>new N(t),getElementById:id=>roots[id]??Object.values(roots).flatMap(all).find(e=>e.id===id)};
let saved=null;globalThis.localStorage={getItem:()=>saved,setItem:(k,v)=>{saved=v}};
await import("./platform/platform-ui.mjs");
let checks=0;
const check=(x,m)=>{assert.ok(x,m);checks++};
const find=(root,label)=>all(roots[root]).find(n=>n.tagName==="button"&&n.textContent===label);
function click(root,label){const b=find(root,label);check(b&&!b.disabled,"click "+label);b.onclick();}
function text(root,needle){return all(roots[root]).some(n=>n.textContent.includes(needle));}
check(find("path","Playground").disabled,"initial route locked");
click("view","Enter Singularity");click("view","Universal Stone");
check(text("view","One hub"),"Stone view");click("view","1 · 0");click("view","Fire");
check(text("view","pending 1"),"orb training through UI");
click("view","UIAR");click("view","Use Universal Stone");click("view","Glasses");click("view","Simulated safe location: no");click("view","Deep rendering: off");
check(text("view","One underlying geometry"),"UIAR rendering view");
click("view","Filter");click("view","Observe configuration");check(text("view","1/64 configurations"),"filter");
click("view","Guide");check(text("view","Searchable, source-tagged"),"Guide");
click("view","KRION practice");check(text("view","KRION tutorial room"),"shared practice view");
click("path","Elder's Garden");check(text("view","GaiaNet sanctuary"),"garden map and station");
click("view","Visit garden beds");click("view","Plant seed");click("view","Water");click("view","Tend / hold");click("view","Harvest");
check(text("view","1 harvests"),"garden actions");
click("path","Playground");click("view","Driver");click("view","Passenger");click("view","Filter");click("view","Resolve next encounter");
check(text("view","Tier "),"defense result");
click("view","Build workshop");check(text("view","Educational kit quest"),"actual educational quest");
click("view","Polygon Arena");check(text("view","Cumulative Zoo morph chain"),"arena");
click("path","The Ascent");check(text("view","Three learning roads"),"classroom integrated");
click("view","KRION Action Forge");check(text("view","At least three gold locks"),"forge gate");
click("path","Orion Chronicles");check(text("view","Modular Altar"),"Port Sable");
click("view","Survey materials");click("view","Work");click("view","Craft frame · 2 raw");click("view","Craft lens · 1 raw");click("view","Centre");click("view","Assemble frame and lens");
check(text("view","Architect/crafter training earned"),"actual craft");
click("view","Poly sanctuary");for(const label of ["Observe","Nurture","Teach","Listen"])click("view",label);
check(text("view","Portal box-1"),"automatic pod door");
click("view","Sky Wheel");click("view","Build solar-system · 2 raw");check(text("view","No attached star"),"training gate no dragon");
click("view","Enter box-2 · solar-system");click("view","Attach star · 1 raw");check(text("view","LANDLOCKED"),"unclaimed system locked");check(find("view","Travel off planet").disabled,"ordinary travel disabled");
click("path","ORION's Gate");click("view","Observe evidence");click("view","Additional evidence");check(text("view","2/13"),"Gate UI answers");
roots.pause.onclick();check(text("view","Paused"),"pause");roots.pause.onclick();click("path","Escape pod · home");
const q=JSON.parse(saved);check(q.version===1&&q.events.length>40,"persistent journal saved");
console.log(JSON.stringify({platformUIChecks:checks,failed:0}));
