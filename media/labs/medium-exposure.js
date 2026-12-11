"use strict";
const LSMediumLab=(function createMediumLab(){
 const C=299792458,Y=31557600,MP=1.67262192595e-27,EV=1.602176634e-19,LY=C*Y;
 const lab={id:"medium-exposure",unit:"LS-U008",title:"12 · 速度如何改变星际介质暴露",intro:"比较固定航程下的粒子总数、累计入射动能、船上单位时间入射功率，并改变假想尘埃直径。",controls:[{key:"beta",label:"相对介质的速度",min:.01,max:.5,step:.01,value:.1,unit:"c"},{key:"density",label:"中性氢数密度（假设）",min:.02,max:1,step:.01,value:.2,unit:"cm⁻³"},{key:"distance",label:"介质静止系中的航程",min:.1,max:10,step:.01,value:4.24,unit:"光年"},{key:"diameter",label:"假想球形尘埃直径",min:1,max:100,step:1,value:10,unit:"μm"}],note:"均匀静止介质、1 m²迎风截面、直线匀速、无偏转，氢质量取质子质量近似；球形尘埃密度假设3000 kg/m³。图的三条曲线各自除以同密度、同航程、0.1c时的值。只计几何遭遇和入射动能，不估计实际沉积热、损伤、尘埃丰度或失效概率。"};
 function normalize(raw={}){return Object.fromEntries(lab.controls.map(k=>{const v=Number(raw[k.key]??k.value);return[k.key,Math.max(k.min,Math.min(k.max,Number.isFinite(v)?v:k.value))]}))}
 function compute(raw={}){
  const d=normalize(raw),v=d.beta*C,inv=Math.sqrt(1-d.beta*d.beta),g=1/inv,gm1=d.beta*d.beta/(inv*(1+inv)),n=d.density*1e6,D=d.distance*LY,atoms=n*D,K=gm1*MP*C*C,time=D/v*inv,flux=g*n*v,grainMass=Math.PI/6*3000*(d.diameter*1e-6)**3;
  return {...d,atomsPerM2:atoms,hydrogenMassMgPerM2:atoms*MP*1e6,gamma:g,shipYears:time/Y,particleMeV:K/EV/1e6,fluxPerM2S:flux,incidentMWhPerM2:atoms*K/3.6e9,incidentWPerM2:flux*K,grainMassKg:grainMass,grainJ:gm1*grainMass*C*C};
 }
 const fmt=(x,d=3)=>x!==0&&(Math.abs(x)<.001||Math.abs(x)>=1e6)?x.toExponential(3):Number(x.toFixed(d)).toLocaleString("zh-CN");
 function render(raw={}){
  const d=compute(raw),ref=compute({...d,beta:.1}),x=b=>72+646*Math.log(b/.01)/Math.log(50),y=f=>245-175*(Math.log10(f)+4)/7,ink="#24354a",muted="#63748a",blue="#326d9d",gold="#ac792e",green="#51775e";
  const line=(a,b,c,e,col="#d7dfe6",dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${col}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  const txt=(a,b,s,anc="start",col=ink,size=14)=>`<text x="${a}" y="${b}" text-anchor="${anc}" fill="${col}" font-size="${size}">${s}</text>`;
  const curve=(key,col,dash="")=>`<polyline points="${Array.from({length:181},(_,i)=>{const b=.01*50**(i/180),f=compute({...d,beta:b})[key]/ref[key];return`${x(b).toFixed(2)},${y(f).toFixed(2)}`}).join(" ")}" fill="none" stroke="${col}" stroke-width="3" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  let g=txt(23,29,"同一航程，三种不同的暴露尺度","start",ink,21)+txt(23,50,"相对于 0.1c 的同项数值（无量纲，对数坐标）","start",muted,13);
  for(let p=-4;p<=3;p++){const f=10**p;g+=line(72,y(f),718,y(f))+txt(63,y(f)+4,p===0?"1":`10^${p}`,"end",muted,11)}
  for(const b of [.01,.02,.05,.1,.2,.5])g+=line(x(b),245,x(b),251,muted)+txt(x(b),267,String(b),"middle",muted,12);
  g+=curve("atomsPerM2",green,"2 5")+curve("incidentMWhPerM2",blue)+curve("incidentWPerM2",gold,"8 4")+line(x(d.beta),70,x(d.beta),245,muted,"3 4");
  for(const [key,col] of [["atomsPerM2",green],["incidentMWhPerM2",blue],["incidentWPerM2",gold]])g+=`<circle cx="${x(d.beta)}" cy="${y(d[key]/ref[key])}" r="4.5" fill="${col}" stroke="#fff" stroke-width="1"/>`;
  g+=txt(395,289,"速度 v/c（对数刻度）","middle",muted,13)+line(27,316,56,316,green,"2 5")+txt(62,321,"粒子总数（点线）","start",ink,12)+line(265,316,294,316,blue)+txt(300,321,"累计入射动能（实线）","start",ink,12)+line(515,316,544,316,gold,"8 4")+txt(550,321,"入射功率（虚线）","start",ink,12);
  const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 342" role="img" aria-label="固定均匀介质与路径的相对粒子总数、累计入射动能和入射功率" font-family="system-ui,sans-serif"><title>速度如何改变星际介质暴露</title><desc>各量以同密度、同航程、0.1c的值归一化。粒子总数水平不变；累计入射动能与船上单位时间入射功率随速度增加，后者增长更快。图不代表损伤或失效概率。</desc><rect width="760" height="342" rx="10" fill="#faf9f6"/>${g}</svg>`;
  const metrics=[["几何遭遇氢原子数",fmt(d.atomsPerM2)+" /m²"],["氢质量",fmt(d.hydrogenMassMgPerM2,2)+" mg/m²"],["单个氢原子入射动能",fmt(d.particleMeV)+" MeV"],["船上航行时间",fmt(d.shipYears,2)+" 年"],["累计入射动能",fmt(d.incidentMWhPerM2)+" MWh/m²"],["船上单位时间入射功率",fmt(d.incidentWPerM2)+" W/m²"],["假想单颗尘埃动能",fmt(d.grainJ)+" J"]];
  return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")}
 }
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){let count=0;const ok=(b,msg)=>{if(!b)throw Error(msg);count++},near=(a,b,t,msg)=>ok(Math.abs(a-b)<=t,msg);
  const d=compute(),s=compute({beta:.2});near(d.atomsPerM2/1e21,8.022699440748518,1e-10,"column");near(d.hydrogenMassMgPerM2,13.4189429899,1e-8,"mass");near(d.particleMeV,4.72684144941,1e-9,"particle");near(d.incidentMWhPerM2,1.68771632168,1e-9,"fluence");near(d.incidentWPerM2,4.56367312364,1e-9,"power");near(d.grainJ,711.219278801,1e-6,"grain");near(s.atomsPerM2/d.atomsPerM2,1,1e-12,"count invariant");near(s.incidentMWhPerM2,6.90814059544,1e-9,"faster fluence");near(s.incidentWPerM2,37.9392048122,1e-8,"faster power");near(compute({diameter:100}).grainJ/d.grainJ,1000,1e-8,"cubic size");near(compute({density:.4}).atomsPerM2/d.atomsPerM2,2,1e-12,"density scale");near(compute({distance:8.48}).incidentMWhPerM2/d.incidentMWhPerM2,2,1e-12,"distance scale");near(compute({distance:8.48}).incidentWPerM2/d.incidentWPerM2,1,1e-12,"local rate independent of trip length");
  let prev=compute({beta:.01});for(let i=1;i<=200;i++){let cur=compute({beta:.01+.49*i/200});ok(cur.atomsPerM2===prev.atomsPerM2&&cur.incidentMWhPerM2>prev.incidentMWhPerM2&&cur.incidentWPerM2>prev.incidentWPerM2,"monotonic");near(cur.fluxPerM2S*cur.shipYears*Y/cur.atomsPerM2,1,1e-12,"count closure");near(cur.incidentWPerM2*cur.shipYears*Y/3.6e9/cur.incidentMWhPerM2,1,1e-12,"energy closure");prev=cur}
  const vs=[{},...lab.controls.flatMap(k=>[{[k.key]:k.min},{[k.key]:k.max},{[k.key]:NaN}]),Object.fromEntries(lab.controls.map(k=>[k.key,k.min])),Object.fromEntries(lab.controls.map(k=>[k.key,k.max]))];for(const v of vs){const a=render(v);ok(!/NaN|Infinity|undefined/.test(a.figure+a.summary),"finite");ok(a.figure.startsWith("<svg")&&a.figure.endsWith("</svg>"),"svg")}
  const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1&&stub.compute("old")==="old:old"&&stub.render(lab.id).figure===render().figure,"integration");return count
 }
 return{lab,compute,render,install,checks};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSMediumLab;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSMediumLab.install(globalThis.LSModels);
