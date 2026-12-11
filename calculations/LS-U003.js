// LS-U003: fixed-area, fixed efficiency, constant radial speed, zero initial usable stored energy.
// SI units: AU in m, velocity m/s, power W, energy J. Output energy in MWh.
// Idealized model, not an ephemeris or spacecraft design. Run with Node.js.
const AU=149597870700,v=50000,Y=31557600,P=1000,eta=.3,S=1361,A=100,K=S*eta*A;
const travel=r=>(r-1)*AU/v;
const E=r=>K*AU/v*(1-1/r)/3.6e9;
const res={P1_W:K,direct_AU:Math.sqrt(K/P),storage_AU:K/P,direct_year:travel(Math.sqrt(K/P))/Y,storage_year:travel(K/P)/Y,E_infinite_MWh:K*AU/v/3.6e9,at120:{year:travel(120)/Y,harvest_MWh:E(120),demand_MWh:P*travel(120)/3.6e9,deficit_MWh:P*travel(120)/3.6e9-E(120),instant_W:K/120**2,instant_area_m2:P*120**2/(S*eta),ideal_storage_area_m2:P*120/(S*eta)},max_storage_MWh:E(Math.sqrt(K/P))-P*travel(Math.sqrt(K/P))/3.6e9};
if(Math.abs(E(K/P)-P*travel(K/P)/3.6e9)>1e-9)throw Error("balance");
if(Math.abs(K/5.2**2-1509.9852071)>0.1||Math.abs(K/30**2-45.3666667)>1e-6)throw Error("power");
if(Math.abs(E(10)/res.E_infinite_MWh-.9)>1e-12||Math.abs(E(100)/res.E_infinite_MWh-.99)>1e-12)throw Error("integral");
for(let x=1;x<K/P;x+=.01)if(E(x)-P*travel(x)/3.6e9 < -1e-10)throw Error("prefix condition");
if(!(E(120)-P*travel(120)/3.6e9<0))throw Error("expected deficit");
console.log(JSON.stringify(res,null,2));
