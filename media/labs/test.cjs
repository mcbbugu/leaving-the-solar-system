"use strict";
const M=require("./models.js");
const S=require("./speed-cost.js");S.install(M);
const P=require("./propulsion-budget.js");P.install(M);
const B=require("./beam-range.js");B.install(M);
const I=require("./medium-exposure.js");I.install(M);
const H=require("./shield-geometry.js");H.install(M);
const RC=require("./repair-continuity.js");RC.install(M);
const FR=require("./factory-restart.js");FR.install(M);
const CL=require("./carbon-loop.js");CL.install(M);
const SD=require("./scout-decision.js");SD.install(M);console.log("PASS: "+SD.checks()+" scout-specific checks");
const SC=require("./skill-continuity.js");SC.install(M);console.log("PASS: "+SC.checks()+" skill-specific checks");
const DM=require("./population-momentum.js");DM.install(M);console.log("PASS: "+DM.checks()+" demography-specific checks");
const G=require("./genetic-continuity.js");G.install(M);console.log("PASS: "+G.checks()+" genetics-specific checks");
const ER=require("./ecosystem-recovery.js");ER.install(M);console.log("PASS: "+ER.checks()+" recovery-specific checks");console.log("PASS: "+CL.checks()+" carbon-specific checks");console.log("PASS: "+FR.checks()+" factory-specific checks");console.log("PASS: "+RC.checks()+" repair-specific checks");console.log("PASS: "+H.checks()+" shield-specific checks");console.log("PASS: "+I.checks()+" medium-specific checks");console.log("PASS: "+B.checks()+" beam-specific checks");console.log("PASS: "+P.checks()+" propulsion-specific checks");console.log("PASS: "+S.checks()+" speed-specific checks");
function runChecks(M){
 let count=0;const ok=(c,msg)=>{if(!c)throw Error(msg);count++};const near=(a,b,t,msg)=>ok(Math.abs(a-b)<=t,msg);
 near(M.compute("travel").speed,17,1e-9,"travel speed");
 near(M.compute("travel").starYears,74771.77,.02,"travel");
 near(M.compute("water").net,292.2,1e-8,"water");
 near(M.compute("water",{rate:100}).net,0,1e-9,"ideal recovery");
 ok(M.compute("inventory",{arrival:2}).continuous,"timely");
 ok(!M.compute("inventory",{arrival:4}).continuous,"late");near(M.compute("inventory").minimum,-1.5,1e-9,"ledger");
 near(M.compute("signal").round,8.48,1e-8,"signal");near(M.compute("signal").cargo,46.64,1e-8,"cargo");
 const s=M.compute("sunlight");near(s.direct,6.38983568,1e-6,"direct");near(s.storage,40.83,1e-8,"storage");near(s.net,-65.2498124,1e-6,"energy");
 ok(M.compute("sunlight",{area:10,load:10}).storage===null,"initial supply");
 near(M.compute("rtg").end,500.3952,1e-4,"rtg");near(M.compute("rtg").total,667.3040648,1e-6,"rtg cumulative");
 near(M.compute("radiator").area,241.91385103,1e-6,"radiator");
 near(M.compute("carnot").area,1.43356356,1e-6,"carnot");near(M.compute("carnot").area,M.compute("carnot").opt,1e-9,"optimum");
 ok(M.compute("carnot",{ratio:.5}).area>M.compute("carnot").opt,"carnot comparison");
 for(const lab of M.labs){
  const variants=[M.defaults(lab.id),Object.fromEntries(lab.controls.map(c=>[c.key,c.min])),Object.fromEntries(lab.controls.map(c=>[c.key,c.max])),Object.fromEntries(lab.controls.map(c=>[c.key,NaN]))];
  for(const c of lab.controls)for(const v of [c.min,c.max])variants.push({...M.defaults(lab.id),[c.key]:v});
  for(const v of variants){const r=M.render(lab.id,v);ok(!/NaN|Infinity|undefined/.test(r.figure),"nonfinite SVG "+lab.id);ok(r.metrics.every(x=>!/NaN|Infinity|undefined/.test(x[1])),"nonfinite metrics "+lab.id);ok(r.figure.startsWith("<svg")&&r.figure.endsWith("</svg>"),"SVG "+lab.id)}
 }
 return count;
}
console.log("PASS: "+runChecks(M)+" checks");
