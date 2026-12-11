"use strict";
const LSPropulsionLab=(function createPropulsionLab(){
 const Y=31557600,eta=.7,G=3.6e12;
 const lab={id:"propulsion-budget",unit:"LS-U006",title:"10 · 推进剂与电站的质量反馈",intro:"改变排气速度、系统单位功率质量和允许的累计推进时间，检验增大发电功率是否仍有解。",controls:[{key:"u",label:"排气速度",min:30,max:1000,step:1,value:300,unit:"km/s"},{key:"alpha",label:"系统单位功率质量",min:1,max:20,step:.1,value:10,unit:"kg/kW"},{key:"years",label:"允许的累计推进时间",min:10,max:500,step:1,value:100,unit:"年"}],note:"假设独立保留质量1吨、总速度增量600 km/s（加速与自带制动各300），恒排气速度、70%喷流效率、恒电功率，线性系统质量模型。无外部作用或分级、忽略储罐/额外能源质量与退化。累计开机时间不是总航程；不代表实际发动机或星际航线。"};
 const norm=(raw={})=>Object.fromEntries(lab.controls.map(k=>{let v=Number(raw[k.key]??k.value);if(!Number.isFinite(v))v=k.value;return[k.key,Math.max(k.min,Math.min(k.max,v))]}));
 function q(u){return (u*1000)**2*Math.expm1(600/u)/2}
 function minimum(){let a=1,b=2;for(let i=0;i<80;i++){let x=(a+b)/2;if(2*(-Math.expm1(-x))-x>0)a=x;else b=x}return 600/((a+b)/2)}
 function compute(raw={}){const p=norm(raw),a=p.alpha/1000,k=q(p.u),limit=a*k/eta/Y,best=minimum(),bestLimit=a*q(best)/eta/Y,den=eta*p.years*Y-a*k;const power=den>0?k*1000/den:null;return{...p,ratio:Math.exp(600/p.u),q:k,jetGWhPerTonne:k*1000/G,minYears:limit,bestSpeed:best,bestYears:bestLimit,feasible:power!==null,powerKW:power===null?null:power/1000,retainedTonnes:power===null?null:(1000+a*power)/1000}}
 const n=(v,d=2)=>v>=1e6?v.toExponential(2):Number(v.toFixed(d)).toLocaleString("zh-CN");
 function render(raw={}){
  const d=compute(raw),w=760,h=340,lo=0,hi=Math.ceil(Math.log10(Math.max(d.minYears,d.years,100))); const top=Math.max(hi,1);
  const x=u=>75+635*Math.log(u/30)/Math.log(1000/30),y=t=>260-190*(Math.log10(Math.max(1,t))-lo)/(top-lo);
  const line=(a,b,c,e,col="#d7dfe6",dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${col}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  const txt=(a,b,s,anc="start",col="#24354a",size=14)=>`<text x="${a}" y="${b}" text-anchor="${anc}" fill="${col}" font-size="${size}">${s}</text>`;
  let g=txt(24,30,"电站变重之后，最低推进时间","start","#24354a",20)+txt(24,53,"累计推进时间（年，对数轴）","start","#63748a",12);
  for(let i=0;i<=top;i++)g+=line(75,y(10**i),710,y(10**i))+txt(66,y(10**i)+4,n(10**i,0),"end","#63748a",11);
  for(const u of [30,100,300,600,1000])g+=txt(x(u),282,n(u,0),"middle","#63748a",12);
  const pts=Array.from({length:161},(_,i)=>{let u=30*(1000/30)**(i/160),t=d.alpha/1000*q(u)/eta/Y;return`${x(u).toFixed(2)},${y(Math.min(10**top,t)).toFixed(2)}`}).join(" ");
  g+=`<polyline points="${pts}" fill="none" stroke="#326d9d" stroke-width="3"/>`+line(75,y(d.years),710,y(d.years),"#b25144","6 4")+`<circle cx="${x(d.u)}" cy="${y(d.minYears)}" r="5" fill="#326d9d"/><circle cx="${x(d.bestSpeed)}" cy="${y(d.bestYears)}" r="5" fill="#ac792e"/>`+txt(390,304,"排气速度（km/s，对数轴）","middle","#63748a",12)+txt(26,327,"蓝线：时间下界（顶部截断） · 红虚线：允许时间 · 金点：下界最小点","start","#63748a",12);
  const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="排气速度、最低推进时间与任务时间对照" font-family="system-ui,sans-serif"><title>推进功率的质量反馈</title><desc>蓝线表示设备质量随功率增长时的累计推进时间严格下界，红虚线为允许的推进时间，金点是该模型的最小下界。低于下界时没有有限功率解。</desc><rect width="${w}" height="${h}" rx="10" fill="#faf9f6"/>${g}</svg>`;
  const metrics=[["初始/末期质量比",n(d.ratio)],["每吨末期质量的理想喷流能量",n(d.jetGWhPerTonne)+" GWh"],["当前排气速度的时间下界",n(d.minYears)+" 年"],["全模型最小时间下界",n(d.bestYears)+" 年"],["有限功率解",d.feasible?n(d.powerKW)+" kW":"无（时间未超过下界）"],["对应末期总质量",d.feasible?n(d.retainedTonnes)+" 吨":"无有限值"]];
  return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")}
 }
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){let count=0;const ok=(x,msg)=>{if(!x)throw Error(msg);count++},near=(a,b,t,msg)=>ok(Math.abs(a-b)<t,msg);const d=compute();near(d.ratio,Math.exp(2),1e-12,"ratio");near(d.minYears,130.15090974,1e-7,"time");near(d.bestSpeed,376.50029247,1e-6,"minimum speed");near(d.bestYears,125.82206026,1e-7,"minimum time");ok(!d.feasible,"no solution");const p=compute({u:d.bestSpeed,years:200});near(p.powerKW,169.62193977,1e-6,"power");near(p.retainedTonnes,2.6962193977,1e-7,"retained");near(eta*p.powerKW*1000*200*Y,p.q*p.retainedTonnes*1000,1,"energy closure");for(let u=30;u<=1000;u++)ok(q(u)>=q(minimum())-1,"minimum scan");const v=[{},...lab.controls.flatMap(c=>[{[c.key]:c.min},{[c.key]:c.max},{[c.key]:NaN}]),{u:30,alpha:20,years:10},{u:1000,alpha:1,years:500}];for(const p of v){const s=render(p);ok(!/NaN|Infinity|undefined/.test(s.figure+s.summary),"finite rendering");ok(s.figure.startsWith("<svg")&&s.figure.endsWith("</svg>"),"svg shape")}const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1&&stub.compute("old")==="old:old"&&stub.render(lab.id).figure===render().figure,"integration");return count}
 return{lab,compute,render,install,checks,minimum,q};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSPropulsionLab;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSPropulsionLab.install(globalThis.LSModels);
