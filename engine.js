function resolve(events,t,rain){
 const e=events.findLast(x=>x.start<=t)||events.at(-1)
 return {event:e,activity:rain&&e.rain?e.rain:e.activity}
}
function validate(p){
 const str=s=>typeof s==='string'&&s.trim()&&s.length<=100
 if(p?.version!==1||!Array.isArray(p.npcs)||!p.npcs.length||
 !p.npcs.every(n=>str(n?.name)&&Array.isArray(n.events)&&n.events.length&&
 n.events.every((e,i,a)=>Number.isInteger(e?.start)&&e.start>=0&&e.start<1440&&
 (!i||e.start>a[i-1].start)&&str(e.activity)&&(e.rain===''||str(e.rain)))))
 throw Error('Invalid project')
 return p
}
if(typeof module!=='undefined')module.exports={resolve,validate}
