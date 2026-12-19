import {stepBall} from './physics.mjs'
import {profile} from './attributes.mjs'

const gap=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)
function chase(p,x,y,speed,acceleration,dt){
  const dx=x-p.x,dy=y-p.y
  const factor=Math.min(5,speed/Math.max(.001,Math.hypot(dx,dy)))
  const ax=dx*factor-p.vx,ay=dy*factor-p.vy
  const scale=Math.min(1,dt*acceleration/Math.max(.001,Math.hypot(ax,ay)))
  p.vx+=ax*scale
  p.vy+=ay*scale
  p.x=Math.max(-33.95,Math.min(33.95,p.x+dt*p.vx))
  p.y=Math.max(.2,Math.min(104.8,p.y+dt*p.vy))
}

export function setupBuild(s,deep){
  const y=deep?94:54
  const seed=s.seed>>>0
  const side=seed%2?1:-1
  const x=((seed>>>1)%7)-3
  const place=(p,x,y)=>Object.assign(p,{x,y,vx:0,vy:0})
  s.buildUp=true
  s.buildLegs=0
  s.carrier=null
  s.message=deep?'Wyprowadź piłkę spod własnej bramki':'Rozegraj piłkę w środku pola'
  place(s.hero,x,y)
  place(s.ball,x,y-.55)
  place(s.mates[0],x-9,y-14-side)
  place(s.mates[1],x+9,y-14+side)
  place(s.defenders[0],x+.5*side,y-11)
  place(s.defenders[1],side*10,y-29)
  place(s.defenders[2],-side*4,11)
  return s
}

function stop(s,message){
  s.phase='end'
  s.message=message
  s.events.push({minute:s.minute,result:message})
}

function intercept(p,b,horizon){
  const t=Math.max(0,Math.min(horizon,
    ((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/(.01+b.vx*b.vx+b.vy*b.vy)))
  return {x:b.x+b.vx*t,y:b.y+b.vy*t}
}

// One player draws pressure down the flank while the passer runs into the channel.
export function advanceBuild(s,dt,launch){
  const {hero:h,ball:b,carrier:c}=s
  const stats=profile(s,'pass')
  const outbound=s.last===h
  const aim=intercept(h,b,.55+.6*stats.vision)
  if(outbound||c)chase(h,h.x*.72,h.y-5,stats.speed*.86,stats.acceleration,dt)
  else chase(h,aim.x,aim.y,stats.speed,stats.acceleration,dt)
  for(const [i,p] of s.mates.entries()){
    if(p===c){
      chase(p,p.x*.86,p.y-4,5.8,14,dt)
      b.x=p.x
      b.y=p.y-.46
      b.z=.11
      b.vx=p.vx
      b.vy=p.vy
      b.vz=0
      continue
    }
    const point=intercept(p,b,1.8)
    if(!c&&outbound&&gap(p,point)<6)
      chase(p,point.x,point.y,7.8,18,dt)
    else chase(p,i?9:-9,Math.max(7,h.y-14),8.6,16,dt)
  }
  for(const [i,p] of s.defenders.entries()){
    const cut=intercept(p,b,.64)
    if(gap(p,cut)<4.5||gap(p,b)<5)
      chase(p,cut.x,cut.y,6.1,13,dt)
    else if(i===0)chase(p,h.x*.55,Math.max(9,h.y-8),3.8,11,dt)
    else if(i===1)chase(p,Math.sign(p.x)*9,Math.max(8,h.y-26),5.4,11,dt)
    else chase(p,p.x,Math.min(14,h.y-8),4.2,10,dt)
  }
  const event=c?null:stepBall(b,dt,s.wind)
  if(event==='miss'){
    s.phase='out'
    s.outTime=0
    s.trail=[]
    s.message='Poza boiskiem'
    return
  }
  for(const p of s.defenders){
    if(gap(p,b)<.68&&b.z<1.84)return stop(s,'Przechwyt rywali')
  }
  if(c){
    // Lead the runner. A defender crossing the lane can still intercept the return.
    if(s.elapsed<1.26&&s.defenders.every(p=>gap(p,b)>2.1))return
    const angle=Math.atan2(h.x*.85-b.x,b.y-h.y+4)
    s.carrier=null
    launch(s,c,{kind:'pass',angle,power:.76,lift:0,spin:0},.86)
    s.message='Odegranie na dobieg'
    return
  }
  if(!outbound&&gap(h,b)<stats.reach&&b.z<2.1){
    if(s.offside?.includes(h))return stop(s,'Spalony')
    s.received={vx:b.vx,vy:b.vy,vz:b.vz}
    b.z=b.z>1?1.95:.11
    b.vx=b.vy=b.vz=0
    s.kind=b.z>1?'header':'pass'
    s.phase='aim'
    s.buildLegs++
    s.buildUp=b.y>25
    s.message=s.buildUp?'Kolejne podanie':'Przed polem karnym'
    return
  }
  if(outbound){
    for(const p of s.mates){
      if(gap(p,b)>.98||b.z>1.85)continue
      if(s.offside?.includes(p))return stop(s,'Spalony')
      s.carrier=p
      s.elapsed=0
      s.message='Partner prowadzi piłkę'
      return
    }
  }
  // An ambitious long ball enters the same goalkeeper and shooting logic as a short attack.
  if(b.y<=16&&(outbound||b.vy<0)){
    s.buildUp=false
    s.elapsed=0
    return
  }
  if(event==='stopped'||s.elapsed>7)stop(s,'Strata piłki')
}
