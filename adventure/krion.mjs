// Local game-balance conventions, not a physical model or canonical KRION equations.
export const operations=Object.freeze(["inhale","exhale","hold"]);
const level=(id,name,k,o,limit,work,stock=0,reserve=0,quality=96,extra={})=>Object.freeze({id,name,k,o,limit,work,stock,reserve,quality,minTurn:0,streak:1,surge:0,shocks:[],...extra});
export const trials=Object.freeze([
 level("first","First Breath",50,50,6,1,0,0,98,{description:"Gather one spark, shape it into a bridge, then regulate the currents."}),
 level("disturb","Crossing the Storm",70,30,8,1,0,1,96,{description:"Recover from a storm, make a bridge and retain one spare spark."}),
 level("sustain","Steady Signal",50,50,11,2,0,0,94,{minTurn:5,streak:2,shocks:[[2,8,-5],[4,-7,7]],description:"Power two relays and maintain balance for two consecutive turns after the pulses."}),
 level("surge","Purposeful Imbalance",50,50,10,1,0,0,94,{surge:65,description:"Raise Kronos to at least 65 to move a heavy gate, then build and rebalance."}),
 level("master","The KRION Keystone",35,65,12,2,0,1,97,{minTurn:4,shocks:[[4,8,-4]],description:"Create two keystones, keep a spark in reserve and restore balance."}),
 level("roots","Rootweave",64,36,10,2,1,0,96,{description:"Power two living-root connections after cultivating the garden."}),
 level("polygon","Polygon Relay",43,57,11,2,0,1,95,{minTurn:3,shocks:[[3,-5,9]],description:"Link two arena relays and keep reserve energy after the cross-current."}),
 level("forge","Starforge",60,42,13,3,0,1,96,{minTurn:5,shocks:[[2,7,-4],[5,-5,8]],description:"Shape three components and retain a spark to complete the dragon-line training."}),
 level("stellar","Stellar Incubation",72,28,12,2,0,1,97,{minTurn:5,streak:2,shocks:[[3,8,-7],[5,-6,5]],description:"Sustain the egg's fictional stellar chamber through two pulses. A balanced finish completes incubation."})
]);
export const trainingIds=Object.freeze(trials.slice(0,8).map(x=>x.id));
export const morphTrials=Object.freeze(Array.from({length:12},(_,i)=>level("morph"+i,["Iron","Gold","Copper","Silver"][Math.floor(i/3)]+" harmonic "+(i%3+1),[62,36,58,48][i%4],[38,64,42,54][i%4],12,2+i%2,i%3===0?1:0,i%3===1?1:0,94+i%3,{minTurn:4,streak:i%3===2?2:1,shocks:[[2,4+i%4,-4],[4,-3,4+i%3]],description:"Integrate twelve harmonic nodes by balancing work, reserve and regulation."})));
const map=new Map([...trials,...morphTrials].map(x=>[x.id,x]));
export const trial=id=>map.get(id);
const clamp=x=>Math.max(0,Math.min(100,x));
export const balance=r=>Math.max(0,100-Math.abs(r.k-50)-Math.abs(r.o-50));
export function start(id,target=null){const t=trial(id);return t?{id,target,k:t.k,o:t.o,stock:t.stock,built:0,turn:0,stable:0,peak:t.k,status:"playing",history:[]}:null}
export function advance(r,op){
 const t=trial(r?.id);
 if(!t||r.status!=="playing"||!operations.includes(op)||op==="exhale"&&r.stock===0)return null;
 const n={...r,turn:r.turn+1,history:[...r.history,op]};
 if(op==="inhale"){n.k=clamp(n.k+5);n.o=clamp(n.o-2);n.stock=Math.min(8,n.stock+1)}
 if(op==="exhale"){n.k=clamp(n.k-3);n.o=clamp(n.o+6);n.stock--;n.built++}
 if(op==="hold"){n.k=50+Math.trunc((n.k-50)/2);n.o=50+Math.trunc((n.o-50)/2)}
 for(const [turn,k,o] of t.shocks)if(turn===n.turn){n.k=clamp(n.k+k);n.o=clamp(n.o+o)}
 n.peak=Math.max(n.peak,n.k);
 n.stable=balance(n)>=t.quality?r.stable+1:0;
 if(n.turn>=t.minTurn&&n.built>=t.work&&n.stock>=t.reserve&&n.stable>=t.streak&&n.peak>=t.surge)n.status="won";
 else if(n.turn>=t.limit)n.status="lost";
 return n;
}
// Exact shortest path in the finite challenge state graph. Used for optional never-stuck hints.
export function solve(r){
 if(!r||r.status==="lost")return null;
 if(r.status==="won")return [];
 const q=[{r,path:[]}],seen=new Set();
 for(let i=0;i<q.length;i++){
  const {r:a,path}=q[i];
  const key=[a.turn,a.k,a.o,a.stock,a.built,a.stable,a.peak].join(",");
  if(seen.has(key))continue;seen.add(key);
  for(const op of operations){
   const b=advance(a,op);if(!b)continue;
   const p=[...path,op];if(b.status==="won")return p;
   if(b.status==="playing")q.push({r:b,path:p});
  }
 }
 return null;
}
