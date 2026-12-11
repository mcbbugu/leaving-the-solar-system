// LS-U021 – receiver time-window service; Wh, W, h. Independent piecewise simulation, 30 cycles.
function audit(){let count=0;const eq=(a,b)=>{if(Math.abs(a-b)>1e-8*Math.max(1,Math.abs(b)))throw Error(`${a} != ${b}`);count++};const yes=(a,b)=>{if(a!==b)throw Error(`${a} != ${b}`);count++};
const overlap=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c));
eq(overlap(0,8,2,8),6);eq(overlap(0,8,6,12),2);
const T=24,P=10,q=60*.8;eq(q,48);eq(P*T/q,5);eq(q*6,288);eq(q*2,96);eq(P*T,240);
const simulate=(T,P,q,h,B,cycles)=>{let e=0;for(let i=0;i<cycles;i++){if(h>0&&q<P-1e-8)return false;e=Math.min(B,e+(q-P)*h);e-=P*(T-h);if(e< -1e-8)return false;e=Math.max(0,e)}return true};
for(let h=0;h<=24;h+=.25){for(let B=0;B<=240;B+=10){yes(simulate(T,P,q,h,B,30),q*h>=P*T-1e-8&&B>=P*(T-h)-1e-8)}}
for(let h of [2,4,5,6]){eq(q*h,({2:96,4:192,5:240,6:288})[h]);eq(P*(T-h),({2:220,4:200,5:190,6:180})[h]);yes(simulate(T,P,q,h,P*(T-h),30),h>=5)}
yes(simulate(24,10,48,6,179,30),false);yes(simulate(24,10,48,6,180,30),true);yes(simulate(24,10,48,4,10000,30),false);
for(let h=5;h<=24;h++){for(let i=0;i<=10;i++){const b=P*(T-h)+i;yes(simulate(T,P,q,h,b,30),true)}}
return {count,overlapAligned:6,overlapShifted:2,receivedWh:[96,192,240,288],localBufferWh:[220,200,190,180],minContactHours:5,cycles:30,loadWh:7200}}
console.log(JSON.stringify(audit(),null,2));
