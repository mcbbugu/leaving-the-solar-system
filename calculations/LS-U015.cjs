"use strict";
const L=require("../media/labs/population-momentum.js");
console.log("PASS",L.checks(),"checks");
const d=L.compute();console.table(d.points.map(p=>({year:p.year,C:p.v[0],A:p.v[1],B:p.v[2],D:p.v[3],total:p.n})));console.log("limit",d.equilibrium,"peak",d.peak.n,"first",d.first);
