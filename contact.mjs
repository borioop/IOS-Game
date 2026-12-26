import {stepBall,CHIP67,UNDER67,WIDE67} from './physics.mjs'
import {sweet53,slow53} from './real53.mjs'
// The pull points away from the target. Invert the perspective at the ball.
export function pull(dx,dy,limit,ball,project){
  const [x,y]=project(ball.x,ball.y)
  const [right]=project(ball.x+1,ball.y)
  const [ahead,up]=project(ball.x,ball.y-1)
  const forward=dy/(y-up)
  const lateral=(-dx-forward*(ahead-x))/(right-x)
  const length=Math.hypot(dx,dy)
  return {angle:Math.atan2(lateral,forward),power:Math.min(1,length/limit),length}
}

// The arrow lies on the pitch: the way on the screen of a kick at this angle.
export function heading65(angle,ball,project){
  const [x,y]=project(ball.x,ball.y),[right]=project(ball.x+1,ball.y),[ahead,up]=project(ball.x,ball.y-1)
  const dx=Math.sin(angle)*(right-x)+Math.cos(angle)*(ahead-x),dy=Math.cos(angle)*(up-y),d=Math.hypot(dx,dy)||1
  return [dx/d,dy/d]
}

// A replay keeps the same incoming trajectory, even after a screen resize.
function randomSource(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}

export function approach(s,kind,power=.65){
  const distance=Math.min(...s.defenders.map(p=>Math.hypot(p.x-s.hero.x,p.y-s.hero.y)))
  const pressure=Math.max(0,1-distance/5)
  const incoming=s.received
  const heading=kind==='header'
  const volley=kind==='volley'||(!!s.volley&&!heading)
  const pace=incoming ? Math.hypot(incoming.vx,incoming.vy,incoming.vz) : 0
  const random=randomSource((s.seed??1)^Math.imul(s.scenario+1,33313)^(s.events?.length??0))
  const direction=Math.sign(incoming?.vx||0)||(random()<.5?-1:1)
  const rate=heading ? 1.9 : s.rebound ? 1.48 : 1+Math.min(.32,pace/55)
  // A header crosses the frame fast, so even the hardest one keeps a fair window.
  // v53: a good technique gives a wider sweet spot and more time on a moving ball,
  // and so does the skill trained by doing the same thing again and again.
  const own=s.real53&&(s.real53.styles||{}),far=Math.hypot(s.ball.x,s.ball.y)>17
  const skilled=own?100*((s.restart?own.set:heading?own.head:kind==='pass'?((own.short||0)+(own.long||0))/2:far?own.range:own.finish)||0):0
  const slow=own?slow53(s.attrs.technique,skilled):1
  const duration=Math.max(heading?.66:.46,3.8/((1+2.2*power**1.8)*rate*(1+.24*pressure+.12*s.fatigue)))*slow
  const path={surface:s.weather,stationary:!!s.restart,duration:s.restart?Infinity:duration,direction,heading,volley,
    pressure,skill:s.attrs.technique,...(own?{sweet:sweet53(s.attrs.technique,skilled)}:{}),rebound:!!s.rebound,bounces:[]}
  if(path.stationary)return path

  // Simulate the incoming ball once at native physics speed. Playback speed
  // depends on the pull, so a change of power never changes the bounce arc.
  const b={surface:s.weather,x:0,y:12,vx:direction*(heading?10:4.7),vy:(random()-.5)*1.5,
    z:heading?1.6:.13+random()*(s.rebound?.31:.16),
    vz:heading?1.72+random()*.36:s.rebound?1.9+random()*.6:.65+random()*1.25,
    spin:incoming?.spin??((random()<.5?-1:1)*(.38+.62*random()))}
  // Incoming ground pass, loose bouncing ball or a dropping cross.
  // A setup can fix it: 0 ground pass, 1 bouncing ball, 2 dropping ball.
  const variant=s.delivery===2?2+(s.seed&1):s.delivery??s.seed%5
  if(volley){
    // A dropping clearance at hip height: it crosses without touching the grass.
    b.z=.78+random()*.2
    b.vz=2.3+random()*.5
    b.vx=direction*9
  }else if(!heading&&!s.rebound&&variant===0){
    b.z=.11
    b.vz=0
  }else if(!heading&&!s.rebound&&(variant===2||variant===3)){
    b.z=variant===2?1.34:.81
    b.vz=-.4
  }
  const dt=1/120
  const count=heading?46:volley?58:96
  path.frames=[{...b,turn:random()*Math.PI,roll:0}]
  for(let i=1;i<=count;i++){
    const prev=path.frames[i-1]
    stepBall(b,dt,s.weather?.wind||0)
    const bounce=prev.vz<0 && b.vz>0
    if(bounce)path.bounces.push({at:i/count,power:Math.min(1,-prev.vz/6)})
    path.frames.push({...b,z:bounce ? .11 : b.z,turn:prev.turn+dt*b.spin*11,
      roll:prev.roll+(b.x-prev.x)*1.25/(b.z+.08)})
  }
  return path
}

export function position(path,t,w,h){
  const f=Math.max(0,Math.min(1,t/path.duration))
  const r=Math.min(w*.198,h*.14,148)*(.86+.18*path.skill-.1*path.pressure)*(path.sweet||1)
  if(path.stationary)return {x:w/2,y:h*.59,r,turn:0,roll:0,ground:h*.59+r,spin:0,air:.11,still:true}
  const frames=path.frames, last=frames.length-1
  const i=Math.min(last-1,Math.floor(f*last))
  const value=k=>frames[i][k]+(frames[i+1][k]-frames[i][k])*(f*last-i)
  const fraction=value('x')/frames[last].x
  const x=w/2+path.direction*(fraction-.5)*(w+2*r+8)+(path.surface?.wind||0)*w*.004*Math.sin(Math.PI*f)
  const depth=(value('y')-12)*.038*h
  const ground=.765*h+depth
  const y=path.heading ? (.324-(value('z')-1.6)*.36)*h+depth
    : ground-r-(value('z')-.11)*Math.min(r*3.1,h*.34)
  return {x,y:Math.max(r+10,Math.min(h-r-10,y)),r,ground,turn:value('turn'),roll:value('roll'),spin:value('spin'),rebound:path.rebound,air:value('z')}
}

// All impact coordinates use the last visible ball, not the next simulation frame.
// v67: the chip is a touch right under the ball: its very bottom and the grass below it.
// It is lower than any strike, so the falling leaf keeps its whole place on the ball.
export const deep67=ball=>ball.still?1.44:1.3
export function impact(aim,ball,x,y){
  const u=(x-ball.x)/ball.r, v=(y-ball.y)/ball.r,off=u*u+v*v>1
  const header=aim.kind==='header',deep=deep67(ball)
  const under=!header&&!aim.corner&&v>0&&Math.abs(u)<=WIDE67&&v<=deep&&(off||v>=UNDER67)
  if(off&&!under)return null
  const lift=under?CHIP67+(1-CHIP67)*Math.max(0,Math.min(1,(v-UNDER67)/(deep-UNDER67)))
    :Math.max(0,Math.min(1,(header ? .25 : .095)+v*.91))
  const incomingSpin=ball.spin??0
  const spin=Math.max(-1,Math.min(1,-1.34*u+incomingSpin*(ball.rebound?.38:.22)))
  return {...aim,lift,spin,timing:1,contact:{u,v:Math.min(v,Math.sqrt(1-u*u)),incomingSpin,air:ball.air??.11}}
}
