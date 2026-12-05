// ASCENT-001: isolated illustrative adult developer lab. No credentials, no player progression.
export const routes = Object.freeze({
 lesson: {name:"Ascent lesson", instruction:"Use the controls to choose how many independent options each of three slots has. Count all possible arrangements."},
 quest: {name:"Simulated educational quest", instruction:"Imagine assembling a kit: choose the number of colors, shapes and materials. Count the distinct kits. This is not a game-world quest or quest completion."},
 hands: {name:"Real-world hands-on alternative", instruction:"Use ordinary objects or slips of paper to model three independent groups of choices. Count the arrangements, then enter your answer here. Your offline work is not independently verified."}
});
export const questions = Object.freeze([
 Object.freeze({options:Object.freeze([2,3,4]), answer:24}),
 Object.freeze({options:Object.freeze([4,4,2]), answer:32}),
 Object.freeze({options:Object.freeze([2,2,2,2]), answer:16})
]);
export const help = Object.freeze([
 "Task: count all distinct arrangements when each choice is independent.",
 "Nudge: count the possibilities for one slot at a time.",
 "Worked example: two colors and three shapes give 2 × 3 = 6 arrangements.",
 "First step: multiply the sizes of the first two groups, then include the remaining group.",
 "Walkthrough: for an example with 2, 5 and 3 choices, multiply 2 × 5 = 10, then 10 × 3 = 30. Try your own practice problem."
]);
export function count(options) {
 if (!Array.isArray(options) || !options.length || options.some(v=>!Number.isInteger(v)||v<1||v>8)) throw new TypeError("Use positive integer options from 1 to 8.");
 return options.reduce((p,v)=>p*v,1);
}
export function fresh() {
 return {route:"lesson",options:[3,4,2],stage:"practice",helpLevel:0,practicePassed:false,practiceChecks:0,routesVisited:["lesson"],assessment:null,notice:"Choose any learning route."};
}
export function reduce(old,event) {
 const s={...old,options:[...old.options],routesVisited:[...old.routesVisited]};
 const message=t=>({...s,notice:t});
 if(event?.type==="reset")return fresh();
 if(event?.type==="route"&&Object.hasOwn(routes,event.value)){
  s.route=event.value;
  if(!s.routesVisited.includes(s.route))s.routesVisited.push(s.route);
  return message("Route changed. Learning progress is retained; assessment is identical.");
 }
 if(event?.type==="help"&&s.stage==="practice"){s.helpLevel=Math.min(help.length-1,s.helpLevel+1);return message("Practice assistance is available without penalty.");}
 if(event?.type==="options"&&s.stage==="practice"){
  try{if(event.value.length!==3)throw Error();count(event.value)}catch{return message("Choose three valid group sizes.")}
  s.options=[...event.value];return message("Practice example changed. Try counting its arrangements.");
 }
 if(event?.type==="practice"&&s.stage==="practice"){
  s.practiceChecks++;
  if(Number.isInteger(event.value)&&event.value===count(s.options)){s.practicePassed=true;return message("Practice answer matches. The common assessment is available.");}
  return message("Not yet. Change your approach or request help.");
 }
 if(event?.type==="begin"&&s.practicePassed&&s.stage==="practice"){s.stage="assessment";return message("Common assessment. Enter all three answers yourself. No in-assessment hints or auto-fill.");}
 if(event?.type==="practiceAgain"&&s.stage!=="practice"){s.stage="practice";s.assessment=null;return message("Returned to practice. A new assessment attempt will be required.");}
 if(event?.type==="submit"&&s.stage==="assessment"){
  if(!Array.isArray(event.value)||event.value.length!==questions.length||event.value.some(x=>!Number.isInteger(x)||x<0||x>4096))return message("Enter a whole-number answer for every question.");
  const answers=[...event.value], correct=answers.map((x,i)=>x===questions[i].answer);
  s.assessment={answers,correct,score:correct.filter(Boolean).length,total:questions.length};
  s.stage="review";
  return message(s.assessment.score===questions.length?"All sample answers match. No credential or authority granted.":"Some answers do not match. Return to practice and try again.");
 }
 return message("This action is not available at this stage.");
}
export function record(s) {
 return {schema:"ASCENT-001-local-v1",scope:"synthetic adult developer lab",routesVisited:[...s.routesVisited],route:s.route,practiceChecks:s.practiceChecks,practicePassed:s.practicePassed,assistanceLevel:s.helpLevel,assessment:s.assessment?structuredClone(s.assessment):null,humanExecution:"UNVERIFIED",independentAssessment:"NOT_PERFORMED",credential:"NOT_ISSUED",authority:"NONE",gameProgression:"UNCHANGED"};
}
