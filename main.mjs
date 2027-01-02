import {climate,windText,skyCell,skyIcon361,safe45} from './weather.mjs'
import {incident} from './health.mjs'
import {preparePractice} from './practice.mjs'
import {generate,proceed,fullTime,seedFor,extraTime47,over47,rest47,spot47} from './match.mjs'
import {endLines} from './commentary.mjs'
import {draw47,told47,lines47} from './pens47.mjs'
import {clock31,noClock31,at31,tick31,end31,label31} from './clock31.mjs'
import {reaction88,create, press, act, update, next, intent, facing65, offsideLine31, landing33} from './game.mjs'
import {render,captureFrame,swing89,duelScale,weatherSound,matchSound} from './view.mjs'
import {watch32} from './cues32.mjs'
import {pull,approach,position,impact,heading65} from './contact.mjs'
import {arrow,closeup,lawn61,strikeFlash,runs33,target33,read53} from './strikeView.mjs'
import {ARENA} from './duel.mjs'
import {briefHalf43} from './brief43.mjs'
import {open47,curl47,bends47} from './choice47.mjs'
import {seat50,turn50} from './side50.mjs'
import {banner90,netTime90,lead90,reel90} from './stage89.mjs'
import {pace71} from './pace71.mjs'
import {outfit53,pace53,rating53,clear53,spin53,stakes53,calm53,shake53,tremble53,force65} from './real53.mjs'

const $=selector=>document.querySelector(selector)
const canvas=$('canvas'), ctx=canvas.getContext('2d')
// A short rolling timeline, independent of pixel density and frame rate.
const clips=[]
let replayAt=0,recordAt=0,replayed=false
// v89: the swing before the first recorded frame, in milliseconds of the match.
let swing=null
const SWING=360
// The recorded goal, with every moment between two recorded frames.
let reel=null
// v39: the picture of your celebration. v90: it comes with the camera, right after the goal,
// over a match that goes on. The replay follows, and after the replay the match.
let joyShown=false,joyEnd=0,late=0
const joyBox=$('#joy')
function resetReplay(){joyShown=false;joyBox.hidden=true;document.body.classList.remove("replaying");clips.length=0;replayed=false;swing=reel=null;recordAt=replayAt=late=0}
function remember(now){
 if(practicing||feed||state.phase!=='flight'||(state.ball.inNet&&state.elapsed>netTime90)||now-recordAt<15)return
 // While the phone stood still the match did too, so the replay does not wait there either.
 if(clips.length&&now-recordAt>100)late+=now-recordAt-34
 recordAt=now
 clips.push(captureFrame(state))
 // The match has got to a moment between two pictures: the replay runs evenly only when it
 // knows which one, at 60 and at 120 pictures a second.
 const slow=(state.focus||0)>.48&&(state.ball.inNet?state.elapsed<.27:state.ball.y<5)
 clips.at(-1).now=now-late-1000*elapsed/(slow?.48:1)
 while(clips.length>144||clips[0].now<clips.at(-1).now-2250)clips.shift()
}
// The goal once more, from the camera of the match and to the ball in the net. The scorer
// has already celebrated: `told90` keeps the dance, the board and the close-up out of it.
function startReplay(now){
 document.body.classList.add('replaying')
 replayed=true;replayAt=now
 swing=swing89(clips[0]);reel=reel90(clips)
 for(const s of [state,swing?.state,...clips.map(f=>f.state)])if(s)s.told90=true
 matchSound('replay')
}
function endReplay(){
 document.body.classList.remove('replaying')
 replayAt=0
 advance()
}
function replay(now){
 if(!replayAt)return false
 const from=reel.from-(swing?SWING:0),time=from+(now-replayAt)*.65
 if(time>reel.to+32){endReplay();return false}
 const early=swing&&time<reel.from
 if(early){swing.now=time;swing.state.windup88=(reel.from-time)/1000}
 const frame=early?swing:reel.at(time)
 render(ctx,innerWidth,innerHeight,frame.state,null,frame)
 const progress=Math.min(1,(time-from)/Math.max(1,reel.to-from))
 const shot=state.strike24
 const width=Math.min(294,innerWidth-32)
 ctx.save()
 ctx.translate((innerWidth-width)/2,innerHeight-151)
 ctx.fillStyle='#061730ed';ctx.fillRect(0,0,width,52)
 ctx.fillStyle='#ff6238';ctx.fillRect(0,0,4,52)
 ctx.fillStyle='#dfff41';ctx.fillRect(0,49,width*progress,3)
 ctx.textBaseline='middle';ctx.textAlign='left';ctx.font='20px B, sans-serif'
 ctx.fillText('POWTÓRKA',14,25)
 if(shot?.distance!=null){
   ctx.textAlign='right';ctx.fillStyle='white';ctx.font='17px B, sans-serif'
   ctx.fillText(shot.distance.toFixed(1).replace('.',',')+' m   ·   '+shot.speed+' km/h',width-14,25,width-132)
 }
 ctx.restore()
 $('output').textContent='Dotknij, aby pominąć'
 $('#next').hidden=true
 return true
}
// A finger that is still tapping after the shot must not take the celebration away before
// it has been seen: the banner and the replay can be passed over after a moment.
window.addEventListener('pointerdown',e=>{
 if(!joyBox.hidden){if(performance.now()>joyEnd-1700)joyEnd=0;e.stopImmediatePropagation();e.preventDefault();return}
 if(!replayAt)return
 e.stopImmediatePropagation();e.preventDefault();if(performance.now()-replayAt>400)endReplay()
},true)
let state,after,checkpoint,project,drag,contact,feed=null
const joyDue39=()=>!joyShown&&!!career?.joy39&&!practicing&&!!state.finish&&!state.submitted&&!state.enemyShot&&!state.assist&&state.last===state.hero
function showJoy39(){
 const {name,goals,player}=career.joy39,n=goals+report.goals+1,mine=report.goals+1
 joyShown=true;joyEnd=performance.now()+2300
 joyBox.querySelector('small').textContent=state.pen47?'Karny wykorzystany':mine===3?'Hat-trick':mine===2?'Drugi gol w meczu':'Gol nr '+n+' w karierze'
 joyBox.querySelector('strong').textContent=player
 // A long name takes smaller letters: whole, in two lines, above the head of the player.
 joyBox.classList.toggle('long',player.length>16||player.split(' ').some(p=>p.length>9))
 joyBox.querySelector('span').textContent=name
 joyBox.classList.toggle('big',!state.pen47&&(mine>=3||n%50===0))
 // The banner stands where the board of a goal would: only one of them comes.
 state.joy89=true;joyBox.hidden=false
 $('#next').hidden=true
}
let last=performance.now(),elapsed=0,winded=false
// Only in the Android app. The page of the career remembers it for the next match.
let pace=null
try{if(parent.otPhone71)pace=pace71(parent.otPace71||={})}catch{}
function resize(){
  const ratio=Math.min(pace?.ratio()||2,devicePixelRatio)
  canvas.width=innerWidth*ratio
  canvas.height=innerHeight*ratio
  ctx.setTransform(ratio,0,0,ratio,0,0)
  safe45(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top45')))
  drag=project=null
  // v88: a ball already struck keeps its place for the flash, on the new size of the screen.
  if(contact)contact.ball=contact.mark?position(contact.path,contact.time,innerWidth,innerHeight):null
  if(state?.told90&&state.submitted)drawField()
}
resize()
addEventListener('resize',resize)
function start(s){
  resetReplay()
  if(pace?.settle())resize()
  state=s
  lawn61(ctx,innerWidth,innerHeight,s.venue)
  if(!practicing&&s.minute)updateClock28()
  after=0
  checkpoint=structuredClone(s)
  drag=contact=null
  document.body.classList.remove('contact')
}
$('#reset').onclick=()=>{if(!feed)start(structuredClone(checkpoint))}
const params=new URLSearchParams(location.search)
const career=window.otCareer
// The career page speaks the language of the player and lends it to the match.
let letters=null
if(career)try{letters=window.parent.ot44?.(window)}catch{}
seat50.away=career?.atHome===false
// The photo is loaded and decoded before the first goal, never during the slide.
if(career?.joy39){
  const photo=joyBox.querySelector('img')
  photo.src=career.joy39.art
  photo.decode?.().catch(()=>{})
}
const exercise=career?.exercise
const practicing=Number.isInteger(exercise)
// v63: a session broken off by a call goes on from the next attempt.
let [attempts,passed]=career?.tried63||[0,0]
function practiceAction(){
  const kind=['dribble','shot','volley','chainMid','free','penalty'][exercise]
  const seed=seedFor(kind,(career.seed+Math.imul(attempts,2654435761))>>>0)
  const s=generate(seed)
  preparePractice(s,exercise,attempts,career.step63)
  s.feed=[]
  begin(s)
}
const dec63=n=>String(n).replace('.',',')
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
// The name on his shirt and the dance after his goal. v91: where the match is played, for
// a partner who may hush the crowd only away from home.
const signed89=()=>({name:career.playerName||career.joy39?.player?.trim().split(/\s+/).at(-1).toLocaleUpperCase(document.documentElement.lang||'pl'),joy:career.joy39?.id,away:career.atHome===false})
// The names of the two keepers: ours and theirs, in training twice our own.
const gloves=()=>!practicing&&career.gloves90||career.training90&&[career.training90,career.training90]||career.clubs28?.map(c=>c.name)
function restore(){
  if(!career)return false
  try{
    const saved=JSON.parse((window.szatniaStorage||localStorage).getItem(storageKey))
    if(!saved||saved.report.seed!==career.seed)return false
    const s=JSON.parse(saved.snapshot,(_,v)=>v?.playerRef===undefined?v:saved.players[v.playerRef])
    s.players=saved.players
    if(s.pen47&&saved.stage==='final'){state=s;delete s.told90}
    Object.assign(report,saved.report)
    marks31.push(...report.timeline.filter(scored31))
    shown31=(saved.stage==='final'?report.score:s.halfScore&&saved.stage==='half'?s.halfScore:s.score)?.slice()
    // A match left in package 88 knows neither his name for the shirt nor his own dance.
    if(s.appearance&&!('joy' in s.appearance))Object.assign(s.appearance,signed89())
    // Nor does one from package 89 know the keepers.
    s.gloves90??=gloves()
    if(saved.stage==='half')halfTime(s)
    else if(saved.stage==='final')result(s)
    else start(s)
    return true
  }catch{return false}
}
function record(s,report){
  const events=s.events
  const won=s.beat||events.some(e=>e.kind==='tackle'&&e.number===s.hero.number)
  const log=(kind,ok,points,details={})=>{
    report.attempts++
    if(ok)report.success++
    report.points+=points
    report.actions.push({id:report.attempts,minute:s.minute,...(s.added?{added:s.added}:{}),kind,ok,points,message:s.message,...details})
  }
  if(s.initialDuel){
    report.duels++
    if(won)report.wonDuels++
    if(won&&s.initialDuel==='tackle')report.tackles++
    log(s.initialDuel,!!won,won?2:-1)
  }
  const all=events.filter(e=>e.contact&&e.number===s.hero.number),guard=s.guard53
  // v53: work in front of our own goal is counted by what became of the danger.
  if(guard){
    const kind=guard.kind==='block'?'block':['cut','mark'].includes(guard.kind)?'intercept':'clear'
    const ok=kind==='block'?!!guard.blocked:kind==='intercept'?!!guard.won:!!guard.good
    if(ok)report.guards53=(report.guards53||0)+1
    log(kind,ok,ok?kind==='block'?2.5:2:-1,{own:true})
    if(all.length&&all[0].kind==='pass'){
      report.passes++
      if(s.receiver){report.completedPasses++;report.success++;report.points+=.5}
    }
    if(s.enemyOutcome==='goal')report.points--
  }
  const kicks=guard?[]:all
  for(const [index,e] of kicks.entries()){
    const i=events.indexOf(e)
    const following=events.slice(i+1,kicks[index+1]?events.indexOf(kicks[index+1]):undefined)
    // v77: a ball struck at the goal that a partner takes clean was a pass.
    const other=following.findIndex(v=>v.number!=null&&v.number!==s.hero.number),mine=other<0?following:following.slice(0,other)
    const taken=(other>=0||!!s.receiver&&e===kicks.at(-1))&&!mine.some(v=>['catch','save','block','fumble','claim'].includes(v.kind))&&!(s.frame49&&e===kicks.at(-1))
    const pass=e.kind==='pass'||taken&&['shot','header','volley'].includes(e.kind)
    const goal=s.finish&&s.last===s.hero&&e===kicks.at(-1)
    const ok=pass?!!(s.receiver||s.chainNext||s.assist||other>=0):
      !!(goal||mine.some(v=>['catch','save'].includes(v.kind)))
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
    // v47: a long pass is worth more, a pass that gives a partner a shot most.
    const key=pass&&ok&&!s.assist&&following.some(v=>v.number!==s.hero.number&&['shot','header','volley'].includes(v.kind))
    const wide=pass&&Math.abs(start.x)>15&&start.y<36&&Math.abs(target.x)<14&&target.y<19
    if(key)report.key47=(report.key47||0)+1
    if(e.free47&&!goal&&!pass)report.selfish47=(report.selfish47||0)+1
    // v49: what the medals want to know about a goal, a pass and the frame.
    const post=!pass&&e===kicks.at(-1)&&!!s.frame49,sharp=goal&&!s.initialRestart&&Math.abs(start.x)>Math.max(4,start.y*1.4)
    const more={...(goal?{to:s.score.slice()}:{}),...(sharp?{sharp}:{}),...(post?{post}:{}),...(goal&&won&&s.initialDuel?{solo:s.initialDuel}:{}),...(pass&&s.assist&&e===kicks.at(-1)?{assist:true}:{})}
    // A clean chance that does not go in is remembered.
    const wasted=!pass&&!goal&&clear53(s)&&index===0&&!s.pen47
    if(wasted)report.wasted53=(report.wasted53||0)+1
    log(pass?'pass':e.kind,ok,goal?5:ok?key?2:wasted?0:pass&&distance>15?1.5:1:wasted?-2:-1,{distance,...(wasted?{wasted}:{}),restart:s.initialRestart,goal:!!goal,gesture:e.contact,...(wide?{wide}:{}),...(key?{key}:{}),...(e.free47?{selfish:true}:{}),...more})
  }
  if(!kicks.length&&!s.initialDuel&&!guard)log('miss',false,-1)
  if(s.assist){report.assists++;report.points+=3}
  const rate=(career.units41?{low:.62,medium:1.08,high:1.75}:{low:.65,medium:1,high:1.45})[report.workRate]||1
  report.energyUsed+=rate*(1.5+Math.max(0,s.minute-(report.lastMinute||0))*.16)*(1.25-.55*s.attrs.stamina)
  report.lastMinute=s.minute
  if(career.healthEnabled){
    const event=incident(career.seed,report.attempts,false,report.workRate,fatigue(report),career.physio??false,report.yellows,career.hurt49)
    if(event.foul)report.fouls=(report.fouls||0)+1
    if(event.yellow)report.yellows=(report.yellows||0)+1
    if(event.red||event.injury){
      report.red=event.red;report.injury=event.injury
      report.minutes=Math.max(1,s.minute-(career.entry||0))
    }
    if(event.foul||event.injury){
      report.incident={cue:event.injury&&!event.foul?'injury':event.red||event.yellow?'card':'foul',minute:s.minute,...(s.added?{added:s.added}:{}),score:s.score.slice(),tone:'info',text:event.red?(event.yellow?'Druga żółta! Opuszczasz boisko.':'Czerwona kartka! Gramy w osłabieniu.'):event.yellow?'Spóźnione wejście. Żółta kartka.':event.injury?event.injury.name+'. Trener musi cię zmienić.':'Faul przy odbiorze.'}
    }
  }
}
function fatigue(ledger=report){
  return Math.min(.95,Math.max(0,career.fatigue+ledger.energyUsed/100-(ledger.drinkUsed?.2:0)))
}
if(career){
  for(const id of ['menu','pick','reset'])$('#'+id).hidden=true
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
const sky31=minute=>climate(career.seed,minute,career.place||null)
// The scoreboard is built once and then only its numbers change, so it never
// moves while the commentary grows underneath.
const clubs31=career?.clubs28||[{name:career?.teams?.[0]||'Moja drużyna',colors:['#dbff41','#0b1c3a']},{name:career?.teams?.[1]||'Rywale',colors:['#ff6238','#0b1c3a']}]
// A national team is SPA in English and HIS in Polish.
const codes31=(career?.teams||['MY','RYW']).map((t,i)=>letters&&!career?.letters83&&clubs31[i]&&t===clubs31[i].name.slice(0,3).toUpperCase()?letters.code(clubs31[i].name):t)
const marks31=[]
let shown31=null,board31=null
const scored31=l=>['goal','against'].includes(l.tone)&&!l.text.startsWith('Koniec meczu')
// v77: the second leg of a tie keeps the result of the first one in sight, each
// number on the side of today's club, like the score itself.
function leg77(){
  const el=document.createElement('span'),label=document.createElement('i'),score=document.createElement('strong')
  el.className='leg77'
  label.textContent='Pierwszy mecz'
  score.textContent=turn50(career.tie47.first).join(' – ')
  el.append(label,' ',score)
  return el
}
function buildBoard31(){
  const side=({name,colors},own,host)=>{
    const el=document.createElement('div')
    el.className='team28'+(own?' own50':'')
    const mark=document.createElement('i')
    mark.style.background='linear-gradient(90deg,'+colors[0]+' 30%,'+colors[1]+' 30% 70%,'+colors[0]+' 70%)'
    const monogram=document.createElement('em')
    monogram.translate=false
    monogram.textContent=letters?letters.crest(name):name.split(' ').map(s=>s[0]).join('').slice(0,3).toUpperCase()
    mark.append(monogram)
    const label=document.createElement('span')
    label.textContent=name
    el.append(mark,label)
    if(career?.clubs28&&!career.neutral50){
      const where=document.createElement('small')
      where.textContent=host?'Gospodarze':'Goście'
      el.append(where)
    }
    return el
  }
  const center=document.createElement('div'),score=document.createElement('b'),time=document.createElement('small')
  center.className='result28'
  center.append(score,time)
  if(career?.tie47?.legs)center.append(leg77())
  const [host,guest]=turn50([0,1])
  feedClock.replaceChildren(side(clubs31[host],!host,true),center,side(clubs31[guest],!guest,false))
  board31={score,time,center}
}
function showScore31(score,flash){
  if(!board31)buildBoard31()
  const text=turn50(score).join(' – ')
  if(board31.score.textContent!==text)board31.score.textContent=text
  if(flash){
    board31.center.classList.remove('ours','theirs')
    void board31.center.offsetWidth
    board31.center.classList.add(flash)
  }
}
function showTime31(tick){
  if(!board31)buildBoard31()
  const clock=feed?.clock||noClock31,end=end31(clock)
  const text=feed?.pens47?'Karne '+turn50(feed.pens47).join(' – '):label31(at31(Math.max(1,Math.min(end,tick)),clock))
  if(board31.time.textContent!==text)board31.time.textContent=text
  const share=t=>Math.max(0,Math.min(100,100*t/end))+'%'
  const line=$('#line31')
  line.style.setProperty('--now',share(tick))
  line.style.setProperty('--half',share(45+clock.first))
  if(line.childElementCount-1!==marks31.length){
    while(line.childElementCount>1)line.lastChild.remove()
    for(const l of marks31){
      const dot=document.createElement('i')
      dot.className=l.tone
      dot.style.left=share(tick31(l.minute,l.added,clock))
      line.append(dot)
    }
  }
}
// Two rows of five spots instead of the time line while penalties are taken.
function spots47({side,ok}){
  let box=$('#pens47')
  if(!box){
    box=document.createElement('div')
    box.id='pens47'
    for(const i of [0,1]){
      const row=document.createElement('p')
      for(let k=0;k<5;k++)row.append(document.createElement('i'))
      box.append(row)
    }
    $('#line31').after(box)
    $('#line31').hidden=true
  }
  const row=box.children[seat50.away?1-side:side]
  const spot=[...row.children].find(i=>!i.className)||row.appendChild(document.createElement('i'))
  spot.className=ok?'in':'out'
}
function showSky(env){
 if(feed)feed.liveWeather=env
 feedBox.dataset.sky=env.sky;feedBox.dataset.hour=env.hour
 feedBox.style.setProperty('--pos',skyCell(env,career))
 const sign=env.sky+env.hour,box=$('#forecast')
 if(box.dataset.sign!==sign){box.dataset.sign=sign;box.innerHTML=skyIcon361(env)+'<span><strong></strong><small></small></span>'}
 box.querySelector('strong').textContent=env.hour+' · '+env.label
 box.querySelector('small').textContent=(env.temp==null?'':String(env.temp).replace('-','−')+'°C · ')+(env.wind?'wiatr '+Math.abs(env.wind)+' m/s '+(env.wind<0?'←':'→'):'bez wiatru')
 $('#conditions').hidden=false
 $('#pace').disabled=!feed?.moment
}
function backdrop(half){
  const venue=career?.venue||'stadium'
  const theme=!practicing&&career?.theme?career.theme:venue==='training'?'academy':venue==='village'?'local':venue==='town'?'town':'pro'
  const frame=half?(theme==='academy'?4:theme==='town'?5:4):theme==='academy'?3:theme==='town'?1:((career?.round||0)+(career?.season||1)-1)%4
  feedBox.dataset.break=half?'yes':'no'
  feedBox.dataset.theme=theme
  feedBox.style.setProperty('--pos',(frame%2)*100+'% '+Math.floor(frame/2)*50+'%')
  if(half&&career&&!practicing)showSky(sky31(45))
  feedBox.querySelector('.tag').textContent=half?'Przerwa':career?.trial?'Sparing klubowy':'Na żywo'
}
function showFeed(lines,then,{moment=null,label='Twoja akcja →',auto=true,quick=false,clock=null}={}){
  backdrop(false)
  feedList.textContent=''
  $('#line31').hidden=false
  $('#pens47')?.remove()
  clock=clock||moment?.clock||state?.clock||(career?clock31(career.seed):noClock31)
  feed={lines:lines||[],shown:0,timer:quick?.3:.5,then,auto,quick,wait:0,clock}
  if(moment&&career&&!practicing)feed.moment=moment
  // The kicks before the player's own stay on the board.
  if(state?.pen47&&!moment){
    feed.pens47=state.pen47.tally
    for(const kick of told47(state.pen47).kicks)spots47(kick)
  }
  $('#pace').textContent='Intensywność\n'+(report?paceLabels[report.workRate]:'')
  if(career&&!practicing)showSky(moment?.weather||state?.weather||sky31(1))
  feedGo.textContent=label
  feedGo.hidden=true
  feedBox.hidden=false
  document.body.classList.add('feeding')
  // Start from what the player already knows: the last score on the board and
  // the minute of the last action.
  const first=feed.lines[0]
  if(!shown31||moment?.index===0&&!moment.followed&&!moment.chain?.stage)shown31=[0,0]
  if(first&&!report&&first.minute===0)marks31.length=0
  feed.tick=first?Math.min(tickOf31(first),state?.tick??tickOf31(first)):0
  showScore31(shown31)
  showTime31(feed.tick)
  if(!feed.lines.length)finishFeed()
}
const tickOf31=l=>tick31(l.minute||1,l.added||0,feed?.clock||noClock31)
function revealLine(){
  const l=feed.lines[feed.shown++]
  if(career&&!practicing)showSky(sky31(l.minute||1))
  const li=document.createElement('li')
  li.className=l.tone
  const side=l.side??(l.tone==='against'?1:['goal','you'].includes(l.tone)?0:null)
  if(side!=null&&career?.clubs28){
    const [base,trim]=career.clubs28[side].colors
    li.style.setProperty('--base',base)
    li.style.setProperty('--trim',trim)
    li.classList.add('event28')
  }
  const minute=document.createElement('span')
  minute.textContent=l.pen47?turn50(l.pen47.tally).join(':'):label31(l)
  if(l.pen47){
    feed.pens47=l.pen47.tally
    li.dataset.pen=l.pen47.ok?'gol':'pudło'
    spots47(l.pen47)
  }
  li.append(minute,document.createTextNode(l.text))
  feedList.append(li)
  if(!practicing){
    const env=feed.liveWeather||feed.moment?.weather||state?.weather
    weatherSound(env,l.score,scored31(l)?'commentary':'sync',{minute:l.minute})
    if(l.cue)matchSound(l.cue,env)
    if(l.text.startsWith('Koniec meczu'))matchSound('end',env,{pens:feed.pens47})
  }
  const goal=scored31(l)
  if(goal&&!marks31.some(m=>m.minute===l.minute&&(m.added||0)===(l.added||0)&&m.tone===l.tone&&m.score.join()===l.score.join()))marks31.push(l)
  feed.tick=tickOf31(l)
  showScore31(l.score,goal?(l.tone==='goal'?'ours':'theirs'):null)
  shown31=l.score.slice()
  showTime31(feed.tick)
  // Only a full list scrolls, and only the list.
  if(feedList.scrollHeight>feedList.clientHeight+2)feedList.scrollTo({top:feedList.scrollHeight,behavior:feed.skip?'auto':'smooth'})
}
// The next line takes longer after a goal, and the clock runs in between.
// An hour watched from the bench still fits in about seven seconds.
function pause31(){
  const last=feed.lines[feed.shown-1]
  return (feed.quick?.55:Math.max(.28,Math.min(.85,6/feed.lines.length)))+(last&&scored31(last)?.75:0)
}
function stepFeed(dt){
  if(!feed)return
  feed.timer+=dt
  while(feed.shown<feed.lines.length&&feed.timer>=pause31()){
    feed.timer-=pause31()
    revealLine()
  }
  const coming=feed.lines[feed.shown]
  if(coming){
    const share=Math.min(1,feed.timer/pause31()),to=tickOf31(coming)
    showTime31(Math.floor(feed.tick+Math.max(0,to-feed.tick)*share))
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
  if(!feed||e.target===feedGo||e.target.closest('#conditions'))return
  feed.skip=true
  while(feed.shown<feed.lines.length)revealLine()
}
feedGo.onclick=()=>{
  if(!feed)return
  while(feed.shown<feed.lines.length)revealLine()
  finishFeed()
}
function halfTime(s){
  persist(s,'half')
  const panel=document.createElement('section')
  panel.className='break31'
  const energy=document.createElement('p')
  panel.append(energy)
  const choices=[]
  function refresh(){
    for(const [button,key] of choices)button.setAttribute('aria-pressed',report.workRate===key)
    const left=Math.round(100*(1-fatigue()))
    energy.textContent='Energia '+left+'%'
    energy.style.setProperty('--left',left+'%')
  }
  // A change at half-time also changes how many moments are still to come.
  const planned=report.workRate
  for(const [key,text] of [['low','Niskie'],['medium','Średnie'],['high','Wysokie']]){
    const button=document.createElement('button')
    button.textContent=text
    button.onclick=()=>{report.workRate=key;refresh();persist(s,'half')}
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
  const clock=s.clock||clock31(career.seed)
  showFeed([{minute:45,added:clock.first,tone:'half',score:s.halfScore||state?.score||s.score,text:'Przerwa. Wybierz zaangażowanie na drugą połowę. Wyższe zwiększa tempo i zużycie energii.'+(career.brief43?' '+briefHalf43(career.brief43,report):'')}],()=>{
    panel.remove()
    report.half=true
    const shift={low:-1,medium:0,high:1},more=shift[report.workRate]-shift[planned]
    if(more&&!s.final){
      s.limit=Math.max(s.index+1,Math.min(12,s.limit+more))
      s.final=s.index===s.limit-1
    }
    whistle32='second'
    begin(s)
  },{label:'Druga połowa →',auto:false,clock})
  backdrop(true)
  revealLine()
  weatherSound(feed.liveWeather,null,'half')
  refresh()
}
function result(s){
  showFeed(report.finalLines,()=>parent.postMessage({otReport:report},'*'),{label:'Podsumowanie →',auto:false})
}
const paceLabels={low:'Niska',medium:'Średnia',high:'Wysoka'}
$('#pace').onclick=()=>{
  if(!feed?.moment)return
  const keys=['low','medium','high']
  const s=feed.moment,from=s.base53??={limit:s.limit,rate:report.workRate}
  report.workRate=keys[(keys.indexOf(report.workRate)+1)%3]
  pace53(s,career,report.workRate)
  // v53: who runs more is where the ball is a little more often, from now on.
  if(!s.bonus&&!s.extra47){
    s.limit=Math.max(s.index+1,Math.min(12,from.limit+keys.indexOf(report.workRate)-keys.indexOf(from.rate)))
    s.final=s.index===s.limit-1
  }
  feed.auto=false
  $('#pace').textContent='Intensywność\n'+paceLabels[report.workRate]
  persist(feed.moment,'ready')
}
// The first whistle waits for the sound to be unlocked, but not longer than
// the commentary before the first action.
let whistle32=null
const ears32={}
function listen32(){
  const env=feed?.liveWeather||feed?.moment?.weather||state?.weather
  if(whistle32&&(matchSound(whistle32,env)||!feed))whistle32=null
  weatherSound(env,feed||practicing?null:state?.score,'sync',
    {goals:practicing?0:report?.goals,penalty:!feed&&!practicing&&state?.restart==='penalty'&&state.phase==='aim',...(!feed&&state?{minute:state.minute}:{})})
  if(feed||!state)return
  for(const {kind,...info} of watch32(state,ears32))matchSound(kind,env,info)
}
function begin(s){
  if(career){
    if(!practicing)s.kit=career.kit
    s.gloves90=gloves()
    s.clear44=career.clear44
    s.academy=career.academy
    s.venue=practicing?'training':career.venue
    lawn61(ctx,innerWidth,innerHeight,s.venue)
    if(career.entry)report.half=true
    if(!practicing&&s.minute>45&&!report.half){
      const before=(s.feed||[]).filter(l=>l.minute<=45&&l.tone!=='half')
      s.feed=(s.feed||[]).filter(l=>l.minute>45)
      if(before.length){
        s.halfScore=before.at(-1).score
        report.timeline.push(...before)
        return showFeed(before,()=>halfTime(s),{label:'Przerwa →'})
      }
      return halfTime(s)
    }
    s.initialDuel=s.phase==='run'?(s.defending?'tackle':'dribble'):null
    s.initialRestart=s.restart
    s.captain31=!practicing&&!!career.rights?.captain
    if(!practicing)s.vision50=career.vision
    s.leftFoot=career.leftFoot
    outfit53(s,career,{practicing,workRate:report.workRate,fatigue:fatigue()})
    if(!practicing){
      s.weather=sky31(s.minute)
      if(career.conditions?.wind!=null)s.weather.wind=career.conditions.wind
      s.wind=s.weather.wind
      s.ball.surface=s.weather
      if(s.real53)s.real53.wet=['rain','wet','storm','snow'].includes(s.weather.sky)
    }
    const former=s.hero.number
    const twin=s.players.find(p=>p!==s.hero&&p.team==='home'&&p.number===career.number)
    if(twin)twin.number=former
    s.hero.number=career.number
    s.appearance={...signed89(),skin:career.skin,hair:career.hair,cut:career.cut48||0,beard:career.beard48||0,ink:career.ink48||[],boots:career.boots63,bands:career.bands63}
    if(!practicing&&career.rivalStar&&!report.timeline.length){
      const star=career.rivalStar
      s.feed=[{minute:1,score:[0,0],tone:'neutral',text:star.name+(star.goals===1?' ma już jednego gola. Dziś gra przeciwko nam.':' ma już '+star.goals+(star.goals%10>1&&star.goals%10<5&&(star.goals%100<12||star.goals%100>14)?' gole. Dziś gra przeciwko nam.':' goli. Dziś gra przeciwko nam.'))},...(s.feed||[])]
    }
    if(!practicing&&career.stake39&&!report.timeline.length)s.feed=[{minute:1,score:[0,0],tone:'neutral',text:career.stake39.title+'. '+career.stake39.text+'.'},...(s.feed||[])]
    if(!practicing&&career.bye63&&!report.timeline.length)s.feed=[{minute:1,score:[0,0],tone:'neutral',text:career.bye63},...(s.feed||[])]
    if(!practicing)s.tifo39=career.empty49?'pusto':career.tifo39
    report.timeline.push(...(s.feed||[]))
    persist(s,'ready')
  }
  if(career&&!practicing&&!career.entry&&s.index===0&&!report.half)whistle32='kickoff'
  if(s.feed?.length)showFeed(s.feed,()=>start(s),{moment:s,quick:s.minute===state?.minute&&(s.added||0)===(state?.added||0)})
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
  // Nothing goes on under the picture of a celebration.
  if(feed||!joyBox.hidden||state.phase!=='end'||state.submitted)return
  // The picture always comes before the commentary, also after a quick tap.
  if(joyDue39())return showJoy39()
  if(practicing){
    state.submitted=true
    if(practiceSuccess(state))passed++
    if(++attempts<3)return practiceAction()
    parent.postMessage({otReport:{seed:career.seed,score:passed}},'*')
    return
  }
  if(training)return start(next(state))
  if(state.pen47)return kicked47()
  if(career)record(state,report)
  const notice=career&&report.incident
  if(notice)delete report.incident
  const n=career&&(report.red||report.injury)?null:proceed(state)
  if(n){
    if(notice)(n.feed??=[]).unshift(notice)
    return begin(n)
  }
  let {lines,score}=state.extra47?over47(state):fullTime(state)
  if(notice)lines.unshift(notice)
  if(career){
    // v47: a level knockout tie goes on. Without the player on the pitch the
    // rest is told, with him he gets one more moment and a kick in the shoot-out.
    if(career.tie47&&!career.tie47.edge96&&level47(score)){
      const absent=report.red||report.injury
      if(!state.extra47&&!career.tie47.short){
        report.extra47=true
        report.minutes+=absent?0:30
        const n=extraTime47(state,{lines,score})
        if(!absent)return begin(n)
        ;({lines,score}=(more=>({lines:lines.slice(0,-1).concat(more.lines),score:more.score}))(rest47(state,{lines,score})))
      }
      if(level47(score)){
        const plan=draw47(career.seed,career.rights?.edge||0,!!career.rights?.penalty)
        // Without extra time the ninety minutes have just been told to the end: penalties follow.
        const short=!!career.tie47.short
        if(short)lines=lines.slice(0,-1)
        if(!absent)return begin(spot47(state,{lines,score},plan,short))
        const told=told47(plan,plan.ours[plan.slot-1])
        lines=lines.concat(lines47(plan,told.kicks.map(k=>({...k,mine:false})),score,short?90:120))
        report.pens47={tally:told.tally}
      }
      return finish47(lines,score)
    }
    if(state.extra47)return finish47(lines,score)
    state.submitted=true
    report.timeline.push(...lines)
    report.score=score
    report.finalLines=lines
    report.energyUsed=Math.round(report.energyUsed)
    report.energyEnd=Math.round(100*(1-fatigue()))
    verdict53(score[0]>=score[1])
    persist(state,'final')
    result(state)
    return
  }
  showFeed(lines,()=>begin(newMatch()),{label:'Nowy mecz →',auto:false})
}
// ---- v47: extra time and penalties of a knockout tie ----
// v96: the goals away decide a level tie of the cup of the north before the penalties: +1 for the player's side.
const goalsAway96=score=>{const t=career.tie47;if(!t?.away96)return 0;const [mine,theirs]=t.home96?[t.first[0],score[1]]:[score[0],t.first[1]];return Math.sign(mine-theirs)}
const level47=score=>score[0]+career.tie47.first[0]===score[1]+career.tie47.first[1]&&!goalsAway96(score)
// The kick of the player in the shoot-out is not a goal in the statistics.
function kicked47(){
  const s=state,ok=!!s.finish&&s.last===s.hero
  const told=told47(s.pen47,ok),score=s.score.slice()
  if(s.finish)score[0]--
  s.score=score.slice()
  report.pens47={tally:told.tally,kick:ok}
  report.energyUsed+=1
  finish47(lines47(s.pen47,told.kicks,score),score)
}
// v53: the mark grows more slowly with every good action, and the player of the
// match is chosen among all twenty-two once the table is counted (world.mjs).
function verdict53(kept){
  report.rating=career.units41?rating53(report.points):Math.max(1,Math.min(10,Math.round(60+report.points*3)/10))
  if(career.units41)report.fair53=true
  report.manOfMatch=!career.units41&&report.rating>=8.5&&kept
}
function finish47(lines,score){
  const pens=report.pens47?.tally,[a,b]=pens||[0,1].map(i=>score[i]+career.tie47.first[i])
  state.submitted=true
  lines=lines.concat(endLines(score,undefined,{won:a>b||a===b&&(career.tie47.edge96>0||goalsAway96(score)>0),legs:career.tie47.legs,pens,short:career.tie47.short}))
  report.timeline.push(...lines)
  report.score=score
  report.finalLines=lines
  report.energyUsed=Math.round(report.energyUsed)
  report.energyEnd=Math.round(100*(1-fatigue()))
  verdict53(a>b||score[0]>score[1])
  persist(state,'final')
  result(state)
}
$('#next').onclick=advance
// Read-only hook for automated browser checks.
if(params.has('debug'))window.game={get state(){return state},get contact(){return contact},get project(){return project},get feed(){return feed},get report(){return report}}
if(practicing)practiceAction()
else if(!restore())begin(career?generate(career.seed,0,career.limit,career.entry,career.rights):training?create(0):newMatch())

function readPull(e){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  const limit=Math.min(175,innerHeight*.23,innerWidth*.39)
  const input=pull(dx,dy,limit,state.ball,project)
  const kind=intent(state,input.angle)
  input.effort=input.power
  if(career){
    input.power=Math.min(input.power,force65(state.attrs.strength,state.fatigue))
    input.angle+=nerves53()
  }
  return {...input,kind,dx,dy,drawn:limit*input.power}
}
// v53: in the last minutes of a final the leg is heavier than on a Tuesday. The
// arrow trembles, less with morale, technique and a drink for concentration.
function nerves53(){
  const s=state,real=s.real53
  if(!real||!career.calm53)return 0
  const stakes=stakes53({final:career.final32,stake:!!career.stake39,minute:s.minute,score:s.score,restart:s.restart,pens:!!s.pen47})
  const dead=s.restart==='free'||s.restart==='penalty'?career.free:null
  const size=shake53({stakes,calm:calm53({...career.calm53,technique:s.attrs.technique}),dead,skilled:dead==null?0:career.calm53.skilled})
  return tremble53(size,s.time,s.seed||0)
}
let bend=0
function finishContact(hit,reason){
  const incoming=contact?.path.direction||1
  contact=null
  document.body.classList.remove('contact')
  if(hit){
    const origin={x:state.ball.x,y:state.ball.y}
    const free=career&&!practicing&&hit.kind==='shot'&&open47(state,offsideLine31(state)??-9)
    bend=0
    if(career)hit.spin*=state.real53?spin53(state.attrs.technique,state.restart!=='corner'):state.restart!=='corner' ? .52+.48*state.attrs.technique:.3+.7*state.attrs.technique
    if(career&&hit.contact&&!practicing){
      const error=hit.contact.u*.095*(state.challenge||0)
      hit.angle+=error*(hit.kind==='pass'?1.4-(career.vision??.5):1)
    }
    if(!act(state,hit))return
    if(['shot','header','volley','pass'].includes(state.kind)){
      state.origin88={...origin,z:state.ball.z,incoming}
    }
    if(career){
      state.events.at(-1).origin=origin
      if(free&&state.kind==='shot')state.events.at(-1).free47=true
      // v53: the kick is taken. Closing the game now does not take it back.
      persist(state,'ready')
    }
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
  if(career?.curl47&&bends47(state)){
    canvas.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,curl:true,base:{},x:e.clientX}
    return
  }
  if(!project || !(state.phase==='aim'||(state.phase==='flight'&&state.kind==='incoming')))return
  canvas.setPointerCapture(e.pointerId)
  if(!practicing&&career?.rights?.captain&&state.phase==='aim'){
    const mate=state.players.find(p=>{
      if(p===state.hero||p.team!=='home'||p===state.homeKeeper)return false
      const [x,y]=project(p.x,p.y)
      return Math.hypot(x-e.clientX,y-12-e.clientY)<20
    })
    if(mate){
      mate.captainOrigin??={x:mate.x,y:mate.y}
      drag={id:e.pointerId,mate,base:{x:mate.x,y:mate.y},x:e.clientX,y:e.clientY};return}
  }
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,event:e}
}
canvas.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  if(drag.curl){
    if(bends47(state)){bend=curl47(state,e.clientX-drag.x,bend);drag.x=e.clientX}
  }else if(drag.mate&&project){
    const {base,mate,x,y}=drag
    const [u,v]=project(base.x,base.y)
    const origin=mate.captainOrigin
    const dx=base.x-origin.x+(e.clientX-x)/(project(base.x+1,base.y)[0]-u)
    const dy=base.y-origin.y+(e.clientY-y)/(project(base.x,base.y+1)[1]-v)
    const k=Math.min(1,6/Math.max(.01,Math.hypot(dx,dy)))
    mate.extra=false
    mate.x=Math.max(-33,Math.min(33,origin.x+dx*k))
    mate.y=Math.max(1,Math.min(104,origin.y+dy*k))
  }else if(state.phase==='run')steer(e)
  else{
    drag.event=e
    // v53: in front of our own goal the first move of the finger already counts.
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(state.guard53&&state.kind==='incoming'&&!state.target&&Math.hypot(dx,dy)>26)act(state,{kind:'shot',angle:Math.atan2(dx,-dy),power:.5})
  }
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
    if(!state.guard53?.shot||!state.target)act(state,{...aim,angle:Math.atan2(aim.dx,-aim.dy)})
  }else{
    contact={aim,path:approach(state,aim.kind,aim.power),time:0,taps:[],venue:state.venue}
    // v67: one strike for a shot and a pass. The chip waits right under the ball.
    aim.corner=state.restart==='corner'
    contact.chip67=aim.kind!=='header'&&!aim.corner
    document.body.classList.add('contact')
  }
}
const LABEL={shot:'Strzał',pass:'Podanie',header:'Główka',volley:'Wolej'}
function updateClock28(){
  if(career?.tie47?.legs&&!practicing&&!$('#leg77').firstChild)$('#leg77').append(...leg77().childNodes)
  const [home,away]=turn50(codes31)
  const label=state.pen47?home+'　'+turn50([state.pen47.tally[0]+(state.finish?1:0),state.pen47.tally[1]]).join(' – ')+'　'+away+'　Karne':practicing?'Próba '+(attempts+1)+'/3 · '+passed+' pkt'+(state.range?' · '+state.range+' m':''):home+'　'+turn50(state.score).join(' – ')+'　'+away+'　'+label31(state)
  if($('header b').textContent!==label)$('header b').textContent=label
}
function drawField(){
  project=render(ctx,innerWidth,innerHeight,state,projectBall=>{
    if(drag?.mate&&state.phase==='aim'){
      const origin=drag.mate.captainOrigin
      ctx.save()
      ctx.beginPath()
      for(let i=0;i<=64;i++){
        const a=i*Math.PI/32
        ctx.lineTo(...projectBall(origin.x+6*Math.cos(a),origin.y+6*Math.sin(a)))
      }
      ctx.fillStyle='#dcff411c';ctx.fill()
      ctx.setLineDash([6,4]);ctx.strokeStyle='#dcff41';ctx.lineWidth=2;ctx.stroke()
      ctx.restore()
    }
    if(state.guard53)read53(ctx,state,projectBall)
    if(state.phase==='aim')runs33(ctx,state,projectBall,state.time)
    if(!drag||state.phase!=='aim'||drag.base)return
    const b=state.ball
    const input=readPull(drag.event)
    // The place where a high ball comes down helps in the open field. In front of the
    // goal the picture is one and the same for a shot and a pass.
    if(input.kind==='pass'&&state.restart!=='corner'&&input.length>=12&&!facing65(state,input.angle))target33(ctx,state,landing33(state,input.angle,input.power),projectBall)
    if(input.length>=8)arrow(ctx,projectBall(b.x,b.y,b.z),heading65(input.angle,b,projectBall),input.drawn,input.power)
  })
  $('#liveSky').textContent=practicing?(state.wind?'Wiatr '+(state.wind<0?'←':'→')+' '+dec63(Math.abs(state.wind))+' m/s':''):state.weather?windText(state.weather):''
  const end=state.phase==='end',aim=state.phase==='aim'
  updateClock28()
  $('#next').hidden=!end||!!feed||!joyBox.hidden
  $('#next').textContent=practicing?(attempts===2?'Wynik →':'Kolejna próba →'):training?'Kolejna akcja →':state.pen47?'Dalej →':state.chainNext?'Dalej · ta sama minuta →':state.final&&!state.followUp?'Koniec meczu →':'Dalej →'
  let caption=state.message
  if(aim&&(state.volley||state.ball.z>.4&&state.ball.z<=1)&&!state.passOnly&&!state.shotOnly&&!state.rebound)caption='Wolej · naciągnij mocno, by uderzyć bokiem'
  else if(aim)caption=state.shotOnly?(exercise===5?'Rzut karny · 11 metrów':exercise===4?'Rzut wolny · omiń mur':exercise===2?'Wolej · uderz z powietrza':'Strzał · pokonaj bramkarza'):state.passOnly?state.message+(state.guard53?'':' · tylko podanie'):state.rebound?'Dobitka · reaguj szybko':state.ball.z>1?'Dośrodkowanie · wyceluj główkę':
    state.restart==='corner'?'Rzut rożny · dośrodkuj w pole karne':state.restart==='free'?'Rzut wolny · naciągnij strzałkę':
    state.restart==='penalty'?'Rzut karny · naciągnij strzałkę':state.volley?'Piłka w powietrzu · uderz z woleja':
    state.chain?'Pod bramką · strzelaj albo podaj do partnera':state.beat?'Mijasz obrońcę · strzelaj!':'Naciągnij strzałkę w stronę bramki lub partnera'
  if(aim&&state.hint31&&!state.events.length)caption=state.hint31
  if(state.phase==="run")caption=state.defending?"Obrona · odbierz piłkę przed linią":"Drybling 1 na 1 · Prowadź palcem"
  if(state.kind==='incoming'&&!end)caption=!state.guard53?'Przesuń palcem w kierunku biegu':!state.target?state.hint31:state.guard53.gone?'Strzał!':state.message
  if(career?.curl47&&bends47(state)&&state.elapsed>.05)caption='Przesuń palcem w bok · podkręć piłkę w locie'
  if(drag?.mate&&aim)caption=drag.mate.y<(offsideLine31(state)??-9)-.01?'Partner na spalonym · cofnij go za linię':'Ustaw partnera · do 6 m od pozycji wyjściowej'
  if(drag&&aim&&!drag.base){
    const input=readPull(drag.event)
    const width=Math.min(210,innerWidth*.5)
    const y=innerHeight-(innerHeight<520?113:121)
    ctx.fillStyle='#061d34bc'
    ctx.fillRect((innerWidth-width)/2,y,width,7)
    ctx.fillStyle=input.power>.94?'#ffcd58':'#99ffbd'
    ctx.fillRect((innerWidth-width)/2,y,width*input.power,7)
    caption=(state.pressing?'Pressing · ':'')+(input.kind==='volley'&&input.effort>=.76?'Boczny wolej':LABEL[input.kind])+' · Moc '+Math.round(input.power*100)+'%'
  }
  $('output').textContent=caption||'Piłka w grze'
}
// v88: one frame that fails never stops the match, the next one is asked for all the same.
function tick(now){try{frame(now)}catch(e){requestAnimationFrame(tick);throw e}}
function frame(now){
  const dt=picking()?0:Math.max(0,Math.min(.1,(now-last)/1000))
  if(state&&!feed)pace?.seen(now-last)
  last=now
  if(replay(now)){requestAnimationFrame(tick);return}
  // Under the banner he goes on celebrating. A tap takes the player to the replay at once:
  // what is left of the ball in the net is then counted in one go.
  if(!joyBox.hidden&&now>=joyEnd){
    joyBox.hidden=true
    if(state.phase==='flight')elapsed+=1.2
  }
  stepFeed(dt)
  listen32()
  // The last picture of the replay stays until the career takes over.
  if(state?.told90&&state.submitted){requestAnimationFrame(tick);return}
  if(!state){
    ctx.fillStyle='#071822'
    ctx.fillRect(0,0,innerWidth,innerHeight)
    requestAnimationFrame(tick)
    return
  }
  if(contact?.mark){
    const mark=contact.mark
    mark.age+=dt
    closeup(ctx,innerWidth,innerHeight,contact.ball,contact.aim,0,contact,dt)
    strikeFlash(ctx,mark,contact.ball)
    if(mark.age<.16){
      requestAnimationFrame(tick)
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
      // In the shoot-out a saved ball is dead: nobody runs in for the rebound.
      if(state.pen47&&state.phase!=='end'&&state.saveTime!=null&&!state.finish&&state.time-state.saveTime>.7){
        state.phase='end'
        state.message='Bramkarz broni'
      }
      if(career&&phase!=='end'&&state.phase==='end'){
        persist(state,'ready')
        if(practicing)parent.postMessage({otTry:{seed:career.seed,tries:attempts+1,passed:passed+(practiceSuccess(state)?1:0)}},'*')
      }
      if(phase!==state.phase)drag=null
      elapsed-=1/120
    }
    if(state.phase==='end'&&!feed){
      if(state.reaction88===undefined){
        // Evaluate the same deterministic incident on a private ledger.
        // Only advance() can post the result to the career.
        const preview=career&&!practicing&&!state.pen47?{...report,actions:[]}:null
        if(preview)record(state,preview)
        state.reaction88=reaction88(state,preview?.injury,preview?fatigue(preview):state.fatigue)
        // Out of breath once in a match: after that the bar of energy says it.
        if(state.reaction88==='tired'){if(winded)state.reaction88=null;winded=true}
        state.whistle88=state.time
      }
      after+=dt
      const wait=state.finish?2.6:state.chainNext?1.6:state.reaction88==='hurt'?2.4:1.7
      if(joyDue39())showJoy39()
      else if(joyBox.hidden){
        if(state.finish&&!replayed&&!state.submitted&&clips.length>=3&&(joyShown||after>=(state.enemyShot?1.15:1.5)))startReplay(now)
        else if(joyShown||after>=wait)advance()
      }
    }else if(!feed&&state.phase==='flight'&&joyDue39()&&state.time-state.goalTime>=banner90)showJoy39()
    lead90.time=elapsed
    if(replayAt)replay(now)
    else drawField()
    remember(now)
  }
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
