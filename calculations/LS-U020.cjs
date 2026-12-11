// LS-U020 — bounded observation geometry, coordinate seconds and normalized units.
function audit(){let count=0;function eq(a,b){if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error(`${a} != ${b}`);count++}const seconds=2*149597870700/(.2*299792458);eq(seconds/60,83.16746397269274);const field=(a,b,k,x,t)=>a+b*x+k*t;const determinant=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(r[0]-p[0])*(q[1]-p[1]);for(let i=-100;i<=100;i++){const t=i/100;eq(field(10,2,0,t,t),field(10,0,2,t,t));for(let v of [.5,1,2,5])for(let delta of [-3,0,4])eq(field(10,2,3,v*t,t),field(10,2+delta,3-v*delta,v*t,t));}
eq(field(10,2,0,0,1),10);eq(field(10,0,2,0,1),12);eq(determinant([0,0],[1,1],[0,1]),1);eq(determinant([0,0],[1,1],[2,2]),0);
for(let b=-4;b<=4;b++)for(let k=-4;k<=4;k++){let a=10,p=field(a,b,k,0,0),q=field(a,b,k,1,1),r=field(a,b,k,0,1);eq(p,a);eq(r-p,k);eq(q-r,b)}
return {count,seconds,minutes:seconds/60,exampleSamePath:[10,12,14],extraPointA:10,extraPointB:12,determinant:1}}
console.log(JSON.stringify(audit(),null,2));
