// LS-U022. Purely hypothetical equal-weight histories, not real disaster probabilities.
function audit(){let count=0;const eq=(a,b)=>{if(Math.abs(a-b)>1e-10*Math.max(1,Math.abs(b)))throw Error(`${a} != ${b}`);count++};const same=(a,b)=>{if(a!==b)throw Error(`${a} != ${b}`);count++};
const N=100;const loss=(e,rescue)=>e-rescue;const policy=(e,rescue)=>({earthFails:e,rescue,globalFails:loss(e,rescue),conditionalRescue:e?rescue/e:null});
const rows=[policy(10,0),policy(15,4),policy(15,6)];eq(rows[0].globalFails,10);eq(rows[1].globalFails,11);eq(rows[2].globalFails,9);eq(50*3.26156,163.078);
for(let e=0;e<=N;e++){for(let a=0;a<=e;a++){const p1=e/N;const s=e?a/e:0;const joint=(e-a)/N;eq(e? p1*(1-s):0,joint);same(joint<.1,e-a<10);}}
for(let n=0;n<=15;n++){same(loss(15,n)<10,n>5)}
return {count,scenarioCount:N,rows,breakEvenRescuedHistories:5,strictImprovementAtLeast:6,supernovaApproxLy:50*3.26156}}
console.log(JSON.stringify(audit(),null,2));
