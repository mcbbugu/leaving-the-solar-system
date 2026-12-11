// LS-U019, units g, m², ly, coordinate yr. Nominal estimates only.
function audit(){
  let count=0;const eq=(a,b)=>{if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error(`${a} != ${b}`);count++};
  const area=100000,film=.00076,total=.00086,proto=.7,D=4.24,obs=1,deadline=130,bits=1000;
  eq(area*film,76);eq(area*total,86);eq(area*(total-film),10);eq(area*proto/1000,70);eq(proto/film,921.0526315789474);eq(area/(105*68),14.005602240896359);
  const old=95+46,newer=75+46;
  eq(old,141);eq(newer,121);eq(old+D+obs,146.24);eq(newer+D+obs,126.24);eq(deadline-old-D-obs,-16.24);eq(deadline-newer-D-obs,3.76);eq(bits/(deadline-newer-D-obs),265.9574468085106);eq(D/.2,21.2);
  for(let A=1;A<=100000;A+=997){for(const m of [0,1,10,11,100]){
    eq((film+m/A)*A,film*A+m);
    eq(total*A-film*A,A*(total-film));
  }}
  for(let t=0;t<=160;t++){const slack=deadline-t-D-obs;eq(slack+t+D+obs,deadline);eq((slack>=0)?1:0,(t+D+obs<=deadline)?1:0)}
  return {count,filmG:area*film,totalG:area*total,extraG:area*(total-film),prototypeKg:area*proto/1000,ratio:proto/film,oldSlack:deadline-old-D-obs,newSlack:deadline-newer-D-obs,minimumBitsPerYear:bits/(deadline-newer-D-obs)};
}
console.log(JSON.stringify(audit(),null,2));
