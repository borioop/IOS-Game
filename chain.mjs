// An attack is a chain of separate actions in the same minute:
// own half -> midfield -> final third. The first two stages allow only a pass.
// A partner who controls the pass ends the action. There is no return pass.
import {stepBall} from './physics.mjs'
import {fillSquad,slot} from './squad.mjs'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const gap=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)
export const STAGE_Y=[86,56]
export const STAGE_TEXT=['Wyprowadź piłkę spod własnej bramki','Rozegraj piłkę w środku pola']

function chase(p,x,y,speed,acceleration,dt){
  const dx=x-p.x,dy=y-p.y
  const factor=Math.min(5,speed/Math.max(.001,Math.hypot(dx,dy)))
  const ax=dx*factor-p.vx,ay=dy*factor-p.vy
  const scale=Math.min(1,dt*acceleration/Math.max(.001,Math.hypot(ax,ay)))
  p.vx+=ax*scale
  p.vy+=ay*scale
  p.x=clamp(p.x+dt*p.vx,-33.95,33.95)
  p.y=clamp(p.y+dt*p.vy,.2,104.8)
}
// Stop within a few steps instead of freezing mid-stride.
function brake(p,dt){
  const k=Math.exp(-dt*6)
  p.vx*=k
  p.vy*=k
  if(Math.abs(p.vx)<.02)p.vx=0
  if(Math.abs(p.vy)<.02)p.vy=0
  p.x=clamp(p.x+dt*p.vx,-33.95,33.95)
  p.y=clamp(p.y+dt*p.vy,.2,104.8)
}
function intercept(p,b,horizon){
  const t=clamp(((p.x-b.x)*b.vx+(p.y-b.y)*b.vy)/(.01+b.vx*b.vx+b.vy*b.vy),0,horizon)
  return {x:b.x+b.vx*t,y:b.y+b.vy*t}
}
function random(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}

// Turns a state made by create() into a pass-only stage with 22 players.
export function setupStage(s,stage,x){
  const rnd=random((s.seed>>>0)^Math.imul(stage+7,0x2c1b3c6d))
  const y=STAGE_Y[stage]
  x=clamp(x??Math.round(rnd()*12-6),-14,14)
  const place=(p,px,py)=>Object.assign(p,{x:clamp(px,-32,32),y:clamp(py,2,103),vx:0,vy:0,jump:0})
  Object.assign(s,{chain:{stage},passOnly:true,buildUp:true,pressing:true,pressSpeed:[2.1,1.3],
    restart:null,kind:'pass',phase:'aim',message:STAGE_TEXT[stage],scenario:s.scenario})
  place(s.hero,x,y)
  Object.assign(s.ball,{x,y:y-.55,z:.11,vx:0,vy:0,vz:0,spin:0})
  // Active players keep their numbers but take their slot in the shape.
  for(const p of [...s.mates,...s.defenders]){
    const target=slot(p.team,p.number,s.ball,s.shape)
    place(p,target.x+(rnd()-.5)*3,target.y+(rnd()-.5)*3)
  }
  // The nearest striker steps out to press. Keep a few metres to aim.
  const presser=s.defenders.reduce((a,b)=>gap(a,s.hero)<gap(b,s.hero)?a:b)
  place(presser,x+(rnd()<.5?-1:1)*(3+rnd()*2),y-6.5-rnd()*2)
  place(s.keeper,0,1.15)
  fillSquad(s)
  for(const p of s.players){
    if(p.extra&&!p.gk){
      p.x=clamp(p.x+(rnd()-.5)*2.5,-32,32)
      p.y=clamp(p.y+(rnd()-.5)*2.5,2,102)
    }
  }
  s.homeKeeper.x=0
  s.homeKeeper.y=101.8
  return s
}

function stop(s,message){
  s.phase='end'
  s.message=message
  s.events.push({minute:s.minute,result:message})
}

// Simulates a pass-only stage. Only players the ball concerns move: the
// receiver, rivals who can cut the pass or are close to the ball. The rest
// stop and watch.
export function advanceChain(s,dt){
  const {hero:h,ball:b}=s
  const flying=Math.hypot(b.vx,b.vy)>.5
  brake(h,dt)
  const teammates=s.homeKeeper?[...s.mates,s.homeKeeper]:s.mates
  let receiver=null,best=Infinity
  for(const p of teammates){
    const point=intercept(p,b,1.9-.5*(s.challenge||0))
    const d=gap(p,point)
    if(d<best && d<9 && flying){best=d;receiver=p}
  }
  for(const p of teammates){
    if(p===receiver){
      const point=intercept(p,b,1.9-.5*(s.challenge||0))
      chase(p,point.x,point.y,7.6,17,dt)
    }else brake(p,dt)
  }
  for(const p of s.defenders){
    const cut=intercept(p,b,.7)
    if(flying&&gap(p,cut)<3.6+1.2*(s.challenge||0))chase(p,cut.x,cut.y,6.4+(s.challenge||0),13,dt)
    else if(gap(p,b)<7)chase(p,b.x,b.y,4.4,10,dt)
    else brake(p,dt)
  }
  const event=stepBall(b,dt,s.wind)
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
  for(const p of teammates){
    if((p===s.last&&s.elapsed<.4)||gap(p,b)>.84||b.z>2.18)continue
    if(s.offside?.includes(p))return stop(s,'Spalony')
    s.fx?.push({kind:'trap',x:b.x,y:b.y,z:b.z,power:Math.min(1,Math.hypot(b.vx,b.vy)/20)})
    Object.assign(b,{x:p.x,y:p.y-.45,z:.11,vx:0,vy:0,vz:0})
    p.vx=p.vy=0
    s.receiver={number:p.number,x:p.x,y:p.y}
    s.chainNext=true
    s.events.push({minute:s.minute,kind:'received',number:p.number})
    return stop(s,'Celne podanie')
  }
  if(event==='stopped'||s.elapsed>7)stop(s,'Strata piłki')
}
