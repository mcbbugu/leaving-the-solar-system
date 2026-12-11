"use strict";
const LSRecoveryLab=(function createRecoveryLab(){
 const lab={id:"ecosystem-recovery",unit:"LS-U013",title:"17 · 平衡之外：生态处理系统还能回来吗？",intro:"改变正常负荷与一次性物质冲击，观察相同恢复规律下的稳定点、不稳定分界及后续轨迹。",controls:[{key:"load",label:"持续输入负荷",min:3,max:5.9,step:.1,value:5,unit:"mol N/天"},{key:"shock",label:"一次性积累增加量",min:0,max:12,step:.1,value:8,unit:"mol N"}],note:"固定容积、固定有效生物量及环境条件；假设单一待处理氮库x，处理R(x)=10x/(1+x+x²/9) mol N/天（x以mol N计），其余氮转入产物库；持续输入来自系统内另一物质库。冲击从低平衡出发，之后负荷不变。所有参数是思想实验，不拟合MELiSSA，不预测实际浓度、毒性、安全或长期无限积累。"};
 function normalize(raw={}){return Object.fromEntries(lab.controls.map(k=>{const v=Number(raw[k.key]??k.value);return[k.key,Math.max(k.min,Math.min(k.max,Number.isFinite(v)?v:k.value))]}))}
 const rate=x=>10*x/(1+x+x*x/9);
 function roots(l){if(!(l>0&&l<6))throw Error("load outside two-root domain");const a=9*(10/l-1),hi=(a+Math.sqrt(a*a-36))/2;return{low:9/hi,high:hi}}
 function step(x,l,dt){const f=v=>l-rate(v),k1=f(x),k2=f(x+dt*k1/2),k3=f(x+dt*k2/2),k4=f(x+dt*k3);return x+dt*(k1+2*k2+2*k3+k4)/6}
 function simulate(l,x0,days=16,dt=.02){const n=Math.ceil(days/dt),h=days/n,points=[{t:0,x:x0}];let x=x0;for(let i=1;i<=n;i++){x=step(x,l,h);if(i%10===0||i===n)points.push({t:i*h,x})}return points}
 function compute(raw={}){const p=normalize(raw),{low,high}=roots(p.load),x0=low+p.shock,margin=high-low,delta=x0-high,status=Math.abs(delta)<1e-9?"临界附近：不能保证自行恢复":delta<0?"趋向低平衡（模型内）":"超出自行恢复范围（模型内）",points=simulate(p.load,x0),end=points.at(-1).x;return{...p,low,high,x0,margin,status,points,end,initialNet:p.load-rate(x0)}}
 const fmt=(n,d=2)=>Number(n.toFixed(d)).toLocaleString("zh-CN");
 function render(raw={}){const d=compute(raw),ink="#24354a",muted="#63748a",blue="#326d9d",green="#51775e",amber="#ac792e",max=Math.max(d.high,d.x0,...d.points.map(p=>p.x))*1.14,x=t=>70+642*t/16,y=v=>255-180*v/max;
 const line=(a,b,c,e,col="#d7dfe6",dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${col}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
 const txt=(a,b,s,anc="start",col=ink,size=14)=>`<text x="${a}" y="${b}" text-anchor="${anc}" fill="${col}" font-size="${size}">${s}</text>`;
 let g=txt(24,30,"一次扰动后的恢复范围","start",ink,21)+txt(24,53,"待处理物质库存（mol N）；假设参数","start",muted,13);
 for(let i=0;i<=4;i++){const v=max*i/4;g+=line(70,y(v),712,y(v))+txt(61,y(v)+4,fmt(v,1),"end",muted,12)}
 for(let i=0;i<=4;i++)g+=line(x(i*4),255,x(i*4),261,muted)+txt(x(i*4),279,i*4,"middle",muted,12);
 g+=line(70,y(d.low),712,y(d.low),green,"3 4")+line(70,y(d.high),712,y(d.high),amber,"8 4")+`<polyline points="${d.points.map(p=>`${x(p.t).toFixed(2)},${y(p.x).toFixed(2)}`).join(" ")}" stroke="${blue}" stroke-width="3" fill="none"/>`+`<circle cx="${x(0)}" cy="${y(d.x0)}" r="4" fill="${blue}"/><circle cx="${x(16)}" cy="${y(d.end)}" r="4" fill="${blue}"/>`;
 g+=txt(390,300,"冲击发生后的时间（天）","middle",muted,13)+line(25,325,54,325,blue)+txt(61,330,"库存轨迹（实线）","start",ink,12)+line(266,325,295,325,green,"3 4")+txt(302,330,"低平衡（点线）","start",ink,12)+line(492,325,521,325,amber,"8 4")+txt(528,330,"不稳定分界（虚线）","start",ink,12)+txt(24,357,d.status,"start",ink,15);
 const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 372" role="img" aria-label="底物抑制模型中物质库存的扰动恢复轨迹" font-family="system-ui,sans-serif"><title>一次扰动后的恢复范围</title><desc>实线表示一次性冲击后的16天库存轨迹，点线为稳定低平衡，虚线为不稳定高平衡。三线同尺度。分界是数学模型而非实际安全阈值。</desc><rect width="760" height="372" rx="10" fill="#faf9f6"/>${g}</svg>`;
 const metrics=[["稳定低平衡",fmt(d.low)+" mol N"],["不稳定分界",fmt(d.high)+" mol N"],["从低平衡起允许的冲击上界（严格小于）",fmt(d.margin)+" mol N"],["冲击后初始库存",fmt(d.x0)+" mol N"],["第16天库存",fmt(d.end)+" mol N"],["恢复判定",d.status]];
 return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")}}
 function rescue(){const {low,high}=roots(5),x0=low+8,initialRate=rate(x0),upperDays=(x0-3)/(initialRate-3);return{low,high,x0,initialRate,upperDays,bufferMol:2*upperDays}}
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){let n=0;const ok=(b,msg)=>{if(!b)throw Error(msg);n++},near=(a,b,t=1e-8)=>Math.abs(a-b)<t;
 const z=compute(),w=compute({shock:5}),a=rescue();ok(near(z.low,1.1458980337503153)&&near(z.high,7.854101966249685),"roots");ok(near(rate(3),6)&&rate(2)<6&&rate(4)<6,"peak");ok(z.end>z.x0&&w.end<w.x0&&w.end>=w.low-1e-8,"example directions");ok(near(a.upperDays,3.605339131126687)&&near(a.bufferMol,7.210678262253374),"rescue bound");ok(near(compute({shock:0}).end,z.low),"equilibrium fixed");ok(Math.abs(compute({shock:z.margin}).end-z.high)<1e-8,"unstable fixed");
 for(let i=0;i<=29;i++){const l=3+i/10,{low,high}=roots(l);ok(near(rate(low),l)&&near(rate(high),l)&&low<3&&high>3,"analytic");ok(l-rate(low/2)>0&&l-rate((low+high)/2)<0&&l-rate(high+1)>0,"phase signs");for(const shock of [0,1,5,8,12]){const d=compute({load:l,shock});const half=simulate(l,d.x0,16,.01).at(-1).x;ok(near(half,d.end,2e-5),"step halving");ok(d.points.every(p=>Number.isFinite(p.x)&&p.x>=0),"finite nonnegative");const v=render({load:l,shock});ok(!/NaN|Infinity|undefined/.test(v.figure+v.summary)&&v.figure.startsWith("<svg"),"svg/text")}}
 const rr=simulate(3,a.x0,a.upperDays,.005).at(-1).x;ok(rr<=3+1e-6,"rescue upper time");for(const k of lab.controls)ok(!/NaN|Infinity|undefined/.test(render({[k.key]:NaN}).summary),"NaN fallback");const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1&&stub.compute("old")==="old:old"&&stub.render(lab.id).figure===render().figure,"integration");return n}
 return{lab,compute,render,install,checks,rescue};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSRecoveryLab;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSRecoveryLab.install(globalThis.LSModels);
