const M=require("../media/labs/ecosystem-recovery.js");
console.log(JSON.stringify({default:M.compute(),smallShock:M.compute({shock:5}),rescue:M.rescue(),checks:M.checks()},null,2));
