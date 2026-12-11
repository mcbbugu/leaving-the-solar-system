"use strict";

const assert = require("node:assert/strict");

function externalMass(D, F, m, q, T) {
  const usableSubstitution = Math.min(D, q);
  return { direct: D * T, local: F + (D - usableSubstitution + m) * T };
}

for (const [q, T, direct, local] of [
  [15, 19, 380, 390], [15, 20, 400, 400], [15, 21, 420, 410],
  [8, 66, 1320, 1322], [8, 67, 1340, 1339],
  [4, 120, 2400, 2720], [5, 120, 2400, 2600], [40, 20, 400, 300]
]) {
  assert.deepEqual(externalMass(20, 200, 5, q, T), { direct, local });
}
for (let q = 0; q <= 30; q++) {
  for (let T = 0; T <= 120; T++) {
    const { direct, local } = externalMass(20, 200, 5, q, T);
    assert.equal(Math.sign(direct - local), Math.sign((Math.min(20, q) - 5) * T - 200));
  }
}
