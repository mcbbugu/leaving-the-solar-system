"use strict";
// Pure deterministic numerical models shared by interactive and static figures.
const LSModels = (function makeModels(){
 const AU=149597870700,C=299792458,Y=31557600,S=1361,MU=1.32712440041279419e20,SIGMA=5.670374419e-8;
 const colors={ink:"#24354a",muted:"#63748a",line:"#d8e1e8",blue:"#326d9d",gold:"#ac792e",red:"#b25144",green:"#367d6a",bg:"#faf9f6"};
 const n=(v,d=2)=>Math.abs(v)>0&&Math.abs(v)<.001?v.toExponential(2):Number(v.toFixed(d)).toLocaleString("zh-CN");
 const esc=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const line=(x,y,X,Y,c=colors.line,w=1,dash="")=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
 const txt=(x,y,s,opt={})=>`<text x="${x}" y="${y}" text-anchor="${opt.anchor||"start"}" font-size="${opt.size||15}" fill="${opt.color||colors.ink}" font-weight="${opt.bold?600:400}">${esc(s)}</text>`;
 const circle=(x,y,c=colors.blue,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const rect=(x,y,w,h,c,rx=5)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${c}"/>`;
 const poly=(p,c,w=3,dash="")=>`<polyline points="${p.map(([x,y])=>`${x.toFixed(2)},${y.toFixed(2)}`).join(" ")}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:""}/>`;
 const svg=(title,description,content,h=330)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" width="760" height="${h}" role="img" aria-label="${esc(title)}" font-family="system-ui, sans-serif"><title>${esc(title)}</title><desc>${esc(description)}</desc>${rect(0,0,760,h,colors.bg,10)}${txt(24,30,title,{size:19,bold:true})}${content}</svg>`;
 const legend=(items,y=305)=>items.map(([label,c],i)=>line(30+i*235,y-5,52+i*235,y-5,c,3)+txt(61+i*235,y,label,{size:13,color:colors.muted})).join("");
 function chart({title,description,xmin=0,xmax,ymin=0,ymax,xticks,yticks,xlabel,ylabel,curves=[],marks=[],legends=[],log=false}){
   const x=v=>70+(log?(Math.log(v)-Math.log(xmin))/(Math.log(xmax)-Math.log(xmin)):(v-xmin)/(xmax-xmin))*646;
   const y=v=>253-(v-ymin)/(ymax-ymin)*187;
   let g=txt(20,55,ylabel,{size:13,color:colors.muted});
   for(const v of yticks){g+=line(70,y(v),716,y(v))+txt(61,y(v)+5,n(v,2),{anchor:"end",size:12,color:colors.muted})}
   for(const v of xticks){g+=line(x(v),253,x(v),259,colors.muted)+txt(x(v),276,n(v,2),{anchor:"middle",size:12,color:colors.muted})}
   g+=line(70,66,70,253,colors.muted)+line(70,253,716,253,colors.muted)+txt(393,294,xlabel,{anchor:"middle",size:13,color:colors.muted});
   for(const v of curves){g+=poly(v.points.map(([a,b])=>[x(a),y(b)]),v.color,3,v.dash)}
   for(const m of marks){g+=circle(x(m.x),y(m.y),m.color||colors.blue);if(m.text)g+=txt(x(m.x)+ (m.align==="left"?-9:9),y(m.y)-9,m.text,{anchor:m.align==="left"?"end":"start",size:13,color:m.color||colors.blue,bold:true})}
   if(legends.length)g+=legend(legends,320);
   return svg(title,description,g,342);
 }
 const sample=(min,max,fn,count=100,log=false)=>Array.from({length:count+1},(_,i)=>{const t=log?min*(max/min)**(i/count):min+(max-min)*i/count;return [t,fn(t)]});
 const ctl=(key,label,min,max,step,value,unit="",format="plain")=>({key,label,min,max,step,value,unit,format});
 const labs=[
 {id:"travel",unit:"LS-U001",title:"01 · 星际航行的距离尺度",intro:"改变恒定巡航速度，比较固定的两段距离；这是运动学尺度，不是航线预测。",controls:[ctl("logSpeed","巡航速度",1,5,.01,Math.log10(17),"km/s","pow10")],note:"起点取固定距离的原点，直线匀速，不计加减速、引力与相对论。光年是距离单位。"},
 {id:"water",unit:"LS-U002",title:"02 · 水回收的补给需求",intro:"比较有无回收时的净补水量。高回收率本身不能证明整个系统更轻或更可靠。",controls:[ctl("rate","水回收率",0,100,.5,98,"%"),ctl("years","持续运行时间",1,100,1,10,"年")],note:"固定处理流量4 kg/日，稳定回收率；不计初始充水、设备质量、电力、备件、额外损失。100%是理想设定。"},
 {id:"inventory",unit:"LS-U002",title:"03 · 同样的物资，不同的到达时刻",intro:"移动补给日期，观察任务是否在到货前就出现缺口。",controls:[ctl("arrival","补给抵达时间",.5,4,.1,4,"天")],note:"初始2.5 kg，需求1 kg/日，补给2 kg，任务4日。零线以下为计划累计缺口，不是负物理库存；中断后活动不会自动恢复。"},
 {id:"signal",unit:"LS-U002",title:"04 · 有些帮助注定赶不上",intro:"调节固定端点距离、假想货运速度，沿时间轴查看故障报告和回复。",controls:[ctl("distance","固定端点距离",.1,10,.01,4.24,"光年"),ctl("fraction","假想货运速度",.01,.5,.01,.1,"c"),ctl("progress","时间轴进度",0,100,1,100,"%")],animation:"progress",note:"静止端点、光速通信、地球立即回复；货运从收到求助后才发出，速度为假设。不代表0.1c货运已可实现。动画时间压缩，不是实际运动画面。"},
 {id:"sunlight",unit:"LS-U003",title:"05 · 太阳能与理想储能的航程",intro:"调整面积、持续负载及目标距离，比较直接发电与累计电能的两个不同判据。",controls:[ctl("area","有效采光面积",10,1000,10,100,"m²"),ctl("load","持续用电负载",.1,10,.1,1,"kW"),ctl("distance","目标日心距离",2,120,1,120,"AU")],note:"1 AU起步，η=30%，50 km/s径向匀速，零初始储能；无限无损储能是理想上界。不计推进和设备质量；若起始功率不足则不能从起点维持。"},
 {id:"rtg",unit:"LS-U004",title:"06 · 百年供电的思想实验",intro:"比较以毅力号MMRTG初始参数为参照的衰变功率与固定负载。",controls:[ctl("units","假想设备数量",1,40,1,10,"台"),ctl("years","任务持续时间",10,200,5,100,"年")],note:"110 W、45 kg/台、88年近似半衰期，恒转换效率；14年是标称运行寿命，不能将百年外推当作设备寿命保证。不计储能/热控/配电质量。"},
 {id:"radiator",unit:"LS-U004",title:"07 · 深空散热所需的表面积",intro:"改变排热功率和绝对温度，观察辐射面积的四次方依赖。",controls:[ctl("heat","排热功率",1,1000,1,100,"kW"),ctl("temp","散热表面温度",250,600,10,300,"K")],note:"发射率0.9，背景吸收可忽略，均匀等温有效发射面积，非单面投影；不计真实热传输、遮挡和结构。"},
 {id:"carnot",unit:"LS-U004",title:"08 · 效率与散热面积的权衡",intro:"改变冷端温度比例，考察固定热源温度下的理想热机，而非整船最优设计。",controls:[ctl("hot","热源温度",400,1000,20,600,"K"),ctl("power","固定电功率",.1,10,.1,1,"kW"),ctl("ratio","冷端 / 热源温度",.1,.95,.01,.75,"")],note:"可逆卡诺极限、全部机械功转换成电、冷端与辐射器等温、发射率0.9；仅发电余热。可逆极限不保证有限装置的实际功率。图中超范围面积截断。"}
 ];
 const byId=Object.fromEntries(labs.map(l=>[l.id,l]));
 function defaults(id){return Object.fromEntries(byId[id].controls.map(c=>[c.key,c.value]))}
 function normalize(id,values={}){return Object.fromEntries(byId[id].controls.map(c=>{let v=Number(values[c.key]??c.value);if(!Number.isFinite(v))v=c.value;return[c.key,Math.max(c.min,Math.min(c.max,v))]}))}
 function compute(id,raw={}){
   const p=normalize(id,raw);
   switch(id){
   case "travel": {const speed=10**p.logSpeed;return{...p,speed,auYears:100000*AU/(speed*1000)/Y,starYears:4.24*C/(speed*1000),lightFraction:speed*1000/C}}
   case "water": {const total=4*365.25*p.years;return{...p,total,net:total*(1-p.rate/100)}}
   case "inventory": {const before=2.5-p.arrival,final=.5;return{...p,before,final,minimum:Math.min(before,final),shortfall:Math.max(0,-before),continuous:before>=0}}
   case "signal": {const one=p.distance,round=2*one,cargo=one+one/p.fraction;return{...p,one,round,cargo,time:round*p.progress/100}}
   case "sunlight": {const p1=S*.3*p.area,pl=p.load*1000,x=p.distance;const k=p1/pl;const ej=p1*AU/50000*(1-1/x)/3.6e9,need=pl*AU/50000*(x-1)/3.6e9;return{...p,p1,pl,k,instant:p1/x**2,direct:k>=1?Math.sqrt(k):null,storage:k>=1?k:null,harvest:ej,demand:need,net:ej-need}}
   case "rtg": {const f=2**(-p.years/88),l=Math.log(2)/88,initial=p.units*110;return{...p,initial,end:initial*f,mass:45*p.units,total:initial*8766*(1-f)/l/1e6,demand:8766*p.years/1000}}
   case "radiator": return{...p,area:p.heat*1000/(.9*SIGMA*p.temp**4)}
   case "carnot": {const cold=p.hot*p.ratio,eta=1-p.ratio,waste=p.power*1000*(1/eta-1),area=waste/(.9*SIGMA*cold**4),opt=p.power*1000/(.9*SIGMA*(p.hot*.75)**3*(p.hot*.25));return{...p,cold,eta,waste,area,opt}}
   default:throw Error("Unknown experiment "+id)
   }
 }
 function render(id,raw={}){
  const d=compute(id,raw);let figure,metrics,description;
  const b=colors.blue,g=colors.gold,o=colors.red,m=colors.muted;
  const metricsText=()=>metrics.map(([k,v])=>k+"："+v).join("；");
  if(id==="travel"){
   metrics=[["巡航速度",n(d.speed)+" km/s"],["10 万 AU",n(d.auYears,1)+" 年"],["4.24 光年",n(d.starYears,1)+" 年"],["光速比例",n(100*d.lightFraction,5)+"%"]];
   description="对数距离轴，显示固定距离和当前巡航时间。";
   const xx=x=>70+Math.log10(x)/Math.log10(300000)*625;
   let c=line(70,180,695,180,m,2);
   for(const x of [1,10,100,1000,10000,100000])c+=line(xx(x),174,xx(x),187,m)+txt(xx(x),205,n(x,0),{size:12,anchor:"middle",color:m});
   const targets=[[100000,"10 万 AU",d.auYears,110,b],[4.24*C*Y/AU,"4.24 光年",d.starYears,65,g]];
   for(const [dist,label,t,yy,col] of targets)c+=line(xx(dist),180,xx(dist),yy,col,2)+circle(xx(dist),180,col)+txt(xx(dist)-9,yy-4,label+" · "+n(t,1)+" 年",{anchor:"end",bold:true,color:col});
   c+=txt(383,230,"距固定原点（AU，对数刻度）",{anchor:"middle",size:13,color:m})+txt(24,279,"匀速 "+n(d.speed)+" km/s",{bold:true})+txt(24,303,"不计加速、制动、引力与目标运动",{size:13,color:m});
   figure=svg("星际航行的距离尺度",description,c);
  }else if(id==="water"){
   metrics=[["无回收的补水",n(d.total,1)+" kg"],["回收后的净补水",n(d.net,1)+" kg"]];
   description="以相同线性质量尺度对比总用水与净补水。";
   const w=650;let c=txt(28,80,"无回收 · "+n(d.total,1)+" kg",{bold:true})+rect(28,94,w,28,"#a8b7c5")+txt(28,173,"当前回收率 · "+n(d.net,1)+" kg",{bold:true,color:b})+rect(28,187,w,28,"#e3e9ed")+rect(28,187,w*d.net/d.total,28,b)+txt(28,258,"回收率 "+n(d.rate,1)+"% · "+d.years+" 年",{size:15})+txt(28,286,"长度按同一质量比例绘制；不含初始充水",{size:13,color:m});
   figure=svg("水循环与补给",description,c);
  }else if(id==="inventory"){
   metrics=[["抵达前账面余额",n(d.before)+" kg"],["计划期末账面余额",n(d.final)+" kg"],["到货前未满足需求",n(d.shortfall)+" kg"],["连续活动",d.continuous?"可维持（本模型）":"出现中断"]];
   description="比较第2天及时补给与当前补给时间。虚线为已发生中断后的计划余额，不代表实际负库存。";
   const timely=[[0,2.5],[2,.5],[2,2.5],[4,.5]];
   const p=[[0,2.5],[Math.min(d.arrival,2.5),2.5-Math.min(d.arrival,2.5)]];
   let curves=[{points:timely,color:b}];
   if(d.arrival<=2.5){p.push([d.arrival,4.5-d.arrival],[4,.5]);curves.push({points:p,color:g})}
   else{curves.push({points:p,color:g},{points:[[2.5,0],[d.arrival,d.before],[d.arrival,d.before+2],[4,.5]],color:o,dash:"7 5"})}
   figure=chart({title:"补给抵达时间决定连续活动",description,xmax:4,ymin:-2,ymax:5,xticks:[0,1,2,3,4],yticks:[-2,0,2,4],xlabel:"任务时间（天）",ylabel:"计划余额（kg）",curves,legends:[["第2天补给",b],["当前计划",g],["中断后账面值",o]]});
  }else if(id==="signal"){
   metrics=[["单程光行时",n(d.one)+" 年"],["即时回复下限",n(d.round)+" 年"],["事后假想货运抵达",n(d.cargo)+" 年"],["当前时间轴",n(d.time)+" 年"]];
   description="时间向下，固定远方端点发出故障报告，光速传到地球再回复。货运时间另列。";
   const x1=156,x2=605,y0=82,ym=169,y2=256;
   const t=d.progress/100, px=t<=.5?x2+(x1-x2)*t*2:x1+(x2-x1)*(t-.5)*2,py=y0+(y2-y0)*t;
   let c=txt(x1,61,"地球",{anchor:"middle",bold:true})+txt(x2,61,"远方定居点",{anchor:"middle",bold:true})+line(x1,y0,x1,y2,m,1,"4 5")+line(x2,y0,x2,y2,m,1,"4 5")+line(x2,y0,x1,ym,g,3)+line(x1,ym,x2,y2,b,3)+txt(380,110,"故障报告 · "+n(d.one)+" 年",{anchor:"middle",color:g})+txt(380,213,"修复指令 · "+n(d.one)+" 年",{anchor:"middle",color:b})+circle(x2,y0,g)+circle(x1,ym,g)+circle(x2,y2,b)+circle(px,py,colors.red,8)+txt(x2-10,y2+21,n(d.round)+" 年后",{anchor:"end"})+txt(28,303,"时间向下 · 固定端点 · 货运另需 "+n(d.cargo)+" 年（含求助传播）",{size:13,color:m});
   figure=svg("地球回复的因果下限",description,c);
  }else if(id==="sunlight"){
   metrics=[["目标处直接发电",n(d.instant)+" W"],["直供距离上界",d.direct===null?"起始功率不足":n(d.direct)+" AU"],["理想储能距离上界",d.storage===null?"起始功率不足":n(d.storage)+" AU"],["目标累计发电 / 需求",n(d.harvest)+" / "+n(d.demand)+" MWh"],["净能量差",n(d.net)+" MWh"]];
   description="累计发电与固定负载需求使用同一MWh轴，日心距离为对数刻度。";
   const top=Math.max(d.harvest,d.demand)*1.13,xx=d.distance;
   figure=chart({title:"太阳能累计收支",description,xmin:1,xmax:xx,log:true,ymax:top,xticks:[...new Set([1,...[2,5,10,30,100].filter(x=>x<xx*.85),xx])],yticks:[0,top/4,top/2,top*.75,top],xlabel:"日心距离（AU，对数刻度）",ylabel:"累计电能（MWh）",curves:[{points:sample(1,xx,x=>d.p1*AU/50000*(1-1/x)/3.6e9,100,true),color:g},{points:sample(1,xx,x=>d.pl*AU/50000*(x-1)/3.6e9,100,true),color:b}],legends:[["累计太阳发电",g],["累计用电需求",b]]});
  }else if(id==="rtg"){
   metrics=[["初始电功率",n(d.initial/1000)+" kW"],["末期电功率",n(d.end/1000)+" kW"],["设备质量参照",n(d.mass,0)+" kg"],["累计发电 / 需求",n(d.total,1)+" / "+n(d.demand,1)+" MWh"]];
   description="只考虑衰变的理想外推，与固定1kW负载比较。";
   const top=Math.max(1,d.initial/1000)*1.14;
   figure=chart({title:"携带式能源随时间衰退",description,xmax:d.years,ymax:top,xticks:[0,d.years*.25,d.years*.5,d.years*.75,d.years],yticks:[0,top/4,top/2,top*.75,top],xlabel:"任务时间（年）",ylabel:"电功率（kW）",curves:[{points:sample(0,d.years,t=>d.initial/1000*2**(-t/88)),color:b},{points:[[0,1],[d.years,1]],color:g,dash:"7 5"}],legends:[["衰变模型发电",b],["1 kW固定负载",g]]});
  }else if(id==="radiator"){
   metrics=[["有效发射面积",n(d.area,2)+" m²"],["等面积正方形边长",n(Math.sqrt(d.area),2)+" m"]];
   description="固定排热功率下，有效发射面积随绝对温度变化。";
   const f=t=>d.heat*1000/(.9*SIGMA*t**4),top=f(250)*1.12;
   figure=chart({title:"冷端温度越低，辐射面积越大",description,xmin:250,xmax:600,ymax:top,xticks:[250,300,400,500,600],yticks:[0,top/4,top/2,top*.75,top],xlabel:"辐射表面温度（K）",ylabel:"有效发射面积（m²）",curves:[{points:sample(250,600,f),color:b}],marks:[{x:d.temp,y:d.area,text:n(d.area,1)+" m²",align:d.temp>480?"left":"right"}]});
  }else if(id==="carnot"){
   metrics=[["冷端温度",n(d.cold,1)+" K"],["卡诺效率",n(d.eta*100,1)+"%"],["发电余热",n(d.waste/1000)+" kW"],["当前理论面积下界",n(d.area,2)+" m²"],["模型最小面积下界（比例0.75）",n(d.opt,2)+" m²"]];
   description="在固定热源温度与电功率下，面积下界在冷端比例0.75处最小；纵轴顶部截断。";
   const f=x=>d.power*1000/(.9*SIGMA*(d.hot*x)**3*(d.hot*(1-x))),top=d.opt*5;
   figure=chart({title:"卡诺效率与散热面积不是同一目标",description,xmin:.1,xmax:.95,ymax:top,xticks:[.1,.25,.5,.75,.95],yticks:[0,top/4,top/2,top*.75,top],xlabel:"冷端温度 / 热源温度（无量纲）",ylabel:"面积下界（m²，顶部截断）",curves:[{points:sample(.1,.95,x=>Math.min(top,f(x))),color:g}],marks:[{x:.75,y:d.opt,text:"理论最小点",color:b,align:"left"},{x:d.ratio,y:Math.min(top,d.area),color:o}],legends:[["面积下界",g],["理论最小点",b],["当前设定（可截断）",o]]});
  }
  return {data:d,figure,metrics,summary:metricsText()};
 }
 function extra(){
  const r=colors;
  const xx=x=>70+Math.log10(x)/Math.log10(300000)*625;
  let b=line(70,174,695,174,r.muted,2);
  for(const x of [1,10,100,1000,10000,100000])b+=line(xx(x),169,xx(x),180,r.muted)+txt(xx(x),197,n(x,0),{size:12,anchor:"middle",color:r.muted});
  b+=line(xx(120),174,xx(120),69,r.gold,2)+circle(xx(120),174,r.gold)+txt(xx(120),59,"日球层顶 · 代表尺度120 AU",{anchor:"middle",size:13,color:r.gold,bold:true});
  b+=rect(xx(2000),115,xx(5000)-xx(2000),22,"#a8bfcc",3)+txt((xx(2000)+xx(5000))/2,108,"内缘估计",{anchor:"middle",size:12})+rect(xx(10000),115,xx(100000)-xx(10000),22,"#c2cad2",3)+txt((xx(10000)+xx(100000))/2,108,"外缘估计",{anchor:"middle",size:12})+txt(640,158,"奥尔特云范围",{anchor:"end",size:13,color:r.muted});
  b+=txt(383,226,"日心距离（AU，对数刻度）",{anchor:"middle",size:13,color:r.muted})+txt(25,267,"120 AU 是局部观测的代表尺度；奥尔特云边缘尚不确定。",{size:14})+txt(25,292,"不把两种物理关系视为固定同心球面。",{size:14,color:r.muted});
  const boundary=svg("两种太阳系疆域的距离尺度","日球层顶代表距离120 AU；奥尔特云内缘2000至5000 AU、外缘估计10000至100000 AU。",b);
  const escape=chart({title:"太阳逃逸速度随距离变化",description:"理想太阳二体模型，1AU约42.12km/s，120AU约3.85km/s。",xmin:1,xmax:100000,log:true,ymax:45,xticks:[1,10,100,1000,10000,100000],yticks:[0,10,20,30,40],xlabel:"日心距离（AU，对数刻度）",ylabel:"日心逃逸速度（km/s）",curves:[{points:sample(1,100000,x=>Math.sqrt(2*MU/(x*AU))/1000,120,true),color:r.blue}],marks:[{x:120,y:Math.sqrt(2*MU/(120*AU))/1000,text:"120 AU · 3.85 km/s"}]});
  const harvest=chart({title:"固定匀速航行中的累计太阳能比例",description:"以无限远积分极限为100%，10AU为90%，100AU为99%。",xmin:1,xmax:100,log:true,ymax:110,xticks:[1,2,5,10,20,50,100],yticks:[0,25,50,75,100],xlabel:"日心距离（AU，对数刻度）",ylabel:"占理论总量（%）",curves:[{points:sample(1,100,x=>100*(1-1/x),100,true),color:r.gold}],marks:[{x:10,y:90,text:"90%"},{x:100,y:99,text:"99%",align:"left"}]});
  let flow=rect(260,54,240,49,"#ecd9b6")+txt(380,84,"热源输入 · 3.33 kW",{anchor:"middle",bold:true})+line(380,103,380,125,r.gold,5)+rect(260,125,240,44,"#dce6ec")+txt(380,152,"发电 · 效率30%",{anchor:"middle",bold:true});
  flow+=poly([[260,147],[140,147],[140,243]],r.gold,10)+txt(152,192,"机组余热 2.33 kW",{color:r.gold,size:14})+poly([[500,147],[625,147],[625,181]],r.blue,5)+txt(611,133,"电力 1 kW",{anchor:"end",color:r.blue,size:14})+rect(558,181,134,37,"#dce6ec")+txt(625,205,"船内设备",{anchor:"middle"})+line(625,218,625,243,r.gold,5)+rect(95,243,597,41,"#ecd9b6")+txt(393,269,"整船最终排热 · 3.33 kW",{anchor:"middle",bold:true})+txt(25,309,"稳态；电力全部在船内耗散；无其他能量出入。",{size:13,color:r.muted});
  const heat=svg("整船能量边界与排热","热源3.33kW，发电余热2.33kW，电负载热1kW，整船最终排热3.33kW。",flow);
  return{boundary,escape,harvest,heat};
 }
 return {labs,byId,defaults,normalize,compute,render,extra,number:n};
})();
if(typeof module!=="undefined"&&module.exports) module.exports=LSModels;
if(typeof globalThis!=="undefined")globalThis.LSModels=LSModels;
