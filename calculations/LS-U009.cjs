const M=require("../media/labs/shield-geometry.js");
const d=M.compute();console.log(JSON.stringify({default:d,table:[2,5,d.optLength,40,80].map(length=>M.compute({length})),stage:{retained100:M.stageMass(Math.E,Math.E,100,0),lost100:M.stageMass(Math.E,Math.E,0,100)},checks:M.checks()},null,2));
