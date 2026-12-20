// Ball interaction effects in pitch metres. The game pushes events into
// state.fx; the view turns them into short-lived particles. Nothing here feeds
// back into the simulation.
const tau=2*Math.PI
let seed=99991
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const range=(a,b)=>a+(b-a)*rand()

export function createFx(){return {parts:[],shake:0,frame:null,flash:0}}

function blades(sys,e,n,speed,colors=['#b6f57a','#7fd864','#4fb35a','#e5ffb0']){
  for(let i=0;i<n;i++){
    const a=rand()*tau,v=speed*range(.4,1)
    sys.parts.push({type:'blade',x:e.x+range(-.08,.08),y:e.y+range(-.08,.08),z:.04,
      vx:Math.cos(a)*v*.9,vy:Math.sin(a)*v*.5,vz:range(1.2,2.6)*speed/2.2,
      rot:rand()*tau,vrot:range(-14,14),len:range(.05,.11),life:range(.45,.8),age:0,
      color:colors[i%colors.length]})
  }
}
function sparks(sys,e,n,speed,color='#fffbe0',spread=1){
  for(let i=0;i<n;i++){
    const a=rand()*tau,b=range(-.6,1.2)
    const v=speed*range(.5,1)
    sys.parts.push({type:'spark',x:e.x,y:e.y,z:e.z,vx:Math.cos(a)*v*spread,vy:Math.sin(a)*v*.4*spread,
      vz:Math.sin(b)*v,life:range(.16,.32),age:0,color})
  }
}
const ring=(sys,e,r,life,color,width=.05)=>sys.parts.push({type:'ring',x:e.x,y:e.y,r,life,age:0,color,width})
const dust=(sys,e,size,life,color='#f2ffe6')=>sys.parts.push({type:'dust',x:e.x+range(-.1,.1),y:e.y+range(-.1,.1),
  z:Math.max(.05,e.z*.5),size,life,age:0,color,vz:range(.2,.6)})
const flash=(sys,e,size,life,color)=>sys.parts.push({type:'flash',x:e.x,y:e.y,z:e.z,size,life,age:0,color})
const wave=(sys,e,size,life,color)=>sys.parts.push({type:'wave',x:e.x,y:e.y,z:e.z,size,life,age:0,color})
const star=(sys,e,size,life)=>sys.parts.push({type:'star',x:e.x,y:e.y,z:e.z,size,life,age:0,rot:rand()*tau})

export function spawn(sys,e){
  const p=Math.max(0,Math.min(1,e.power??.5))
  const on=e.z<.3
  switch(e.kind){
    case 'ground':
      if(p<.06)return
      ring(sys,e,.2+.5*p,.38+.2*p,'#e9ffd0')
      blades(sys,e,Math.round(3+9*p),1.2+2.2*p)
      if(p>.35)dust(sys,e,.25+.35*p,.5,'#e8ffd8')
      return
    case 'post':case 'bar':
      sparks(sys,e,14,6+6*p)
      flash(sys,e,.55+.4*p,.2,'#ffffff')
      wave(sys,e,.9,.32,'#ffffffcc')
      sys.frame={age:0,power:.6+.6*p,x:e.x,bar:e.kind==='bar'}
      sys.shake=Math.max(sys.shake,2+4*p)
      return
    case 'net':
      flash(sys,e,.7+.6*p,.35,'#d8fbff')
      sparks(sys,e,8,2.5,'#e6ffff',.7)
      sys.shake=Math.max(sys.shake,1+2*p)
      return
    case 'sideNet':case 'roofNet':
      sys.shake=Math.max(sys.shake,.7+1.6*p)
      flash(sys,e,.4,.25,'#d8fbff')
      return
    case 'goal':
      flash(sys,{...e,y:-.6,z:1.2},2.6,.55,'#bffff0')
      sys.flash=1
      return
    case 'block':
      star(sys,e,.75,.3)
      sparks(sys,e,8,5,'#ffffff')
      ring(sys,{...e},.55,.4,'#ffffff')
      dust(sys,{...e,z:.1},.5,.55)
      sys.shake=Math.max(sys.shake,2.5)
      return
    case 'glove':
      flash(sys,e,.6,.22,'#fffbd0')
      wave(sys,e,.8,.3,'#ffffffdd')
      sparks(sys,e,10,5.5,'#fff8c8')
      sys.shake=Math.max(sys.shake,1.5+2*p)
      return
    case 'catch':
      wave(sys,e,.55,.3,'#ffffffaa')
      dust(sys,e,.3,.4,'#ffffff')
      return
    case 'kick':
      flash(sys,e,e.volley?.55:.3+.2*p,.14,'#ffffff')
      if(e.volley)wave(sys,e,.9,.3,'#ffffffbb')
      if(on){
        blades(sys,e,Math.round(2+6*p),1+2*p)
        if(p>.6)dust(sys,{...e,z:.1},.3,.45)
      }
      return
    case 'trap':
      if(on){ring(sys,e,.4,.35,'#ffffff');blades(sys,e,4,1.2)}
      else wave(sys,e,.4,.25,'#ffffffaa')
      return
    case 'tackle':case 'steal':
      for(let i=0;i<3;i++)dust(sys,{...e,z:.1},.35+.15*i,.6+.1*i,'#e6f5d4')
      blades(sys,e,12,2.4)
      ring(sys,e,.7,.45,'#ffffff')
      sys.shake=Math.max(sys.shake,1.8)
      return
    case 'dribble':
      blades(sys,e,2,1)
      return
    case 'burst':
      ring(sys,e,1.1,.5,'#7dffcf',.08)
      blades(sys,e,8,2.2)
  }
}

export function stepFx(sys,dt){
  for(const q of sys.parts){
    q.age+=dt
    if(q.type==='blade'||q.type==='spark'){
      q.vz-=(q.type==='blade'?6:9.8)*dt
      q.x+=q.vx*dt
      q.y+=q.vy*dt
      q.z+=q.vz*dt
      if(q.type==='blade'){
        q.rot+=q.vrot*dt
        q.vx*=Math.exp(-dt*3)
        q.vy*=Math.exp(-dt*3)
        if(q.z<.01){q.z=.01;q.vz=0;q.vrot*=.5}
      }
    }else if(q.type==='dust')q.z+=q.vz*dt
  }
  sys.parts=sys.parts.filter(q=>q.age<q.life)
  if(sys.parts.length>400)sys.parts.splice(0,sys.parts.length-400)
  sys.shake*=Math.exp(-dt*11)
  sys.flash*=Math.exp(-dt*5)
  if(sys.frame){
    sys.frame.age+=dt
    if(sys.frame.age>.9)sys.frame=null
  }
}

// Vibration of the goal frame after a hit, in pixels.
export function frameWobble(sys){
  const f=sys.frame
  if(!f)return 0
  return Math.sin(f.age*72)*Math.exp(-f.age*6.5)*f.power*3.2
}

// Ground marks sit under players. scale(y) gives pixels per metre at depth y.
export function drawGround(sys,c,project){
  for(const q of sys.parts){
    if(q.type!=='ring')continue
    const t=q.age/q.life
    const r=q.r*(.35+.65*Math.sqrt(t))
    const [x,y]=project(q.x,q.y)
    const [rx]=project(q.x+r,q.y)
    const [,ry]=project(q.x,q.y-r)
    c.save()
    c.globalAlpha=(1-t)*.75
    c.strokeStyle=q.color
    c.lineWidth=Math.max(1,Math.abs(rx-x)*q.width/r*1.6)
    c.beginPath()
    c.ellipse(x,y,Math.max(.5,Math.abs(rx-x)),Math.max(.5,Math.abs(ry-y)),0,0,tau)
    c.stroke()
    c.restore()
  }
}

export function drawAir(sys,c,project){
  c.save()
  for(const q of sys.parts){
    const t=q.age/q.life
    if(q.type==='ring')continue
    const [x,y]=project(q.x,q.y,q.z)
    const [u]=project(q.x+1,q.y,q.z)
    const metre=Math.max(4,Math.abs(u-x))
    if(q.type==='blade'){
      c.globalAlpha=1-t*t
      c.strokeStyle=q.color
      c.lineWidth=Math.max(1,metre*.022)
      const l=q.len*metre
      c.beginPath()
      c.moveTo(x-Math.cos(q.rot)*l/2,y-Math.sin(q.rot)*l/2)
      c.lineTo(x+Math.cos(q.rot)*l/2,y+Math.sin(q.rot)*l/2)
      c.stroke()
    }else if(q.type==='spark'){
      const [a,b]=project(q.x-q.vx*.035,q.y-q.vy*.035,q.z-q.vz*.035)
      c.globalCompositeOperation='lighter'
      c.globalAlpha=1-t
      c.strokeStyle=q.color
      c.lineWidth=Math.max(1,metre*.035)
      c.beginPath()
      c.moveTo(a,b)
      c.lineTo(x,y)
      c.stroke()
      c.globalCompositeOperation='source-over'
    }else if(q.type==='dust'){
      const r=q.size*metre*(.6+.8*t)
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,q.color)
      g.addColorStop(1,'#ffffff00')
      c.globalAlpha=.38*(1-t)
      c.fillStyle=g
      c.beginPath()
      c.ellipse(x,y,r,r*.7,0,0,tau)
      c.fill()
    }else if(q.type==='flash'){
      const r=q.size*metre*(.5+.7*t)
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,q.color)
      g.addColorStop(.35,q.color+'99')
      g.addColorStop(1,'#ffffff00')
      c.globalCompositeOperation='lighter'
      c.globalAlpha=(1-t)*.9
      c.fillStyle=g
      c.fillRect(x-r,y-r,2*r,2*r)
      c.globalCompositeOperation='source-over'
    }else if(q.type==='wave'){
      c.globalAlpha=(1-t)*.85
      c.strokeStyle=q.color
      c.lineWidth=Math.max(1,metre*.05*(1-t))
      c.beginPath()
      c.arc(x,y,q.size*metre*(.2+t),0,tau)
      c.stroke()
    }else if(q.type==='star'){
      const r=q.size*metre*(.4+.8*Math.sqrt(t))
      c.globalAlpha=1-t
      c.fillStyle='#ffffff'
      c.save()
      c.translate(x,y)
      c.rotate(q.rot)
      c.beginPath()
      for(let i=0;i<8;i++){
        const a=i*tau/8,k=i%2?r*.28:r
        c.lineTo(Math.cos(a)*k,Math.sin(a)*k)
      }
      c.closePath()
      c.fill()
      c.restore()
    }
  }
  c.restore()
}
