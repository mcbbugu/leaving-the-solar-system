// LS-U026: conditional momentum and mission interface models. No real spacecraft prediction.
function audit(){
const c=299792458,Y=31557600,ly=c*Y,M=.0036,n=.3e6,mp=1.67262192369e-27,A=Math.PI*2.05**2,D=4.367,b0=.2,g0=1/Math.sqrt(1-b0*b0),k=n*A*mp/M,h=k*D*ly,u0=b0*g0/(g0+1),sigma=5.670374419e-8;
const power=b=>{const g=1/Math.sqrt(1-b*b);return n*A*g*b*c*(g-1)*mp*c*c};
const drag=b=>{const g=1/Math.sqrt(1-b*b);return n*A*mp*g*g*(b*c)**2};
const analytic=z=>{const u=u0*Math.exp(-h*z);return {beta:2*u/(1+u*u),t:D*(Math.expm1(h*z)/u0-u0*Math.expm1(-h*z))/(2*h)}};
let count=0;const near=(a,b,tol=1e-9)=>{if(Math.abs(a-b)>tol*Math.max(1e-12,Math.abs(a),Math.abs(b)))throw Error(a+" != "+b);count++};const yes=x=>{if(!x)throw Error("assertion failed");count++};
const end=analytic(1),p0=power(b0),f0=drag(b0);
near(p0,751.3409805739278);near(f0,2.480885944557885e-5);
near(p0/(c*f0),(g0-1)/(g0*b0));near(p0/(c*f0),u0);
near(end.beta,.185622293007573);near(end.t,22.669715402868732);
near(power(end.beta),596.3718977656044);
near((g0-1)*M*c*c/3.6e12,1.8532984425306036);
near(A*.2+1,3.640508625342221);near(A*.7,9.241780188697773);
near(.01*sigma*A*300**4,60.639323877272005);
const rate=t=>1e9/((30-t-D)*Y);
near(rate(D/b0),8.343361720386763);yes(rate(end.t)>rate(D/b0));yes(end.t+D>27&&D/b0+D<27);
let chi=Math.atanh(b0),t=0;const N=1000,dz=1/N,fun=chi=>[-h*Math.sinh(chi),D/Math.tanh(chi)];
for(let i=0;i<N;i++){
const k1=fun(chi),k2=fun(chi+dz*k1[0]/2),k3=fun(chi+dz*k2[0]/2),k4=fun(chi+dz*k3[0]);
chi+=dz*(k1[0]+2*k2[0]+2*k3[0]+k4[0])/6;t+=dz*(k1[1]+2*k2[1]+2*k3[1]+k4[1])/6;
const z=(i+1)/N,a=analytic(z);near(Math.tanh(chi),a.beta,1e-9);near(t,a.t,1e-9);
}
return {count,parameters:{distanceLy:D,initialBeta:b0,totalMassG:3.6,sailDiameterM:4.1,densityPerCm3:.3},areaM2:A,massSweptG:1000*M*h,initialKineticGWh:(g0-1)*M*c*c/3.6e12,initialIncidentW:p0,fullStopForceN:f0,maximumBackwardPhotonRecoilFraction:p0/(c*f0),recoil100Wfraction:100/(c*f0),minimumOpticalFraction100W:100/p0,thermal300W:.01*sigma*A*300**4,thermal625W:.01*sigma*A*625**4,nominalFilmG:A*.2,replacementFilmG:A*.7,constantSpeed:{beta:b0,encounterYears:D/b0,earliestReportYears:D/b0+D,neededReceiverAverageBps:rate(D/b0)},idealFullStopIsotropic:{beta:end.beta,encounterYears:end.t,earliestReportYears:end.t+D,incidentW:power(end.beta),neededReceiverAverageBps:rate(end.t)},report:{netBits:1e9,deadlineYears:30,idealPPMOpticalPeakW:1024*100}}
}
console.log(JSON.stringify(audit(),null,2));
