// v53: football realism of a career match. Every number of both teams and of the
// player is turned here into metres, seconds and chances. Pure functions: a match
// outside a career has no `real53` and plays exactly as before.
import {carry33} from './physics.mjs'
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const mix=(a,b,t)=>a+(b-a)*clamp(t)
// 0 is the bottom of the lowest league, 1 the final of the greatest cup.
export const at53=level=>clamp(((level??50)-10)/85)
export function dice53(...parts){
  let x=0x811c9dc5
  for(const p of parts)x=Math.imul(x^((p*8191)|0)^(p>>>0),0x01000193)
  x^=x>>>15;x=Math.imul(x,0x2c1b3c6d);x^=x>>>12
  return (x>>>0)/4294967296
}
// ---- the rivals ----
// How fast a defender closes down and how long he needs to see what happens.
export const legs53=level=>({speed:mix(5.7,8.3,at53(level)),pull:mix(11,19,at53(level)),wait:mix(.34,.03,at53(level)),
  reach:mix(3.6,6.2,at53(level)),block:mix(.35,.52,at53(level)),cut:mix(.58,.8,at53(level))})
// How long a player may look before the nearest rival is on the ball.
export const window53=(level,pace=.68)=>mix(2.35,1.3,at53(level))*mix(.86,1.14,(pace-.4)/.6)
// After this many seconds of standing still they come without waiting for him.
export const look53=(level,pace=.68)=>mix(6.5,3.4,at53(level))*mix(.86,1.14,(pace-.4)/.6)
// How often the first touch comes under pressure. `edge` is my team against theirs.
export const crowded53=(level,edge=0)=>clamp(mix(.18,.72,at53(level))-.16*edge,.08,.9)
// Defenders stand closer to the ball when they are good and we are not.
export const tight53=(level,edge=0)=>clamp(mix(1.2,.86,at53(level))+.08*edge,.8,1.28)
export const wall53=(level,distance,roll)=>Math.round(clamp((distance<20?4.2:distance<26?3.4:2.4)+mix(-1,1,at53(level))+(roll-.5)*.9,2,5))
// ---- the rival keeper ----
export const gloves53=level=>{
  const t=at53(level)
  return {
    spring:4.6*clamp((t-.16)/.84)**1.15, // metres a second he flies sideways in a dive
    stretch:mix(.7,1,t*1.7),     // and how far he gets down to the corner
    early:mix(-.05,.075,t),      // how much sooner he commits
    off:mix(1.05,.06,t),         // how far from the right place he stands, metres
    rush:mix(.35,3.1,t),         // how fast he comes out alone against a runner
    wake:mix(1.5,.25,t),         // and how long he hesitates
    back:mix(1.1,4.6,t),         // how fast he runs back when caught far out
    claimX:mix(2.6,8.4,t),claimY:mix(2.4,8.6,t),claims:mix(.18,.94,t),holds:mix(.3,.92,t),
    spill:mix(.3,.04,t),         // a ball he should hold falls to the ground
    beaten:.34*clamp((52-(level??50))/42), // a firm shot goes through his hands
    reads:.3*clamp(((level??50)-60)/35)    // at a penalty he reads the run-up
  }
}
// Where a keeper stands: on the line that halves the goal, a little off it when
// he is weak. A good one also takes a step or two towards a shot from a distance.
export function stand53(g,b,level,seed){
  const k=gloves53(level),t=at53(level),d=Math.hypot(b.x,b.y)
  const half=(Math.atan2(3.66-b.x,b.y)+Math.atan2(-3.66-b.x,b.y))/2
  const y=clamp(mix(.6,3.7,t)*clamp((d-4)/7,.3,1),.45,Math.max(.5,Math.min(3.7,d*.36)))
  const x=b.x+Math.tan(half)*Math.max(.1,b.y-y)
  g.x=clamp(x,-3,3)+(dice53(seed,71)-.5)*2*k.off
  g.y=y
}
// ---- the ball at the feet of a partner ----
// A hard pass bounces off a poor foot, more often on wet grass.
export function fumble53(real,speed,wet,seed,number){
  // v66: a ball struck like a shot reaches a partner too, but it is hard to bring down.
  const p=(clamp((speed-8)/17)+1.1*clamp((speed-15)/9))*mix(.42,.07,real.touch)*(wet?1.75:1)
  return dice53(seed,number,17)<p
}
// ---- what the player carries onto the pitch ----
// Full strength above 60 per cent of energy, then a straight fall.
export const tired53=used=>.9*clamp((used-.4)/.6)
// Nerves: 0 in an ordinary minute, 1 in the last kick of a final.
export function stakes53({final=false,stake=false,minute=0,score=[0,0],restart=null,pens=false}={}){
  const close=Math.abs(score[0]-score[1])<=1&&minute>=80
  return clamp((final?.55:stake?.32:0)+(close?.25:0)+(restart==='penalty'?.3:0)+(pens?.35:0))
}
export const calm53=({morale=55,form=0,technique=.6,focus=false})=>clamp(.12+morale*.0058+form*.012+technique*.22+(focus?.3:0))
// How far the arrow trembles, in radians. A dead ball asks for free-kick skill.
export function shake53({stakes=0,calm=.6,dead=null,skilled=0}){
  const nerves=.052*stakes*(1-calm),hand=dead==null?0:.021*(1-clamp(dead))
  return Math.max(0,(nerves+hand)*(1-.07*skilled))
}
export const tremble53=(size,time,seed=0)=>size*(.62*Math.sin(time*5.1+seed%7)+.38*Math.sin(time*8.7+seed%11))
// v65: one force for everything that is kicked. The finger draws the same arrow whether
// it points at the goal, at a partner or at a partner standing in front of the goal;
// how far it can be drawn depends on the strength and the tired legs only.
export const force65=(strength,fatigue=0)=>(.35+.65*strength)*(1-.12*fatigue)
// Spin a foot can give, and how forgiving the ball is.
export const spin53=(technique,shot=true)=>shot?.12+.88*technique:.3+.7*technique
export const sweet53=(technique,skilled=0)=>mix(.88,1.1,(technique-.4)/.58)*(1+.014*skilled)
export const slow53=(technique,skilled=0)=>mix(.84,1.2,(technique-.4)/.58)*(1+.012*skilled)
// ---- after the last whistle ----
// The first good actions lift the mark quickly, the tenth hardly at all.
export const rating53=points=>Math.round(10*clamp(points>=0?6+4.15*(1-Math.exp(-points/11.5)):6+points*.28,1,10))/10
// A chance everybody in the ground expected to go in.
export const clear53=s=>['breakaway','rebound'].includes(s.kind53)||s.initialRestart==='penalty'
// The level of the bar that belongs to the length of this pass: up to 15 metres or more.
export function own62(s,power){
  if(s.own62)s.attrs.passing=s.own62.base+s.own62[carry33(power,s.skill,s.fatigue)>15?'long':'short']
}
// ---- both teams and the player, put on one highlight ----
export function outfit53(s,career,{practicing=false,workRate='medium',fatigue=0}={}){
  Object.assign(s.attrs,career.attrs)
  const own=career.styles47,a=s.attrs
  if(own){
    const far=Math.hypot(s.ball.x,s.ball.y)>17
    a.finishing+=s.restart?own.set:far?own.range:own.finish
    a.heading+=own.head
    a.dribbling+=own.dribble
    // v62: a pass is short or long only when it is played, see own62.
    const free=!s.restart&&!(Math.abs(s.ball.x)>15&&s.ball.y<36)
    s.own62=free?{base:a.passing,short:own.short,long:own.long}:null
    a.passing+=s.restart?own.set:free?own.short:own.cross
  }
  pace53(s,career,workRate)
  const units=practicing?null:career.units41,level=units?.defence
  s.challenge=practicing?0:career.challenge||0
  const defense=(career.opponent?.defense??50)/100
  if(!units)s.pressing||=!practicing&&!s.restart&&s.phase==='aim'&&(defense>.72||s.challenge>.55)
  s.supportRun=practicing?0:career.team?.support||0
  s.finishAccuracy=career.team?.attack!=null?career.team.attack/100:s.finishAccuracy
  if(s.restart==='free')a.technique=career.free+(own?.set||0)
  s.skill=career.skill
  s.fatigue=units?tired53(fatigue):fatigue
  s.keeper.skill=career.keeper
  if(!units)return s
  s.rival41=career.sharp41
  s.keeper.level41=units.keeper
  const kind=s.kind53,open=s.phase==='aim'&&!s.restart
  s.real53={defence:level,keeper:units.keeper,midfield:units.midfield??level,attack:units.attack??level,own:career.own53?.keeper??50,
    pace:a.speed,styles:own,touch:at53(career.own53?.quality??career.team?.attack??50),wet:false}
  if(open&&!s.passOnly&&s.ball.z<.4&&!s.guard53){
    // Pressing: how many, how soon, and the pace of the player buys time.
    const seed=s.seed??1
    if(!['breakaway','rebound','overload','lob','cross','cutback','angle'].includes(kind))
      s.pressing=dice53(seed,53)<crowded53(level,career.rights?.edge)
    if(['shot','pass','cutback','overload'].includes(kind)&&!s.tight53)stand53(s.keeper,s.ball,units.keeper,seed)
  }
  if(s.pressing&&!s.restart&&s.phase==='aim')speed53(s)
  if(['breakaway','rebound'].includes(kind))s.rush53=true
  if(kind==='lob')s.back53=true
  if(s.guard53?.shot)s.guard53.shot.speed=mix(18.5,25,at53(units.attack??level))
  // Better midfielders and strikers play the pass harder.
  if(s.guard53&&s.kind==='incoming'&&!s.guard53.shot){
    const k=mix(.92,1.3,at53(units.midfield??level)),a=s.defenders[0],b=s.ball
    b.vx*=k;b.vy*=k
    // And a good striker is already moving to the near side of his marker.
    if(kind==='mark'){const n=mix(0,2.1,at53(units.attack??level))/Math.hypot(b.x-a.x,b.y-a.y);a.x+=(b.x-a.x)*n;a.y+=(b.y-a.y)*n}
  }
  return s
}
export function pace53(s,career,workRate){
  const boost=workRate==='high'?1.14:workRate==='low'?.88:1
  s.attrs.speed=Math.min(1,career.attrs.speed*boost)
  s.attrs.acceleration=Math.min(1,career.attrs.acceleration*boost)
}
// The nearest rival reaches the ball after `window53` seconds, the second later.
export function speed53(s){
  const real=s.real53,level=s.passOnly?Math.round((real.midfield*2+real.defence)/3):real.defence
  const time=window53(level,real.pace),d=s.defenders.filter(p=>!p.wall).map(p=>Math.hypot(p.x-s.ball.x,p.y-s.ball.y)).sort((a,b)=>a-b)
  s.pressSpeed=[clamp((d[0]-.69)/time,.35,mix(3.6,6.4,at53(level))),clamp((d[1]-.69)/(time*1.4),.25,mix(2.4,4.8,at53(level)))]
}
// ---- the keeper moves before the shot ----
// Alone against a runner he comes out; caught far from goal he runs back.
export function sweep53(s,dt){
  const g=s.keeper,b=s.ball,k=gloves53(s.real53.keeper)
  s.alert53=(s.alert53||0)+dt
  if(s.alert53<k.wake*(s.rebound?.7:1))return
  if(s.rush53){
    const d=Math.hypot(b.x-g.x,b.y-g.y)
    if(d<mix(6.4,5.2,at53(s.real53.keeper))||g.y>9)return
    const half=(Math.atan2(3.66-b.x,b.y)+Math.atan2(-3.66-b.x,b.y))/2,y=g.y+k.rush*dt
    const x=clamp(b.x+Math.tan(half)*Math.max(.1,b.y-y),-4,4)
    // Off the ground and across the goal first: he shuffles faster than he comes out.
    const side=s.rebound?1.5+k.rush*1.2:k.rush
    g.x+=clamp(x-g.x,-side*dt,side*dt)
    g.y=y
  }else if(s.back53&&g.y>1.6){
    const d=Math.hypot(g.x-b.x*.06,g.y-1.4)
    g.x+=(b.x*.06-g.x)/d*k.back*dt
    g.y+=(1.4-g.y)/d*k.back*dt
  }
}
// ---- crosses ----
// Decided once, at the kick: does he come for it, and can he be there in time?
export function claim53(s,spot,time){
  const real=s.real53,k=gloves53(real.keeper),g=s.keeper
  if(Math.abs(spot.x)>k.claimX||spot.y>k.claimY||spot.y<.2)return null
  if(dice53(s.seed??1,s.events.length,29)>k.claims)return null
  const speed=mix(3.8,6.6,at53(real.keeper)),need=Math.hypot(spot.x-g.x,spot.y-g.y)/speed+mix(.42,.16,at53(real.keeper))
  if(need>time+.12)return null
  return {x:spot.x,y:spot.y,speed,hold:dice53(s.seed??1,31)<k.holds}
}
// ---- a rival alone in front of our keeper ----
export function against53(real,distance=0){
  return clamp(.36+.34*at53(real.attack)-.36*at53(real.own)+.05*distance,.08,.82)
}
