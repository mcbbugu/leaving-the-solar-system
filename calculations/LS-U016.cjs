"use strict";
const L=require("../media/labs/skill-continuity.js");
console.log("PASS",L.checks(),"assertions");
for(const raw of [{},{layout:1},{weeks:6}])console.log(JSON.stringify(L.compute(raw)));
