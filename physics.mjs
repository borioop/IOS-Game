// Metres, seconds, radians. The attack axis points towards -y.
export const POST=3.72
export const BAR=2.50
const R = .11, FRAME = R + .06
const clamp = (x, lo=0, hi=1) => Math.max(lo, Math.min(hi, x))
const strikes = {
  shot: [10,24,.66], pass: [4,20,.66], dribble: [3,5,0], header: [8,14,.60],
  // A clean volley carries more pace, but contact under the centre balloons it.
  volley: [12,26,.74]
}
// Every contact of the ball leaves a record for the effects layer. The list is
// optional, so pure physics callers (tests, contact previews) pay nothing.
function note(b,kind,extra) {
  if (b.hits) b.hits.push({kind,x:b.x,y:b.y,z:b.z,...extra})
}

// v33: a ball struck clearly under its middle is a chip. It leaves the grass at
// 32 to 53 degrees, so it clears a rival who is closing in, and the power sets
// where it comes down instead of how fast it flies.
// v66: a shot and a pass are one and the same kick. Only the pull and the place of the
// touch decide about the flight, never the name the game gives to it afterwards. A dead
// ball in front of a wall has its line lower, so a strike can still clear the wall.
export const CHIP66=.45,FREE66=.7
export const line66=restart=>restart==='free'?FREE66:CHIP66
const foot66=['shot','volley','pass']
export const chip33=(kind,lift,corner,line=CHIP66)=>foot66.includes(kind)&&!corner&&lift>=line
// A short arrow plays a calm ball, a long one a hard strike, with no step in between.
function pace66(power,air){
  const p=clamp(power),t=clamp((p-.3)/.4),k=t*t*(3-2*t)
  return (4+20*p)*(1-k)+(air?12+26*p:10+24*p)*k
}
export function carry33(power,skill=.85,fatigue=0){
  return (6+39*clamp(power))*(.93+.07*clamp(skill))*(1-.1*clamp(fatigue))
}
function chipSpeed(range,pitch){
  let speed=Math.sqrt(9.81*range/Math.sin(2*pitch))
  // The air slows the ball down: correct the launch until it carries.
  for(let k=0;k<4;k++){
    let x=0,z=0,vx=speed*Math.cos(pitch),vz=speed*Math.sin(pitch)
    for(let i=0;i<400;i++){
      const drag=.012*Math.hypot(vx,vz)
      vx-=drag*vx/60
      vz-=(9.81+drag*vz)/60
      x+=vx/60
      z+=vz/60
      if(z<=0)break
    }
    speed*=Math.sqrt(range/Math.max(1,x))
  }
  return speed
}
// Where a ball in the air comes down to height z.
export function drop33(b,z=.11){
  const t=Math.max(0,(b.vz+Math.sqrt(Math.max(0,b.vz*b.vz+19.62*(b.z-z))))/9.81)
  const slow=1/(1+.006*Math.hypot(b.vx,b.vy)*t)
  return {x:b.x+b.vx*t*slow,y:b.y+b.vy*t*slow,t}
}

export function kick(b, {angle=0,power=.8,lift=0,spin=0,skill=.85,fatigue=0,kind='shot',corner=false,line=CHIP66,air=kind==='volley'}={}) {
  const struck = foot66.includes(kind)
  const [base,gain,maxPitch] = corner ? [6,29,.83] : strikes[struck?air?'volley':'shot':kind] ?? strikes.pass
  let speed = (struck&&!corner ? pace66(power,air) : base + gain*clamp(power)) * (.8 + .2*clamp(skill)) * (1-.24*clamp(fatigue))
  const heading = kind === 'header'
  // High contact settings flatten out: a ball struck far under its centre is
  // not launched at a steep angle but carries a dipping, falling-leaf flight.
  const l = clamp(lift), soft = l<=.35 ? l : .35+(l-.35)*.55
  let pitch = (soft - (heading ? .25 : 0)) * maxPitch
  b.dip = struck && !corner ? clamp((l-.3)/.5)*clamp((power-.4)/.45) : 0
  b.flutter=struck&&!corner?clamp((l-.23)/.1)*clamp((power-.83)/.17)*clamp(1-Math.abs(spin)/.11):0
  b.turn=0
  b.airTime = 0
  const chip=chip33(kind,l,corner,line)
  if(chip){
    pitch=.56+.37*clamp((l-line)/(1-line))
    speed=chipSpeed(carry33(power,skill,fatigue),pitch)
    b.dip=b.flutter=0
  }
  b.chip=chip
  const planar = speed * Math.cos(pitch)
  b.z = heading && !(b.z > .8) ? 1.75 : Math.max(R,b.z ?? R)
  b.vx = planar*Math.sin(angle)
  b.vy = -planar*Math.cos(angle)
  b.vz = speed*Math.sin(pitch)
  b.spin = kind === 'dribble' ? 0 : clamp(spin,-1,1)*(.6+.4*clamp(skill))
  b.inNet = false
  b.roofImpact=null
  b.roofTop=null
  b.bend=chip?.5:struck&&!corner?1.27:1
  b.netImpact=null
  b.sideImpact=null
  b.frameHit=null
  return b
}

// Sweep the centre against the inflated frame, including the two rounded joins.
// Test the actual segment, not just its end. Resolve the earliest incoming hit.
function sweep(b,x,y,z,h){
  const dx=b.x-x,dy=b.y-y,dz=b.z-z
  if(Math.min(y,b.y)>FRAME||Math.max(y,b.y)<-FRAME)return false
  let best=Infinity,normal,kind
  const side=x<0?-POST:POST
  function test(rx,rz,u,v,type){
    const a=u*u+dy*dy+v*v
    const dot=rx*u+y*dy+rz*v
    const gap=rx*rx+y*y+rz*rz-FRAME*FRAME
    if(dot>=0||!a)return
    const det=dot*dot-a*gap
    if(det<=0)return
    const t=Math.max(0,(-dot-Math.sqrt(det))/a)
    if(t>1||t>=best)return
    if(type==='post'&&z+t*dz>BAR)return
    if(type==='bar'&&Math.abs(x+t*dx)>POST)return
    const nx=rx+t*u,ny=y+t*dy,nz=rz+t*v
    const d=Math.hypot(nx,ny,nz)
    if(!d)return
    best=t;normal=[nx/d,ny/d,nz/d,Math.max(0,FRAME-d)]
    kind=type==='joint'?'bar':type
  }
  test(x-side,0,dx,0,'post')
  test(0,z-BAR,0,dz,'bar')
  test(x-side,z-BAR,dx,dz,'joint')
  if(!normal)return false
  const [nx,ny,nz,overlap]=normal
  const approach=b.vx*nx+b.vy*ny+b.vz*nz
  b.x=x+dx*best+nx*overlap
  b.y=y+dy*best+ny*overlap
  b.z=z+dz*best+nz*overlap
  b.frameHit=kind
  note(b,kind,{power:Math.min(1,-approach/22)})
  b.vx-=1.72*approach*nx
  b.vy-=1.72*approach*ny
  b.vz-=1.72*approach*nz
  const rest=h*(1-best)
  b.x+=rest*b.vx;b.y+=rest*b.vy;b.z+=rest*b.vz
  return true
}

// The outside of the side panel can also catch a shot that missed the post.
export function sideContact(b,h,inside){
  if(b.sideImpact)b.sideImpact.age+=h
  const side=Math.sign(b.x)
  const speed=side*b.vx*(inside?1:-1)
  const limit=3.66+(inside?-R:R)
  if(inside?Math.abs(b.x)<limit:
    (b.y>0||b.y< -1.7||b.z>2.44||Math.abs(b.x)>limit||Math.abs(b.x-b.vx*h)<limit))return
  b.x=side*limit
  if(speed<=0)return
  const power=Math.min(1,speed/14)
  if(!b.sideImpact||speed>2){
    b.sideImpact={side,y:b.y,z:b.z,age:0,power,inside}
    note(b,'sideNet',{power})
  }
  b.vx*=-.23
  b.vy*=.65
  b.vz*=.76
  b.spin=0
}
function net(b,h){
  if(b.y< -1.65&&!b.netImpact){
    const high=clamp((b.z-R)/1.9)
    b.netImpact={x:b.x,z:b.z,age:0,depth:0,high,force:clamp(-b.vy/26)*(.48+.52*high)}
    b.spin=0
    note(b,'net',{power:b.netImpact.force})
  }
  const n=b.netImpact
  if(n){
    n.age+=h
    n.depth=Math.max(0,-1.65-b.y)
    if(n.depth>0){
      // A low drive meets the tensioned ground cord; the upper panel gives more.
      b.vy+=((690-290*n.high)*n.depth-(39-12*n.high)*b.vy)*h
      b.vx*=Math.exp(-12*h)
      b.vz*=Math.exp(-7*h)
    }
    if(b.y>-.2&&b.vy>0)b.vy=0
  }
  sideContact(b,h,true)
  if(b.z>2.33&&!b.roofImpact){
    b.roofImpact={x:b.x,y:b.y,age:0,depth:0,force:clamp(b.vz/8)}
    note(b,'roofNet',{power:b.roofImpact.force})
  }
  const r=b.roofImpact
  if(r){
    r.age+=h
    r.depth=Math.max(0,b.z-2.33)
    if(r.depth>0){
      b.vz-=(680*r.depth+24*b.vz)*h
      b.vy*=Math.exp(-4*h)
    }
  }
}

// Mesh coordinates use the same impulse clocks as the ball. The top seam is
// shared so the rear panel cannot detach when both panels move together.
export function rearPoint(b,x,z){
  const n=b.netImpact
  if(!n||n.age>1.1)return [x,-1.7,z]
  const high=n.high??clamp(n.z/2)
  const dx=x-n.x,dz=z-n.z
  const d=Math.hypot(dx/(.94-.22*high),dz/(.3+.53*high))
  const t=n.age-d*.052
  const wave=t<0?0:Math.sin(23*t)*Math.exp(-6*t-.72*d)
  const pin=clamp((3.66-Math.abs(x))*2)*clamp(z/.14)
  const push=pin*(n.depth*Math.exp(-d*d)+(.26+.33*high)*n.force*wave)
  return [x,-1.7-push,z]
}
export function roofPoint(b,x,u){
  const y=-1.7*u,r=b.roofImpact
  const back=rearPoint(b,x,2.44)[1]
  let rise=0
  if(r&&r.age<1){
    const d=Math.hypot(x-r.x,(y-r.y)*1.15)
    const t=r.age-d*.085
    const wave=t<=0?0:Math.sin(27*t)*Math.exp(-6*t-1.1*d)
    const pin=clamp((3.66-Math.abs(x))*2)*clamp(u*6)*clamp((1-u)*6)
    rise=pin*(r.depth*Math.exp(-d*d*3)+r.force*.37*wave)
  }
  const top=b.roofTop
  if(top&&(top.on||top.age<1.3)){
    const edge=clamp((3.66-Math.abs(x))*2.4)*clamp(u*5)*clamp((1-u)*5)
    const near=Math.hypot(x-b.x,y-b.y),d=Math.hypot(x-top.x,(y-top.y)*1.15)
    const t=top.age-d*.075
    const wave=t<=0?0:Math.sin(24*t)*Math.exp(-4.6*t-.85*d)
    rise-=edge*(top.depth*Math.exp(-near*near*2.1)+top.force*.46*wave)
  }
  return [x,y+(back+1.7)*u*u,2.44+rise]
}
// v33: a ball that comes down on the goal from above lands on the roof of the
// net. The mesh sags under it, throws it back a little, and the ball rolls over
// the slope to the back edge and drops behind the goal. `from` is its height
// one step earlier, so nothing that passes below the bar is ever caught.
const ROOF=2.44
export function overRoof33(b){return Math.abs(b.x)<3.66&&b.y<.06&&b.y> -1.7}
export function roofLanding33(b,h,from){
  let r=b.roofTop
  if(r)r.age+=h
  const sag=ROOF+R-b.z
  if(!overRoof33(b)||sag<=0||!(r?.on||from>ROOF-.02)){
    if(r){r.on=false;r.depth*=Math.exp(-14*h)}
    return false
  }
  if(!r?.on&&(!r||b.vz<-1.1)){
    const force=clamp(-b.vz/8)
    r=b.roofTop={x:b.x,y:b.y,age:0,depth:0,force,hits:(r?.hits||0)+1}
    note(b,'roofNet',{power:.2+.8*force,top:true})
    b.spin=0
  }
  r.on=true
  r.depth=sag
  // The mesh is slack in the middle and tight next to the frame.
  const slack=clamp((3.66-Math.abs(b.x))*1.4)*clamp(-b.y*2.2)*clamp((1.7+b.y)*2.2)
  b.vz+=((900-640*slack)*sag-(b.vz<0?6:17)*b.vz)*h
  const grip=Math.exp(-(sag>.04?24:1.2)*h)
  b.vx*=grip
  b.vy=b.vy*grip-2.9*h
  if(b.y>-.18&&b.vy>0)b.vy*=-.2
  b.turn=((b.turn||0)-h*Math.hypot(b.vx,b.vy)/R)%(2*Math.PI)
  return true
}
// Will a ball that has just gone over come down on the roof of the net?
export function lands33(b){
  const drop=b.z-ROOF-R
  if(drop<0)return overRoof33(b)
  const t=(b.vz+Math.sqrt(b.vz*b.vz+2*9.81*drop))/9.81
  return overRoof33({x:b.x+b.vx*t,y:b.y+b.vy*t})
}
function advance(b,h,wind) {
  const {x,y,z}=b
  const airborne = b.z>R || b.vz>0
  const relX=b.vx-wind
  const drag=.012*Math.hypot(relX,b.vy,b.vz)
  const lift=(b.spin || 0)*(airborne ? .32*(b.bend||1) : .055*(b.bend||1))
  const speed=Math.hypot(b.vx,b.vy)
  b.turn=((b.turn||0)+h*(airborne?((b.spin||0)*22-speed*.23): -speed/R))%(2*Math.PI)
  // Low-spin seam drift fades as the ball slows; deterministic for replays.
  const wobble=airborne&&b.flutter&&!b.frameHit&&!b.inNet?b.flutter*clamp((speed-16)/12)*Math.cos(17*b.airTime)*5:0
  const ax=-drag*relX-lift*b.vy+wobble
  const ay=-drag*b.vy+lift*relX
  b.vx+=h*ax
  b.vy+=h*ay
  b.spin=(b.spin || 0)*Math.exp(-h*(airborne ? .55 : 3))
  if (airborne) {
    if(!b.dip&&b.flutter)b.airTime+=h
    // Falling leaf: after a short rise the ball loses its float and drops.
    let dip=0
    if (b.dip) {
      b.airTime=(b.airTime||0)+h
      const t=clamp((b.airTime-.16)/.42)
      dip=b.dip*19*t*t*(3-2*t)
    }
    b.vz-=h*(9.81+dip+drag*b.vz)
    b.z+=h*b.vz
  } else {
    const speed=Math.hypot(b.vx,b.vy)
    const friction=Math.max(0,1-h*(b.surface?.friction??2.35)/(speed||1))
    b.vx*=friction
    b.vy*=friction
  }
  b.x+=h*b.vx
  b.y+=h*b.vy
  const hit=sweep(b,x,y,z,h)
  if(b.z<=R) {
    b.z=R
    if (b.vz<0) {
      if (b.vz < -1.25) note(b,'ground',{power:Math.min(1,-b.vz/9)})
      b.vz=b.vz < -1.25 ? -b.vz*(b.surface?.bounce??.53) : 0
      b.dip=0
      // Backspin: a chipped ball sits up instead of running on.
      const skid=b.chip?.6:b.surface?.skid??.91
      b.chip=false
      b.vx*=skid
      b.vy*=skid
    }
  }
  if (b.inNet) net(b,h)
  else if (b.y < -R) {
    if (Math.abs(b.x)>3.66 || b.z>2.44) return 'miss'
    b.inNet=true
    return 'goal'
  }
  if (Math.abs(b.x)>34.11 || b.y>105.11) return 'miss'
  if (hit) return 'post'
  if (b.z===R && !b.vz && Math.hypot(b.vx,b.vy)<.04) {
    b.vx=b.vy=0
    return 'stopped'
  }
}

export function stepBall(b,dt,wind=0) {
  if (!(dt>0 && Number.isFinite(dt))) return
  // At maximum launch speed, travel per substep stays below 5 cm.
  const n=Math.ceil(dt*Math.max(120,20*Math.hypot(b.vx,b.vy,b.vz)))
  let contact
  for(let i=0;i<n;i++) {
    const event=advance(b,dt/n,wind)
    if(event==='post') contact=event
    else if(event) return event
  }
  return contact
}
