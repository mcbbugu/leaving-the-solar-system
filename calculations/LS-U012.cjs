const M=require("../media/labs/carbon-loop.js");
console.log(JSON.stringify({default:M.compute(),balance:M.compute({r:1/3}),examples:[0,1/3,1].map(r=>M.compute({r})),fullFood:M.compute({f:1,r:.8}),checks:M.checks()},null,2));
