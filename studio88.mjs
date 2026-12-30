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
const zoomed=close=>'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L21 21M7 10H13'+(close?'':'M10 7V13')
// He blinks every 3.25 s, each shirt number at its own moment. A picture that stands still
// is taken with open eyes.
const shut=(t,number)=>Math.abs((t+number*.042)%3.25-2.57)<.1
export const still89=(t,number)=>shut(t,number)?t+.2:t
// A shirt without a print. The rig puts the number, the crest and the name of the game on the
// front one after another, so from the first letter on the paint is clear, until the rig gives
// the canvas back after the shirt.
export function plain89(g){g.fillText=g.strokeText=()=>{g.globalAlpha=0};return g}
// The portrait of the creator: head and shoulders in a plain grey training top.
export function portrait(cv,look){
 const k=Math.min(cv.clientWidth/90,cv.clientHeight/114)*Math.min(3,devicePixelRatio)||3
 cv.width=Math.round(90*k);cv.height=Math.round(114*k)
 const g=plain89(cv.getContext('2d'))
 g.scale(k,k)
 g.beginPath();g.arc(45,58,44,0,7);g.fillStyle='#204879';g.fill()
 g.translate(45,58);g.scale(1.2,1.2);g.translate(0,190)
 drawPlayer(g,pose('idle',0,{yaw:.19}),{...look,ink:[],number:0,shirt:'#66768d',trim:'#a9b7ca'},'day')
}
// memo keeps what must outlive a redraw of the page: the draft, the tab, the turn, the zoom
// and the place of the row.
export function mount(el,{player,choices,price,cashLabel,apply,balance,available,memo={}}){
 const fit=fitting88(player,choices,price),model=fit.draft
 for(const [k,v] of memo.changes||[])fit.choose(k,k==='hair'?choices.hair.indexOf(v):v)
 let key=memo.key||'cut',yaw=memo.yaw??.12,target=yaw,close=!!memo.close,drag,frame=0,visible=true,last=0,clock=0,awake=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const get=s=>el.querySelector(s)
 const identity=el.firstElementChild
 el.innerHTML='<div class="field88 a-pusty-stadion"><b aria-hidden="true">#'+Number(player.number)+'</b>'+
 '<canvas role="img" aria-label="Podgląd zawodnika"></canvas>'+
 tools('prev','Obróć w lewo','M15 5L8 12L15 19')+tools('next','Obróć w prawo','M9 5L16 12L9 19')+
 tools('zoom',close?'Cała sylwetka':'Zbliżenie',zoomed(close))+'</div>'+
 '<div class="controls88"><div class="tabs88" role="group" aria-label="Wygląd">'+Object.entries(names).map(([k,label])=>'<button type="button" data-id="fit89'+k+'" data-kind="'+k+'">'+label+'</button>').join('')+'</div>'+
 '<div class="picks88" role="group"></div><div class="bill88"><span role="status"></span>'+
 tools('reset','Cofnij zmiany','M3 5V11H9M3 11A9 9 0 1 1 6 19')+'<button type="button" data-tool="apply"></button></div>'+
 '<small>Zmiany widać na boisku. Wygląd nie daje przewagi, a tatuaż zostaje na zawsze.</small></div>'
 get('.field88').prepend(identity)
 const cv=get('canvas'),ctx=cv.getContext('2d'),picks=get('.picks88'),ok=get('[data-tool=apply]'),reset=get('[data-tool=reset]')
 function render(){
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
   drawPlayer(ctx,pose('idle',reduced.matches?still89(0,model.number):clock,{yaw}),model,'night')
   ctx.restore()
 }
 // He breathes for a few seconds after the last touch, slows down and stands still with open
 // eyes, so a Profile that is only being read costs no battery. Under a dialog he stops at once.
 function paint(time){
   frame=0
   if(!visible||document.hidden||!el.isConnected)return
   const calm=reduced.matches||!!document.querySelector('dialog[open]'),turning=!drag&&Math.abs(target-yaw)>.001
   const gap=Math.max(0,time-last),dt=Math.min(gap,50),left=awake-time,blink=shut(clock,model.number)
   if(!drag&&!turning&&!calm&&gap<32){frame=requestAnimationFrame(paint);return}
   last=time
   yaw=turning&&!calm?yaw+(target-yaw)*(1-Math.exp(-dt/75)):target
   clock+=dt/1000*(blink?1:Math.max(0,Math.min(1,left/1200)))
   const more=!calm&&(turning||blink||left>0)
   if(!more)clock=still89(clock,model.number)
   render()
   if(more)frame=requestAnimationFrame(paint)
 }
 const stop=()=>{cancelAnimationFrame(frame);frame=0}
 function refresh(){memo.yaw=target;awake=performance.now()+8000;if(!frame&&visible)frame=requestAnimationFrame(paint)}
 const resize=new ResizeObserver(()=>{
   const d=Math.min(3,devicePixelRatio)
   if(!cv.clientWidth)return
   cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);render();refresh()
 })
 resize.observe(cv)
 const observer=new IntersectionObserver(all=>{visible=all.at(-1).isIntersecting;visible?refresh():stop()})
 observer.observe(cv)
 const wake=()=>document.hidden?stop():refresh()
 reduced.addEventListener('change',refresh)
 document.addEventListener('visibilitychange',wake)
 document.addEventListener('close',wake,true) // a dialog over the page was closed
 cv.onpointerdown=e=>{
   if(!e.isPrimary)return
   cv.setPointerCapture(e.pointerId);drag={x:e.clientX,yaw};target=yaw;refresh()
 }
 cv.onpointermove=e=>{if(drag&&e.isPrimary){target=drag.yaw+(e.clientX-drag.x)*Math.PI*2/cv.clientWidth;refresh()}}
 cv.onlostpointercapture=()=>{drag=null}
 const free=box=>{for(const old of box.querySelectorAll('canvas'))old.width=old.height=0}
 function list(){
   const backdrop=key==='ink'?'tatuaz':'fryzjer'
   get('.tabs88').className='tabs88 a-'+backdrop
   for(const b of el.querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',b.dataset.kind===key)
   picks.dataset.list=key;picks.setAttribute('aria-label',names[key])
   free(picks)
   picks.innerHTML=choices[key].map((v,i)=>{
     const hair=key==='hair',owned=key==='ink'&&player.ink.includes(i)
     const tile=hair?'<i style="background:'+v+'"></i>':'<canvas width="192" height="144" aria-hidden="true"></canvas><span>'+v+'</span>'
     return '<button type="button" data-id="style48'+key+i+'" data-pick="'+i+'"'+(hair?' aria-label="'+colors[i]+'"':'')+(owned?' disabled':'')+'>'+tile+'</button>'
   }).join('')
   for(const [i,tile] of [...picks.children].entries()){
     if(key==='hair')break
     const g=plain89(tile.querySelector('canvas').getContext('2d')),ink=key==='ink'
     const [x,y,size]=ink?[[-33,117,43],[33,118,46],[0,161,30],[3,45,54]][i]:[0,199,78]
     const opt=ink?{...model,ink:[i]}:{...model,[key]:i,shirt:'#66768d',trim:'#66768d',pattern:0}
     g.translate(96,72);g.scale(144/size,144/size);g.translate(-x,y)
     drawPlayer(g,pose('idle',still89(0,model.number),{yaw:ink?0:.19}),opt,'night')
   }
   sync()
   // On a small phone the row slides: what he has now must be in sight.
   picks.scrollLeft=memo.at||0
   const on=picks.querySelector('[aria-pressed=true]')?.getBoundingClientRect(),row=picks.getBoundingClientRect()
   if(on&&(on.left<row.left-1||on.right>row.right+1))picks.scrollLeft+=(on.left+on.right-row.left-row.right)/2
 }
 function sync(){
   const changes=memo.changes=fit.changes(),cost=fit.total(),newInk=changes.some(([k])=>k==='ink')
   for(const [i,tile] of [...picks.children].entries()){
     const on=key==='ink'?model.ink.includes(i):key==='hair'?model.hair===choices.hair[i]:model[key]===i
     tile.setAttribute('aria-pressed',on)
   }
   const due=cost>balance()
   ok.disabled=!changes.length||due||!available()
   reset.hidden=!changes.length
   ok.textContent=changes.length?'Zastosuj · '+cashLabel(cost):'Zmiana · '+cashLabel(price(key))
   get('[role=status]').textContent=!available()?'Zmiany poza meczem':due?'Brakuje '+cashLabel(cost-balance()):newInk||key==='ink'&&!changes.length?'Tatuaż na stałe':changes.length?'Zmiany · '+changes.length:key==='hair'?colors[choices.hair.indexOf(model.hair)]||'Kolor włosów':choices[key][model[key]]
   refresh()
 }
 picks.onscroll=()=>{memo.at=picks.scrollLeft}
 el.onclick=e=>{
   const b=e.target.closest('button')
   if(!b||b.disabled)return
   e.stopPropagation()
   const {tool,kind,pick}=b.dataset
   if(kind){
     if(kind==='ink'&&close)get('[data-tool=zoom]').click()
     if(kind!==key)memo.at=0
     memo.key=key=kind;list()
   }
   if(pick!=null){fit.choose(key,+pick);sync()}
   if(tool==='prev'||tool==='next'){target=Math.round(target/(Math.PI/4)+(tool==='prev'?-1:1))*Math.PI/4;refresh()}
   if(tool==='zoom'){
     memo.close=close=!close
     b.setAttribute('aria-label',close?'Cała sylwetka':'Zbliżenie')
     b.querySelector('path').setAttribute('d',zoomed(close))
     refresh()
   }
   if(tool==='reset'){fit.reset();list();get('[data-kind="'+key+'"]').focus({preventScroll:true})}
   if(tool==='apply'&&available()&&fit.total()<=balance()&&fit.changes().length){
     const list=fit.changes()
     ok.disabled=true;memo.changes=[];apply(list)
   }
 }
 list()
 return ()=>{
   stop();observer.disconnect();resize.disconnect();el.onclick=null
   reduced.removeEventListener('change',refresh)
   document.removeEventListener('visibilitychange',wake)
   document.removeEventListener('close',wake,true)
   free(el) // the phone has little room for canvases, so it does not wait for the garbage collector
 }
}
