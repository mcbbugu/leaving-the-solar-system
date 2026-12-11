"use strict";
const S=require("../media/labs/speed-cost.js");
console.log(JSON.stringify({default:S.compute(),relativity:[.001,.01,.1,.9,.0424].map(x=>S.relativity(x)),assertions:S.checks()},null,2));
