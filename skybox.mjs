function makeSkybox(){
 const p=(1+Math.sqrt(5))/2, q=1/p, V=[];
 for(let i=0;i<4;i++)for(const sign of [-1,1])V.push(Array.from({length:4},(_,j)=>j===i?sign:0));
 for(let mask=0;mask<16;mask++)V.push(Array.from({length:4},(_,i)=>(mask&(1<<i)?1:-1)/2));
 function perm(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));}
 for(const order of perm([0,1,2,3])){
  let inv=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(order[i]>order[j])inv++;
  if(inv%2)continue;
  for(let mask=0;mask<8;mask++){const w=[0,0.5*(mask&1?1:-1),p/2*(mask&2?1:-1),q/2*(mask&4?1:-1)];V.push(order.map(i=>w[i]));}
 }
 const adj=V.map(()=>[]);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const d=V[i].reduce((a,x,k)=>a+(x-V[j][k])**2,0);if(Math.abs(d-q*q)<1e-8){adj[i].push(j);adj[j].push(i);}}
 const distance=(start,goal)=>{const seen=new Set([start]),Q=[[start,0]];for(let i=0;i<Q.length;i++){const [v,d]=Q[i];if(v===goal)return d;for(const w of adj[v])if(!seen.has(w)){seen.add(w);Q.push([w,d+1]);}}return Infinity;};
 const target=V.map((_,i)=>i).sort((a,b)=>distance(0,b)-distance(0,a)||a-b)[0];
 const hint=(v)=>adj[v].slice().sort((a,b)=>distance(a,target)-distance(b,target)||a-b)[0];
 return {vertices:V,adj,distance,target,hint};
}
export const SKY = makeSkybox();
