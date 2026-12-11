const M=require("../media/labs/factory-restart.js");
console.log(JSON.stringify({default:M.compute(),allSpareCases:[0,1].flatMap(sa=>[0,1].map(sb=>M.compute({a:0,b:0,sa,sb,deadline:3}))),mass:{exclusive:M.pool(50,.8,[[100,0],[0,100]]),joint:M.pool(50,.8,[[100,0],[0,100],[100,100]]),known:M.pool(50,.8,[[100,0]])},checks:M.checks()},null,2));
