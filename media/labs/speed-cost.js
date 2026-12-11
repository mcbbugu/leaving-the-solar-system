"use strict";
const LSSpeedExperiment = (function createSpeedExperiment(){
 const c=299792458,Y=31557600,D=4.24*c*Y,G=3.6e12;
 const lab={id:"speed-cost",unit:"LS-U005",title:"09 · 速度的两种代价",intro:"改变保留质量、持续负载和巡航速度，观察两项能量需求的权衡。",controls:[{key:"mass",label:"飞船保留质量",min:1,max:100,step:1,value:1,unit:"吨"},{key:"load",label:"持续负载",min:.1,max:100,step:.1,value:1,unit:"kW"},{key:"logSpeed",label:"巡航速度",min:1,max:Math.log10(15000),step:.01,value:Math.log10(300),unit:"km/s",format:"pow10"}],note:"固定4.24光年，低速牛顿模型，恒质量与负载，匀速，理想加速、制动不回收且不另计制动动力。忽略加减速时间、引力、推进剂和供能设备质量变化及损失；两项能量账目非真实燃料成本。双对数轴。"};
 function normalize(raw={}){return Object.fromEntries(lab.controls.map(k=>{let v=Number(raw[k.key]??k.value);if(!Number.isFinite(v))v=k.value;return[k.key,Math.max(k.min,Math.min(k.max,v))]}))}
 function compute(raw={}){const p=normalize(raw),m=p.mass*1000,P=p.load*1000,v=10**p.logSpeed*1000,vstar=Math.cbrt(P*D/m);const at=s=>({kinetic:.5*m*s*s/G,loadEnergy:P*D/s/G,total:(.5*m*s*s+P*D/s)/G,years:D/s/Y});return{...p,v:v/1000,optimalSpeed:vstar/1000,...at(v),optimal:at(vstar)}}
 const num=(x,d=2)=>Number(x.toFixed(d)).toLocaleString("zh-CN");
 function render(raw={}){
  const d=compute(raw),m=d.mass*1000,P=d.load*1000,minV=10,maxV=15000;
  const f=s=>.5*m*(s*1000)**2/G,l=s=>P*D/(s*1000)/G;
  const points=Array.from({length:121},(_,i)=>minV*(maxV/minV)**(i/120));
  const vs=[...points,d.v,d.optimalSpeed].filter(v=>v>=minV&&v<=maxV);
  const lo=Math.floor(Math.log10(Math.min(...vs.map(v=>Math.min(f(v),l(v)))))),hi=Math.ceil(Math.log10(Math.max(...vs.map(v=>f(v)+l(v)))));
  const x=v=>76+645*Math.log(v/minV)/Math.log(maxV/minV),y=a=>268-195*(Math.log10(a)-lo)/(hi-lo);
  const ink="#24354a",blue="#326d9d",gold="#ac792e",red="#b25144",muted="#63748a";
  const line=(a,b,c,d,color="#d8e1e8",w=1,dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  const txt=(a,b,s,anchor="start",color=ink,size=13)=>`<text x="${a}" y="${b}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${s}</text>`;
  const poly=(fn,color)=>`<polyline points="${points.map(v=>`${x(v).toFixed(2)},${y(fn(v)).toFixed(2)}`).join(" ")}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`;
  let g=txt(24,30,"速度的两种代价","start",ink,20)+txt(24,54,"能量（GWh，对数刻度）","start",muted);
  for(let i=lo;i<=hi;i++)g+=line(76,y(10**i),721,y(10**i))+txt(67,y(10**i)+4,num(10**i,5),"end",muted,11);
  for(const v of [10,30,100,300,1000,3000,10000])g+=line(x(v),268,x(v),274,muted)+txt(x(v),290,num(v,0),"middle",muted,11);
  g+=line(76,73,76,268,muted)+line(76,268,721,268,muted)+poly(f,blue)+poly(l,gold)+poly(v=>f(v)+l(v),red);
  if(d.optimalSpeed>=minV&&d.optimalSpeed<=maxV){const xx=x(d.optimalSpeed),yy=y(d.optimal.total);g+=line(xx,73,xx,268,red,1,"4 4")+`<circle cx="${xx}" cy="${yy}" r="5" fill="${red}"/>`+txt(xx+8,Math.max(70,yy-12),"最低点 "+num(d.optimalSpeed,1)+" km/s","start",red,12)}
  g+=`<circle cx="${x(d.v)}" cy="${y(d.total)}" r="6" fill="white" stroke="${red}" stroke-width="2"/>`+txt(398,314,"巡航速度（km/s，对数刻度）","middle",muted);
  for(const [i,label,col] of [[0,"加速动能",blue],[1,"持续负载",gold],[2,"两项能量合计",red]])g+=line(28+i*235,339,52+i*235,339,col,3)+txt(60+i*235,343,label,"start",muted);
  const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360" role="img" aria-label="速度与两项能量需求的双对数图" font-family="system-ui,sans-serif"><title>速度的两种代价</title><desc>加速动能随速度平方增长，持续负载能量与速度成反比。两项合计有最小值，空心圆为当前设定。</desc><rect width="760" height="360" rx="10" fill="#faf9f6"/>${g}</svg>`;
  const metrics=[["当前速度",num(d.v,1)+" km/s"],["巡航时间",num(d.years,1)+" 年"],["加速动能",num(d.kinetic,3)+" GWh"],["持续负载能量",num(d.loadEnergy,3)+" GWh"],["两项合计",num(d.total,3)+" GWh"],["模型最低能量速度",num(d.optimalSpeed,1)+" km/s"],["最低点的航程时长",num(d.optimal.years,1)+" 年"],["模型最低合计",num(d.optimal.total,3)+" GWh"]];
  return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")};
 }
 function relativity(beta,mass=1000){if(!(beta>0&&beta<1))throw Error("invalid beta");const inv=Math.sqrt(1-beta*beta),gamma=1/inv;return{beta,earthYears:4.24/beta,shipYears:4.24/beta*inv,K_TWh:mass*c*c*beta*beta/(inv*(1+inv))/3.6e15,gamma}}
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){
  let n=0;const ok=(x,msg)=>{if(!x)throw Error(msg);n++},near=(a,b,t,msg)=>ok(Math.abs(a-b)<=t,msg);
  const d=compute();near(d.v,300,1e-8,"default speed");near(d.years,4237.06674,1e-5,"default time");near(d.kinetic,12.5,1e-9,"kinetic");near(d.loadEnergy,37.14212704,1e-7,"load");near(d.optimalSpeed,342.31834636,1e-7,"optimum");near(d.optimal.total,48.82577094,1e-7,"minimum");near(d.optimal.loadEnergy,2*d.optimal.kinetic,1e-10,"stationarity");
  for(const f of [.1,.5,.9,1.1,2,10])ok(compute({logSpeed:Math.log10(d.optimalSpeed*f)}).total>=d.optimal.total,"minimum");
  near(relativity(.0424).K_TWh,22.47122114,1e-7,"100y energy");near(relativity(.1).K_TWh,125.77118205,1e-7,"0.1c");near(relativity(.9).shipYears,2.05352572,1e-7,"proper time");near(relativity(.1,2000).K_TWh,2*relativity(.1,1000).K_TWh,1e-10,"mass linear");
  const variants=[{},...lab.controls.flatMap(k=>[{[k.key]:k.min},{[k.key]:k.max},{[k.key]:NaN}]),Object.fromEntries(lab.controls.map(k=>[k.key,k.min])),Object.fromEntries(lab.controls.map(k=>[k.key,k.max]))];
  for(const v of variants){const r=render(v);ok(!/NaN|Infinity|undefined/.test(r.figure),"SVG finite");ok(r.metrics.every(x=>!/NaN|Infinity|undefined/.test(x[1])),"metrics finite");ok(r.figure.startsWith("<svg")&&r.figure.endsWith("</svg>"),"SVG wrapper")}
  const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1,"idempotent");ok(stub.compute("other")==="old:other","existing passthrough");ok(stub.render(lab.id).figure===render().figure,"same figure");
  return n
 }
 return{lab,compute,render,relativity,install,checks};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSSpeedExperiment;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSSpeedExperiment.install(globalThis.LSModels);
