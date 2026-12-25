// An attack is a chain of separate actions in the same minute:
// own half -> midfield -> final third. The first two stages allow only a pass.
// A partner who controls the pass ends the action. There is no return pass.
import {stepBall,drop33} from './physics.mjs'
import {fillSquad,slot} from './squad.mjs'
import {plays33,choose33,stage33,look33} from './plays33.mjs'
import {at53,fumble53,dice53} from './real53.mjs'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const gap=(p,b)=>Math.hypot(p.x-b.x,p.y-b.y)
export const STAGE_Y=[86,56]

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

// Turns a state made by create() into a pass-only stage with 22 players. The
// play (see plays33.mjs) and its side come from the catalogue, or from the seed
// when the attack moves on.
export function setupStage(s,stage,x,pick={}){
  const rnd=random((s.seed>>>0)^Math.imul(stage+7,0x2c1b3c6d))
  x=clamp(x??Math.round(rnd()*12-6),-14,14)
  const roll=rnd(),index=pick.play??choose33(stage,rnd,x),play=plays33(stage)[index]
  // A play on one side of the pitch starts from the side where the ball is.
  const m=pick.side!=null?(pick.side?1:-1):play.wide!=null&&Math.abs(x)>1?-Math.sign(x)*Math.sign(-play.wide):roll<.5?-1:1
  const y=STAGE_Y[stage]-(play.up||0)
  if(play.wide!=null)x=m*play.wide+x*.12
  const place=(p,px,py)=>Object.assign(p,{x:clamp(px,-32,32),y:clamp(py,2,103),vx:0,vy:0,jump:0})
  Object.assign(s,{chain:{stage},passOnly:true,buildUp:true,pressing:true,pressSpeed:play.speed.slice(),
    restart:null,kind:'pass',phase:'aim',message:play.message,scenario:s.scenario,play33:{name:play.name,high:!!play.high}})
  s.intro=play.intros[Math.floor(rnd()*play.intros.length)]
  place(s.hero,x,y)
  Object.assign(s.ball,{x,y:y-.55,z:.11,vx:0,vy:0,vz:0,spin:0})
  // Active players keep their numbers but take their slot in the shape.
  for(const p of [...s.mates,...s.defenders]){
    const target=slot(p.team,p.number,s.ball,s.shape)
    place(p,target.x+(rnd()-.5)*3,target.y+(rnd()-.5)*3)
  }
  place(s.keeper,0,1.15)
  fillSquad(s)
  stage33(s,play,m,rnd)
  s.homeKeeper.x=0
  s.homeKeeper.y=101.8
  // A run starts onside, level with the last defender at most.
  const line=Math.min(52.5,s.ball.y,[s.keeper,...s.defenders].map(p=>p.y).sort((a,b)=>a-b)[1])
  for(const p of s.mates)if(!p.gk&&p.y<line+.4)p.y=line+.4+(p.number%3)*.25
  s.look33=look33(s)
  return s
}

// Lunging at a lofted ball straight after the kick a rival only gets a foot to
// it: the chip clears him unless he is already on top of the passer.
export function reach33(s,p){
  const d=gap(p,s.ball),z=s.ball.z
  return s.loft33&&s.elapsed<.45?d<.42&&z<.55:d<.68&&z<1.84
}

function stop(s,message){
  s.phase='end'
  s.message=message
  s.events.push({minute:s.minute,result:message})
}

// Where the ball can be met: for a lofted pass in the air it is the spot where
// it comes down, otherwise the nearest point of its line.
function meeting(s,p,horizon){
  const b=s.ball
  if(s.loft33&&(b.vz>0||b.z>2.3))return drop33(b,1.5)
  return intercept(p,b,horizon)
}

// Simulates a pass-only stage. Only players the ball concerns move: the
// receiver, rivals who can cut the pass or are close to the ball. The rest
// stop and watch.
export function advanceChain(s,dt){
  const {hero:h,ball:b,keeper:g}=s
  const flying=Math.hypot(b.vx,b.vy)>.5,high=s.loft33&&(b.vz>0||b.z>2.3),hard=s.real53?Math.max(-.35,Math.min(1.15,1.7*at53(s.real53.midfield)-.72+.35*(s.challenge||0))):s.challenge||0
  brake(h,dt)
  const teammates=s.homeKeeper?[...s.mates,s.homeKeeper]:s.mates
  let receiver=null,best=Infinity
  for(const p of teammates){
    const point=meeting(s,p,(p.run33?2.6:1.9)-.5*hard)
    // A partner with a run to make also gets to a ball played ahead of him.
    const d=p.run33?Math.min(gap(p,point),1.2+.55*gap(p,point)+.3*gap(p.run33,point)):gap(p,point)
    if(d<best && d<(high?11:9) && flying){best=d;receiver=p}
  }
  for(const p of teammates){
    if(p===receiver){
      const point=meeting(s,p,(p.run33?2.6:1.9)-.5*hard)
      chase(p,point.x,point.y,p.run33?8.5:7.6,p.run33?20:17,dt)
    }else brake(p,dt)
  }
  for(const p of s.defenders){
    if(high){
      // They read the flight a moment later than the partner it is meant for.
      const point=drop33(b,1.5)
      if(s.elapsed>.34-.14*hard&&gap(p,point)<7+1.5*hard)chase(p,point.x,point.y,5.8+hard,12,dt)
      else brake(p,dt)
      continue
    }
    const cut=intercept(p,b,.7)
    if(flying&&gap(p,cut)<3.6+1.2*hard)chase(p,cut.x,cut.y,6.4+hard,13,dt)
    else if(gap(p,b)<7)chase(p,b.x,b.y,4.4,10,dt)
    else brake(p,dt)
  }
  // The rival keeper sweeps up a pass that runs through to his box.
  if(b.y<17.5&&Math.abs(b.x)<17&&b.vy<0&&g){
    const cut=intercept(g,b,1.1)
    chase(g,cut.x,Math.min(16,cut.y),6.4,14,dt)
  }
  const event=stepBall(b,dt,s.wind)
  if(event==='miss'){
    s.phase='out'
    s.outTime=0
    s.trail=[]
    s.message='Poza boiskiem'
    return
  }
  if(g&&b.y<17.5&&gap(g,b)<1&&b.z<2.5)return stop(s,'Bramkarz rywali uprzedza')
  const waiting=receiver?gap(receiver,b):Infinity
  for(const p of s.defenders){
    if(reach33(s,p))return stop(s,'Przechwyt rywali')
    // Under a dropping ball the one who stands closer to it heads it away.
    if(s.loft33&&b.vz<0&&b.z<2.35&&gap(p,b)<.8&&gap(p,b)<waiting)return stop(s,'Przechwyt rywali')
  }
  for(const p of teammates){
    if((p===s.last&&s.elapsed<.4)||gap(p,b)>.84||b.z>2.18)continue
    if(s.offside?.includes(p))return stop(s,'Spalony')
    // v53: a poor first touch, more often after a hard pass on wet grass.
    if(s.real53&&!p.gk){
      if(p.miss53!=null&&s.time-p.miss53<.42)continue
      const speed=Math.hypot(b.vx,b.vy,b.vz)
      if(p.miss53==null&&fumble53(s.real53,speed,s.real53.wet,s.seed??1,p.number)){
        p.miss53=s.time
        Object.assign(b,{vx:b.vx*.34+(dice53(s.seed??1,p.number,5)-.5)*3.4,vy:b.vy*.34,vz:Math.min(1.6,speed*.09),z:Math.min(.5,b.z),spin:0})
        s.message='Piłka odskakuje partnerowi!'
        continue
      }
    }
    s.fx?.push({kind:'trap',x:b.x,y:b.y,z:b.z,power:Math.min(1,Math.hypot(b.vx,b.vy)/20)})
    linked33(s,p)
    Object.assign(b,{x:p.x,y:p.y-.45,z:.11,vx:0,vy:0,vz:0})
    p.vx=p.vy=0
    s.receiver={number:p.number,x:p.x,y:p.y}
    s.chainNext=true
    s.events.push({minute:s.minute,kind:'received',number:p.number})
    return stop(s,'Celne podanie')
  }
  if(event==='stopped'||s.elapsed>7)stop(s,'Strata piłki')
}

// What was good about a completed pass: a title for the picture, the distance
// and how many rivals it took out of the game.
export function linked33(s,p){
  const from=s.kick33
  if(!from||s.pass33)return
  const metres=Math.round(Math.hypot(p.x-from.x,p.y-from.y)),across=Math.abs(p.x-from.x)
  const beaten=from.rivals.filter(q=>q.y<from.y-1&&q.y>p.y+.5).length
  const through=p.y<from.y-6&&from.line!=null&&from.line<from.y-4&&p.y<from.line-1
  const title=through?(s.loft33?'ZA PLECY OBRONY':'W ULICZKĘ')
    :s.loft33&&from.closest<4.6?'NAD PRESSINGIEM'
    :across>=17?'PRZERZUT'
    :beaten>=5?'PRZEZ DWIE LINIE'
    :s.loft33?'PODANIE GÓRĄ':metres<=11?'KRÓTKO I CELNIE':'CELNE PODANIE'
  s.streak33=(s.streak33||0)+1
  s.pass33={title,metres,beaten,high:!!s.loft33,streak:s.streak33,at:s.time,number:p.number,from:{x:from.x,y:from.y},to:{x:p.x,y:p.y}}
  s.fx?.push({kind:'linked33',x:p.x,y:p.y,z:.11,power:Math.min(1,.35+metres/60),path:[...(s.path33||[]),{x:p.x,y:p.y-.4,z:.11}],
    // The badge belongs to build-up play. Near the goal the partner shoots at once.
    badge:s.passOnly?{title,metres,beaten,streak:s.streak33}:null,
    passed:s.passOnly?from.rivals.filter(q=>q.y<from.y-1&&q.y>p.y+.5):[],from:{x:from.x,y:from.y}})
}
