import assert from "node:assert/strict";
// Small DOM fixture; this tests the UI's actual callbacks, not browser layout.
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.textContent="";this.disabled=false;this.style={};this.value="";this.id="";}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=[...nodes]}
 setAttribute(k,v){this.attributes[k]=String(v)}
 focus(){focused=this.id}
}
const roots=Object.fromEntries(["view","route","notice","home","brand","panic","panicStep","pauseDialog","resume","stay","leave"].map(id=>{const e=new Node("root");e.id=id;return [id,e]}));
function all(n){return n instanceof Node?[n,...n.children.flatMap(all)]:[]}
let focused="";
globalThis.document={createElement:t=>new Node(t),createTextNode:t=>String(t),getElementById:id=>roots[id]??Object.values(roots).flatMap(all).find(e=>e.id===id)};
let saved=null;
globalThis.localStorage={getItem:()=>saved,setItem:(k,v)=>{saved=v}};
await import("./sandbox-ui.mjs");
const find=label=>all(roots.view).find(n=>n.tagName==="button"&&n.textContent===label);
const click=(b)=>{assert.ok(b&&!b.disabled,"button available");b.onclick({preventDefault(){}})};
const tab=i=>document.getElementById("device-tab-"+i);
const progress=()=>JSON.parse(saved).uiar;
const showing=heading=>all(roots.view).some(n=>n.tagName==="h2"&&n.textContent===heading);
click(find("Open Singularity Room"));
assert.equal(progress(),0);assert.equal(tab(0).disabled,false);assert.equal(tab(1).disabled,true);
click(find("Continue"));
assert.equal(progress(),1);assert.equal(tab(0).disabled,false);assert.equal(tab(2).disabled,true);
const stored=saved;
click(tab(0));assert.equal(focused,"device-tab-0");assert.equal(tab(0).attributes["aria-pressed"],"true");assert.ok(showing("Watch"));assert.equal(saved,stored);
click(find("Return to current introduction"));assert.ok(showing("Earpiece"));assert.equal(progress(),1);
click(find("Continue"));click(find("Continue"));click(find("Continue"));
assert.equal(progress(),4);assert.ok([0,1,2,3].every(i=>!tab(i).disabled));
for(const [i,heading] of [[0,"Watch"],[1,"Earpiece"],[2,"Glasses or lenses"],[3,"Poly pod"]]){
 click(tab(i));assert.ok(showing(heading));assert.equal(progress(),4);assert.equal(tab(i).attributes["aria-pressed"],"true");assert.ok(find("Open Orion's Guide to the Galaxy"));
}
click(find("Continue to Guide"));assert.equal(JSON.parse(saved).page,"guide");
console.log("UIAR tab DOM callback checks passed");
