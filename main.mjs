import {generate,proceed,fullTime,seedFor} from './match.mjs'
import {create, press, act, update, next, intent} from './game.mjs'
import {render,duelScale} from './view.mjs'
import {pull,approach,position,impact} from './contact.mjs'
import {arrow,closeup,strikeFlash} from './strikeView.mjs'
import {ARENA} from './duel.mjs'

const $=selector=>document.querySelector(selector)
const canvas=$('canvas'), ctx=canvas.getContext('2d')
let state,after,checkpoint,project,drag,contact,feed=null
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
  after=0
  checkpoint=structuredClone(s)
  drag=contact=null
  document.body.classList.remove('contact')
}
$('#reset').onclick=()=>{if(!feed)start(structuredClone(checkpoint))}
const params=new URLSearchParams(location.search)
const training=params.has('fixtures')
// ?seed=N replays a match; ?kind=header (shot, volley, free, penalty…) opens
// the first match with that kind of highlight. Later matches are random.
let seeded=params.has('seed'),wanted=params.get('kind')
const randomSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0]
function newMatch(){
  const kind=wanted
  wanted=null
  const seed=kind?seedFor(kind):seeded&&!(seeded=false)?Number(params.get('seed'))>>>0:undefined
  return generate(seed??randomSeed())
}

// Commentary feed between highlights. Lines appear one by one; a tap shows
// them all. The next highlight starts from the button or after a pause.
const feedBox=$('#feed'),feedList=$('#feed ol'),feedClock=$('#feed .clock'),feedGo=$('#go')
function showFeed(lines,then,{label='Twoja akcja →',auto=true,quick=false}={}){
  feedList.textContent=''
  feed={lines:lines||[],shown:0,timer:5,then,auto,quick,wait:0}
  feedGo.textContent=label
  feedGo.hidden=true
  feedBox.hidden=false
  document.body.classList.add('feeding')
  if(!feed.lines.length)finishFeed()
}
function revealLine(){
  const l=feed.lines[feed.shown++]
  const li=document.createElement('li')
  li.className=l.tone
  const minute=document.createElement('span')
  minute.textContent=(l.minute||1)+'′'
  li.append(minute,document.createTextNode(l.text))
  feedList.append(li)
  feedClock.textContent=(l.minute||1)+'′   '+l.score.join(' – ')
  li.scrollIntoView({block:'end'})
}
function stepFeed(dt){
  if(!feed)return
  feed.timer+=dt
  const gap=feed.quick?.55:.8
  while(feed.shown<feed.lines.length&&feed.timer>=gap){
    feed.timer-=gap
    revealLine()
  }
  if(feed.shown>=feed.lines.length){
    feedGo.hidden=false
    feed.wait+=dt
    if(feed.auto&&feed.wait>(feed.quick?1.1:2.6))finishFeed()
  }
}
function finishFeed(){
  if(!feed)return
  const then=feed.then
  feed=null
  feedBox.hidden=true
  document.body.classList.remove('feeding')
  then?.()
}
feedBox.onpointerdown=e=>{
  if(!feed||e.target===feedGo)return
  while(feed.shown<feed.lines.length)revealLine()
}
feedGo.onclick=()=>{
  if(!feed)return
  while(feed.shown<feed.lines.length)revealLine()
  finishFeed()
}
function begin(s){
  if(s.feed?.length)showFeed(s.feed,()=>start(s),{quick:s.minute===state?.minute})
  else start(s)
}

// Action picker: start a new match that opens with the chosen kind of
// action (a different random setup of that kind on every pick). The game
// waits while the picker is open.
const picker=$('#picker')
const picking=()=>!picker.hidden
$('#menu').onclick=$('#pick').onclick=()=>{picker.hidden=false}
picker.onclick=e=>{
  const button=e.target.closest('button')
  if(!button)return
  picker.hidden=true
  const scene=button.dataset.scene
  if(scene===undefined)return
  feed=null
  feedBox.hidden=true
  document.body.classList.remove('feeding')
  begin(generate(scene?seedFor(scene,randomSeed()):randomSeed()))
}

function advance(){
  if(feed)return
  if(training)return start(next(state))
  const n=proceed(state)
  if(n)return begin(n)
  const {lines}=fullTime(state)
  showFeed(lines,()=>begin(newMatch()),{label:'Nowy mecz →',auto:false})
}
$('#next').onclick=advance
// Read-only hook for automated browser checks.
if(params.has('debug'))window.game={get state(){return state},get contact(){return contact},get project(){return project},get feed(){return feed}}
begin(training?create(0):newMatch())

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
// Finger motion maps one to one onto the duel screen: the player runs to the
// point under the moved finger, in any direction.
function steer(e){
  const scale=duelScale(innerWidth,innerHeight)
  const gain=1.15
  state.target={
    x:Math.max(-ARENA.x,Math.min(ARENA.x,drag.base.x+(e.clientX-drag.x)*gain/scale.x)),
    y:Math.max(ARENA.top,Math.min(ARENA.bottom,drag.base.y+(e.clientY-drag.y)*gain/scale.y))
  }
}
canvas.onpointerdown=e=>{
  if(feed||drag||!e.isPrimary||e.button!==0)return
  if(contact){
    if(!contact.ball||contact.mark)return
    const hit=impact(contact.aim,contact.ball,e.clientX,e.clientY)
    // A tap beside the ball is only a missed touch. Keep trying.
    if(hit)contact.mark={hit,x:e.clientX,y:e.clientY,age:0}
    else (contact.taps??=[]).push({x:e.clientX,y:e.clientY,age:0})
    return
  }
  if(state.phase==='run'){
    canvas.setPointerCapture(e.pointerId)
    state.playing=true
    const from=state.target||state.hero
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:{x:from.x,y:from.y}}
    return
  }
  if(!project || !(state.phase==='aim'||(state.phase==='flight'&&state.kind==='incoming')))return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,event:e}
}
canvas.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  if(state.phase==='run')steer(e)
  else drag.event=e
}
canvas.onpointercancel=()=>{drag=null}
canvas.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  if(state.phase==='run'||drag.base){
    if(state.phase==='run')steer(e)
    drag=null
    return
  }
  const aim=readPull(e)
  drag=null
  if(aim.length<12)return
  if(state.kind==='incoming'){
    act(state,{...aim,angle:Math.atan2(aim.dx,-aim.dy)})
  }else{
    contact={aim,path:approach(state,aim.kind,aim.power),time:0,taps:[]}
    document.body.classList.add('contact')
  }
}
const LABEL={shot:'Strzał',pass:'Podanie',header:'Główka',volley:'Wolej'}
function drawField(){
  project=render(ctx,innerWidth,innerHeight,state,projectBall=>{
    if(!drag||state.phase!=='aim'||drag.base)return
    const b=state.ball
    const dx=drag.x-drag.event.clientX,dy=drag.y-drag.event.clientY
    arrow(ctx,projectBall(b.x,b.y,b.z),dx,dy,readPull(drag.event).power)
  })
  const end=state.phase==='end',aim=state.phase==='aim'
  $('b').textContent=state.minute+'′  '+state.score.join(' – ')
  $('#next').hidden=!end||!!feed
  $('#next').textContent=training?'Kolejna akcja →':state.chainNext?'Dalej · ta sama minuta →':state.final&&!state.followUp?'Koniec meczu →':'Dalej →'
  let caption=state.message
  if(aim)caption=state.passOnly?state.message+' · tylko podanie':state.rebound?'Dobitka · reaguj szybko':state.ball.z>1?'Dośrodkowanie · wyceluj główkę':
    state.restart==='corner'?'Rzut rożny · dośrodkuj w pole karne':state.restart==='free'?'Rzut wolny · naciągnij strzałkę':
    state.restart==='penalty'?'Rzut karny · naciągnij strzałkę':state.volley?'Piłka w powietrzu · uderz z woleja':
    state.chain?'Pod bramką · strzelaj albo podaj do partnera':state.beat?'Mijasz obrońcę · strzelaj!':'Naciągnij strzałkę w stronę bramki lub partnera'
  if(state.phase==="run")caption=state.defending?"Odbierz piłkę · nie przepuść za linię":"Prowadź palcem i przejdź za linię"
  if(state.kind==='incoming'&&!end)caption='Przesuń palcem w kierunku biegu'
  if(drag&&aim&&!drag.base){
    const input=readPull(drag.event)
    const width=Math.min(210,innerWidth*.5)
    const y=innerHeight-(innerHeight<520?113:121)
    ctx.fillStyle='#061d34bc'
    ctx.fillRect((innerWidth-width)/2,y,width,7)
    ctx.fillStyle=input.power>.94?'#ffcd58':'#99ffbd'
    ctx.fillRect((innerWidth-width)/2,y,width*input.power,7)
    caption=(state.pressing?'Pressing · ':'')+LABEL[input.kind]+' · Moc '+Math.round(input.power*100)+'%'
  }
  $('output').textContent=caption||'Piłka w grze'
}
function frame(now){
  const dt=picking()?0:Math.max(0,Math.min(.1,(now-last)/1000))
  last=now
  stepFeed(dt)
  if(!state){
    ctx.fillStyle='#071822'
    ctx.fillRect(0,0,innerWidth,innerHeight)
    requestAnimationFrame(frame)
    return
  }
  if(contact?.mark){
    const mark=contact.mark
    mark.age+=dt
    closeup(ctx,innerWidth,innerHeight,contact.ball,contact.aim,0,contact,dt)
    strikeFlash(ctx,mark,contact.ball)
    if(mark.age<.16){
      requestAnimationFrame(frame)
      return
    }
    finishContact(mark.hit)
  }
  if(contact){
    contact.time+=dt
    const {path,time,aim}=contact
    if(contact.exited)finishContact(null,'Brak kontaktu')
    else{
      contact.ball=position(path,time,innerWidth,innerHeight)
      const {x,r}=contact.ball
      contact.exited=time>=path.duration && (x+r<0||x-r>innerWidth)
      closeup(ctx,innerWidth,innerHeight,contact.ball,aim,path.stationary?Infinity:Math.max(0,1-time/path.duration),contact,dt)
    }
  }
  if(!contact){
    const closeShot=state.phase==='flight' && (state.focus||0)>.48
    const impactWindow=state.ball.inNet ? state.elapsed<.27 : state.ball.y<5
    if(!feed)elapsed+=dt*(closeShot && impactWindow ? .48 : 1)
    while(elapsed>=1/120){
      const phase=state.phase
      state.aiming=!!drag&&state.phase==='aim'&&!drag.base
      if(state.aiming){
        // Live aim, so the player turns his body where the arrow points.
        const live=readPull(drag.event)
        state.aimAngle=live.length>=12?live.angle:null
        press(state,1/120)
      }else state.aimAngle=null
      update(state,1/120)
      if(phase!==state.phase)drag=null
      elapsed-=1/120
    }
    if(state.phase==='end'&&!feed){
      after+=dt
      const wait=state.finish?2.6:state.chainNext?1.1:1.7
      if(after>=wait)advance()
    }
    drawField()
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
