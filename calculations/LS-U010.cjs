const M=require("../media/labs/repair-continuity.js");
console.log(JSON.stringify({default:M.compute(),horizons:[10,50,100,200].map(years=>M.compute({years})),checks:M.checks()},null,2));
