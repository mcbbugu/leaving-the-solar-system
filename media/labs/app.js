"use strict";
function mountLabs(doc,M,win){
 const root=doc.getElementById("labs"),nav=doc.getElementById("lab-nav");
 const make=(tag,cls,txt)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
 for(const lab of M.labs){
  const a=make("a","",lab.title);a.href="#"+lab.id;nav.appendChild(a);
  const section=make("section","lab");section.id=lab.id;
  section.appendChild(make("p","eyebrow",lab.unit+" · 科学实验"));
  section.appendChild(make("h2","",lab.title));
  section.appendChild(make("p","intro",lab.intro));
  const controls=make("div","controls"),inputs={},values=M.defaults(lab.id);
  const graph=make("div","graph"),results=make("dl","results"),status=make("p","sr-only");
  status.setAttribute("role","status");status.setAttribute("aria-live","polite");
  let raf=0,playing=false,start=null;
  const reduced=win.matchMedia&&win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function refresh(announce=false){
   for(const c of lab.controls){const val=values[c.key];inputs[c.key].input.value=String(val);inputs[c.key].out.textContent=M.number(c.format==="pow10"?10**val:val,2)+" "+c.unit;inputs[c.key].input.setAttribute("aria-valuetext",inputs[c.key].out.textContent)}
   const r=M.render(lab.id,values);
   graph.innerHTML=r.figure;
   results.replaceChildren(...r.metrics.map(([k,v])=>{const row=make("div","metric");row.append(make("dt","",k),make("dd","",v));return row}));
   if(announce)status.textContent=r.summary;
  }
  const actions=make("div","actions");
  let play;
  function stop(){playing=false;if(raf)win.cancelAnimationFrame(raf);raf=0;start=null;if(play)play.textContent="播放时间轴"}
  for(const c of lab.controls){
    const wrap=make("div","control"),label=make("label","",c.label),out=make("output",""),input=make("input","");
    input.type="range";input.id=lab.id+"-"+c.key;input.min=String(c.min);input.max=String(c.max);input.step=c.format==="pow10"?"any":String(c.step);input.value=String(c.value);label.htmlFor=input.id;out.htmlFor=input.id;
    input.addEventListener("input",()=>{stop();values[c.key]=Number(input.value);refresh(false)});
    input.addEventListener("change",()=>refresh(true));
    inputs[c.key]={input,out};wrap.append(label,out,input);controls.appendChild(wrap);
  }
  if(lab.animation&&!reduced){
   play=make("button","","播放时间轴");play.type="button";
   function tick(ts){if(!playing)return;if(start===null)start=ts;values[lab.animation]=Math.min(100,(ts-start)/60);refresh(false);if(values[lab.animation]>=100){stop();refresh(true)}else raf=win.requestAnimationFrame(tick)}
   play.addEventListener("click",()=>{if(playing){stop();refresh(true)}else{values[lab.animation]=0;playing=true;start=null;play.textContent="暂停";refresh(false);raf=win.requestAnimationFrame(tick)}});actions.appendChild(play);
  }
  const reset=make("button","secondary","恢复正文设定");reset.type="button";reset.addEventListener("click",()=>{stop();Object.assign(values,M.defaults(lab.id));refresh(true)});actions.appendChild(reset);
  const staticLink=make("a","secondary","打开静态图");staticLink.href="../figures/"+lab.id+".svg";actions.appendChild(staticLink);
  const source=make("a","back","返回对应书稿");source.href="../../chapters/"+({ "LS-U001":"001-meaning-of-leaving.md","LS-U002":"002-conditions-and-deadlines.md","LS-U003":"003-sunlight-and-energy.md","LS-U004":"004-carried-energy-and-heat.md","LS-U005":"005-cost-of-speed.md","LS-U006":"006-propulsion-mass-feedback.md","LS-U007":"007-engine-left-behind.md","LS-U008":"008-interstellar-medium.md","LS-U009":"009-cost-of-a-shield.md","LS-U010":"010-self-repairing-ship.md","LS-U011":"011-factory-that-makes-itself.md","LS-U012":"012-a-small-earth.md","LS-U013":"013-ecosystem-recovery.md","LS-U014":"014-preserving-and-continuing-life.md","LS-U015":"015-born-on-the-ship.md","LS-U016":"016-inheriting-capabilities.md","LS-U018":"018-before-we-arrive.md"}[lab.unit]);
  section.append(controls,actions,graph,results,status,make("p","note",lab.note),source);
  root.appendChild(section);refresh();
 }
 const hash=win.location.hash.slice(1);if(M.byId[hash])doc.getElementById(hash)?.scrollIntoView();
}
mountLabs(document,globalThis.LSModels,window);
