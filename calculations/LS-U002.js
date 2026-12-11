// LS-U002; node or standard JS; fixed distance in light-years and Julian years.
// q: kg/day; recovery ratio dimensionless; days per Julian year = 365.25.
// Illustrative balance, not a life support sizing or trajectory simulation.
const D=4.24,q=4,days=365.25,eta=.98,T=10,B=2.5;
const at=(arrival,t,post)=>B-t+(t>arrival||t===arrival&&post?2:0);
const rows=[2,4].map(a=>({arrival_day:a,minimum:Math.min(at(a,a,false),at(a,4,true)),final:at(a,4,true)}));
const results={D,roundTrip:2*D,shipment:D/.1,reactive:D+D/.1,waterLoss10y:q*(1-eta)*days*T,waterWithoutRecovery:q*days*T,rows};
if(rows[0].minimum!==.5||rows[1].minimum!==-1.5||rows.some(r=>r.final!==.5)||Math.abs(results.waterLoss10y-292.2)>1e-9||Math.abs(results.reactive-46.64)>1e-9)throw Error("numeric mismatch");
console.log(JSON.stringify(results,null,2));
