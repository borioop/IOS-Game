import {pose,drawPlayer} from './player2d.mjs'

// Work on a private fitting. Pricing and ownership remain in look48.
export function fitting88(player,choices,price){
 const draft={...player,ink:[...player.ink]}
 const changes=()=>Object.keys(choices).flatMap(k=>k==='ink'
   ? draft.ink.filter(i=>!player.ink.includes(i)).map(i=>[k,i])
   : draft[k]===player[k]?[]:[[k,draft[k]]])
 function choose(key,i){
   if(!Array.isArray(choices[key])||!Number.isInteger(i)||!choices[key][i])return
   if(key==='ink'){
     if(!player.ink.includes(i))draft.ink=draft.ink.includes(i)?draft.ink.filter(j=>j!==i):[...draft.ink,i]
   }else draft[key]=key==='hair'?choices.hair[i]:i
 }
 return {draft,choose,changes,total:()=>changes().reduce((sum,[k])=>sum+Math.round(100*price(k)),0)/100,
   reset:()=>Object.assign(draft,player,{ink:[...player.ink]})}
}
const names={cut:'Fryzura',hair:'Kolor',beard:'Zarost',ink:'Tatuaże'}
const colors=['Czarne','Brązowe','Rude','Jasnobrązowe','Blond','Platynowe']
const icon=path=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
const tools=(k,name,path)=>'<button type="button" aria-label="'+name+'" data-tool="'+k+'">'+icon(path)+'</button>'
export function mount(el,{player,choices,price,cashLabel,apply,balance,available}){
 const fit=fitting88(player,choices,price),model=fit.draft
 let key='cut',yaw=.12,target=yaw,close=false,drag,frame,visible=true,last=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const get=s=>el.querySelector(s)
 const identity=el.firstElementChild
 el.innerHTML='<div class="field88 a-pusty-stadion"><b aria-hidden="true">#'+Number(player.number)+'</b>'+
 '<canvas role="img" aria-label="Podgląd zawodnika"></canvas>'+
 tools('prev','Obróć w lewo','M15 5L8 12L15 19')+tools('next','Obróć w prawo','M9 5L16 12L9 19')+
 tools('zoom','Zbliżenie','M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L21 21M7 10H13M10 7V13')+'</div>'+
 '<div class="controls88"><div class="tabs88" role="group" aria-label="Wygląd">'+Object.entries(names).map(([k,label])=>'<button type="button" data-kind="'+k+'">'+label+'</button>').join('')+'</div>'+
 '<div class="picks88" role="group"></div><div class="bill88"><span role="status"></span>'+
 tools('reset','Cofnij zmiany','M3 5V11H9M3 11A9 9 0 1 1 6 19')+'<button type="button" data-tool="apply"></button></div></div>'
 get('.field88').prepend(identity)
 const cv=get('canvas'),ctx=cv.getContext('2d'),picks=get('.picks88'),ok=get('[data-tool=apply]'),reset=get('[data-tool=reset]')
 function paint(time){
   frame=0
   if(!visible||!el.isConnected)return
   const dt=Math.max(0,time-last)
   if(!drag&&dt<32&&!reduced.matches&&Math.abs(target-yaw)<.001){frame=requestAnimationFrame(paint);return}
   last=time
   yaw+=reduced.matches||drag?target-yaw:(target-yaw)*(1-Math.exp(-dt/75))
   const w=cv.width,h=cv.height
   ctx.clearRect(0,0,w,h)
   ctx.save()
   const scale=h/(close?114:263)
   ctx.translate(w/2,h*(close?2.08:.93))
   ctx.scale(scale,scale)
   if(!close){
     ctx.beginPath();ctx.ellipse(0,0,66,9,0,0,7);ctx.fillStyle='#06112777';ctx.fill()
     ctx.strokeStyle='#c8fffa99';ctx.lineWidth=1;ctx.stroke()
   }
   drawPlayer(ctx,pose('idle',reduced.matches?0:time/1000,{yaw}),model,'night')
   ctx.restore()
   if(!reduced.matches)frame=requestAnimationFrame(paint)
 }
 function refresh(){if(!frame)frame=requestAnimationFrame(paint)}
 const resize=new ResizeObserver(()=>{
   const d=Math.min(3,devicePixelRatio)
   cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);refresh()
 })
 resize.observe(cv)
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)refresh()})
 observer.observe(cv)
 const motion=()=>refresh()
 reduced.addEventListener('change',motion)
 cv.onpointerdown=e=>{
   if(!e.isPrimary)return
   cv.setPointerCapture(e.pointerId);drag={x:e.clientX,yaw}
 }
 cv.onpointermove=e=>{if(drag&&e.isPrimary){target=drag.yaw+(e.clientX-drag.x)*Math.PI*2/cv.clientWidth;refresh()}}
 cv.onlostpointercapture=()=>{drag=null}
 function list(){
   const backdrop=key==='ink'?'tatuaz':'fryzjer'
   get('.tabs88').className='tabs88 a-'+backdrop
   for(const b of el.querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',b.dataset.kind===key)
   picks.dataset.list=key;picks.setAttribute('aria-label',names[key])
   picks.innerHTML=choices[key].map((v,i)=>{
     const hair=key==='hair',owned=key==='ink'&&player.ink.includes(i)
     const tile=hair?'<i style="background:'+v+'"></i>':'<canvas width="192" height="144" aria-hidden="true"></canvas><span>'+v+'</span>'
     return '<button type="button" data-id="style48'+key+i+'" data-pick="'+i+'"'+(hair?' aria-label="'+colors[i]+'"':'')+(owned?' disabled':'')+'>'+tile+'</button>'
   }).join('')
   picks.scrollLeft=0
   for(const [i,tile] of [...picks.children].entries()){
     if(key==='hair')break
     const g=tile.querySelector('canvas').getContext('2d'),ink=key==='ink'
     const [x,y,size]=ink?[[-33,117,43],[33,118,46],[0,166,43],[15,45,54]][i]:[0,197,72]
     const opt=ink?{...model,ink:[i]}:{...model,[key]:i}
     g.translate(96,72);g.scale(144/size,144/size);g.translate(-x,y)
     drawPlayer(g,pose('idle',0,{yaw:ink?0:.19}),opt,'night')
   }
   sync()
 }
 function sync(){
   const changes=fit.changes(),cost=fit.total(),newInk=changes.some(([k])=>k==='ink')
   for(const [i,tile] of [...picks.children].entries()){
     const on=key==='ink'?model.ink.includes(i):key==='hair'?model.hair===choices.hair[i]:model[key]===i
     tile.setAttribute('aria-pressed',on)
   }
   const due=cost>balance()
   ok.disabled=!changes.length||due||!available()
   reset.hidden=!changes.length
   ok.textContent=changes.length?'Zastosuj · '+cashLabel(cost):'Zmiana · '+cashLabel(price(key))
   get('[role=status]').textContent=!available()?'Zmiany poza meczem':due?'Brakuje '+cashLabel(cost-balance()):newInk||key==='ink'?'Tatuaż na stałe':changes.length?'Zmiany · '+changes.length:key==='hair'?colors[choices.hair.indexOf(model.hair)]||'Kolor włosów':choices[key][model[key]]
   refresh()
 }
 el.onclick=e=>{
   const b=e.target.closest('button')
   if(!b||b.disabled)return
   e.stopPropagation()
   const {tool,kind,pick}=b.dataset
   if(kind){
     if(kind==='ink'&&close)get('[data-tool=zoom]').click()
     key=kind;list()
   }
   if(pick!=null){fit.choose(key,+pick);sync()}
   if(tool==='prev'||tool==='next'){target=Math.round(target/(Math.PI/4)+(tool==='prev'?-1:1))*Math.PI/4;refresh()}
   if(tool==='zoom'){
     close=!close;b.setAttribute('aria-pressed',close)
     b.setAttribute('aria-label',close?'Cała sylwetka':'Zbliżenie')
     b.querySelector('path').setAttribute('d','M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L21 21M7 10H13'+(close?'':'M10 7V13'))
     refresh()
   }
   if(tool==='reset'){fit.reset();list();get('[data-kind="'+key+'"]').focus({preventScroll:true})}
   if(tool==='apply'&&available()&&fit.total()<=balance()&&fit.changes().length){
     ok.disabled=true;apply(fit.changes())
   }
 }
 list()
 return ()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();reduced.removeEventListener('change',motion);el.onclick=null}
}
