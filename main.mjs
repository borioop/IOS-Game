import {generate,advanceMatch} from './match.mjs'
import {create, press, act, update, next, intent, startRun} from './game.mjs'
import {render} from './view.mjs'
import {pull,approach,position,impact} from './contact.mjs'
import {arrow,closeup} from './strikeView.mjs'

const $=selector=>document.querySelector(selector)
const canvas=$('canvas'), ctx=canvas.getContext('2d')
let state,after,checkpoint,project,drag,contact
let last=performance.now(),elapsed=0
function resize(){
  const ratio=Math.min(2,devicePixelRatio)
  canvas.width=innerWidth*ratio
  canvas.height=innerHeight*ratio
  ctx.setTransform(ratio,0,0,ratio,0,0)
  drag=project=null
  if(contact)contact.ball=null
}
resize()
addEventListener('resize',resize)
function start(s){
  state=s
  startRun(s)
  after=0
  checkpoint=structuredClone(s)
  drag=contact=null
  document.body.classList.remove('contact')
}
$('#reset').onclick=()=>start(structuredClone(checkpoint))
const params=new URLSearchParams(location.search)
const training=params.has('fixtures')
const newMatch=()=>generate(crypto.getRandomValues(new Uint32Array(1))[0])
const lastAction=()=>training?state.scenario===7:state.final
function advance(){
  start(training?next(state):state.final?newMatch():advanceMatch(state))
}
$('#next').onclick=advance
$('#give').onpointerdown=e=>{
  e.preventDefault()
  state.playing=true
  state.requestPass=true
}
start(training?create(0):params.has('seed')?generate(Number(params.get('seed'))>>>0):newMatch())

function readPull(e){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  const limit=Math.min(175,innerHeight*.23,innerWidth*.39)
  const input=pull(dx,dy,limit,state.ball,project)
  return {...input,kind:intent(state,input.angle),dx,dy}
}
function finishContact(hit,reason){
  contact=null
  document.body.classList.remove('contact')
  if(hit)act(state,hit)
  else{
    state.phase='end'
    state.message=reason
    state.events.push({minute:state.minute,result:reason})
  }
}
canvas.onpointerdown=e=>{
  if(drag||!e.isPrimary||e.button!==0)return
  if(contact){
    if(!contact.ball||contact.mark)return
    const hit=impact(contact.aim,contact.ball,e.clientX,e.clientY)
    contact.mark={hit,x:e.clientX,y:e.clientY,age:0}
    return
  }
  if(state.phase==='run'){
    canvas.setPointerCapture(e.pointerId)
    state.playing=true
    drag={id:e.pointerId,x:e.clientX,base:state.hero.x}
    return
  }
  if(!project || !(state.phase==='aim'||(state.phase==='flight'&&state.kind==='incoming')))return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,event:e}
}
canvas.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  if(state.phase==='run')state.lane=drag.base+(e.clientX-drag.x)*16/Math.min(innerWidth,600)
  else drag.event=e
}
canvas.onpointercancel=()=>{drag=null}
canvas.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  if(state.phase==='run'){
    canvas.onpointermove(e)
    drag=null
    return
  }
  const aim=readPull(e)
  drag=null
  if(aim.length<12)return
  if(state.kind==='incoming'){
    act(state,{...aim,angle:Math.atan2(aim.dx,-aim.dy)})
  }else{
    contact={aim,path:approach(state,aim.kind,aim.power),time:0}
    document.body.classList.add('contact')
  }
}
function drawField(){
  project=render(ctx,innerWidth,innerHeight,state,projectBall=>{
    if(!drag||state.phase!=='aim')return
    const b=state.ball
    const dx=drag.x-drag.event.clientX,dy=drag.y-drag.event.clientY
    arrow(ctx,projectBall(b.x,b.y,b.z),dx,dy,readPull(drag.event).power)
  })
  const end=state.phase==='end',aim=state.phase==='aim'
  $('b').textContent=state.minute+'′  '+state.score.join(' – ')
  $('#give').hidden=!(state.phase==='run'&&state.duo&&state.pair&&!state.defending)
  $('#next').hidden=!end
  $('#next').textContent=lastAction()?'Nowy mecz →':'Kolejna akcja →'
  if(end && lastAction())$('b').textContent='90′  '+state.score.join(' – ')
  let caption=state.message
  if(aim)caption=state.buildUp?state.message:state.rebound?'Dobitka · reaguj szybko':state.ball.z>1?'Dośrodkowanie · wyceluj główkę':
    state.restart==='corner'?'Rzut rożny · dośrodkuj w pole karne':state.restart==='free'?'Rzut wolny · naciągnij strzałkę':'Naciągnij strzałkę w stronę bramki lub partnera'
  if(state.phase==="run")caption=state.defending?"Odbiór · wejdź na tor piłki":"Miń rywali · przesuń palec w bok"
  if(state.kind==='incoming'&&!end)caption='Przesuń palcem w kierunku biegu'
  if(drag&&aim){
    const input=readPull(drag.event)
    const width=Math.min(210,innerWidth*.5)
    const y=innerHeight-(innerHeight<520?113:121)
    ctx.fillStyle='#061d34bc'
    ctx.fillRect((innerWidth-width)/2,y,width,7)
    ctx.fillStyle=input.power>.94?'#ffcd58':'#99ffbd'
    ctx.fillRect((innerWidth-width)/2,y,width*input.power,7)
    const label={shot:'Strzał',pass:'Podanie',header:'Główka'}
    caption=(state.pressing?'Pressing · ':'')+label[input.kind]+' · Moc '+Math.round(input.power*100)+'%'
  }
  $('output').textContent=caption||'Piłka w grze'
}
function frame(now){
  const dt=Math.max(0,Math.min(.1,(now-last)/1000))
  last=now
  if(contact){
    if(contact.mark){
      const mark=contact.mark
      mark.age+=dt
      if(mark.hit){
        const flare=ctx.createRadialGradient(mark.x,mark.y,0,mark.x,mark.y,34)
        flare.addColorStop(0,'#ffffff')
        flare.addColorStop(.26,'#fffa8a')
        flare.addColorStop(1,'#ff990000')
        ctx.fillStyle=flare
        ctx.fillRect(mark.x-34,mark.y-34,68,68)
      }
      ctx.beginPath()
      ctx.arc(mark.x,mark.y,12+mark.age*115,0,Math.PI*2)
      ctx.strokeStyle=mark.hit?'#64ffaa':'#ff7765'
      ctx.lineWidth=3
      ctx.stroke()
      if(mark.age<.14){
        requestAnimationFrame(frame)
        return
      }
      finishContact(mark.hit,'Pudło · brak kontaktu')
    }
  }
  if(contact){
    contact.time+=dt
    const {path,time,aim}=contact
    if(contact.exited)finishContact(null,'Za późno · piłka minęła zawodnika')
    else{
      contact.ball=position(path,time,innerWidth,innerHeight)
      const {x,r}=contact.ball
      contact.exited=time>=path.duration && (x+r<0||x-r>innerWidth)
      closeup(ctx,innerWidth,innerHeight,contact.ball,aim,path.stationary?Infinity:Math.max(0,1-time/path.duration))
    }
  }
  if(!contact){
    const closeShot=state.phase==='flight' && (state.focus||0)>.48
    const impactWindow=state.ball.inNet ? state.elapsed<.27 : state.ball.y<5
    elapsed+=dt*(closeShot && impactWindow ? .48 : 1)
    while(elapsed>=1/120){
      const phase=state.phase
      state.aiming=!!drag&&state.phase==='aim'
      if(state.aiming)press(state,1/120)
      update(state,1/120)
      if(phase!==state.phase){
        drag=null

      }
      elapsed-=1/120
    }
    if(state.phase==='end' && !lastAction()){
      after+=dt
      if(after>=2.6)advance()
    }
    drawField()
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
