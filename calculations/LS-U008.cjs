const M=require("../media/labs/medium-exposure.js");
console.log(JSON.stringify({default:M.compute(),speeds:[.01,.1,.2,.5].map(beta=>M.compute({beta})),grain100:M.compute({diameter:100}),checks:M.checks()},null,2));
