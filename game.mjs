import {sideContact,roofLanding33,lands33,chip33,drop33,carry33} from './physics.mjs'
import {advanceChain,reach33,linked33} from './chain.mjs'
import {setupDuel,updateDuel} from './duel.mjs'
import {facing50,block50,tight50,anticipate,touches,animateDive,hands41,spills41,startSave,updateCatch,saveType,deflect,SAVE_TEXT} from './keeper.mjs'
import {kick,stepBall,drop33 as fall53} from './physics.mjs'
import {legs53,gloves53,at53,dice53,fumble53,sweep53,claim53,look53,speed53,own62} from './real53.mjs'
import {block53,judge53,cut53to,HOME53} from './guard53.mjs'
import {profile,defaults} from './attributes.mjs'
import {fillSquad} from './squad.mjs'

const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const player=(team,number,x,y)=>({team,number,x,y,vx:0,vy:0,jump:0,dive:0})
const prompts=['Znajdź lukę','Zagraj na wolne pole','Miń obrońcę','Uderz głową','Rzut wolny','Przechwyć podanie',
  'Rzut rożny','Odbiór · nie przepuść rywali','Rzut karny','Wolej · piłka spada przed polem karnym']
const starts=[[0,16],[-4,25],[0,19],[1,8],[-3,23],[0,21],[-33.5,1.05],[0,19],[0,11.6],[1.5,17.6]]
const minutes=[6,14,23,31,40,52,61,70,79,87]
export const SCENARIOS=starts.length

export function create(scenario=0,shape){
  const [x,y]=starts[scenario]
  const hero=player('home',10,x,y)
  const keeper=player('keeper',1,x*.12+.35,1.15)
  keeper.skill=.76
  const mates=[player('home',7,-9,Math.max(6,y-5)),player('home',9,8,Math.max(5,y-7))]
  const line=[
    [[-3,11],[4,10],[11,7]],[[0,14],[-4,17],[11,13]],
    [[0,15],[-5,10],[6,9]],[[-3,6],[4,7],[8,9]],
    [[-2.6,14],[-1.85,14],[-1.1,14]],[[8,18],[-8,18],[2,11]], [[-2,4],[3,7],[-7,9]], [[0,12],[8,6],[-8,4]],
    [[-6.5,19.6],[5.5,19.9],[10,18.6]],[[-2.2,12],[3.2,11.4],[8,9]]
  ][scenario]
  const defenders=line.map(([dx,dy],i)=>player('away',i+3,dx,dy))
  const ball={x,y:y-.55,z:scenario===3?1.95:scenario===9?.95:.11,vx:0,vy:0,vz:0,hits:[]}
  const s={scenario,ball,hero,keeper,mates,defenders,players:[hero,...mates,...defenders,keeper],
    time:0,elapsed:0,phase:'aim',message:prompts[scenario],score:[0,0],minute:minutes[scenario],
    wind:[.4,-1,0,.3,2,-.4,.2,0,0,.3][scenario],fatigue:.08,skill:.82,attrs:{...defaults},angle:0,
    pressure:0,timing:1,shape:shape||[0,0],kind:scenario===3?'header':scenario===9?'volley':'shot',quality:'',cooldown:0,events:[],fx:[]}
  s.restart=scenario===4?'free':scenario===6?'corner':scenario===8?'penalty':null
  if(scenario===6){
    keeper.x=-.8
    mates[0].x=-4
    mates[1].x=1
    mates[1].y=8
    hero.x=-34
  }
  if(scenario===3) hero.jump=.25
  if(scenario===5){
    Object.assign(ball,{x:-7,y:18,vx:10,vy:0})
    Object.assign(s,{phase:'flight',kind:'incoming',last:defenders[1]})
  }
  if(scenario===8){
    // Everyone else waits outside the box and the arc.
    Object.assign(s,{penalty:true})
    Object.assign(ball,{x:0,y:11})
    Object.assign(keeper,{x:0,y:.45})
    Object.assign(mates[0],{x:-8,y:20.2})
    Object.assign(mates[1],{x:7.2,y:20.8})
  }
  if(scenario===9){
    // The dropping ball is ahead of the body, so the camera sees it.
    s.volley=true
    Object.assign(ball,{x:x+.25,y:y-1.25})
  }
  if(scenario===3)ball.y=y-.95
  fillSquad(s)
  if(scenario===8){
    // Only the taker and the keeper inside the box and the arc.
    for(const p of s.players){
      if(p===hero||p===keeper||p.gk)continue
      const arc=Math.abs(p.x)<9.15?11+Math.sqrt(9.15**2-p.x**2)+.7:0
      if(Math.abs(p.x)<20.9&&p.y<Math.max(17.3,arc))p.y=Math.max(17.3,arc)+(p.number%3)*.6
    }
  }
  if(scenario===2||scenario===7){
    s.defending=scenario===7
    s.seed??=0
    setupDuel(s)
  }
  return s
}

// Low-resolution possession simulation outside interactive highlights.
export function next(s){
  const n=create((s.scenario+1)%starts.length)
  if(n.scenario===0) return n
  n.score=s.score.slice()
  if(s.enemyOutcome==='goal')n.score[1]++
  n.skill=s.skill
  n.attrs={...s.attrs}
  n.fatigue=clamp(s.fatigue+.05-(n.minute>45 && s.minute<45?.12:0))
  let seed=s.minute*397+s.events.length*41+s.score[0]*59+s.score[1]*71
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let m=s.minute+1;m<n.minute;m++){
    const side=random()<.5?0:1
    if(random()<.11){
      const goal=random()<.17
      n.events.push({minute:m,side,goal})
      if(goal) n.score[side]++
    }
  }
  if(n.scenario===7){
    n.attackSide=random()<.5?-1:1
    n.finishAccuracy=random()
  }
  return n
}

function fx(s,kind,b,extra){
  s.fx.push({kind,x:b.x,y:b.y,z:b.z,...extra})
  if(s.fx.length>80)s.fx.splice(0,s.fx.length-80)
}

function launch(s,p,input,skill){
  s.offside=offsideAtKick(s,p)
  s.kickLine31=input.kind==='pass'?offsideLine31(s):null
  delete s.chase74
  // v74: whoever stands right beside a partner when he shoots leaves that shot alone.
  s.beside74=s.mates.includes(p)&&input.kind!=='pass'?s.mates.filter(q=>q!==p&&dist(q,p)<3.5):null
  // v77: an assist as in real football. Any kick of the player counts, a pass or a ball
  // struck at the goal, if it comes to the scorer clean. A touch of the keeper, a rival,
  // the frame (kind 'rebound') or of another partner on the way ends it.
  s.assistCandidate=s.mates.includes(p)&&s.last===s.hero&&input.kind!=='pass'&&
    ['pass','shot','header','volley'].includes(s.kind)&&(!s.touch77||s.touch77===p)
  delete s.touch77
  s.rebound=false
  s.trail=[]
  s.power=input.power
  s.last=p
  s.elapsed=0
  s.kind=input.kind
  s.phase='flight'
  const corner=s.restart==='corner'
  s.tight50=!s.restart&&!s.penalty&&tight50(s.ball)
  s.fromCorner=corner
  if(s.restart==='penalty')penaltyGuess(s,input.angle)
  delete s.claim53
  s.asked53=false
  s.restart=null
  s.cooldown=0
  if(p===s.hero)delete s.frame49
  s.loft33=p===s.hero&&chip33(input.kind,input.lift||0,corner)
  s.pass33=null
  s.path33=null
  s.kick33=input.kind==='pass'&&p===s.hero?{x:s.ball.x,y:s.ball.y,line:s.kickLine31,
    closest:Math.min(99,...s.defenders.map(q=>dist(q,s.ball))),rivals:s.defenders.map(q=>({x:q.x,y:q.y}))}:null
  kick(s.ball,{...input,corner,skill,fatigue:p===s.hero?s.fatigue:.15})
  s.strike24={x:s.ball.x,y:s.ball.y,speed:Math.round(3.6*Math.hypot(s.ball.vx,s.ball.vy,s.ball.vz))}
  s.sideVolley=false
  delete s.origin88
  delete s.windup88
  s.kicker=p
  s.kickTime=s.time
  s.kickKind=input.kind
  s.strike=input.kind!=='shot'?'standard':Math.abs(input.spin||0)>.38?'curl':
    input.power>.73&&input.lift<.18?'drive':input.lift>.42?'loft':'standard'
  s.strikeSpin=input.spin||0
  fx(s,'kick',s.ball,{contactKind:input.kind,pass:input.kind==='pass',power:input.power,lift:input.lift||0,team:p.team,volley:input.kind==='volley'})
  s.events.push({minute:s.minute,number:p.number,kind:s.kind})
}

// At a penalty the keeper guesses blind: he picks a side and a height before
// the kick, whatever the taker does, and throws himself all the way there.
// Now and then he gambles on the middle and stays on his feet.
function penaltyGuess(s,angle=0){
  // v53: in a career the choice of the keeper is part of the match, not of the clock.
  let seed=((s.seed??7)^Math.imul(s.minute||1,0x27d4eb2f)^(s.real53?0:Math.floor((s.time||0)*977)))>>>0
  const random=()=>{
    seed=(seed+0x6d2b79f5)>>>0
    let x=Math.imul(seed^(seed>>>16),0x85ebca6b)
    x=Math.imul(x^(x>>>13),0xc2b2ae35)
    return ((x^(x>>>16))>>>0)/4294967296
  }
  // About one penalty in six he stays in the middle, so a shot straight
  // down the centre is a gamble too.
  const roll=random()
  let side=roll<.16?0:roll<.58?-1:1
  if(s.real53&&dice53(s.seed??7,s.minute||1,13)<gloves53(s.real53.keeper).reads)side=Math.abs(angle)<.09?0:Math.sign(angle)
  s.penaltyGuess={side,height:.28+random()**1.5*1.25,at:s.time}
}

// Where a lofted pass comes down with the present pull, and the partner who
// gets there: he stands near the spot or runs past it.
export function landing33(s,angle,power){
  own62(s,power)
  const b=s.ball,metres=carry33(power,profile(s,'pass').skill,s.fatigue)
  const x=b.x+Math.sin(angle)*metres,y=b.y-Math.cos(angle)*metres
  let partner=null,best=4.6
  for(const p of s.mates){
    if(p.gk)continue
    let d=Math.hypot(p.x-x,p.y-y)
    if(p.run33){
      const ax=p.run33.x-p.x,ay=p.run33.y-p.y,u=clamp(((x-p.x)*ax+(y-p.y)*ay)/(ax*ax+ay*ay||1))
      d=Math.min(d,Math.hypot(p.x+ax*u-x,p.y+ay*u-y))
    }
    if(d<best){best=d;partner=p}
  }
  // A rival who gets there first makes it a contested ball.
  const rival=Math.min(99,...s.defenders.map(p=>Math.hypot(p.x-x,p.y-y)))
  return {x,y,metres,partner,contested:!!partner&&.34+Math.max(0,rival-.8)/5.8<best/7.6+.12}
}
// A chip is named after the place where it comes down: at a partner it is a pass, also
// in front of the goal; over him and at the goal it is a shot.
function name66(s,kind,angle,power){
  if(s.shotOnly||s.passOnly)return kind
  const l=landing33(s,angle,power)
  if(l.partner&&l.y>.8)return 'pass'
  return facing65(s,angle)?'shot':kind
}

export function act(s,{kind,angle,power,lift=0,spin=0,timing=1,contact,effort=power}){
  if(![angle,power,lift,spin,timing].every(Number.isFinite)) return false
  if(s.phase==='flight' && s.kind==='incoming'){
    s.target={x:s.hero.x+4*Math.sin(angle),y:s.hero.y-4*Math.cos(angle)}
    return true
  }
  if(s.phase!=='aim'||!['shot','pass','header','dribble','volley'].includes(kind))return false
  if(s.ball.z>1)kind='header'
  else if(kind==='header') return false
  if(s.shotOnly&&kind==='pass')kind='shot'
  if(s.passOnly)kind='pass'
  if(chip33(kind,clamp(lift),s.restart==='corner'))kind=name66(s,kind,angle,clamp(power))
  const airborne=s.ball.z>.4 || contact?.air>.55
  if(kind==='shot'&&airborne)kind='volley'
  if(kind==='volley'&&!airborne)kind='shot'
  s.pressure=clamp(1-Math.min(...s.defenders.map(p=>dist(p,s.hero)))/4)
  s.timing=contact?1:clamp(timing)
  s.angle=angle
  if(kind==='pass')own62(s,power)
  const stats=profile(s,kind)
  const precision=clamp(.65*s.timing+.35*stats.skill-s.pressure*.13)
  s.quality=['Fatalne','Nieudane','Przeciętne','Dobre','Bardzo dobre','Perfekcyjne'][Math.min(5,Math.floor(precision*5.5))]
  launch(s,s.hero,{kind,air:airborne,angle,power:clamp(power),lift:clamp(lift),spin:clamp(spin,-1,1)},stats.skill)
  s.sideVolley=kind==='volley'&&effort>=.76&&!s.loft33
  if(contact){
    s.events.at(-1).contact={...contact,power,angle,lift,spin}
    s.quality=''
    s.received=null
  }
  s.fatigue=clamp(s.fatigue+stats.effort)
  s.message=s.sideVolley?'Boczny wolej!':s.quality||{volley:'Wolej!',header:'Główka!'}[kind]||"Piłka w grze"
  return true
}

function run(p,x,y,speed,a,dt){
  const dx=x-p.x,dy=y-p.y,k=Math.min(5,speed/Math.max(.001,Math.hypot(dx,dy)))
  const ax=dx*k-p.vx,ay=dy*k-p.vy
  const scale=Math.min(1,a*dt/Math.max(.001,Math.hypot(ax,ay)))
  p.vx+=ax*scale
  p.vy+=ay*scale
  p.x=clamp(p.x+dt*p.vx,-33.95,33.95)
  p.y=clamp(p.y+dt*p.vy,.2,104.8)
}

// Project player onto the near-future line of travel. Actual collisions use current positions.
function predict(p,b,horizon){
  const t=clamp(((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/(b.vx*b.vx+b.vy*b.vy+.01),0,horizon)
  return {x:b.x+b.vx*t,y:b.y+b.vy*t}
}

// Off-the-ball play. Nobody runs on his own: a player moves only when the
// ball comes his way and he can reach its path in time, or, for a rival close
// to the ball, to close it down. Everyone else stops and watches.
function shape(s,p,dt){
  const b=s.ball,speed=Math.hypot(b.vx,b.vy)
  if(b.z<2.2 && speed>2){
    const point=predict(p,b,1.4)
    const reach=dist(point,p)
    const ballTime=Math.hypot(point.x-b.x,point.y-b.y)/speed
    if(reach<7 && reach/6.6+.18<ballTime+.3){run(p,point.x,point.y,6.6,14,dt);return}
  }
  if(p.team==='away' && !p.gk && dist(p,b)<6 && b.z<1.5 && speed<14){
    run(p,b.x,b.y,3.4,8,dt)
    return
  }
  brake(p,dt)
}

// Stop within a few steps instead of freezing mid-stride.
function brake(p,dt,rate=6){
  const k=Math.exp(-dt*rate)
  p.vx*=k
  p.vy*=k
  if(Math.abs(p.vx)<.02)p.vx=0
  if(Math.abs(p.vy)<.02)p.vy=0
  p.x=clamp(p.x+p.vx*dt,-33.95,33.95)
  p.y=clamp(p.y+p.vy*dt,.2,104.8)
}

// Before the kick everyone stands and watches. Only the pressing rivals run,
// and only while the arrow is being pulled.
function hold(s,dt){
  if(s.real53)wait53(s,dt)
  for(const p of s.players){
    // v91: the others land while the hero takes aim; he himself may wait in the air for the ball.
    if(p!==s.hero&&p.team!=='keeper')land(p,dt)
    if(p.team==='keeper'||(s.aiming&&p.pressing))continue
    if(p.vx||p.vy)brake(p,dt,9)
  }
}

// v53: a career moment does not wait for ever. Once the player pulls the arrow, or
// has looked around long enough, the pressing rivals and the keeper are on the move.
export const late53=s=>!!s.real53&&s.phase==='aim'&&(s.looked53||0)>look53(s.real53.defence,s.real53.pace)
function wait53(s,dt){
  if(!s.aiming)s.looked53=(s.looked53||0)+dt
  const late=late53(s)
  if(late&&!s.aiming)press(s,dt*.75)
  if((late||s.aiming)&&!s.restart&&!s.guard53&&s.phase==='aim')sweep53(s,dt)
}
// The keeper leaves his line for a high ball. He takes it, or fists it away.
function come53(s,dt){
  const {ball:b,keeper:g,claim53:c}=s
  const spot=b.vz>0||b.z>1.9?fall53(b,1.9):{x:b.x+b.vx*.12,y:b.y+b.vy*.12}
  run(g,spot.x,Math.max(.3,spot.y),c.speed,22,dt)
  g.leap=clamp((g.leap||0)+(dist(g,b)<2.2&&b.z>1.7?dt*7:-dt*2))
  g.reading=true
}
function reached53(s){
  const {ball:b,keeper:g,claim53:c}=s
  if(!c||b.z>2.95||dist(g,b)>.95)return false
  delete s.claim53
  const type=c.hold?'catch':'punch',speed=Math.hypot(b.vx,b.vy,b.vz)
  startSave(g,b,type)
  b.flutter=0
  s.trail=[]
  fx(s,c.hold?'catch':'glove',b,{power:Math.min(1,speed/28),save:type})
  s.assistCandidate=false
  s.events.push({kind:'claim'})
  if(c.hold){
    s.phase='catch'
    s.message='Bramkarz wyłapuje dośrodkowanie'
    s.claimed53=true
    return true
  }
  deflect(g,b,type,speed)
  s.rebound=true
  s.cooldown=.63
  s.kind='rebound'
  s.message='Bramkarz piąstkuje!'
  s.saveTime=s.time
  return true
}

// v66: a chip hangs in the air, so a keeper near his line has the time to go back under
// it. Only one who stands well off his line, or a ball dropped into the corner, beats him.
function under66(s,dt){
  const {ball:b,keeper:g}=s
  if(b.vy>-.5||b.y<.2)return false
  const line=b.y/-b.vy,z=b.z+b.vz*line-4.905*line*line,x=b.x+b.vx*line
  if(z<-.6||z>3||Math.abs(x)>4.4)return false
  const hands=hands41(g.skill),back=s.real53?gloves53(s.real53.keeper).back:3.1+2.2*(g.skill??.76)
  if(s.elapsed<hands.react+.2){brake(g,dt);return true}
  // Under the ball at the height of his gloves, but never behind his own line.
  const spot=fall53(b,1.75),y=clamp(spot.y,.45,Math.max(.45,g.y)),eta=Math.max(0,(b.y-y)/-b.vy)
  const at=b.x+b.vx*eta,height=b.z+b.vz*eta-4.905*eta*eta,offset=clamp(at,-3.7,3.7)-g.x
  if(eta<hands.dive&&Math.abs(b.y-g.y)<4&&Math.abs(offset)>.64&&Math.abs(g.y-y)<.6){
    Object.assign(g,{side:Math.sign(offset),age:0,height:clamp(height-.22,.39,1.66),vx:0,vy:0})
    return true
  }
  // Facing the ball he shuffles back slower than he runs forward or along the line.
  const dx=offset,dy=y-g.y,d=Math.hypot(dx,dy),share=d?Math.max(0,-dy)/d:0
  run(g,g.x+offset,y,hands.speed*(1-share)+Math.min(hands.speed,back)*share,hands.pull*.7,dt)
  return true
}

// After the whistle players slow down instead of freezing mid-stride. v91: after a goal they
// begin at once and stand before the camera has reached the scorer. They used to freeze with
// the ball in the net and take their last steps a second later, in the middle of the close-up.
function settle(s,dt,rate=3.2){
  for(const p of s.players)if(p.team!=='keeper'){
    if(p.vx||p.vy)brake(p,dt,rate)
    land(p,dt)
  }
}
// v91: whoever went up for a header or stood in a jumping wall comes down again, whatever
// happens to the ball meanwhile. A partner who had scored with his head celebrated in the air.
function land(p,dt){
  if(p.jump)p.jump=Math.max(0,p.jump-dt*(p.team==='away'?2.4:1))
}

// v74: of all partners near enough to a pass or a rebound only one runs: the one who
// gets to the ball first. He keeps the run unless another is clearly quicker. So two
// never arrive and shoot at once. Offside is judged as it always was.
export function chaser74(s){
  const b=s.ball,pass=s.kind==='pass',spot=pass&&s.loft33&&(b.vz>0||b.z>2.3)&&drop33(b,1.6),far=spot?9:pass?8+(s.supportRun||0)*1.25:5
  // The shot of a partner is nobody's to chase until something stops it.
  if(['shot','header','volley'].includes(s.kind)&&s.last!==s.hero&&s.mates.includes(s.last))return s.chase74=null
  let best=null,least=Infinity
  for(const p of s.mates){
    if(p===s.last||p.extra&&!spot||p.miss53!=null&&s.time-p.miss53<.42||dist(spot||predict(p,b,pass?2:1.25),p)>=far)continue
    const cost=(spot?Math.max(spot.t,dist(spot,p)/7+.1)+dist(spot,p)*.03:meet74(p,b))-(s.chase74===p?.2:0)
    if(cost<least){least=cost;best=p}
  }
  return s.chase74=best
}
// How soon a partner and a rolling ball can be in the same place.
function meet74(p,b){
  let miss=9
  for(let t=.05;t<=2.2;t+=.1){
    const slow=1/(1+.18*t),d=Math.hypot(b.x+b.vx*t*slow-p.x,b.y+b.vy*t*slow-p.y)-.8
    if(d<=Math.max(0,t-.12)*6.6)return t
    miss=Math.min(miss,d-6.6*t)
  }
  return 3+miss
}

// Two who came for the same ball: only the first one shoots.
const beside74=(s,p)=>s.kind!=='rebound'&&s.elapsed<.8&&!!s.beside74?.includes(p)
// He takes a step to the side, off the line of the ball.
function aside74(p,b,dt){
  const speed=Math.hypot(b.vx,b.vy)||1,ux=b.vx/speed,uy=b.vy/speed,along=(p.x-b.x)*ux+(p.y-b.y)*uy,off=(p.y-b.y)*ux-(p.x-b.x)*uy
  if(along<0||Math.abs(off)>1.3)return brake(p,dt)
  const side=off<0?-2:2
  run(p,p.x-uy*side,p.y+ux*side,6.4,20,dt)
}

function move(s,dt){
  const {ball:b,hero:h,keeper:g,elapsed:t,kind:k}=s
  const stats=profile(s,["incoming","rebound"].includes(k)?"dribble":k)
  land(h,dt)
  const guard=s.guard53&&k==='incoming'
  const aim=guard?s.target?cut53to(s,stats):h:s.target&&k==='incoming'?s.target:predict(h,b,.32+.43*stats.vision)
  if(s.scenario===6 && h.y<2 && Math.abs(h.x)>20)run(h,h.x*.84,3,4,stats.acceleration,dt)
  // No return pass is coming: after his own pass the hero stops and watches.
  else if(k==='pass'&&s.last===h)brake(h,dt)
  else if(s.penalty&&s.last===h&&s.elapsed<.5)run(h,h.x,h.y-1,2,6,dt)
  else run(h,aim.x,aim.y,stats.speed,stats.acceleration,dt)
  if(s.homeKeeper)run(s.homeKeeper,clamp(b.x*(s.guard53?.2:.06),-2.5,2.5),s.guard53?HOME53-1.6:101.8,2,6,dt)
  const goes=k==='dribble'||k==='incoming'?null:chaser74(s)
  for(const p of s.mates){
    land(p,dt)
    if(beside74(s,p)){aside74(p,b,dt);continue}
    // Under a lofted pass the partner nearest to the drop attacks it.
    if(s.loft33&&k==='pass'&&p!==s.last&&(b.vz>0||b.z>2.3)){
      const spot=drop33(b,1.6)
      if(p===goes)run(p,spot.x,spot.y,7.6,15,dt)
      else brake(p,dt)
      continue
    }
    if(p.extra){shape(s,p,dt);continue}
    const target=predict(p,b,k==='pass'?2:1.25)
    const help=k==='pass'?s.supportRun||0:0
    if(p===goes || k==='incoming' && p!==s.last && dist(target,p)<5)
      run(p,target.x,target.y,7.6+help*.5,15+help*2,dt)
    else shape(s,p,dt)
  }
  // v41: a strong back line reads the ball sooner and gets there faster.
  const sharp=s.rival41||0,legs=s.real53&&legs53(s.guard53?s.real53.attack:s.real53.defence)
  for(const [i,p] of s.defenders.entries()){
    // Rivals read a lofted pass a moment later, then attack the drop as well.
    if(s.loft33&&k==='pass'&&(b.vz>0||b.z>2.3)&&!p.wall){
      const spot=drop33(b,1.9)
      if(t>.55&&dist(spot,p)<4.2)run(p,spot.x,spot.y,5,11,dt)
      else brake(p,dt)
      continue
    }
    if(p.extra){shape(s,p,dt);continue}
    if(s.scenario===4 && t<.58){
      p.jump=(.45+.12*(s.rival41||0))*Math.sin(t*Math.PI/.58)
      continue
    }
    p.jump=0
    const target=predict(p,b,k==='dribble' ? .2 : .75)
    if(k==='incoming' && p===s.last)continue
    if(s.penalty&&t<.25)continue
    // Don't run onto a ball the hero is about to take: stop short of it.
    // A parry surprises them: they react a moment later than the hero.
    const beaten=dist(p,b)<1.8 && dist(h,b)<dist(p,b)-.2
    if(t<(legs?legs.wait:-.24*sharp)&&k!=='dribble')brake(p,dt)
    else if(!beaten && (dist(target,p)<(legs?legs.reach:5+sharp) || k==='dribble' && i===0 || k==='rebound'&&dist(p,b)<11&&s.cooldown<.35))
      run(p,target.x,target.y,legs?legs.speed:6.6+1.1*sharp,legs?legs.pull:14+4*sharp,dt)
    else shape(s,p,dt)
  }
  if(s.cooldown>0 || g.side)return stats
  if(s.penalty && s.penaltyGuess && !s.penaltyDone){
    if(t>.015){
      s.penaltyDone=true
      // A full-stretch dive: he pushes off and flies towards the post.
      const {side,height}=s.penaltyGuess
      if(side)Object.assign(g,{side,age:0,height,spring:s.real53?6.3+2*at53(s.real53.keeper):7.7,vx:0,vy:0})
    }
    return stats
  }
  // A blind guess: no late reaction to the penalty itself. A rebound that
  // follows is defended as usual.
  if(s.penalty && s.penaltyDone && s.time-s.penaltyGuess.at<1.1)return stats
  if(s.claim53)return come53(s,dt),stats
  if(s.loft33&&s.last===h&&k!=='rebound'&&under66(s,dt))return stats
  const danger=b.vy<-.5 && b.y>g.y
  const eta=danger?(b.y-g.y)/-b.vy:Infinity
  const hands=hands41(g.skill),gloves=s.real53&&gloves53(s.real53.keeper)
  // v50: a shot from a tight angle is read early: he only has to fall into its way.
  if(['shot','volley'].includes(k)&&s.tight50){
    if(t<.11+.2*(hands.react-.188))return stats
    const f=facing50(g,b,s.strike24),z=b.z+b.vz*f.eta-4.905*f.eta*f.eta
    if(f.eta>0&&f.eta<Math.max(.2,hands.dive)&&Math.abs(f.at)>(z<.6?.42:.8)&&Math.abs(f.at)<2.4){
      Object.assign(g,{side:Math.sign(f.at),age:0,height:clamp(z-.22,.39,1.66),vx:0,vy:0})
      return stats
    }
    if(Number.isFinite(f.eta))run(g,g.x+f.nx*f.at,Math.max(.35,g.y+f.ny*f.at),hands.speed,hands.pull,dt)
    else brake(g,dt)
    return stats
  }
  if(t>hands.react){
    const target=eta<1.2?b.x+b.vx*eta:b.x*.35
    const offset=clamp(target,-4.2,4.2)-g.x
    if(eta>0 && eta<hands.dive+(gloves?.early||0) && Math.abs(offset)>.64 && Math.abs(target)<5){
      const z=b.z+b.vz*eta-4.905*eta*eta
      Object.assign(g,{side:Math.sign(offset),age:0,height:clamp(z-.22,.39,1.66)})
      // v53: a strong keeper pushes off and flies as far as the shot asks for. One who
      // has just run out of his goal has no time to set his feet.
      if(gloves)Object.assign(g,{stretch53:gloves.stretch,spring:clamp((Math.abs(offset)-1.15)/Math.max(.12,eta),0,gloves.spring*(s.rush53?.5:1))})
      g.vx=g.vy=0
      return stats
    }
    run(g,g.x+offset,gloves&&!s.penalty?Math.max(b.y<6?1.7:1.05,g.y):b.y<6?1.7:1.05,hands.speed,hands.pull,dt)
  }
  return stats
}

function end(s,text){
  s.phase='end'
  s.message=text
  s.events.push({minute:s.minute,result:text})
}

export function update(s,dt){
  step(s,dt)
  if(s.guard53&&s.phase==='end'&&!s.guard53.done)judge53(s)
  const hits=s.ball.hits
  if(hits?.length){
    for(const h of hits)fx(s,h.kind,h,{power:h.power})
    hits.length=0
  }
}

// A ball out of play keeps flying: off the side net, over the boards or, v33,
// down on the roof of the net and off its back edge.
function loose33(s,dt){
  const b=s.ball,from=b.z
  b.vz-=9.81*dt
  b.x+=b.vx*dt
  b.y+=b.vy*dt
  b.z+=b.vz*dt
  sideContact(b,dt,false)
  if(roofLanding33(b,dt,from))return
  if(b.z<.11){
    const quiet=b.roofTop&&b.vz>-.9
    if(b.vz<-1.25)fx(s,'ground',b,{power:Math.min(1,-b.vz/9)})
    b.z=.11
    b.vz=quiet?0:Math.abs(b.vz)*.36
    const k=quiet?Math.exp(-2.4*dt):.8
    b.vx*=k
    b.vy*=k
  }
}

function step(s,dt){
  if(s.phase==='catch'){
    s.time+=dt
    settle(s,dt)
    if(updateCatch(s.keeper,s.ball,dt))end(s,s.claimed53?'Bramkarz wyłapuje dośrodkowanie':'Bramkarz łapie')
    return
  }
  if(s.phase==='out'){
    const b=s.ball
    s.time+=dt
    s.outTime+=dt
    settle(s,dt)
    animateDive(s.keeper,dt)
    loose33(s,dt)
    if(b.y< -11 || b.y>115 || Math.abs(b.x)>42 || s.outTime>1.45){
      // On the net it stays in the picture and finishes its way down.
      s.gone=!s.roof33
      end(s,s.followUp==='corner'?'Rzut rożny':s.missText||'Poza boiskiem')
    }
    return
  }
  animateDive(s.keeper,dt)
  // The clock keeps running after the whistle, so celebrations stay alive.
  if(s.phase==='end'){
    s.time+=dt
    settle(s,dt,s.reaction88?5:3.2)
    if(s.roof33&&!s.gone)loose33(s,dt)
    return
  }
  const attacking=s.phase==='flight' && (['shot','header','volley','rebound'].includes(s.kind)||s.ball.inNet)
  const target=attacking?clamp((11-s.ball.y)/9):0
  s.focus=(s.focus||0)+(target-(s.focus||0))*(1-Math.exp(-dt*10))
  s.time+=dt
  if(s.phase==='run'){
    if(!s.playing)return
    updateDuel(s,dt)
    return
  }
  if(s.phase==='aim')hold(s,dt)
  if(s.phase!=='flight')return
  const {ball:b,hero:h,keeper:g}=s
  s.elapsed+=dt
  // The way of a pass, for the ribbon behind the ball (view only).
  if(s.kick33&&s.kind==='pass'){
    const path=s.path33??=[]
    if(!path.length||s.elapsed-path.at(-1).t>.035)path.push({x:b.x,y:b.y,z:b.z,t:s.elapsed})
    if(path.length>120)path.shift()
  }
  if(s.trail){
    if(!b.inNet && s.kind!=='rebound' && s.power>.65)s.trail.push({x:b.x,y:b.y,z:b.z})
    if(s.trail.length>11||s.kind==='rebound'||b.inNet)s.trail.shift()
  }
  if(s.passOnly)return advanceChain(s,dt)
  if(s.guard53?.shot&&s.kind==='incoming'){
    const over=block53(s,dt,profile(s,'dribble'))
    for(const p of s.players)if(p!==h&&p!==s.defenders[0]&&p!==s.homeKeeper)brake(p,dt)
    if(over)end(s,s.message)
    return
  }
  if(b.inNet){
    stepBall(b,dt,s.wind)
    settle(s,dt,4)
    if(s.elapsed>1.15)end(s,s.finish)
    return
  }
  s.cooldown-=dt
  // One look at the cross tells the keeper whether it is his ball.
  if(s.real53&&!s.asked53&&s.elapsed>.14&&(s.kind==='pass'||s.fromCorner)&&s.last?.team==='home'){
    s.asked53=true
    const spot=b.z>.7&&b.vz>1?fall53(b,1.9):null
    const claim=spot&&claim53(s,spot,spot.t)
    if(claim)s.claim53=claim
  }
  const stats=move(s,dt)
  const event=stepBall(b,dt,s.wind)
  if(event==='goal'){
    s.score[s.enemyShot?1:0]++
    s.elapsed=0
    const detail=b.frameHit==='bar'?' · od poprzeczki':b.frameHit==='post'?' · od słupka':b.z<.24?' · po ziemi':''
    s.assist=!!s.assistCandidate
    s.goalTime=s.time
    s.finish=(s.assist?'Asysta!':s.penalty&&s.last===h&&!s.saveTime?'Gol z karnego!':s.kind==='volley'?'Gol z woleja!':'Gol!')+detail
    s.message=s.finish
    // The scorer and you celebrate on the spot. The others run out their last steps.
    if(!s.enemyShot)for(const p of [h,s.last])if(p?.team==='home')p.vx=p.vy=0
    // A penalty is taken from eleven metres, whatever corner it goes into.
    if(s.strike24)s.strike24.distance=s.penalty&&Math.hypot(s.strike24.x,s.strike24.y-11)<.6?11:Math.round(Math.hypot(b.x-s.strike24.x,b.y-s.strike24.y)*10)/10
    fx(s,'goal',b,{score:s.score.slice(),power:Math.min(1,Math.hypot(b.vx,b.vy,b.vz)/26)})
    return
  }
  if(event==='miss'){
    s.phase='out'
    s.outTime=0
    s.trail=[]
    s.roof33=lands33(b)
    if(s.tipped)s.followUp='corner'
    // Name the miss by where the ball crossed the goal line.
    const shot=['shot','header','volley','rebound'].includes(s.kind)||s.penalty
    s.missText=b.y<1&&shot?(b.frameHit==='post'?'Po słupku obok bramki':b.frameHit==='bar'?'Po poprzeczce poza bramką':b.z>2.44?'Nad poprzeczką':'Obok bramki'):'Poza boiskiem'
    if(!(s.rebound&&s.saveTime!=null)&&!s.tipped&&shot&&b.y<1)fx(s,'miss',b,{power:.5})
    s.message=s.tipped?'Rzut rożny':s.missText
    return
  }
  if(event==='post'){if(s.last===h)s.frame49=true;s.message='Obramowanie bramki!';s.kind='rebound';s.rebound=true}
  const speed=Math.hypot(b.vx,b.vy,b.vz)
  if(reached53(s))return
  if(s.cooldown<=0&&!s.claim53)anticipate(g,b,dt)
  if(s.cooldown<=0 && (touches(g,b)||s.tight50&&['shot','volley'].includes(s.kind)&&block50(g,b,s.strike24))){
    let type=saveType(g,b,speed,{header:s.kind==='header'})
    const distance=Math.max(0,b.y)
    const timeToLine=distance/(type==='tip'?2.6+speed*.07:2.8+speed*.09)
    if(type==='tip'&&b.z+(4.3+speed*.06)*timeToLine-5*timeToLine**2<2.68)type='parry'
    if(type==='fingertip'&&Math.abs(b.x)+(4.2+speed*.12)*timeToLine<3.92)type='parry'
    // v41: in a career match a shaky keeper can spill a ball he should hold.
    const gloves=s.real53&&gloves53(s.real53.keeper),luck=gloves?dice53(s.seed??1,Math.round(b.x*50),Math.round(speed*9)):1
    // v53: too hard for weak hands: the ball slows down and goes on behind him.
    if(gloves&&speed>14&&luck>1-gloves.beaten&&!s.beaten53){
      s.beaten53=true
      s.touch77=g
      fx(s,'glove',b,{power:.5,save:'parry'})
      Object.assign(b,{vx:b.vx*.8,vy:b.vy*.62,vz:b.vz*.6,flutter:0})
      s.cooldown=.7
      s.message='Piłka przechodzi pod rękami!'
      s.events.push({kind:'fumble'})
      return
    }
    const spill=gloves?type==='catch'?speed>5&&luck<gloves.spill:['parry','punch','foot'].includes(type)&&luck<gloves.spill*1.25
      :type==='catch'&&g.level41!=null&&spills41(g.level41,b,speed)
    if(spill&&type==='catch')type='parry'
    startSave(g,b,type)
    b.flutter=0
    s.trail=[]
    fx(s,type==='catch'?'catch':'glove',b,{power:Math.min(1,speed/28),save:type})
    if(type==='catch'){
      s.phase='catch'
      s.message='Chwyt'
      s.events.push({kind:'catch'})
      return
    }
    deflect(g,b,type,speed)
    if(spill)Object.assign(b,{vx:b.vx*.6,vy:4.6,vz:1.4})
    s.spilled53=!!spill
    s.tipped=type==='tip'||type==='fingertip'
    s.rebound=true
    s.cooldown=.63
    s.kind='rebound'
    s.message=s.tipped?'Koniuszkami palców!':spill?'Wypuścił piłkę!':SAVE_TEXT[type]
    s.saveType=type
    s.saveTime=s.time
    s.events.push({kind:'save',save:type})
    return
  }
  if(s.loft33&&s.kind==='pass'&&b.vz<0&&b.z<2.35&&s.elapsed>.45){
    // Whoever stands closer to a dropping ball wins the header.
    const near=list=>list.reduce((n,p)=>Math.min(n,p===s.last?99:dist(p,b)),99)
    const rival=near(s.defenders)
    if(rival<.5&&rival<near(s.mates)-.22){
      fx(s,'block',b,{power:.4})
      return end(s,'Przechwyt rywali')
    }
  }
  const cut53=s.real53&&legs53(s.guard53?s.real53.attack:s.real53.defence)
  for(const p of s.defenders){
    if(p===s.last && s.elapsed<.35)continue
    if(p===s.blocker && s.time-s.blockTime<.28)continue
    if(s.loft33&&s.elapsed<.45&&!reach33(s,p))continue
    if(dist(p,b)<(cut53?speed>18?cut53.block:cut53.cut:speed>18?.44:.68) && b.z<1.84+p.jump){
      if(speed>12 && (s.kind!=='pass'||speed>19)){
        fx(s,'block',b,{power:Math.min(1,speed/26)})
        b.vx=.28*b.vx+(b.x<p.x?-1.4:1.4)
        b.vy=Math.abs(b.vy)*.42+1.5
        b.vz=1.6+speed*.06
        s.blocker=p
        s.blockTime=s.time
        s.kind='rebound'
        s.rebound=true
        s.message='Blok'
        s.events.push({kind:'block'})
        return
      }
      fx(s,'steal',b,{power:Math.min(1,speed/20)})
      return end(s,'Przechwyt rywali')
    }
  }
  const guard53=s.guard53&&s.kind==='incoming'
  if((s.last!==h||s.elapsed>.32) && dist(h,b)<stats.reach && b.z<2.1 &&
      (s.kind!=='dribble'||s.elapsed>.59)){
    if(s.offside?.includes(h))return end(s,'Spalony')
    fx(s,'trap',b,{power:Math.min(1,speed/20)})
    h.jump=b.z>1?.25:0
    b.z=h.jump?1.95:.11
    s.received={spin:b.spin,vx:b.vx,vy:b.vy,vz:b.vz}
    b.vx=b.vy=b.vz=0
    h.vx=h.vy=0
    s.message=s.rebound?'Dobitka!':s.kind==='incoming'?'Przechwyt!':'Kolejna akcja'
    s.kind=h.jump?'header':'shot'
    s.focus=0
    s.phase='aim'
    // v53: won in front of our own goal, now play it out before they are back.
    if(guard53){
      s.guard53.won=true
      s.target=null
      Object.assign(s,{passOnly:true,buildUp:true,kind:'pass',pressing:true,looked53:0,message:'Przechwyt! Zagraj pierwsze podanie'})
      if(s.real53)speed53(s)
      s.events.push({kind:'cut53',minute:s.minute,number:h.number})
    }
    return
  }
  for(const p of s.mates){
    if((p===s.last && s.elapsed<.4)||dist(p,b)>.84||b.z>2.18||s.kind==='incoming'||beside74(s,p))continue
    if(s.offside?.includes(p))return end(s,'Spalony')
    if(miss53(s,p,speed))continue
    fx(s,'trap',b,{power:Math.min(1,speed/20)})
    linked33(s,p)
    // No return passes: near goal the partner shoots, elsewhere play moves on.
    if(Math.hypot(p.x,p.y)>27){
      Object.assign(b,{vx:0,vy:0,vz:0,z:.11})
      s.receiver={number:p.number,x:p.x,y:p.y}
      // A counter-attack goes on: the partner plays the ball back near goal.
      if(s.counter31){s.chainNext=true;return end(s,'Celne podanie')}
      return end(s,'Partner przejmuje piłkę')
    }
    // The partner aims for the far corner with a seeded error that grows
    // with distance, so some finishes go wide or straight at the keeper.
    const roll=k=>{const v=Math.sin(((s.seed||0)>>>0)*1e-4+p.number*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)}
    const spread=(.7+Math.hypot(p.x,p.y)/16)*(1.25-(s.finishAccuracy??.6)*.6)
    const goalX=(g.x>0?-1:1)*(2.5+(roll(1)-.5)*3*spread)
    const angle=Math.atan2(goalX-b.x,b.y)
    p.jump=b.z>1?.32:0
    launch(s,p,{kind:p.jump?'header':'shot',angle,power:.78+roll(2)*.12,lift:.1+roll(3)*.2,spin:0},.8)
    s.message=p.jump?'Główka partnera':'Strzał partnera'
    return
  }
  if(event==='stopped'||s.elapsed>6||s.events.length>48)return end(s,'Koniec akcji')
}

// v53: the first touch of a partner can let him down. The ball stays in play.
export function miss53(s,p,speed){
  if(!s.real53||p.gk)return false
  if(p.miss53!=null&&s.time-p.miss53<.42)return true
  if(p.miss53!=null||s.kind!=='pass'||!fumble53(s.real53,speed,s.real53.wet,s.seed??1,p.number))return false
  p.miss53=s.time
  s.touch77=p
  const b=s.ball,out=dice53(s.seed??1,p.number,5)-.5
  Object.assign(b,{vx:b.vx*.34+out*3.4,vy:b.vy*.34,vz:Math.min(1.6,speed*.09),z:Math.min(.5,b.z),spin:0})
  fx(s,'trap',b,{power:Math.min(1,speed/14)})
  s.message='Piłka odskakuje partnerowi!'
  return true
}

// Does the ray go between the posts?
export function facing65(s,angle){
  const {x,y}=s.ball,forward=Math.cos(angle)
  return forward>0&&Math.abs(x+y*Math.sin(angle)/forward)<=3.66
}
// Classify the ray without redirecting it or guaranteeing a reception.
export function intent(s,angle){
  if(s.ball.z>1)return 'header'
  if(s.shotOnly)return s.ball.z>.4?'volley':'shot'
  if(s.passOnly)return 'pass'
  const {x,y}=s.ball
  const dx=Math.sin(angle),forward=Math.cos(angle)
  const goal=facing65(s,angle)
  let kind=goal?'shot':'pass'
  for(const p of s.mates){
    const along=(p.x-x)*dx+(y-p.y)*forward
    const offset=Math.abs((p.x-x)*forward-(y-p.y)*dx)
    if(along<=0 || (goal && along>=y/forward))continue
    if(offset<1.05){
      return 'pass'
    }
  }
  if(kind==='pass' && forward>0 && Math.abs(x+y*dx/forward)<5.5)kind='shot'
  if(kind==='shot'&&s.ball.z>.4)kind='volley'
  return kind
}

// Duels are set up when the highlight is created. Kept for callers that start
// a highlight explicitly.
export function startRun(s){
  if(![2,7].includes(s.scenario) || s.phase!=='aim')return
  s.defending=s.scenario===7
  setupDuel(s)
}

// Distance from the goal line where offside starts, or null when it cannot
// be given (corner, penalty, a rival shot).
export function offsideLine31(s){
  if(s.practice===3||s.enemyShot || ['corner','goalKick','throw','penalty'].includes(s.restart))return null
  const line=[s.keeper,...s.defenders].map(p=>p.y).sort((a,b)=>a-b)[1]
  return Math.min(52.5,line,s.ball.y)
}

// Snapshot at the kick. Penalise only a receiver who later plays the ball.
export function offsideAtKick(s,kicker){
  const limit=offsideLine31(s)
  if(limit==null)return []
  return [s.hero,...s.mates].filter(p=>p!==kicker && p.y<limit-.01)
}

export function press(s,dt){
  if(!s.pressing || s.phase!=='aim'||s.restart||s.ball.z>1)return
  const [fast,slow]=s.pressSpeed||[3.85,2.45]
  const nearest=[...s.defenders].sort((a,b)=>dist(a,s.hero)-dist(b,s.hero))
  for(const [i,p] of nearest.entries()){
    if(i>1)break
    p.pressing=true
    run(p,s.ball.x,s.ball.y,i?slow:fast,6,dt)
    if(dist(p,s.ball)<.69){
      fx(s,'steal',s.ball,{power:.5})
      end(s,'Rywal odebrał piłkę')
      return
    }
  }
}

// Only react once the result is known. A parry, intercepted pass or a
// teammate missing the follow-up does not count as the player's miss.
export function reaction88(s,injury,fatigue){
  if(s.phase!=='end')return null
  // A goal is celebrated first; the report of the injury follows it anyway.
  if(injury&&!(s.finish&&!s.enemyShot))return 'hurt'
  if(s.finish||s.enemyShot||s.chainNext)return null
  if(s.missText&&s.kicker===s.hero&&['shot','header','volley'].includes(s.kickKind)&&
     !s.tipped&&s.saveTime==null&&!s.receiver&&!s.guard53)return 'miss'
  return fatigue>=.78?'tired':null
}
