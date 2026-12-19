// Each segment is a capsule in the vertical plane of the goal, in metres.
// Both the renderer and the contact test consume these exact endpoints.
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=t=>clamp(t)**2*(3-2*clamp(t))
const mix=(a,b,t)=>a+(b-a)*t
const point=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)]

// The glove closes around the actual impact. A parry instead swings through it.
// Limit reach and solve a bent two-link arm in the plane of the save.
function arm(save,side,chest,elbow,glove){
  if(!save)return [elbow,glove]
  const {age,caught,side:lead}=save
  const forward=ease(age/.15)
  const weight=caught?ease(age/.14):ease(age/.065)*(1-ease((age-.15)/.28))*(side===lead?1:.32)
  const x=caught?save.x+side*.22:save.x+lead*.36*forward
  const z=caught?save.z:save.z+.29*forward
  const dx=x-chest[0],dz=z-chest[1]
  const length=Math.hypot(dx,dz)
  const reach=Math.min(.83,length)
  const ux=length?dx/length:0,uz=length?dz/length:-1
  // Fold the elbow into depth as the projected wrist crosses the shoulder.
  const bend=side*ease(length/.17)*Math.sqrt(Math.max(0,.415**2-(reach/2)**2))
  const wrist=[chest[0]+ux*reach,Math.max(.11,chest[1]+uz*reach)]
  const joint=[chest[0]+ux*reach/2-uz*bend,Math.max(.11,chest[1]+uz*reach/2+ux*bend)]
  return [point(elbow,joint,weight),point(glove,wrist,weight)]
}

// A keeper reading a low central shot sinks into a scoop. A late deflection
// can still go between the feet before the hands get down.
export function anticipate(g,b,dt){
  if(g.save?.caught)return
  const eta=b.vy<-.5?(b.y-g.y)/-b.vy:Infinity
  const near=eta>=0 && eta<.32 && !g.side && !g.save
  const low=near && b.z+b.vz*eta-4.905*eta*eta<.46 &&
    Math.abs(b.x+b.vx*eta-g.x)<.56
  g.scoop=clamp((g.scoop||0)+dt*(low?4.7:-3.8))
}

function frame(g){
  const d=g.dive||0, a=Math.abs(d)
  const angle=d*1.35, sin=Math.sin(angle),cos=Math.cos(angle)
  const height=.84+a*((g.height??1)-.84)-.51*(g.landing||0)-.46*(g.scoop||0)
  const joint=(x,z)=>[g.x+x*cos+z*sin,Math.max(.11,height+z*cos-x*sin)]
  return joint
}

export function pose(g){
  const joint=frame(g),a=Math.abs(g.dive||0)
  const scoop=g.scoop||0
  const parts=[]
  const link=(from,to,r,color)=>parts.push({from,to,r,color})
  const hip=joint(0,0),chest=joint(0,.52)
  for(const side of [-1,1]){
    const knee=joint(side*(.24+.15*scoop),-.37+.25*scoop)
    const foot=joint(side*.32,-.77+.46*scoop)
    link(hip,knee,.15,'#2d2540')
    link(knee,foot,.105,'#ffb620')
    link(foot,joint(side*.41,-.78+.46*scoop),.1,'#111f31')
    const [elbow,glove]=arm(g.save,side,chest,
      joint(side*(.48-.24*a),.45+.35*a-.35*scoop),
      joint(side*(.78-.6*a-.61*scoop),.56+.61*a-.77*scoop))
    link(chest,elbow,.116,'#ffaf15')
    link(elbow,glove,.09,'#443451')
    parts.push({from:glove,to:glove,r:.153,color:'#f9ffff',glove:true,side})
  }
  link(hip,chest,.255,'#ffc32b')
  const head=joint(0,.82)
  link(head,head,.205,'#f1a569')
  link(joint(-.1,.94),joint(.1,.94),.101,'#262132')
  // Paint gloves in front of the shirt when folding the arms over the ball.
  if(g.save)return [...parts.filter(p=>!p.glove),...parts.filter(p=>p.glove)]
  return parts
}
export function touches(g,b){
  if(Math.abs(b.y-g.y)>.39)return false
  return pose(g).some(({from:[x,z],to:[u,v],r})=>{
    const dx=u-x,dz=v-z
    const t=clamp(((b.x-x)*dx+(b.z-z)*dz)/(dx*dx+dz*dz||1))
    return Math.hypot(b.x-x-t*dx,b.z-z-t*dz,b.y-g.y)<=r+.13
  })
}
export function animateDive(g,dt){
  if(g.save?.caught)return
  if(g.save){
    g.save.age+=dt
    if(g.save.age>=.43)delete g.save
  }
  if(!g.side)return
  g.age+=dt
  const t=clamp(g.age/.235)
  const recovery=clamp((g.age-.61)/.36)
  g.dive=g.side*Math.sin(t*Math.PI/2)*(1-recovery)
  g.landing=clamp((g.age-.24)/.28)*Math.abs(g.dive)
  if(recovery===1)g.side=0
}

export function startSave(g,b,caught){
  const {x,y,z}=b
  const side=Math.sign(x-g.x)||g.side||1
  g.save={caught,age:0,side,x,z,impact:{x,y,z},scoop:g.scoop||0,landing:g.landing||0}
  if(caught){
    b.vx=b.vy=b.vz=b.spin=0
    g.vx=g.vy=0
  }
}

export function updateCatch(g,b,dt){
  const s=g.save
  s.age=Math.min(.65,s.age+dt)
  // Complete the landing without standing up or letting go at the end.
  g.scoop=s.scoop*(1-ease((s.age-.16)/.49))
  g.landing=mix(s.landing,Math.abs(g.dive||0),ease(s.age/.51))
  const [x,z]=frame(g)(0,.32)
  const tuck=ease(s.age/.39)
  s.x=b.x=mix(s.impact.x,x,tuck)
  s.z=b.z=mix(s.impact.z,Math.max(.29,z),tuck)
  b.y=mix(s.impact.y,g.y+.13,ease(s.age/.2))
  return s.age>=.65
}
