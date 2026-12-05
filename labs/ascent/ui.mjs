import {routes,questions,help,fresh,reduce,record} from "./model.mjs";
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
let state=fresh();
function send(type,value){state=reduce(state,{type,value});render()}
function button(label,fn,cls="secondary"){const b=el("button",label,cls);b.type="button";b.onclick=fn;return b}
function field(label,value){const l=el("label",label),i=el("input");i.type="number";i.min="0";i.max="4096";i.step="1";i.required=true;i.value=value??"";l.append(i);return [l,i]}
function integer(i){return i.value.trim()===""?NaN:Number(i.value)}
function render(){
 const rs=$("routes");rs.replaceChildren();
 for(const [id,r] of Object.entries(routes)){const b=button(r.name,()=>send("route",id),state.route===id?"selected":"secondary");b.setAttribute("aria-pressed",String(state.route===id));rs.append(b)}
 $("route-description").textContent=routes[state.route].instruction;
 const a=$("activity");a.replaceChildren();
 if(state.stage==="practice"){
  a.append(el("span","SKILL 01 · PRACTICE","overline"),el("h2","Build the possibilities"));
  state.options.forEach((v,j)=>{
   const labels=state.route==="quest"?["Colors","Shapes","Materials"]:state.route==="hands"?["First collection","Second collection","Third collection"]:["First group","Second group","Third group"];const l=el("label",labels[j]);const select=el("select");
   for(let n=1;n<=6;n++){const o=el("option",String(n));o.value=String(n);o.selected=n===v;select.append(o)}
   select.onchange=()=>{const copy=[...state.options];copy[j]=Number(select.value);send("options",copy)};
   l.append(select);a.append(l);
   const g=el("div",undefined,"group");for(let n=1;n<=v;n++)g.append(el("span",String(n),"token"));a.append(g);
  });
  const [l,i]=field("How many arrangements?");a.append(l,button("Check practice answer",()=>send("practice",integer(i)),""));
  const h=el("p",help[state.helpLevel],"notice");a.append(h,button("More help",()=>send("help")));
  const b=button("Begin common assessment",()=>send("begin"),"");b.disabled=!state.practicePassed;a.append(b);
 }else if(state.stage==="assessment"){
  a.append(el("span","SKILL 01 · COMMON ASSESSMENT","overline"),el("h2","Apply the idea"),el("p","Count independent arrangements for each new example. There is no automated answer entry or assistance in this stage; you can return to practice at any time.","muted"));
  const form=el("form",undefined,"questions"),inputs=[];
  questions.forEach((q,j)=>{const [l,i]=field("Example "+(j+1)+": "+q.options.join(" × ")+" choices");inputs.push(i);form.append(l)});
  const submit=el("button","Check all answers");submit.type="submit";form.append(submit);form.onsubmit=e=>{e.preventDefault();send("submit",inputs.map(integer))};a.append(form,button("Return to practice",()=>send("practiceAgain")));
 }else{
  const r=state.assessment;a.append(el("span","SKILL 01 · REVIEW","overline"),el("h2",r.score+" / "+r.total+" answers match"));
  r.correct.forEach((ok,j)=>a.append(el("p","Example "+(j+1)+": "+(ok?"Matches":"Does not match"))));
  a.append(el("p","Self-check only. Independent assessment and human execution are unverified.","notice"),button("Return to practice",()=>send("practiceAgain")));
 }
 $("progress").replaceChildren(el("p","Practice: "+(state.practicePassed?"example matched":"not yet matched")),el("p","Assessment: "+(state.assessment?state.assessment.score+"/"+state.assessment.total:"not completed")),el("p","Routes visited: "+state.routesVisited.map(id=>routes[id].name).join(", ")),el("p","Assistance: "+state.helpLevel+" / 4"),el("p","Credential: not issued","notice"));
 $("status").textContent=state.notice;
}
$("reset").onclick=()=>send("reset");
$("export").onclick=()=>{const blob=new Blob([JSON.stringify(record(state),null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="ascent-001-synthetic-record.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$("panic").onclick=()=>$("pause").showModal();$("resume").onclick=()=>$("pause").close();render();
