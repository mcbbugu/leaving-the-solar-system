const M=require("../media/labs/beam-range.js");
console.log(JSON.stringify({default:M.compute(),atOne:M.compute({ratio:1}),far:M.compute({ratio:100}),photon:M.photon(300000,1000),checks:M.checks()},null,2));
