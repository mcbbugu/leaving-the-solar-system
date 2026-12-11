"use strict";
const LSShieldLab=(function createShieldLab(){
 const lab={id:"shield-geometry",unit:"LS-U009",title:"13 · 飞船越细长，防护质量越小吗？",intro:"保持内部圆柱容积不变，改变长度与假设的各面面密度，比较前后端和侧壁的质量。",controls:[{key:"volume",label:"规定内部容积",min:20,max:500,step:10,value:100,unit:"m³"},{key:"length",label:"圆柱长度",min:2,max:80,step:.1,value:5,unit:"m"},{key:"front",label:"假设前端面密度",min:20,max:200,step:1,value:100,unit:"kg/m²"},{key:"side",label:"假设侧壁及后端面密度",min:2,max:30,step:1,value:10,unit:"kg/m²"}],note:"薄壳几何质量思想实验，前端、侧壁和后端面密度为人为给定的正数，并非经验证的防护需求。长度限定2–80 m；不计厚度占容积、结构强度、姿态、开孔、内部布置、热、尘埃及次级辐射，不输出安全设计。"};
 function normalize(raw={}){return Object.fromEntries(lab.controls.map(k=>{const v=Number(raw[k.key]??k.value);return[k.key,Math.max(k.min,Math.min(k.max,Number.isFinite(v)?v:k.value))]}))}
 function at(V,L,F,S){const A=V/L,r=Math.sqrt(A/Math.PI),endArea=2*A,sideArea=2*Math.PI*r*L,frontMass=F*A,rearMass=S*A,sideMass=S*sideArea;return{length:L,radius:r,area:A,endArea,sideArea,frontMass,rearMass,endMass:frontMass+rearMass,sideMass,total:frontMass+rearMass+sideMass}}
 function compute(raw={}){const p=normalize(raw),unconstrained=((p.front+p.side)*p.volume/(p.side*Math.sqrt(Math.PI*p.volume)))**(2/3),optLength=Math.max(2,Math.min(80,unconstrained)),current=at(p.volume,p.length,p.front,p.side),opt=at(p.volume,optLength,p.front,p.side);return{...p,...current,unconstrained,optLength,optTotal:opt.total,saved:Math.max(0,current.total-opt.total),minAtBoundary:unconstrained<2||unconstrained>80}}
 function stageMass(Ra,Rb,retained,lost){if([Ra,Rb,retained,lost].some(x=>!Number.isFinite(x))||Ra<1||Rb<1||retained<0||lost<0)throw Error("invalid stage values");return Ra*(Rb*retained+lost)}
 const fmt=(v,n=2)=>Number(v.toFixed(n)).toLocaleString("zh-CN");
 function render(raw={}){
  const d=compute(raw),min=2,max=80,vals=Array.from({length:241},(_,i)=>at(d.volume,min+(max-min)*i/240,d.front,d.side)),ymax=Math.max(...vals.map(v=>v.total))*1.06,x=L=>74+646*Math.log(L/min)/Math.log(max/min),y=M=>250-176*M/ymax;
  const ink="#24354a",muted="#63748a",blue="#326d9d",gold="#ac792e",green="#51775e";
  const line=(a,b,c,e,col="#d7dfe6",dash="")=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="${col}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  const txt=(a,b,s,anc="start",col=ink,size=14)=>`<text x="${a}" y="${b}" text-anchor="${anc}" fill="${col}" font-size="${size}">${s}</text>`;
  const curve=(key,col,dash="")=>`<polyline points="${vals.map(v=>`${x(v.length).toFixed(2)},${y(v[key]).toFixed(2)}`).join(" ")}" fill="none" stroke="${col}" stroke-width="3" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
  let g=txt(22,30,"固定容积下的几何质量权衡","start",ink,20)+txt(22,53,"规定面密度对应的质量（kg）","start",muted,13);
  for(let i=0;i<=4;i++){const m=ymax*i/4;g+=line(74,y(m),720,y(m))+txt(66,y(m)+4,fmt(m,0),"end",muted,11)}
  for(const l of [2,5,10,20,40,80])g+=line(x(l),250,x(l),256,muted)+txt(x(l),274,l,"middle",muted,12);
  g+=curve("endMass",blue,"8 4")+curve("sideMass",gold,"2 5")+curve("total",green)+line(x(d.optLength),74,x(d.optLength),250,muted,"4 4");
  g+=`<circle cx="${x(d.optLength)}" cy="${y(d.optTotal)}" r="5.5" fill="#fff" stroke="${green}" stroke-width="2"/><circle cx="${x(d.length)}" cy="${y(d.total)}" r="4" fill="${green}"/>`+txt(395,295,"圆柱长度（m，对数刻度）","middle",muted,13)+line(25,320,54,320,blue,"8 4")+txt(60,325,"前后端（虚线）","start",ink,13)+line(244,320,273,320,gold,"2 5")+txt(279,325,"侧壁（点线）","start",ink,13)+line(465,320,494,320,green)+txt(500,325,"合计（实线）","start",ink,13);
  const figure=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 346" role="img" aria-label="固定圆柱内部容积的前后端质量、侧壁质量和总质量" font-family="system-ui,sans-serif"><title>飞船越细长，防护质量越小吗？</title><desc>前后端质量随长度增大而下降；侧壁质量增大。合计存在无约束最小点；空心点为2至80米可选范围内的最小值，实心点为当前参数。面密度为假设而非安全设计。</desc><rect width="760" height="346" rx="10" fill="#faf9f6"/>${g}</svg>`;
  const metrics=[["迎风面积",fmt(d.area)+" m²"],["圆柱半径",fmt(d.radius)+" m"],["前后端质量",fmt(d.endMass,1)+" kg"],["侧壁质量",fmt(d.sideMass,1)+" kg"],["当前合计",fmt(d.total,1)+" kg"],["限定范围内最低质量长度",fmt(d.optLength)+" m"],["限定范围内最低质量",fmt(d.optTotal,1)+" kg"],["相对当前可减少的模型质量",fmt(d.saved,1)+" kg"]];
  return{data:d,figure,metrics,summary:metrics.map(x=>x.join("：")).join("；")}
 }
 function install(M){if(M.byId[lab.id])return M;M.labs.push(lab);M.byId[lab.id]=lab;const C=M.compute,R=M.render;M.compute=(id,raw)=>id===lab.id?compute(raw):C(id,raw);M.render=(id,raw)=>id===lab.id?render(raw):R(id,raw);return M}
 function checks(){let n=0;const ok=(b,msg)=>{if(!b)throw Error(msg);n++},near=(a,b,t,msg)=>ok(Math.abs(a-b)<=t,msg);
  const d=compute();near(d.area,20,1e-12,"front area");near(d.total,2992.665459521202,1e-8,"default total");near(d.optLength,15.67515458854483,1e-9,"opt length");near(d.optTotal,2105.242395766604,1e-8,"opt mass");near(compute({length:80}).total,3308.161838084809,1e-8,"slender case");
  near(compute({length:2}).total,6001.3256549262005,1e-8,"short case");near(compute({length:40}).total,2516.9964865591714,1e-8,"long case");
  const o=at(d.volume,d.optLength,d.front,d.side);near(o.sideMass,2*o.endMass,1e-9,"stationary condition");
  for(const p of [{},{volume:20,front:20,side:30},{volume:500,front:200,side:2},{volume:500,front:20,side:30},{volume:20,front:200,side:2}]){const q=compute(p);for(let i=0;i<=200;i++){const L=2+78*i/200,v=at(q.volume,L,q.front,q.side);near(Math.PI*v.radius**2*L,q.volume,1e-9,"volume closure");ok(v.total+1e-8>=q.optTotal,"minimum across grid");near(v.total,v.endMass+v.sideMass,1e-10,"mass closure")}}
  const a=stageMass(Math.E,Math.E,100,0),b=stageMass(Math.E,Math.E,0,100);near(a,100*Math.exp(2),1e-10,"retained mass");near(b,100*Math.E,1e-10,"lost before braking");ok(a>b,"phase cost");
  const vs=[{},...lab.controls.flatMap(k=>[{[k.key]:k.min},{[k.key]:k.max},{[k.key]:NaN}]),Object.fromEntries(lab.controls.map(k=>[k.key,k.min])),Object.fromEntries(lab.controls.map(k=>[k.key,k.max]))];for(const v of vs){const a=render(v);ok(!/NaN|Infinity|undefined/.test(a.figure+a.summary),"finite");ok(a.figure.startsWith("<svg")&&a.figure.endsWith("</svg>"),"svg")}
  const stub={labs:[],byId:{},compute:id=>"old:"+id,render:id=>"old:"+id};install(stub);install(stub);ok(stub.labs.length===1&&stub.compute("old")==="old:old"&&stub.render(lab.id).figure===render().figure,"integration");return n
 }
 return{lab,compute,render,install,checks,stageMass};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=LSShieldLab;
if(typeof globalThis!=="undefined"&&globalThis.LSModels)LSShieldLab.install(globalThis.LSModels);
