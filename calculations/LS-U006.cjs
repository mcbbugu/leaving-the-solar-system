const M=require("../media/labs/propulsion-budget.js");
console.log(JSON.stringify({default:M.compute(),best:M.compute({u:M.minimum(),years:200}),rows:[30,100,300,600].map(u=>({u,accelerationOnly:Math.exp(300/u),...M.compute({u})})),checks:M.checks()},null,2));
