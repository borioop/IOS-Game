import {profile} from './attributes.mjs'
import {against53,at53} from './real53.mjs'

// Duel screen. Attack: one defender against you. Defence: two attackers against
// you. You steer freely (forwards, back, sideways). The finger sets a target
// point and the player runs to it with limited speed and acceleration.
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))
const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
const place=(p,x,y)=>Object.assign(p,{x,y,vx:0,vy:0,slide:0})
export const ARENA={x:4.6,top:9.6,bottom:21.6}
export const LINE={attack:12.2,defend:20.6}

function run(p,x,y,speed,acc,dt){
  const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy)
  // Ease into the target instead of overshooting it.
  const want=Math.min(speed,d*4.2)
  const tx=d?dx/d*want:0,ty=d?dy/d*want:0
  const ax=tx-p.vx,ay=ty-p.vy,a=Math.hypot(ax,ay)
  const k=a>acc*dt?acc*dt/a:1
  p.vx+=ax*k
  p.vy+=ay*k
  p.x=clamp(p.x+p.vx*dt,-ARENA.x,ARENA.x)
  p.y=clamp(p.y+p.vy*dt,ARENA.top,ARENA.bottom)
}

function random(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}

export function setupDuel(s){
  const {hero:h,defenders:[a,b],defending}=s
  // A catalogue setup can fix the start; otherwise the seed picks it.
  const preset=s.duelPreset
  const side=preset?.side??(s.seed&1?1:-1)
  const variation=preset?.variation??((s.seed>>>1)%7)/6
  const shift=preset?.shift??0
  const depth=preset?.depth??0
  Object.assign(s,{duelPlayers:defending?[h,a,b]:[h,a],elapsed:0,duelSide:side,variation,
    carrier:defending?a:h,duelPass:null,held:0,passes:0,lunge:null,
    kind:defending?'tackle':'dribble',phase:'run',line:defending?LINE.defend:LINE.attack,
    memory:[],touch:0})
  place(h,defending?0:shift,defending?17.4:19.6)
  s.target={x:h.x,y:h.y}
  if(defending){
    place(a,shift+side*(1.2+.5*variation),11.2+depth)
    place(b,shift-side*(2.5+.4*variation),10.6-depth*.5)
  }else{
    place(a,shift+side*(.25+.5*variation),14.6+depth)
  }
  place(s.ball,s.carrier.x,s.carrier.y+(defending?.5:-.5))
  s.ball.z=.11
  return s
}

// A pass travels at finite speed. The hero can step into its line.
// Where a pass to a runner is aimed: ahead of him, into his stride.
function lead(s,to){
  const duration=clamp(distance(s.ball,to)/12.5,.16,.55)
  return {duration,x:clamp(to.x+to.vx*duration*.7,-ARENA.x,ARENA.x),y:to.y+to.vy*duration+.5}
}
function pass(s,to){
  const from=s.carrier
  const {duration,x,y}=lead(s,to)
  s.duelPass={from,to,elapsed:0,duration}
  s.ball.vx=(x-s.ball.x)/duration
  s.ball.vy=(y-s.ball.y)/duration
  s.passes++
  s.carrier=null
  s.events.push({kind:'pass',minute:s.minute,team:from.team,number:from.number})
}

function moveBall(s,dt){
  const {ball:b,duelPass:p,carrier:c,elapsed:t}=s
  if(p){
    const step=Math.min(p.duration-p.elapsed,dt)
    b.x+=b.vx*step
    b.y+=b.vy*step
    p.elapsed+=step
    if(p.elapsed>=p.duration){
      if(distance(p.to,b)>1.4)return false
      s.carrier=p.to
      s.duelPass=null
      s.held=0
    }
    return true
  }
  s.held+=dt
  // Close control: the ball sits ahead in the running direction and is
  // pushed a little further with each touch.
  const speed=Math.hypot(c.vx,c.vy)
  const forward=s.defending?1:-1
  const ux=speed>.5?c.vx/speed:0,uy=speed>.5?c.vy/speed:forward
  const push=.42+.22*Math.abs(Math.sin(t*(4+speed)))*Math.min(1,speed/3)
  const tx=c.x+ux*push+.12*Math.sin(t*9),ty=c.y+uy*push
  const k=1-Math.exp(-dt*18)
  b.x+=(tx-b.x)*k
  b.y+=(ty-b.y)*k
  b.vx=c.vx
  b.vy=c.vy
  if(speed>1.5){
    s.touch+=dt*speed
    if(s.touch>1.6){
      s.touch=0
      s.fx?.push({kind:'dribble',x:b.x,y:b.y,z:.11,power:Math.min(1,speed/6)})
    }
  }
  return true
}

function end(s,message){
  s.phase='end'
  s.message=message
  s.events.push({minute:s.minute,result:message})
}

// The defender reads the ball with a delay, so a sharp change of direction
// beats him. Close enough, he commits to a tackle and needs time to recover.
function attack(s,dt,stats){
  const {hero:h,ball,defenders:[d],variation:v}=s
  run(h,s.target.x,s.target.y,stats.speed*.6,stats.acceleration*1.1,dt)
  s.memory.push({x:ball.x,y:ball.y})
  const lag=Math.round((.3-.12*v-.09*(s.challenge||0))*120)
  while(s.memory.length>lag)s.memory.shift()
  const seen=s.memory[0]
  if(s.lunge){
    s.lunge.age+=dt
    d.slide=Math.min(1,s.lunge.age/.18)*(1-Math.max(0,(s.lunge.age-.5)/.35))
    if(s.lunge.age<.3)run(d,s.lunge.x,s.lunge.y,6.6,40,dt)
    else run(d,d.x,d.y,.5,8,dt)
    if(s.lunge.age>.85){s.lunge=null;d.slide=0}
  }else{
    // Goal-side of the ball, then close down.
    const gap=distance(d,seen)
    const guard={x:seen.x*.85,y:Math.min(seen.y-1.05,14.9)}
    if(gap<1.55&&s.elapsed>.5)s.lunge={age:0,x:seen.x+(seen.x-d.x)*.25,y:seen.y+.1}
    else if(gap>3.2)run(d,guard.x,guard.y,3.4+1.2*v+(s.challenge||0)*.95,12,dt)
    else run(d,seen.x,seen.y-.6,3.1+1.1*v+(s.challenge||0)*.85,11,dt)
  }
  moveBall(s,dt)
  const reach=(s.lunge&&s.lunge.age<.42?.72:.5)-.12*stats.skill+.13*(s.challenge||0)
  if(distance(d,ball)<reach){
    s.fx?.push({kind:'tackle',x:ball.x,y:ball.y,z:.11,power:1})
    s.tackler=d
    return end(s,'Odbiór rywala')
  }
  if(s.elapsed>9)return end(s,'Obrońca zamyka drogę')
  if(h.y<=s.line){
    h.vx=h.vy=ball.vx=ball.vy=0
    s.fatigue=Math.min(1,s.fatigue+2*stats.effort)
    s.fx?.push({kind:'burst',x:h.x,y:h.y,z:.11,power:1})
    Object.assign(s,{focus:0,phase:'aim',kind:'shot',message:'Mijasz obrońcę · strzelaj!',beat:true})
  }
}

function defend(s,dt,stats){
  const {hero:h,ball,defenders:[a,b],duelSide:side,variation:v,elapsed:t}=s
  run(h,s.target.x,s.target.y,stats.speed*.62,stats.acceleration*1.1,dt)
  const pace=2.7+.5*v+.92*(s.challenge||0)
  for(const r of [a,b]){
    const lane=(r===a?side:-side)*(t<.6?1.1:2+v*.6)
    // The carrier swerves away from the hero.
    const away=r===s.carrier&&Math.abs(h.x-r.x)<1.8&&h.y>r.y?clamp(r.x-h.x,-1,1)*1.6:0
    run(r,clamp(lane+away,-ARENA.x+.4,ARENA.x-.4),r.y+5,r===s.carrier?pace:pace*1.05,12,dt)
  }
  if(!s.duelPass&&s.carrier){
    const other=s.carrier===a?b:a
    // How early the carrier releases varies per highlight.
    const reach=2.1+.5*(s.seed>>>s.passes&1)+.3*v
    const close=distance(h,s.carrier)<reach&&h.y>s.carrier.y-.4
    // Pass only if the hero is not standing in the line to the lead point.
    const aim=lead(s,other)
    const ax=aim.x-s.carrier.x,ay=aim.y-s.carrier.y
    const u=clamp(((h.x-s.carrier.x)*ax+(h.y-s.carrier.y)*ay)/(ax*ax+ay*ay||1),0,1)
    const blocked=Math.hypot(s.carrier.x+u*ax-h.x,s.carrier.y+u*ay-h.y)<.9
    if(close&&!blocked&&s.passes<2&&s.held>.3)pass(s,other)
  }
  if(!moveBall(s,dt))return end(s,'Niecelne podanie rywali')
  if(distance(h,ball)<.62+.18*stats.skill-.12*(s.challenge||0)){
    Object.assign(ball,{x:h.x,y:h.y-.5,vx:0,vy:0})
    h.slide=1
    s.duelPass=null
    s.fx?.push({kind:'tackle',x:ball.x,y:ball.y,z:.11,power:1})
    s.events.push({kind:'tackle',minute:s.minute,number:h.number})
    return end(s,'Udany odbiór!')
  }
  const runner=s.carrier||s.duelPass?.to
  if(runner&&!s.duelPass&&runner.y>=s.line){
    if(runner===b)[s.defenders[0],s.defenders[1]]=[b,a]
    return 'beaten'
  }
  if(t>9)return end(s,'Rywale cofają piłkę')
}

export function updateDuel(s,dt){
  s.elapsed+=dt
  const stats=profile(s,'dribble')
  if(s.defending){
    const r=defend(s,dt,stats)
    if(r==='beaten')beaten(s)
    return r
  }
  return attack(s,dt,stats)
}

// The match continues as commentary. The outcome uses the seed, the keeper and
// how far the hero was from the runner when he crossed.
function beaten(s){
  const random=random_(s)
  const runner=s.defenders[0]
  const distance_=Math.abs(s.hero.x-runner.x)+Math.max(0,runner.y-s.hero.y)
  // v53: their striker against our keeper, not the other way round.
  const chance=s.real53?against53(s.real53,distance_):clamp(.3+.35*(s.finishAccuracy??.6)+.05*distance_-.3*(s.keeper.skill-.6),.12,.8)
  const roll=random()
  s.enemyOutcome=roll<chance?'goal':roll<chance+(1-chance)*.6?'save':'wide'
  s.beatenBy=runner.number
  s.phase='end'
  s.message='Rywal mija Cię'
  s.events.push({minute:s.minute,result:'beaten',outcome:s.enemyOutcome})
}
function random_(s){return random((s.seed>>>0)^0x5bd1e995)}
