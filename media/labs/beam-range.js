"use strict";
const LSBeamLab=(function createBeamLab(){
 const C=299792458,AU=149597870700,Y=31557600,G=3.6e12;
 const lab={id:"beam-range",unit:"LS-U007",title:"11 · 光还在，推力却渐渐消失",intro:"改变假想光束的发射功率、耦合距离尺度和总质量，观察固定传播条件下的动能上界。",controls:[{key:"power",label:"假想发射光功率",min:.1,max:10,step:.1,value:1,unit:"GW"},{key:"scale",label:"模型耦合距离尺度 L",min:.1,max:20,step:.1,value:1,unit:"AU"},{key:"mass",label:"帆与飞船总质量",min:1,max:10,step:1,value:1,unit:"吨"},{key:"ratio",label:"相对传播距离 z/L",min:.01,max:100,step:.01,value:10,unit:""}],note:"固定惯性系，理想反射帆从静止出发，不回收反射光。假定截获比例上界 f=1（z≤L）、(L/z)²（z>L），L为抽象耦合尺度，非实际光学系统设计。忽略引力、指向、热、结构、制动与其他能量/动量交换。动能、速度均为上界而非轨迹预测。"};
 function normalize(raw={}){return Object.fromEntries(lab.controls.map(k=>{let v=Number(raw[k.key]??k.value);if(!Number.isFinite(v))v=k.value;return[k.key,Math.max(k.min,Math.min(k.max,v))]}))}
 const fraction=x=>x<=1?1:1/(x*x);
 const workFraction=x=>x<=1?x/2:1-1/(2*x);
 function speed(K,m){const k=K/(m*C*C);return C*Math.sqrt(k*(k+2))/(1+k)}
 function photon(v,m){const b=v/C,inv=Math.sqrt(1-b*b),g=1/inv,km=m*C*C*b*b/(inv*(1+inv)),p=g*m*v;return{K:km,incident:(p*C+km)/2,reflected:(p*C-km)/2,efficiency:km/((p*C+km)/2)}}
 function compute(raw={}){
  const d=normalize(raw),P=d.power*1e9,L=d.scale*AU,m=d.mass*1000,Kmax=4*P*L/C,K=Kmax*workFraction(d.ratio);
  return{...d,capture:fraction(d.ratio),workFraction:workFraction(d.ratio),forceBound:2*P*fraction(d.ratio)/C,distanceAU:d.scale*d.ratio,K_GWh:K/G,Kmax_GWh:Kmax/G,vBound_kms:speed(K,m)/1000,vMax_kms:speed(Kmax,m)/1000,requiredK_GWh:photon(300000,m).K/G};
 }
 const n=(x,d=3)=>Math.abs(x)>0&&Math.abs(x)<.001?x.toExponential(2):Number(x.toFixed(d)).toLocaleString("zh-CN");
 function render(raw={}){
  const d=compute(raw),x=z=>72+646*(Math.log10(z)+2)/4,y=f=>250-176*f;
  const ink="#24354a",muted="#63748a",blue="#326d9d",gold="#ac792e";
  const line=(a,b,c,e,col="#d7dfe6",dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${col}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  const txt=(a,b,s,anc="start",col=ink,size=14)=>`<text x="${a}" y="${b}" text-anchor="${anc}" fill="${col}" font-size="${size}">${s}</text>`;
  const curve=(fn,col,dash="")=>`<polyline points="${Array.from({length:201},(_,i)=>{const z=10**(-2+4*i/200);return`${x(z).toFixed(2)},${y(fn(z)).toFixed(2)}`}).join(" ")}" fill="none" stroke="${col}" stroke-width="3" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  let g=txt(22,30,"光束截获与动能上界","start",ink,20)+txt(22,53,"各自归一化比例（%）","start",muted,13);
  for(const t of [0,.25,.5,.75,1])g+=line(72,y(t),718,y(t))+txt(63,y(t)+4,n(100*t,0),"end",muted,11);
  for(const z of [.01,.1,1,10,100])g+=line(x(z),250,x(z),256,muted)+txt(x(z),273,n(z),"middle",muted,12);
  g+=line(x(1),74,x(1),250,muted,"4 4")+txt(x(1)+8,69,"z = L","start",muted,12)+curve(fraction,blue)+curve(workFraction,gold,"8 4");
  const xx=x(d.ratio);
  g+=`<circle cx="${xx}" cy="${y(d.capture)}" r="5" fill="${blue}"/><circle cx="${xx}" cy="${y(d.workFraction)}" r="5" fill="${gold}"/>`;
  g+=txt(395,296,"传播距离 z/L（对数刻度）","middle",muted,13)+line(27,322,56,322,blue)+txt(62,327,"截获比例上界（实线）","start",ink,13)+line(360,322,389,322,gold,"8 4")+txt(395,327,"动能上界 / 最终上界（虚线）","start",ink,13);
  const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 348" role="img" aria-label="光束截获比例上界与动能上界的空间积分" font-family="system-ui,sans-serif"><title>光束截获与动能上界</title><desc>实线在z/L小于等于1时为1，随后按平方反比下降；虚线为累计动能上界与最终上界之比，随距离增加趋近1。二者是不同的归一化量。</desc><rect width="760" height="348" rx="10" fill="#faf9f6"/>${g}</svg>`;
  const metrics=[["当前传播距离",n(d.distanceAU)+" AU"],["截获比例上界",n(d.capture*100,4)+"%"],["当前动能上界",n(d.K_GWh)+" GWh"],["无限距离动能上界",n(d.Kmax_GWh)+" GWh"],["当前速度上界",n(d.vBound_kms,2)+" km/s"],["最终速度上界",n(d.vMax_kms,2)+" km/s"],["达到300 km/s所需动能",n(d.requiredK_GWh)+" GWh"]];
  return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")}
 }
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){let count=0;const ok=(x,msg)=>{if(!x)throw Error(msg);count++},near=(a,b,t,msg)=>ok(Math.abs(a-b)<t,msg);
  const d=compute();near(d.Kmax_GWh,.554449759818,1e-10,"work cap");near(d.vMax_kms,63.182577802,1e-8,"relativistic speed cap");near(d.capture,.01,1e-12,"capture");near(d.workFraction,.95,1e-12,"work fraction");near(compute({ratio:1}).workFraction,.5,1e-12,"continuity");near(compute({ratio:100}).workFraction,.995,1e-12,"far limit");
  const p=photon(300000,1000);near(p.K/G,12.500009388,1e-8,"kinetic");near(p.incident/3.6e15,12.497608676,1e-9,"incident");near((p.incident-p.reflected)/G,p.K/G,1e-8,"energy closure");near(p.efficiency,.001000192094,1e-11,"efficiency");
  for(let i=1;i<=200;i++){const z=10**(-2+4*i/200),prev=10**(-2+4*(i-1)/200);ok(workFraction(z)>workFraction(prev)&&workFraction(z)<1&&fraction(z)<=fraction(prev),"monotonic cap")}
  for(const v of [0.01,0.1,0.5,0.9].map(b=>b*C)){const a=photon(v,1000);near((a.incident+a.reflected)/(C*1000*v/Math.sqrt(1-(v/C)**2)),1,1e-12,"momentum closure");ok(a.reflected>0&&a.efficiency<1,"passive mirror")}
  const vs=[{},...lab.controls.flatMap(k=>[{[k.key]:k.min},{[k.key]:k.max},{[k.key]:NaN}]),Object.fromEntries(lab.controls.map(k=>[k.key,k.min])),Object.fromEntries(lab.controls.map(k=>[k.key,k.max]))];
  for(const v of vs){const a=render(v);ok(!/NaN|Infinity|undefined/.test(a.figure+a.summary),"finite");ok(a.figure.startsWith("<svg")&&a.figure.endsWith("</svg>"),"svg")}
  const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1&&stub.compute("old")==="old:old"&&stub.render(lab.id).figure===render().figure,"integration");
  return count}
 return{lab,compute,render,install,checks,photon};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSBeamLab;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSBeamLab.install(globalThis.LSModels);
