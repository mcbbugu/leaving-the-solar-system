const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
class El {
 constructor(tag){this.tag=tag;this.children=[];this.h={};this.attrs={};this.textContent=''}
 append(...args){this.children.push(...args)}
 appendChild(x){this.append(x);return x}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.h[k]=v}
 replaceChildren(...args){this.children=args}
 scrollIntoView(){}
}
function run(reduce){
 const labs=new El('root'),nav=new El('nav');
 const doc={createElement:t=>new El(t),getElementById:id=>id==='labs'?labs:id==='lab-nav'?nav:labs.children.find(c=>c.id===id)};
 const raf=new Map();let next=0;
 const context=vm.createContext({document:doc,window:{location:{hash:'#travel'},matchMedia:()=>({matches:reduce}),requestAnimationFrame:f=>(raf.set(++next,f),next),cancelAnimationFrame:k=>raf.delete(k)}});
 const dir=path.resolve(__dirname,'../../media/labs');const entry=fs.readFileSync(path.join(dir,'index.html'),'utf8');
 for(const m of entry.matchAll(/<script src="([^"]+)"><\/script>/g)) vm.runInContext(fs.readFileSync(path.join(dir,m[1]),'utf8'),context,{filename:m[1]});
 a.equal(labs.children.length,21);a.equal(nav.children.length,21);
 const sec=id=>doc.getElementById(id);
 function access(id,key){
   const s=sec(id),[,, ,controls,actions,graph,results,status]=s.children;
   const input=controls.children.flatMap(c=>c.children).find(c=>c.id===id+'-'+key);
   return {input,controls,actions,graph,results,status,reset:actions.children.find(b=>b.textContent==='恢复正文设定'),play:actions.children.find(b=>b.textContent==='播放时间轴')};
 }
 const t=access('travel','logSpeed'), orig=t.graph.innerHTML, originalValue=t.input.value;
 t.input.value='3';t.input.h.input();t.input.h.change();
 a.equal(t.input.attrs['aria-valuetext'],'1,000 km/s');a.notEqual(t.graph.innerHTML,orig);a.ok(t.status.textContent);
 t.reset.h.click();a.equal(t.graph.innerHTML,orig);a.equal(t.input.value,originalValue);
 const s=access('signal','progress');a.equal(s.input.value,'100');
 if(reduce){a.equal(s.play,undefined);s.input.value='50';s.input.h.input();a.equal(s.input.value,'50');s.reset.h.click();a.equal(s.input.value,'100')}
 else {s.play.h.click();a.equal(s.play.textContent,'暂停');
   const step=ms=>{const [i,f]=raf.entries().next().value;raf.delete(i);f(ms)};
   step(10);step(610);a.equal(s.input.value,'10');s.play.h.click();a.equal(raf.size,0);a.equal(s.input.value,'10');a.equal(s.play.textContent,'播放时间轴'); s.reset.h.click();a.equal(s.input.value,'100')}
 const p=access('population-momentum','skew');const metrics=()=>p.results.children.map(x=>x.children[1].textContent);
 a.ok(metrics().includes('182.5 人 · 40 年'));p.input.value='0';p.input.h.input();p.input.h.change();a.ok(metrics().includes('120 人 · 0 年'));a.ok(metrics().includes('观察期未发现'));p.reset.h.click();a.ok(metrics().includes('182.5 人 · 40 年'));
 const multiple={}; for(const l of labs.children){
   const svg=l.children.find(c=>c.className==='graph').innerHTML;
   for (const m of svg.matchAll(/\sid="([^"]+)"/g)) (multiple[m[1]]??=[]).push(l.id);
 }
 const dup=Object.fromEntries(Object.entries(multiple).filter(([,v])=>v.length>1));
 a.deepEqual(dup.title,['genetic-continuity','population-momentum','skill-continuity','scout-decision']);a.deepEqual(dup.desc,dup.title);
 return {reducedMotionStub:reduce,scripts:[...entry.matchAll(/<script src=/g)].length,labs:labs.children.length,travel:'17→1000→17 km/s',signal:reduce?'manual 100→50→100; no play':'play 0→10, pause leaves 10, reset 100',population:'182.5→120→182.5',duplicateInlineSvgIds:dup};
}
console.log(JSON.stringify([run(false),run(true)],null,2));
