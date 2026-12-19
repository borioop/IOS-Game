import {profile} from './attributes.mjs'

const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))
const distance=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
const place=(p,x,y)=>Object.assign(p,{x,y,vx:0,vy:0})

function run(p,x,y,speed,acc,dt){
  const steer=(delta,v)=>v+clamp(clamp(delta*6,-speed,speed)-v,-acc*dt,acc*dt)
  p.vx=steer(x-p.x,p.vx)
  p.vy=steer(y-p.y,p.vy)
  p.x+=dt*p.vx
  p.y+=dt*p.vy
}

export function setupDuel(s){
  const {hero:h,defenders:[a,b],mates:[m],defending,pair}=s
  const side=s.seed&1?1:-1
  const variation=((s.seed>>>1)%7)/6
  Object.assign(s,{duelPlayers:pair?[h,a,b,m]:[h,a,b],elapsed:0,duelSide:side,
    variation,carrier:defending?a:h,duelPass:null,requestPass:false,held:0,passes:0,
    lane:0,kind:defending?'tackle':'dribble',phase:'run'})
  place(h,0,19)
  if(defending){
    place(a,side*1.95,11.8)
    place(b,-side*2.7,11.1)
    if(pair)place(m,-side*3.5,17.4)
  }else{
    place(a,side*(.35+variation),15.4)
    place(b,-side*(1.4+variation),12.4)
    if(pair)place(m,-side*3.55,18.3)
  }
  place(s.ball,s.carrier.x,s.carrier.y+(defending?.48:-.48))
}

// A pass travels at finite speed. A new lane choice after release can lose the return.
function pass(s,to){
  const from=s.carrier
  const duration=clamp(distance(s.ball,to)/(s.defending?12:11+4*s.attrs.passing),.14,.6)
  const x=clamp(to.x+to.vx*duration*.7,-4,4)
  const y=to.y+to.vy*duration+(s.defending?.45:-.45)
  s.duelPass={from,to,elapsed:0,duration}
  s.ball.vx=(x-s.ball.x)/duration
  s.ball.vy=(y-s.ball.y)/duration
  s.passes++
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
      if(distance(p.to,b)>1.35)return false
      s.carrier=p.to
      s.duelPass=null
      s.held=0
    }
  }else{
    s.held+=dt
    b.x=c.x+.13*Math.sin(13*t)
    b.y=c.y+(s.defending?1:-1)*(.46+.14*Math.abs(Math.sin(8*t)))
    b.vx=c.vx
    b.vy=c.vy
  }
  return true
}

function end(s,message){
  s.phase='end'
  s.message=message
  s.events.push({minute:s.minute,result:message})
}

function attack(s,dt,stats){
  const {hero:h,ball,defenders:[a,b],mates:[m],duelSide:side,variation:v}=s
  const runY=s.elapsed<.15?19:12.25
  run(h,clamp(s.lane,-4,4),runY,stats.speed*.38,stats.acceleration,dt)
  if(s.pair){
    run(m,-side*3.55,h.y-1.08,3.8,14,dt)
    if(!s.duelPass){
      if(s.carrier===m && (s.held>.71||h.y<13.25))pass(s,h)
      else if(s.carrier===h && s.requestPass && h.y>13.3 && distance(h,m)>1.15)pass(s,m)
    }
  }
  s.requestPass=false
  for(const p of [a,b]){
    if(p.y>h.y+1.4 || p.y<h.y-5)continue
    const press=p===a?1.12+.6*v:1.55+.42*v
    const target=p===b && s.carrier===m?h:ball
    run(p,target.x,target.y,press,4.6,dt)
  }
  if(!moveBall(s,dt))return end(s,'Niecelne odegranie')
  if([a,b].some(p=>distance(p,ball)<1.12-.38*stats.skill))
    return end(s,s.duelPass?'Przechwyt podania':'Odbiór rywala')
  if(h.y<=12.6 && !s.duelPass && s.carrier===h){
    h.vx=h.vy=ball.vx=ball.vy=0
    s.fatigue=Math.min(1,s.fatigue+2*stats.effort)
    Object.assign(s,{focus:0,phase:'aim',kind:'shot',message:'Wolne pole'})
  }
}

function defend(s,dt,stats){
  const {hero:h,ball,defenders:[a,b],mates:[m],duelSide:side,variation:v,elapsed:t}=s
  const pace=2.65+.48*v
  run(h,clamp(s.lane,-4,4),19,stats.speed*.65,stats.acceleration,dt)
  for(const r of [a,b]){
    const cut=t<.58?1.25:2.1+v
    run(r,(r===a?side:-side)*cut,r.y+4,pace,11,dt)
  }
  if(s.pair){
    const mark=h.x*side>.9?b:a
    run(m,mark.x,18.25,1.8,7,dt)
  }
  if(!s.duelPass && s.carrier.y<17.45){
    const pressure=Math.abs(h.x-s.carrier.x)<1.6
    if(!s.passes && t>.57+.56*v && (pressure || (s.seed&4)===0))pass(s,b)
    else if(s.passes===1 && s.held>.21 && (pressure || (s.seed&8)))pass(s,a)
  }
  if(!moveBall(s,dt))return end(s,'Niecelne podanie rywali')
  const winner=distance(h,ball)<stats.reach?h:s.pair&&distance(m,ball)<.78?m:null
  if(winner){
    place(ball,winner.x,winner.y-.48)
    s.events.push({kind:'tackle',minute:s.minute,number:winner.number})
    return end(s,winner===h?'Udany odbiór!':'Partner odbiera!')
  }
  if(!s.duelPass && s.carrier.y>=19.35){
    if(s.carrier===b)[s.defenders[0],s.defenders[1]]=[b,a]
    return 'shoot'
  }
}

export function updateDuel(s,dt){
  s.elapsed+=dt
  const stats=profile(s,'dribble')
  return s.defending?defend(s,dt,stats):attack(s,dt,stats)
}
