"use strict";
const L=require("../media/labs/genetic-continuity.js");
console.log("PASS",L.checks(),"checks");
for(const n of [50,100,500,1000])console.log(n,L.retention(n,100));
console.log("constant",L.compute().constant,"with bottleneck",L.compute().withBottleneck);
