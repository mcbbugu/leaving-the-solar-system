"use strict";
const fs=require("node:fs"),path=require("node:path"),M=require("./models.js");
require("./speed-cost.js").install(M);
require("./propulsion-budget.js").install(M);
require("./beam-range.js").install(M);
require("./medium-exposure.js").install(M);
const dir=path.resolve(__dirname,"../figures");fs.mkdirSync(dir,{recursive:true});
for(const l of M.labs)fs.writeFileSync(path.join(dir,l.id+".svg"),M.render(l.id).figure+"\n");
for(const [id,svg] of Object.entries(M.extra()))fs.writeFileSync(path.join(dir,id+".svg"),svg+"\n");
