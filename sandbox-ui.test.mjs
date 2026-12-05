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
const ordinary=()=>document.getElementById("translation-ordinary").textContent;
const safety=()=>document.getElementById("translation-safety").textContent;
assert.ok(ordinary().includes("Welcome"));
click(document.getElementById("translation-pod"));assert.ok(ordinary().includes("◇◇◇"));
assert.ok(safety().includes("pause or leave"));
click(document.getElementById("translation-skill"));assert.ok(ordinary().includes("Welcome"));
assert.ok(safety().includes("pause or leave"));assert.equal(progress(),1);

click(find("Continue"));click(find("Continue"));click(find("Continue"));
assert.equal(progress(),4);assert.ok([0,1,2,3].every(i=>!tab(i).disabled));
for(const [i,heading] of [[0,"Watch"],[1,"Earpiece"],[2,"Glasses or lenses"],[3,"Poly pod"]]){
 click(tab(i));assert.ok(showing(heading));assert.equal(progress(),4);assert.equal(tab(i).attributes["aria-pressed"],"true");assert.ok(find("Open Orion's Guide to the Galaxy"));
}
click(find("Continue to Guide"));assert.equal(JSON.parse(saved).page,"guide");
console.log("UIAR tab DOM callback checks passed");


import {solve} from "./krion-practice.mjs";
const state=()=>JSON.parse(saved);
click(find("Finish Guide orientation"));click(find("Enter tutorial room"));
assert.ok(showing("KRION tutorial room"));assert.equal(state().practice.attempt.id,"light");
assert.ok(document.getElementById("kr-purpose").disabled);
click(document.getElementById("kr-inhale"));assert.equal(state().practice.attempt.spark,1);
click(document.getElementById("kr-exhale"));assert.equal(state().practice.attempt.o,58);
assert.equal(document.getElementById("kr-purpose").disabled,false);
click(document.getElementById("kr-purpose"));assert.equal(state().practice.attempt.phase,1);
click(document.getElementById("kr-purpose"));assert.equal(state().practice.attempt.status,"won");
assert.deepEqual(state().practice.completed,["first"]);
click(document.getElementById("kr-next"));assert.equal(state().practice.attempt.id,"storm");
click(document.getElementById("kr-show"));
assert.ok(all(roots.view).some(n=>n.className==="kr-hint"));
for(const id of ["storm","relay"]){
 assert.equal(state().practice.attempt.id,id);
 for(const op of solve(state().practice.attempt))click(document.getElementById(op==="act"||op==="meditate"?"kr-purpose":"kr-"+op));
 if(id==="storm")click(document.getElementById("kr-next"));
}
click(document.getElementById("kr-choose-flow"));assert.equal(state().practice.attempt.id,"flow");
for(const op of solve(state().practice.attempt))click(document.getElementById(op==="act"||op==="meditate"?"kr-purpose":"kr-"+op));
click(document.getElementById("kr-next"));assert.equal(state().practice.attempt.id,"crossing");
for(const op of solve(state().practice.attempt))click(document.getElementById(op==="act"||op==="meditate"?"kr-purpose":"kr-"+op));
assert.equal(state().practice.completed.length,5);assert.equal(state().page,"tutorial");
click(document.getElementById("kr-ladder"));click(document.getElementById("kr-select-light"));
for(let i=0;i<7;i++)click(document.getElementById("kr-hold"));
assert.equal(state().practice.attempt.status,"retry");assert.equal(state().practice.completed.length,5);
assert.equal(state().practice.assistance.light,1);assert.equal(state().practice.failedTries.light,1);
click(document.getElementById("kr-show"));assert.equal(state().practice.assistance.light,4);
assert.ok(all(roots.view).some(n=>n.className==="kr-hint"));

click(document.getElementById("kr-retry"));assert.equal(state().practice.attempt.turn,0);assert.equal(state().practice.assistance.light,4);
click(document.getElementById("kr-return"));assert.equal(state().page,"singularity");assert.equal(state().practice.completed.length,5);
console.log("KRION full practice flow, purpose selection, retry and retention DOM checks passed");
