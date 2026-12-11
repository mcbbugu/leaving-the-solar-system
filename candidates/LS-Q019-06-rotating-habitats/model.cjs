// LS-Q019-06-RH ideal thin-ring and apparent-gravity constraints; not a design.
function audit(){const g=9.81,H=1.8,gradientLimit=.01,rpmLimit=2,s=50000,omegaMax=rpmLimit*2*Math.PI/60;const rMinSpin=g/omegaMax**2,rMinGrad=H/gradientLimit,rMin=Math.max(rMinSpin,rMinGrad),rMax=s/g;
const calc=r=>({radiusM:r,rpm:60/(2*Math.PI)*Math.sqrt(g/r),headFootDifferencePercent:100*H/r,ringToPayloadMassRatio:s>g*r?g*r/(s-g*r):null});
const rows=[56,224,1000,4000].map(calc);let count=0;const near=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(a),Math.abs(b)))throw Error(`${a} != ${b}`);count++};const assert=x=>{if(!x)throw Error("constraint failed");count++};
near(calc(rMinSpin).rpm,rpmLimit);near(calc(rMinGrad).headFootDifferencePercent,gradientLimit*100);near(g*rMax,s);assert(rMin<rMax);assert(rows[0].rpm>2&&rows[0].headFootDifferencePercent>1);assert(rows.slice(1).every(x=>x.rpm<=2&&x.headFootDifferencePercent<=1));assert(calc(rMax*1.01).ringToPayloadMassRatio===null);
for(const radius of [56,180,224,500,1000,2000,4000,5000]){const a=calc(radius);near((a.rpm*2*Math.PI/60)**2*radius,g);for(const rho of [1000,4000,8000])for(const mu of [.1,10,1000]){const sigmaAllow=s*rho,A=mu*g*radius/(sigmaAllow-rho*g*radius);near((rho+mu/A)*g*radius,sigmaAllow);near(rho*A/mu,a.ringToPayloadMassRatio)}}
return {count,parameters:{g,H,gradientLimit,rpmLimit,allowableSpecificStressJPerKg:s},rMinSpin,rMinGrad,rMin,rMax,rows};}
console.log(JSON.stringify(audit(),null,2));
