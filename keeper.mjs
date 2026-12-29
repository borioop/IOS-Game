// Each segment is a capsule in the vertical plane of the goal, in metres.
// Both the renderer and the contact test consume these exact endpoints.
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=t=>clamp(t)**2*(3-2*clamp(t))
const mix=(a,b,t)=>a+(b-a)*t
const point=(p,q,t)=>[mix(p[0],q[0],t),mix(p[1],q[1],t)]
const UPPER=.415

// Save types: catch, parry, tip (over the bar), fingertip (round the post),
// punch (two fists) and foot (kick save).
// v41: what separates a village keeper from a world-class one. .76 is the keeper of
// the trials and keeps the old values; a weak one reacts, runs and dives later.
export function hands41(skill=.76){
  const d=skill-.76
  return {react:.188-(d<0?1.15:.36)*d,speed:5.28+(d<0?8:5.4)*d,pull:17.84+(d<0?26:20)*d,dive:.26+(d<0?.85:.16)*d}
}
// v50: from a tight angle the goal is a narrow strip of light. The keeper stands
// on the line that halves it, close to the near post, and fills most of it.
export function light50(b){
  const y=Math.max(.05,b.y),near=[3.66*Math.sign(b.x||1)-b.x,-y],far=[-3.66*Math.sign(b.x||1)-b.x,-y]
  const a=Math.hypot(...near),c=Math.hypot(...far),half=[near[0]/a+far[0]/c,near[1]/a+far[1]/c],n=Math.hypot(...half)
  return {angle:Math.acos(clamp((near[0]*far[0]+near[1]*far[1])/(a*c))),x:half[0]/n,y:half[1]/n}
}
export const tight50=b=>Math.abs(b.x)>=4.6&&Math.abs(b.x)>b.y*.8&&b.y<14&&light50(b).angle<.36
export function cover50(g,b,skill=g.skill??.76){
  if(!tight50(b))return false
  const {angle,x,y}=light50(b),wide=1.02+.3*(1-clamp(skill))
  // As far from the ball as his body still fills the light, never past the near post
  // into the goal, and not further out than a keeper dares.
  const post=(Math.sign(b.x)*3.1-b.x)/x,out=(2.9-b.y)/y
  const way=Math.max(Math.min(3.4,post),Math.min(post,Math.max(out,wide/Math.tan(angle/2))))
  // A little of where he was stays: no two keepers stand on the same blade of grass.
  g.x=(b.x+x*way)*.9+g.x*.1
  g.y=Math.max(.42,(b.y+y*way)*.9+g.y*.1)
  return true
}
// Against such a shot he faces the ball, not the pitch: his body and arms are measured
// across the way of the shot. Returns how far the ball passes from him and when.
export function facing50(g,b,from){
  const dx=from.x-g.x,dy=from.y-g.y,n=Math.hypot(dx,dy)||1,u=[dx/n,dy/n]
  const depth=(b.x-g.x)*u[0]+(b.y-g.y)*u[1],across=(b.x-g.x)*u[1]-(b.y-g.y)*u[0]
  const speed=-(b.vx*u[0]+b.vy*u[1]),eta=speed>.5?depth/speed:Infinity
  return {depth,across,eta,at:across+(b.vx*u[1]-b.vy*u[0])*(Number.isFinite(eta)?eta:0),nx:u[1],ny:-u[0]}
}
export function block50(g,b,from){
  const f=facing50(g,b,from)
  // Going down, he closes the gap under his arms with a leg and a hand.
  const z=Math.abs(g.dive||0)>.35?Math.max(.42,b.z):b.z
  return Math.abs(f.depth)<=.39&&touches(g,{x:g.x+f.across,y:g.y,z})
}
// A firm shot into the arms: the weakest drop three in ten, the best one in twenty-five.
export function spills41(level,b,speed){
  const n=Math.abs(b.x*91.7+b.vx*37.3+b.vy*11.9)
  return speed>9&&n-Math.floor(n)<.3-.26*clamp((level-35)/57)
}
export const SAVE_TEXT={catch:'Chwyt',parry:'Parada!',tip:'Na róg nad poprzeczką!',
  fingertip:'Koniuszkami palców!',punch:'Wypiąstkowana!',foot:'Obrona nogą!'}

// Two-link arm from the shoulder. Elbows hang below the hands when the arm is
// short (holding the ball) and point outwards when the arm reaches down.
function solve(shoulder,target,side,fold){
  const dx=target[0]-shoulder[0],dz=target[1]-shoulder[1]
  const length=Math.hypot(dx,dz)
  const reach=Math.min(2*UPPER,length)
  const ux=length?dx/length:0,uz=length?dz/length:-1
  let px=-uz,pz=ux
  if(Math.abs(pz)>.3){if(pz>0){px=-px;pz=-pz}}
  else if(px*side<0){px=-px;pz=-pz}
  // Part of the bend goes into depth, towards the camera.
  const bend=fold*Math.sqrt(Math.max(0,UPPER**2-(reach/2)**2))
  const wrist=[shoulder[0]+ux*reach,Math.max(.11,shoulder[1]+uz*reach)]
  const elbow=[shoulder[0]+ux*reach/2+px*bend,Math.max(.11,shoulder[1]+uz*reach/2+pz*bend)]
  return [elbow,wrist]
}

function arm(save,side,shoulder,elbow,glove){
  if(!save)return [elbow,glove]
  const {age,type,side:lead}=save
  const forward=ease(age/.15)
  let target,weight,fold=.62
  if(type==='catch'){
    // Hands behind the ball, thumbs together, elbows tucked under it.
    weight=ease(age/.14)
    target=[save.x+side*.14,save.z+.03]
    fold=.55
  }else if(type==='punch'){
    weight=ease(age/.07)*(1-ease((age-.2)/.25))
    target=[save.x+side*.07,save.z+.16*forward]
    fold=.35
  }else if(type==='tip'){
    const leading=side===lead
    weight=ease(age/.06)*(1-ease((age-.18)/.27))*(leading?1:.25)
    target=leading?[save.x+lead*.04,save.z+.38*forward]:[save.x-lead*.3,save.z-.35]
    fold=.3
  }else if(type==='fingertip'){
    const leading=side===lead
    weight=ease(age/.05)*(1-ease((age-.16)/.3))*(leading?1:.4)
    target=[save.x+lead*.32*forward+(leading?0:-lead*.35),save.z+.1*forward]
    fold=.2
  }else if(type==='foot'){
    // Arms open wide for balance while a leg blocks.
    weight=ease(age/.08)*(1-ease((age-.2)/.25))*.8
    target=[shoulder[0]+side*.72,shoulder[1]+.18]
    fold=.5
  }else{
    weight=ease(age/.065)*(1-ease((age-.15)/.28))*(side===lead?1:.32)
    target=[save.x+lead*.36*forward,save.z+.29*forward]
  }
  const [e,w]=solve(shoulder,target,side,fold)
  return [point(elbow,e,weight),point(glove,w,weight)]
}

// A keeper reading a low central shot sinks into a scoop. A late deflection
// can still go between the feet before the hands get down.
export function anticipate(g,b,dt){
  if(g.save?.type==='catch')return
  const eta=b.vy<-.5?(b.y-g.y)/-b.vy:Infinity
  const near=eta>=0 && eta<.32 && !g.side && !g.save
  const arrival=b.z+b.vz*eta-4.905*eta*eta
  const low=near && arrival<.46 && Math.abs(b.x+b.vx*eta-g.x)<.56
  // A high ball at the keeper sends him up on his toes, arm raised.
  const high=near && arrival>1.85 && arrival<2.9 && Math.abs(b.x+b.vx*eta-g.x)<1.1
  g.scoop=clamp((g.scoop||0)+dt*(low?4.7:-3.8))
  g.leap=clamp((g.leap||0)+dt*(high?6:-2.6))
  g.reading=true
}

function frame(g){
  const d=g.dive||0, a=Math.abs(d)
  const angle=d*1.35, sin=Math.sin(angle),cos=Math.cos(angle)
  const height=.84+a*((g.height??1)-.84)-.51*(g.landing||0)-.46*(g.scoop||0)+.42*(g.leap||0)
  const joint=(x,z)=>[g.x+x*cos+z*sin,Math.max(.11,height+z*cos-x*sin)]
  return joint
}

export function pose(g,reaction,rig){
  const joint=frame(g),a=Math.abs(g.dive||0)
  const scoop=g.scoop||0,leap=g.leap||0
  const save=g.save
  const parts=[]
  const link=(from,to,r,color)=>parts.push({from,to,r,color})
  const hip=joint(0,0),chest=joint(0,.52)
  for(const side of [-1,1]){
    let knee=joint(side*(.24+.15*scoop),-.37+.25*scoop+.12*leap)
    let foot=joint(side*(.32-.06*leap),-.77+.46*scoop+.1*leap)
    let toe=joint(side*.41,-.78+.46*scoop+.1*leap)
    if(save?.type==='foot' && side===save.side){
      const w=ease(save.age/.08)*(1-ease((save.age-.22)/.25))
      const kick=[save.x,Math.max(.11,save.z)]
      foot=point(foot,kick,w)
      knee=point(knee,[mix(hip[0],kick[0],.5),Math.max(.25,mix(hip[1],kick[1],.5)+.12)],w)
      toe=point(toe,[kick[0]+side*.1,kick[1]],w)
    }
    link(hip,knee,.15,'#2d2540')
    link(knee,foot,.105,'#ffb620')
    link(foot,toe,.1,'#111f31')
    const shoulder=joint(side*.17,.47)
    const rest=[joint(side*(.48-.24*a),.45+.35*a-.35*scoop+.25*leap),
      joint(side*(.78-.6*a-.61*scoop-.3*leap),.56+.61*a-.77*scoop+.6*leap)]
    const [elbow,glove]=arm(save,side,shoulder,...rest)
    if(reaction?.reach&&side===reaction.side){
      for(const [joint,amount] of [[elbow,.11],[glove,.23]]){
        joint[0]+=side*reaction.reach*amount
        joint[1]+=reaction.lift*reaction.reach*amount
      }
    }
    if(rig)rig.limbs.push({side,knee,foot,shoulder,elbow,glove})
    link(shoulder,elbow,.116,'#ffaf15')
    link(elbow,glove,.09,'#443451')
    parts.push({from:glove,to:glove,r:.153,color:'#f9ffff',glove:true,side})
  }
  link(hip,chest,.255,'#ffc32b')
  const head=joint(0,.82)
  if(reaction?.look)head[0]+=reaction.side*reaction.look*.085
  if(rig)Object.assign(rig,{hip,chest,head})
  link(head,head,.205,'#f1a569')
  link(joint(-.1,.94),joint(.1,.94),.101,'#262132')
  // Paint gloves in front of the shirt when folding the arms over the ball.
  if(save)return [...parts.filter(p=>!p.glove),...parts.filter(p=>p.glove)]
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
  if(g.save?.type==='catch')return
  // When the keeper stops reading the ball (after a save, a miss or at the
  // whistle) he always comes back down to his feet.
  if(g.reading)g.reading=false
  else{
    if(g.leap)g.leap=Math.max(0,g.leap-dt*2.6)
    if(g.scoop)g.scoop=Math.max(0,g.scoop-dt*3.8)
  }
  if(g.save){
    g.save.age+=dt
    if(g.save.age>=.43)delete g.save
  }
  if(!g.side)return
  g.age+=dt
  // A dive with a push-off (penalties) carries the whole body sideways:
  // full speed while he is in the air, then he slides to a stop.
  if(g.spring){
    g.x=Math.max(-3.2,Math.min(3.2,g.x+g.side*g.spring*clamp(1-(g.age-.36)/.2)*dt))
  }
  const t=clamp(g.age/.235)
  const recovery=clamp((g.age-.61)/.36)
  g.dive=g.side*Math.sin(t*Math.PI/2)*(1-recovery)*(g.stretch53??1)
  g.landing=clamp((g.age-.24)/.28)*Math.abs(g.dive)
  if(recovery===1){g.side=0;g.spring=0}
}

// Pick the save from the contact: where the ball meets the keeper and how hard.
export function saveType(g,b,speed,{header=false,skill=g.skill??.76}={}){
  if(speed<10+5*skill && b.z<2.05)return 'catch'
  if(b.z>1.92)return 'tip'
  if(Math.abs(b.x)>2.55 && Math.abs(g.dive||0)>.5)return 'fingertip'
  if(header && b.z>1.25)return 'punch'
  if(b.z<.42 && Math.abs(g.dive||0)<.45 && Math.abs(b.x-g.x)>.2)return 'foot'
  return 'parry'
}

export function startSave(g,b,type){
  if(type===true)type='catch'
  else if(!type)type='parry'
  const {x,y,z}=b
  const side=Math.sign(x-g.x)||g.side||1
  const caught=type==='catch'
  g.save={type,caught,age:0,side,x,z,impact:{x,y,z},scoop:g.scoop||0,landing:g.landing||0}
  if(caught){
    b.vx=b.vy=b.vz=b.spin=0
    g.vx=g.vy=0
  }
}

// Where a deflection sends the ball. The keeper never redirects it into the net.
export function deflect(g,b,type,speed){
  const out=Math.sign(b.x-g.x)||1
  if(type==='tip'){
    b.vx*=.25
    b.vy=-(2.6+speed*.07)
    b.vz=4.3+speed*.06
  }else if(type==='fingertip'){
    b.vx=Math.sign(b.x||out)*(4.2+speed*.12)
    b.vy=-(2.8+speed*.09)
    b.vz=Math.max(.6,b.vz*.4)
  }else if(type==='punch'){
    b.vx=b.vx*.2+out*2.6
    b.vy=12+speed*.2
    b.vz=5.2
  }else if(type==='foot'){
    b.vx=out*(4.8+speed*.08)
    b.vy=Math.min(15,8+speed*.25)
    b.vz=1.3
  }else{
    b.y=g.y+.29
    b.vx=b.vx*.19+(b.x<g.x?-1:1)*(1.6+Math.abs(g.dive)*2)
    b.vy=Math.max(7,Math.min(17,speed*.53))
    b.vz=Math.max(2,Math.min(5,speed*.14))
  }
  b.spin=(b.spin||0)*-.4
}

export function updateCatch(g,b,dt){
  const s=g.save
  s.age=Math.min(.65,s.age+dt)
  // Complete the landing without standing up or letting go at the end.
  g.scoop=s.scoop*(1-ease((s.age-.16)/.49))
  g.leap=(g.leap||0)*(1-ease(s.age/.4))
  g.landing=mix(s.landing,Math.abs(g.dive||0),ease(s.age/.51))
  const [x,z]=frame(g)(0,.3)
  const tuck=ease(s.age/.39)
  s.x=b.x=mix(s.impact.x,x,tuck)
  s.z=b.z=mix(s.impact.z,Math.max(.29,z),tuck)
  b.y=mix(s.impact.y,g.y+.13,ease(s.age/.2))
  return s.age>=.65
}
