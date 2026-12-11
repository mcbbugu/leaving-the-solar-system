// LS-U004: approximate RTG extrapolation and ideal heat-rejection models, not engineering sizing.
const Y=8766,H=88,P=1000,T=100,p0=110,m=45,sigma=5.670374419e-8,e=.9;
const f=2**(-T/H),lam=Math.log(2)/H,unitMWh=p0*Y*(1-f)/lam/1e6;
const area=(w,t)=>w/(e*sigma*t**4),eng=(hot,cold)=>({cold,eta:1-cold/hot,waste_W:P*cold/(hot-cold),area:area(P*cold/(hot-cold),cold)});
const result={demand_MWh:P*Y*T/1e6,f,unit_end_W:p0*f,initial_ratio:P/p0,end_ratio:P/(p0*f),mass_scale_kg:P/(p0*f)*m,unit_energy_MWh:unitMWh,ten_energy_MWh:10*unitMWh,ideal_storage_ratio:P*Y*T/1e6/unitMWh,radiator300:area(1000,300),radiator400:area(1000,400),area100kW:area(100000,300),area30pct_all_heat:area(P/.3,300),engines:[300,450,540].map(c=>eng(600,c))};
if(Math.abs(result.end_ratio-20)>.1||!(result.ten_energy_MWh<result.demand_MWh)||result.engines[1].area>=Math.min(result.engines[0].area,result.engines[2].area))throw Error("checks");
for(let c=1;c<600;c++)if(eng(600,c).area<eng(600,450).area-1e-10)throw Error("minimum");
console.log(JSON.stringify(result,null,2));
