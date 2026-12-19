// Metres, seconds, radians. The attack axis points towards -y.
const R = .11, FRAME = R + .06
const clamp = (x, lo=0, hi=1) => Math.max(lo, Math.min(hi, x))
const strikes = {
  shot: [10,24,.66], pass: [4,20,.8], dribble: [3,5,0], header: [8,14,.60],
  // A clean volley carries more pace, but contact under the centre balloons it.
  volley: [12,26,.74]
}
// Every contact of the ball leaves a record for the effects layer. The list is
// optional, so pure physics callers (tests, contact previews) pay nothing.
function note(b,kind,extra) {
  if (b.hits) b.hits.push({kind,x:b.x,y:b.y,z:b.z,...extra})
}

export function kick(b, {angle=0,power=.8,lift=0,spin=0,skill=.85,fatigue=0,kind='shot',corner=false}={}) {
  const [base,gain,maxPitch] = corner ? [6,29,.83] : strikes[kind] ?? strikes.pass
  const speed = (base + gain*clamp(power)) * (.8 + .2*clamp(skill)) * (1-.24*clamp(fatigue))
  const heading = kind === 'header'
  // High contact settings flatten out: a ball struck far under its centre is
  // not launched at a steep angle but carries a dipping, falling-leaf flight.
  const l = clamp(lift), soft = l<=.35 ? l : .35+(l-.35)*.55
  const pitch = (soft - (heading ? .25 : 0)) * maxPitch
  const struck = kind==='shot' || kind==='volley'
  b.dip = struck && !corner ? clamp((l-.3)/.5)*clamp((power-.4)/.45) : 0
  b.airTime = 0
  const planar = speed * Math.cos(pitch)
  b.z = heading && !(b.z > .8) ? 1.75 : Math.max(R,b.z ?? R)
  b.vx = planar*Math.sin(angle)
  b.vy = -planar*Math.cos(angle)
  b.vz = speed*Math.sin(pitch)
  b.spin = kind === 'dribble' ? 0 : clamp(spin,-1,1)*(.6+.4*clamp(skill))
  b.inNet = false
  b.netImpact=null
  b.frameHit=null
  return b
}

// Closest point on a finite cylinder axis (rounded caps).
function rebound(b, axisX, axisZ) {
  const dx=b.x-axisX, dz=b.z-axisZ
  const d = Math.hypot(dx,b.y,dz)
  if (d>=FRAME || d===0) return false
  const nx=dx/d, ny=b.y/d, nz=dz/d
  const approach = b.vx*nx + b.vy*ny + b.vz*nz
  b.x += nx*(FRAME-d)
  b.y += ny*(FRAME-d)
  b.z += nz*(FRAME-d)
  if (approach>=0) return false
  b.frameHit=axisZ===2.50 && axisX===b.x ? 'bar' : 'post'
  note(b,b.frameHit,{power:Math.min(1,-approach/22)})
  b.vx -= 1.72*approach*nx
  b.vy -= 1.72*approach*ny
  b.vz -= 1.72*approach*nz
  return true
}

function net(b,h) {
  // A damped spring at the point of impact, plus a travelling wave in the mesh.
  if(b.y< -1.65 && !b.netImpact){
    b.netImpact={x:b.x,z:b.z,age:0,depth:0,force:Math.min(1,-b.vy/26)*(.32+.68*Math.min(1,b.z))}
    b.spin=0
    note(b,'net',{power:b.netImpact.force})
  }
  if(b.netImpact){
    const n=b.netImpact
    n.age+=h
    n.depth=Math.max(0,-1.65-b.y)
    if(n.depth>0){
      b.vy+=(400*n.depth-27*b.vy)*h
      b.vx*=Math.exp(-12*h)
      b.vz*=Math.exp(-7*h)
    }
    if(b.y>-.2 && b.vy>0)b.vy=0
  }
  if(Math.abs(b.x)>3.55) {
    if (Math.abs(b.vx)>2) note(b,'sideNet',{power:Math.min(1,Math.abs(b.vx)/14)})
    b.x=Math.sign(b.x)*3.55
    b.vx=-Math.sign(b.x)*Math.abs(b.vx)*.2
  }
  if(b.z>2.33) {
    if (b.vz>2) note(b,'roofNet',{power:Math.min(1,b.vz/10)})
    b.z=2.33
    b.vz=-Math.abs(b.vz)*.2
  }
}

function advance(b,h,wind) {
  const airborne = b.z>R || b.vz>0
  const relX=b.vx-wind
  const drag=.012*Math.hypot(relX,b.vy,b.vz)
  const lift=(b.spin || 0)*(airborne ? .32 : .055)
  const ax=-drag*relX-lift*b.vy
  const ay=-drag*b.vy+lift*relX
  b.vx+=h*ax
  b.vy+=h*ay
  b.spin=(b.spin || 0)*Math.exp(-h*(airborne ? .55 : 3))
  if (airborne) {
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
    const friction=Math.max(0,1-h*2.35/(speed||1))
    b.vx*=friction
    b.vy*=friction
  }
  b.x+=h*b.vx
  b.y+=h*b.vy
  let hit=false
  if (Math.abs(b.y)<FRAME) {
    hit=rebound(b,b.x<0 ? -3.72 : 3.72,clamp(b.z,0,2.50))
    hit=rebound(b,clamp(b.x,-3.72,3.72),2.50) || hit
  }
  if(b.z<=R) {
    b.z=R
    if (b.vz<0) {
      if (b.vz < -1.25) note(b,'ground',{power:Math.min(1,-b.vz/9)})
      b.vz=b.vz < -1.25 ? -b.vz*.53 : 0
      b.dip=0
      b.vx*=.91
      b.vy*=.91
    }
  }
  if (b.inNet) net(b,h)
  else if (b.y < -R) {
    if (Math.abs(b.x)>3.66-R || b.z>2.44-R) return 'miss'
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
