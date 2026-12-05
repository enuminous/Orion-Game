import assert from "node:assert/strict";
import {dryMass,altar,tierOf,sanctuary,defenseBalance,appleOnce,gaiaVote,withinEnvelope,gateDecision,separatedRoles,effectiveConsensus} from "./aristotle-mechanics.mjs";
let checks=0;const ok=(x,msg)=>{assert.ok(x,msg);checks++};
ok(dryMass(100,9900,9800).kilograms===50,"watermelon");
ok(dryMass(100,9900,9600).kilograms===25,"harder tier");
ok(dryMass(100,9950,9900).kilograms===50,"half again");
ok(dryMass(10,5000,6000)===null&&dryMass(100,10000,9999)===null,"invalid drying");
for(let p=0;p<10000;p+=100)for(let q=0;q<=p;q+=100){
 const d=dryMass(100,p,q);ok(d.numerator*(10000-q)===d.denominator*100*(10000-p),"conserved solids");
}
ok(altar("Centre").exposedEach===.25&&altar("Centre").toolFraction===.5&&altar("Centre").sandFraction===.5,"center");
ok(altar("Work").toolFraction===1&&altar("Work").sandFraction===0&&altar("Display").sandFraction===1&&altar("Display").toolFraction===0,"modes");
ok(altar("invalid")===null,"invalid altar");
const triad={driver:true,passenger:true,filter:true};
let wins=0,n=0;
for(let t=1;t<=20;t++)for(let d=1;d<=6;d++)for(let r=1;r<=20;r++){
 const a=sanctuary({tierRoll:t,threatLevel:d,actionRoll:r,triad});
 const b=t>=18?6:t>=13?4:t>=6?2:0;
 const expected=r===20||r!==1&&r+b>=6+2*d;
 ok(a.ok&&a.win===expected&&!a.permanentLoss&&a.companionXPOnly,"all defense outcomes");
 if(a.win)wins++;n++;
}
ok(wins===1272&&n===2400&&defenseBalance().rate===.53,"exact 53% enumeration");
ok(!sanctuary({tierRoll:20,threatLevel:1,actionRoll:20,triad:{...triad,filter:false}}).ok,"triad mandatory");
ok(!sanctuary({tierRoll:0,threatLevel:1,actionRoll:20,triad}).ok,"invalid dice");
for(let w=0;w<=100;w++){
 let s=appleOnce({weight:w,used:false});
 for(let i=0;i<10;i++)s=appleOnce(s);
 ok(s.weight===w*w&&s.used,"one apple only");
}
ok(appleOnce({weight:1000000000,used:false})===null,"overflow blocked");
ok(gaiaVote([50,50,50],[52,49,70]).signal==="REWORK","one declining meter");
ok(gaiaVote([50,50,50],[50,50,50]).signal==="NO_DECLINE","no decline");
ok(gaiaVote([50],[50]).signal==="UNKNOWN","invalid health");
const r={action:"mock-valve",footprint:["U1"],blast:2,residue:0,time:10,usesSoFar:0};
const e={actions:["mock-valve"],domains:["U1"],maxBlast:3,maxResidue:0,expiry:100,maxUses:2};
const base={plight:true,attested:true,residueKnown:true,standingDomains:["U1"],authorized:false,envelope:e};
ok(withinEnvelope(e,r)&&gateDecision(base,r).verdict==="COMMIT","source reference valid envelope");
for(const x of [{action:"unknown"},{footprint:["U1","U2"]},{blast:4},{residue:1},{time:100},{usesSoFar:2}]){
 ok(!withinEnvelope(e,{...r,...x}),"envelope limitation");
 ok(gateDecision(base,{...r,...x}).verdict!=="COMMIT","no excess eligibility");
}
for(const p of [true,false,null])for(const a of [true,false,null])for(const k of [true,false,null])for(const st of [true,false])for(const auth of [true,false,null])for(const env of [e,null]){
 const g=gateDecision({plight:p,attested:a,residueKnown:k,standingDomains:st?["U1"]:[],authorized:auth,envelope:env},r);
 const expected=p===true&&a===true&&k===true&&st&&(auth===true||env!==null);
 ok((g.verdict==="COMMIT")===expected&&!g.executed,"bounded gate truth table");
}
ok(separatedRoles(["copilot","registry","checker","human"])&&!separatedRoles(["one","one","checker","human"]),"role labels separated");
ok(effectiveConsensus(5,0)===5&&effectiveConsensus(5,1)===1&&effectiveConsensus(5,2)===null,"consensus endpoints");
console.log(JSON.stringify({aristotleChecks:checks,failed:0,defense:{wins,trials:n}}));
