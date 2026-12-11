"use strict";
const L=require("../media/labs/scout-decision.js");console.log("PASS",L.checks(),"assertions");for(const raw of [{},{lag:2.2},{lag:6.4},{lag:25.5,decision:0}])console.log(JSON.stringify(L.compute(raw)));
