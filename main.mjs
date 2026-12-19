import {generate,proceed,fullTime,seedFor} from './match.mjs'
import {create, press, act, update, next, intent} from './game.mjs'
import {render,duelScale} from './view.mjs'
import {pull,approach,position,impact} from './contact.mjs'
import {arrow,closeup,strikeFlash} from './strikeView.mjs'
import {ARENA} from './duel.mjs'
import {shared} from './sound.mjs'

const $=selector=>document.querySelector(selector)
const canvas=$('canvas'), ctx=canvas.getContext('2d')
let state,after,checkpoint,project,drag,contact,feed=null
let last=performance.now(),elapsed=0
const sound=shared()
let heardPhase,skipKick=false,crowdLevel=-1
sound.scene('match')
addEventListener('click',e=>{if(e.target.closest?.('button'))sound.play('click')})
const mute=$('#mute')
mute.textContent=sound.on?'🔊':'🔇'
mute.onclick=()=>{mute.textContent=sound.toggle()?'🔊':'🔇'}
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
  heardPhase=s.phase
  skipKick=false
  if(s.restart&&s.phase==='aim')sound.play('whistle',.45)
}
$('#reset').onclick=()=>{if(!feed)start(structuredClone(checkpoint))}
const params=new URLSearchParams(location.search)
const career=window.otCareer
const exercise=career?.exercise
const practicing=Number.isInteger(exercise)
let attempts=0,passed=0
function practiceAction(){
  const kind=['dribble','shot','volley','chainMid','free'][exercise]
  const seed=seedFor(kind,(career.seed+Math.imul(attempts,2654435761))>>>0)
  const s=generate(seed)
  s.feed=[]
  begin(s)
}
function practiceSuccess(s){
  if(exercise===0)return s.beat
  if(exercise===3)return s.chainNext
  return s.finish&&s.last===s.hero&&!s.assist
}
const report=career&&{
  seed:career.seed,goals:0,assists:0,success:0,attempts:0,passes:0,completedPasses:0,
  shots:0,onTarget:0,duels:0,wonDuels:0,tackles:0,energyUsed:0,drinkUsed:false,
  workRate:career.workRate||'medium',actions:[],points:0,timeline:[],minutes:90-(career.entry||0),lastMinute:career.entry||0
}
const storageKey=career&&'ot.match.'+career.seed
// Preserve player identity in the state graph, including references in duel and chain data.
function persist(s,stage){
  if(!career||practicing)return
  try{
    const players=s.players
    const snapshot=JSON.stringify({...s,players:undefined},(_,v)=>{
      const index=typeof v==='object'?players.indexOf(v):-1
      return index<0?v:{playerRef:index}
    })
    ;(window.szatniaStorage||localStorage).setItem(storageKey,JSON.stringify({players,snapshot,report,stage}))
  }catch{ console.warn('Nie udało się zapisać przebiegu meczu') }
}
function restore(){
  if(!career)return false
  try{
    const saved=JSON.parse((window.szatniaStorage||localStorage).getItem(storageKey))
    if(!saved||saved.report.seed!==career.seed)return false
    const s=JSON.parse(saved.snapshot,(_,v)=>v?.playerRef===undefined?v:saved.players[v.playerRef])
    s.players=saved.players
    Object.assign(report,saved.report)
    if(saved.stage==='half')halfTime(s)
    else if(saved.stage==='final')result(s)
    else start(s)
    return true
  }catch{return false}
}
function record(s){
  const events=s.events
  const won=s.beat||events.some(e=>e.kind==='tackle'&&e.number===s.hero.number)
  const log=(kind,ok,points,details={})=>{
    report.attempts++
    if(ok)report.success++
    report.points+=points
    report.actions.push({id:report.attempts,minute:s.minute,kind,ok,points,message:s.message,...details})
  }
  if(s.initialDuel){
    report.duels++
    if(won)report.wonDuels++
    if(won&&s.initialDuel==='tackle')report.tackles++
    log(s.initialDuel,!!won,won?2:-1)
  }
  const kicks=events.filter(e=>e.contact&&e.number===s.hero.number)
  for(const [index,e] of kicks.entries()){
    const i=events.indexOf(e)
    const following=events.slice(i+1,kicks[index+1]?events.indexOf(kicks[index+1]):undefined)
    const pass=e.kind==='pass'
    const goal=s.finish&&s.last===s.hero&&e===kicks.at(-1)
    const ok=pass?!!(s.receiver||s.chainNext||s.assist||following.some(v=>v.number!=null&&v.number!==s.hero.number)):
      !!(goal||following.some(v=>['catch','save'].includes(v.kind)))
    if(pass){
      report.passes++
      if(ok)report.completedPasses++
    }else{
      report.shots++
      if(ok)report.onTarget++
      if(goal)report.goals++
    }
    const start=e.origin||checkpoint.ball
    const target=pass?(s.receiver||e.destination||s.ball):{x:0,y:0}
    const distance=Math.round(Math.hypot(start.x-target.x,start.y-target.y))
    log(e.kind,ok,goal?5:ok?1:-1,{distance,restart:s.initialRestart,goal:!!goal,gesture:e.contact})
  }
  if(!kicks.length&&!s.initialDuel)log('miss',false,-1)
  if(s.assist){report.assists++;report.points+=3}
  const rate={low:.65,medium:1,high:1.45}[report.workRate]||1
  report.energyUsed+=rate*(1.5+Math.max(0,s.minute-(report.lastMinute||0))*.16)*(1.25-.55*s.attrs.stamina)
  report.lastMinute=s.minute
}
function fatigue(){
  return Math.min(.95,Math.max(0,career.fatigue+report.energyUsed/100-(report.drinkUsed?.2:0)))
}
if(career){
  for(const id of ['menu','pick','reset','mute'])$('#'+id).hidden=true
}
const training=!career&&params.has('fixtures')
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
function revealLine(timed){
  const l=feed.lines[feed.shown++]
  if(timed)sound.play(l.tone==='goal'?'feedGoal':l.tone==='against'?'feedAgainst':'line')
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
    revealLine(true)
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
function halfTime(s){
  persist(s,'half')
  sound.play('whistleHalf')
  const panel=document.createElement('section')
  panel.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:6px'
  const choices=[]
  function refresh(){
    for(const [button,key] of choices)button.style.background=report.workRate===key?'#17865d':'#091923'
    feedClock.textContent='45′ · Energia '+Math.round(100*(1-fatigue()))+'%'
  }
  for(const [key,text] of [['low','Niskie'],['medium','Średnie'],['high','Wysokie']]){
    const button=document.createElement('button')
    button.textContent=text
    button.onclick=()=>{report.workRate=key;refresh()}
    choices.push([button,key])
    panel.append(button)
  }
  if(career.inventory?.drinks>0){
    const drink=document.createElement('button')
    drink.textContent='Napój +20'
    drink.onclick=()=>{report.drinkUsed=true;drink.disabled=true;drink.textContent='Wypito';refresh()}
    panel.append(drink)
  }
  panel.onpointerdown=e=>e.stopPropagation()
  feedGo.before(panel)
  showFeed([{minute:45,score:state?.score||s.score,text:'Przerwa · wybierz zaangażowanie na drugą połowę. Wyższe zwiększa tempo i zużycie energii.'}],()=>{
    panel.remove()
    report.half=true
    begin(s)
  },{label:'Druga połowa →',auto:false})
  revealLine()
  refresh()
}
function result(s){
  showFeed(report.finalLines,()=>parent.postMessage({otReport:report},'*'),{label:'Podsumowanie →',auto:false})
}
function begin(s){
  if(s.index===0&&!practicing&&s.feed?.length)sound.play('whistle',.6)
  if(career){
    if(s.minute>45&&!report.half)return halfTime(s)
    s.initialDuel=s.phase==='run'?(s.defending?'tackle':'dribble'):null
    s.initialRestart=s.restart
    s.leftFoot=career.leftFoot
    Object.assign(s.attrs,career.attrs)
    const boost=report.workRate==='high'?1.1:report.workRate==='low'?.92:1
    s.attrs.speed=Math.min(1,s.attrs.speed*boost)
    s.attrs.acceleration=Math.min(1,s.attrs.acceleration*boost)
    if(career.conditions?.wind!=null)s.wind=career.conditions.wind
    const defense=(career.opponent?.defense??50)/100
    s.pressing ||= !s.restart && s.phase==='aim' && defense>.72
    s.finishAccuracy=career.team?.attack!=null?career.team.attack/100:s.finishAccuracy
    if(s.restart==='free')s.attrs.technique=career.free
    s.skill=career.skill
    s.fatigue=fatigue()
    s.keeper.skill=career.keeper
    const former=s.hero.number
    const twin=s.players.find(p=>p!==s.hero&&p.team==='home'&&p.number===career.number)
    if(twin)twin.number=former
    s.hero.number=career.number
    report.timeline.push(...(s.feed||[]))
    persist(s,'ready')
  }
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
  if(feed||state.phase!=='end'||state.submitted)return
  if(practicing){
    state.submitted=true
    if(practiceSuccess(state))passed++
    if(++attempts<3)return practiceAction()
    parent.postMessage({otReport:{seed:career.seed,score:passed}},'*')
    return
  }
  if(training)return start(next(state))
  if(career)record(state)
  const n=proceed(state)
  if(n)return begin(n)
  const {lines,score}=fullTime(state)
  sound.play('whistleFull')
  if(career){
    state.submitted=true
    report.timeline.push(...lines)
    report.score=score
    report.finalLines=lines
    report.energyUsed=Math.round(report.energyUsed)
    report.energyEnd=Math.round(100*(1-fatigue()))
    report.rating=Math.max(1,Math.min(10,Math.round(60+report.points*3)/10))
    report.manOfMatch=report.rating>=8.5&&score[0]>=score[1]
    persist(state,'final')
    result(state)
    return
  }
  showFeed(lines,()=>begin(newMatch()),{label:'Nowy mecz →',auto:false})
}
$('#next').onclick=advance
// Read-only hook for automated browser checks.
if(params.has('debug'))window.game={get state(){return state},get contact(){return contact},get project(){return project},get feed(){return feed}}
if(practicing)practiceAction()
else if(!restore())begin(career?generate(career.seed,0,career.limit,career.entry):training?create(0):newMatch())

function readPull(e){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  const limit=Math.min(175,innerHeight*.23,innerWidth*.39)
  const input=pull(dx,dy,limit,state.ball,project)
  if(career)input.power=Math.min(input.power,.35+.65*state.attrs.strength)
  return {...input,kind:intent(state,input.angle),dx,dy}
}
function finishContact(hit,reason){
  contact=null
  document.body.classList.remove('contact')
  if(hit){
    const origin={x:state.ball.x,y:state.ball.y}
    if(career)hit.spin*=.3+.7*state.attrs.technique
    const played=act(state,hit)
    if(!played)skipKick=false
    if(played&&career)state.events.at(-1).origin=origin
  }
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
    if(hit){
      // The strike is heard the moment the finger lands, not when the ball leaves.
      const air=state.ball.z>.4||hit.contact.air>.55
      const strike=state.passOnly?'pass':hit.kind==='shot'&&air?'volley':hit.kind==='volley'&&!air?'shot':hit.kind
      sound.fx({kind:'kick',power:hit.power,strike})
      skipKick=true
      contact.mark={hit,x:e.clientX,y:e.clientY,age:0}
    }else{
      sound.play('tick')
      ;(contact.taps??=[]).push({x:e.clientX,y:e.clientY,age:0})
    }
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
  sound.play('release',aim.power)
  if(state.kind==='incoming'){
    act(state,{...aim,angle:Math.atan2(aim.dx,-aim.dy)})
  }else{
    contact={aim,path:approach(state,aim.kind,aim.power),time:0,taps:[]}
    document.body.classList.add('contact')
  }
}
// Everything the ball touched since the last frame, before the view turns the
// same events into particles, and the crowd's reaction to how the action ends.
function listen(){
  for(const e of state.fx){
    if(e.kind==='kick'&&skipKick){skipKick=false;continue}
    sound.fx(e,{enemy:!!state.enemyShot})
  }
  if(state.phase!==heardPhase){
    const from=heardPhase,m=state.message||''
    heardPhase=state.phase
    if(state.phase==='out'&&state.missText!=='Poza boiskiem')sound.play('miss',state.tipped?.5:1)
    if(state.phase==='end'&&from!=='catch'&&!state.finish){
      if(m==='Spalony'){sound.play('whistle',.3);sound.play('groan',.4)}
      else if(['Udany odbiór!','Mijasz obrońcę!','Niecelne podanie rywali','Rywale cofają piłkę'].includes(m))sound.play('cheer',.6)
      else if(m==='Partner przejmuje piłkę'||state.chainNext)sound.play('applause',.45)
      else if(/[Rr]ywal|Obrońca zamyka|Brak kontaktu/.test(m))sound.play('groan',.55)
      if(state.enemyOutcome==='goal')sound.play('concede',.7)
    }
  }
  const penalty=state.phase==='aim'&&state.restart==='penalty'&&!feed
  sound.heartbeat(penalty)
  const level=feed?.2:penalty?.05:.3+.55*(state.focus||0)+(state.aiming?.12:0)+(state.phase==='run'&&state.playing?.12:0)
  if(Math.abs(level-crowdLevel)>.03)sound.crowd(crowdLevel=level)
}
const LABEL={shot:'Strzał',pass:'Podanie',header:'Główka',volley:'Wolej'}
function drawField(){
  project=render(ctx,innerWidth,innerHeight,state,projectBall=>{
    if(!drag||state.phase!=='aim'||drag.base)return
    const b=state.ball
    const dx=drag.x-drag.event.clientX,dy=drag.y-drag.event.clientY
    const input=readPull(drag.event)
    const scale=career?Math.min(1,Math.min(175,innerHeight*.23,innerWidth*.39)*input.power/Math.max(1,input.length)):1
    arrow(ctx,projectBall(b.x,b.y,b.z),dx*scale,dy*scale,input.power)
  })
  const end=state.phase==='end',aim=state.phase==='aim'
  if(career&&aim){
    const dist=p=>Math.hypot(p.x-state.hero.x,p.y-state.hero.y)
    const options=state.mates.slice().sort((a,b)=>dist(a)-dist(b))
    ctx.save()
    ctx.strokeStyle='#a5ffce'
    ctx.lineWidth=2
    for(const p of options.slice(0,1+Math.floor(state.attrs.vision**2*options.length))){
      const [x,y]=project(p.x,p.y)
      ctx.beginPath();ctx.ellipse(x,y,11,5,0,0,Math.PI*2);ctx.stroke()
    }
    ctx.restore()
  }
  $('b').textContent=practicing?'Próba '+(attempts+1)+'/3 · '+passed+' pkt':state.minute+'′  '+state.score.join(' – ')
  $('#next').hidden=!end||!!feed
  $('#next').textContent=practicing?(attempts===2?'Wynik →':'Kolejna próba →'):training?'Kolejna akcja →':state.chainNext?'Dalej · ta sama minuta →':state.final&&!state.followUp?'Koniec meczu →':'Dalej →'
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
    const notch=Math.floor(input.power*10)
    if(notch!==drag.notch){
      if(drag.notch!=null)sound.play(input.power>.94?'max':'ratchet',input.power)
      drag.notch=notch
    }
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
      for(contact.heard??=0;contact.heard<(contact.fx?.seen||0);contact.heard++)sound.play('bounce',path.bounces[contact.heard].power)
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
      const before=state.last
      update(state,1/120)
      if(exercise===0&&state.beat&&state.phase==='aim'){
        state.phase='end'
        state.message='Mijasz obrońcę!'
      }
      if(career&&before===state.hero&&before!==state.last&&state.last){
        const pass=state.events.findLast(e=>e.origin)
        if(pass)pass.destination={x:state.last.x,y:state.last.y}
      }
      if(career&&phase!=='end'&&state.phase==='end')persist(state,'ready')
      if(phase!==state.phase)drag=null
      elapsed-=1/120
    }
    if(state.phase==='end'&&!feed){
      after+=dt
      const wait=state.finish?2.6:state.chainNext?1.1:1.7
      if(after>=wait)advance()
    }
    listen()
    drawField()
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
