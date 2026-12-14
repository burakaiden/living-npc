const $=id=>document.getElementById(id)
const time=t=>[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':')
const node=(parent,tag,text,click)=>{
 const el=document.createElement(tag)
 el.textContent=text
 if(click)el.onclick=click
 parent.append(el)
 return el
}
let project={version:1,npcs:[{name:'Selim',events:[
 [60,'Sleeping'],[390,'Having breakfast'],[420,'Opening the shop'],[540,'Reading the newspaper'],[750,'Having lunch'],[900,'Going to the coffeehouse','Staying at the shop'],[1020,'Working at the shop'],[1320,'Relaxing']
].map(([start,activity,rain=''])=>({start,activity,rain}))}]}
const key='living-npc-v1'
try{project=validate(JSON.parse(localStorage.getItem(key)))}catch{}
let index=0,editing,timer
const npc=()=>project.npcs[index]
const colors=['#a9a3f0','#ffd48b','#8fc6ff','#77d6bd','#ecaca5','#c3e989','#8fc6ff','#e2aff3']
for(let i=0;i<=24;i+=3)node($('ticks'),'span',String(i).padStart(2,'0'))
function tick(){
 const t=+$('seek').value,rain=$('weather').selectedIndex===1
 const events=npc().events,r=resolve(events,t,rain)
 $('clock').textContent=time(t)
 $('now').textContent=r.activity
 $('state').textContent=npc().name+(rain&&r.event.rain?' · Rain override active':' · Daily schedule')
 Array.from($('rows').children).forEach((row,i)=>row.classList.toggle('on',events[i]===r.event))
}
function render(){
 try{localStorage.setItem(key,JSON.stringify(project));$('info').textContent='Saved in this browser.'}
 catch{$('info').textContent='Export JSON to keep a copy.'}
 $('who').replaceChildren(...project.npcs.map(n=>new Option(n.name)))
 $('who').selectedIndex=index
 $('removeNpc').hidden=project.npcs.length===1
 const events=npc().events
 $('rows').replaceChildren()
 $('bar').replaceChildren()
 const points=[...new Set([0,...events.map(e=>e.start),1440])]
 points.slice(0,-1).forEach((t,i)=>{
  const e=resolve(events,t,false).event
  const b=node($('bar'),'button',e.activity,()=>{$('seek').value=t;tick()})
  b.title=time(t)+' · '+e.activity
  b.style.width=(points[i+1]-t)/14.4+'%'
  b.style.background=colors[events.indexOf(e)%colors.length]
 })
 events.forEach((e,i)=>{
  const row=node($('rows'),'div','')
  row.className='row'
  node(row,'time',time(e.start)).style.color=colors[i%colors.length]
  node(row,'span',e.activity)
  node(row,'small',e.rain?'☂ '+e.rain:'')
  node(row,'button','Edit',()=>edit(e))
 })
 tick()
}
function edit(e){
 editing=e
 $('start').value=e?time(e.start):''
 $('activity').value=e?.activity||''
 $('rain').value=e?.rain||''
 $('del').hidden=!e||npc().events.length===1
 $('edit').showModal()
}
$('form').onsubmit=ev=>{
 ev.preventDefault()
 const [h,m]=$('start').value.split(':').map(Number)
 const start=h*60+m,activity=$('activity').value.trim(),rain=$('rain').value.trim()
 if(!activity)return alert('Enter an activity.')
 if(npc().events.some(e=>e!==editing&&e.start===start))return alert('Another activity already starts at this time.')
 npc().events=npc().events.filter(e=>e!==editing).concat({start,activity,rain}).sort((a,b)=>a.start-b.start)
 $('edit').close();render()
}
$('del').onclick=()=>{
 if(!confirm('Delete this activity?'))return
 npc().events=npc().events.filter(e=>e!==editing)
 $('edit').close();render()
}
$('cancel').onclick=()=>$('edit').close()
$('add').onclick=()=>edit(null)
$('who').onchange=()=>{index=$('who').selectedIndex;render()}
function nameNpc(create){
 const name=prompt('Character name',create?'':npc().name)?.trim()
 if(!name)return
 if(name.length>100||project.npcs.some((n,i)=>n.name===name&&(create||index!==i)))return alert('Choose a unique name of up to 100 characters.')
 if(create)index=project.npcs.push({name,events:[{start:0,activity:'At home',rain:''}]})-1
 else npc().name=name
 render()
}
$('rename').onclick=()=>nameNpc(false)
$('addNpc').onclick=()=>nameNpc(true)
$('removeNpc').onclick=()=>{
 if(project.npcs.length>1&&confirm('Delete '+npc().name+' and their entire routine?')){
 project.npcs.splice(index,1);index=0;render()}
}
$('seek').oninput=$('weather').onchange=tick
$('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null;$('play').textContent='▶ Play';return}
 $('play').textContent='Ⅱ Pause'
 timer=setInterval(()=>{$('seek').value=(+$('seek').value + Number($('speed').value))%1440;tick()},1000)
}
$('save').onclick=()=>{
 const a=document.createElement('a')
 a.download='living-npc.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(project,null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
$('load').onclick=()=>$('file').click()
$('file').onchange=async()=>{
 try{
 const p=validate(JSON.parse(await $('file').files[0].text()))
 if(confirm('Replace all current schedules with the imported schedules?')){project=p;index=0;render()}
 }catch{alert('Invalid Living NPC v1 file.')}
 $('file').value=''
}
render()
