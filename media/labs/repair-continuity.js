"use strict";
const LSRepairLab=(function createRepairLab(){
 const lab={id:"repair-continuity",unit:"LS-U010",title:"14 · 可以修复，却未必能连续运行",intro:"改变单机故障率、平均修复时间、任务年限和独立共同致命事件率，比较长期可用性与从未全停的概率。",controls:[{key:"lambda",label:"假设单机失效率",min:.01,max:1,step:.01,value:.2,unit:"/年"},{key:"months",label:"假设平均维修时间",min:.1,max:12,step:.1,value:1,unit:"月"},{key:"years",label:"任务时长（船时）",min:1,max:200,step:1,value:100,unit:"年"},{key:"kappa",label:"假设共同致命事件率",min:0,max:.03,step:.001,value:.005,unit:"/年"}],note:"两台同时工作、任一足够；各台工作时独立恒故障率λ，一条维修通道、指数维修时间均值1/μ，完美修复、无限备件、即时诊断/切换、无磨损。可用性参考允许全停后修复的三状态模型且不含共同致命事件；连续运行以首次全停为失败；共同致命事件另设独立不可恢复泊松过程。参数均是假设，不是航天器实测或生存预测。"};
 function normalize(raw={}){return Object.fromEntries(lab.controls.map(k=>{const v=Number(raw[k.key]??k.value);return[k.key,Math.max(k.min,Math.min(k.max,Number.isFinite(v)?v:k.value))]}))}
 function survival(lambda,mu,t){const a=3*lambda+mu,z=Math.sqrt(a*a-8*lambda*lambda),slow=4*lambda*lambda/(a+z),fast=(a+z)/2;return(fast*Math.exp(-slow*t)-slow*Math.exp(-fast*t))/(fast-slow)}
 function compute(raw={}){const p=normalize(raw),mu=12/p.months,r=p.lambda/mu,A=1-2*r*r/(1+2*r+2*r*r),S=survival(p.lambda,mu,p.years),C=S*Math.exp(-p.kappa*p.years),z=Math.exp(-p.lambda*p.years);return{...p,mu,availability:A,continuous:S,common:C,noRepair:2*z-z*z}}
 const fmt=x=>Number((100*x).toFixed(4)).toLocaleString("zh-CN")+"%";
 function render(raw={}){const d=compute(raw),x=t=>68+650*t/d.years,y=p=>245-176*p,ink="#24354a",muted="#63748a",blue="#326d9d",gold="#ac792e",green="#51775e";
 const line=(a,b,c,e,col="#d7dfe6",dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${col}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
 const txt=(a,b,s,anc="start",col=ink,size=14)=>`<text x="${a}" y="${b}" text-anchor="${anc}" fill="${col}" font-size="${size}">${s}</text>`;
 const curve=(fn,col,dash="")=>`<polyline points="${Array.from({length:201},(_,i)=>{const t=d.years*i/200;return`${x(t).toFixed(2)},${y(fn(t)).toFixed(2)}`}).join(" ")}" fill="none" stroke="${col}" stroke-width="3" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
 let g=txt(22,29,"可用性很高，连续运行概率仍会下降","start",ink,20)+txt(22,51,"概率（%）","start",muted,13);
 for(const f of [0,.25,.5,.75,1])g+=line(68,y(f),718,y(f))+txt(60,y(f)+4,100*f,"end",muted,12);
 for(let i=0;i<=4;i++){const t=d.years*i/4;g+=line(x(t),245,x(t),251,muted)+txt(x(t),270,Number(t.toFixed(1)),"middle",muted,12)}
 g+=curve(()=>d.availability,green,"2 5")+curve(t=>survival(d.lambda,d.mu,t),blue)+curve(t=>survival(d.lambda,d.mu,t)*Math.exp(-d.kappa*t),gold,"8 4");
 for(const [v,col] of [[d.availability,green],[d.continuous,blue],[d.common,gold]])g+=`<circle cx="718" cy="${y(v)}" r="4" fill="${col}" stroke="white" stroke-width="1"/>`;
 g+=txt(395,292,"船上经过的时间（年）","middle",muted,13)+line(23,319,52,319,green,"2 5")+txt(58,324,"长期可用性参考（点线）","start",ink,12)+line(267,319,296,319,blue)+txt(302,324,"从未全停（实线）","start",ink,12)+line(497,319,526,319,gold,"8 4")+txt(532,324,"含共同致命事件（虚线）","start",ink,12);
 const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-label="长期可用性参考线和连续运行概率随任务时长的变化" font-family="system-ui,sans-serif"><title>可以修复，却未必能连续运行</title><desc>点线是允许全停后恢复且无共同致命事件的长期可用性参考，并非从初态出发的瞬时概率。实线为任务全程从未全停的概率；虚线另计独立共同致命事件。所有速率均为假设。</desc><rect width="760" height="340" rx="10" fill="#faf9f6"/>${g}</svg>`;
 const metrics=[["长期可用性（不含共同致命事件）",fmt(d.availability)],["全程从未全停（独立故障）",fmt(d.continuous)],["全程无中断且无共同致命事件",fmt(d.common)],["无维修时全程至少一台正常",fmt(d.noRepair)],["假设平均修复时间",d.months+" 月"]];
 return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")}}
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){let n=0;const ok=(b,msg)=>{if(!b)throw Error(msg);n++},near=(a,b,t,msg)=>ok(Math.abs(a-b)<=t,msg);
 const d=compute();near(d.availability,.999462654486835,1e-13,"availability");near(d.continuous,.5300752207248532,1e-13,"survival");near(d.common,.32150687332356503,1e-13,"common cause");
 near(survival(.2,12,0),1,1e-12,"initial");near(survival(.2,0,100),d.noRepair,1e-14,"no repair limit");near(compute({kappa:0}).common,d.continuous,1e-13,"no common cause");
 // Independent integration of the two transient state equations (RK4).
 function rk(l,m,T){let p=[1,0],steps=Math.ceil(T*Math.max(100,10*m)),dt=T/steps;const f=([a,b])=>[-2*l*a+m*b,2*l*a-(l+m)*b],add=(a,b,k)=>a.map((v,i)=>v+k*b[i]);for(let j=0;j<steps;j++){const a=f(p),b=f(add(p,a,dt/2)),c=f(add(p,b,dt/2)),e=f(add(p,c,dt));p=p.map((v,i)=>v+dt*(a[i]+2*b[i]+2*c[i]+e[i])/6)}return p[0]+p[1]}
 for(const [l,m,t] of [[.2,12,100],[.8,1,20],[.03,120,10],[.5,0,5]])near(survival(l,m,t),rk(l,m,t),2e-9,"independent ODE");
 for(let j=1;j<=200;j++){const a=compute({years:j}),b=compute({years:Math.max(1,j-1)});ok(a.continuous<=b.continuous+1e-14&&a.common<=a.continuous&&a.continuous>=0,"time ordering");ok(a.noRepair<=a.continuous+1e-14,"repair monotonicity")}
 const vs=[{},...lab.controls.flatMap(k=>[{[k.key]:k.min},{[k.key]:k.max},{[k.key]:NaN}]),Object.fromEntries(lab.controls.map(k=>[k.key,k.min])),Object.fromEntries(lab.controls.map(k=>[k.key,k.max]))];for(const v of vs){const a=render(v);ok(!/NaN|Infinity|undefined/.test(a.figure+a.summary),"finite");ok(a.figure.startsWith("<svg")&&a.figure.endsWith("</svg>"),"svg")}
 const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1&&stub.compute("old")==="old:old"&&stub.render(lab.id).figure===render().figure,"integration");return n}
 return{lab,compute,render,install,checks,survival};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSRepairLab;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSRepairLab.install(globalThis.LSModels);
