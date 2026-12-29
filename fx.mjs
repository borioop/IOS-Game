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
      else if(e.contactKind==='shot'&&p>=.86&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)wave(sys,e,.78*p,.19,'#fff6ced9')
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
    case 'linked33':{
      // v33: a completed pass. Its way lights up from the passer to the partner,
      // rivals it left behind blink, and a badge says what was good about it.
      const full=!!e.badge
      if(e.path?.length>1)sys.parts.push({type:'ribbon33',path:e.path,x:e.x,y:e.y,life:full?1.15:.6,age:0})
      ring(sys,e,1.7,.55,'#dcff41',.09)
      sys.parts.push({type:'ring',x:e.x,y:e.y,r:full?2.7:2.1,life:.95,age:-.14,color:'#ffffff',width:.06})
      flash(sys,{...e,z:.6},.9+.7*p,.4,'#dcff41')
      blades(sys,e,Math.round(8+8*p),2.4)
      sparks(sys,{...e,z:.4},full?14:7,5,'#e9ff8a')
      if(!full)return
      for(const q of e.passed||[]){
        const share=Math.hypot(q.x-e.from.x,q.y-e.from.y)/60
        sys.parts.push({type:'ring',x:q.x,y:q.y,r:1.05,life:.7,age:-share,color:'#ff7a4d',width:.11})
      }
      sys.parts.push({type:'badge33',...e.badge,x:e.x,y:e.y,z:0,life:1.7,age:0})
      return
    }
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
    if(q.type==='ribbon33'){ribbon33(q,c,project,true);continue}
    if(q.type!=='ring'||q.age<0)continue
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

// The way of a completed pass: a band of light that runs along the flight and
// fades from the passer's end. On the ground it leaves a softer print.
function ribbon33(q,c,project,ground){
  const t=q.age/q.life,head=Math.min(1,q.age/(q.life*.42)),tail=Math.max(0,(t-.35)/.65)
  const n=q.path.length-1
  if(ground&&q.path.every(p=>p.z<.6))return
  c.save()
  c.lineCap='butt'
  c.globalCompositeOperation='lighter'
  for(let i=0;i<n;i++){
    const u=(i+.5)/n
    if(u>head||u<tail*.9)continue
    const a=q.path[i],b=q.path[i+1],z=ground?0:1
    const from=project(a.x,a.y,a.z*z),to=project(b.x,b.y,b.z*z),[side]=project(b.x+1,b.y,b.z*z)
    const metre=Math.max(4,Math.abs(side-to[0])),lead=Math.exp(-(((head-u)*7)**2))
    c.globalAlpha=(ground?.16:.3+.5*lead)*(1-t*t)*(.35+.65*u)
    c.strokeStyle='#dcff41'
    c.lineWidth=Math.max(2,metre*(ground?.3:.2+.16*lead))
    c.beginPath()
    c.moveTo(...from)
    c.lineTo(...to)
    c.stroke()
    if(ground)continue
    c.globalAlpha*=.9
    c.strokeStyle='#ffffff'
    c.lineWidth=Math.max(1,metre*.06)
    c.stroke()
  }
  c.restore()
}

// Skewed lime badge in the upper part of the screen: title, then the facts.
const rivals33=n=>n===1?'1 rywal minięty':n%10>1&&n%10<5&&(n%100<10||n%100>20)?n+' rywali miniętych':n+' rywali miniętych'
export function drawBadge33(sys,c,w,h,still=false){
  const q=sys.parts.find(q=>q.type==='badge33')
  if(!q)return
  const ease=t=>1-(1-Math.min(1,Math.max(0,t)))**4
  const on=still?1:ease((q.age-.06)/.28),facts=still?1:ease((q.age-.2)/.3),off=Math.min(1,Math.max(0,(q.age-q.life+.22)/.22))
  const size=Math.max(24,Math.min(40,w*.094)),x=w/2,y=Math.max(104,h*.2)
  const line=[q.metres+' m',q.beaten?rivals33(q.beaten):'',q.streak>1?'seria ×'+q.streak:''].filter(Boolean).join('   ·   ')
  const slab=(cx,cy,wide,high,color)=>{
    const k=high*.24
    c.beginPath()
    c.moveTo(cx-wide/2+k,cy-high/2)
    c.lineTo(cx+wide/2+k,cy-high/2)
    c.lineTo(cx+wide/2-k,cy+high/2)
    c.lineTo(cx-wide/2-k,cy+high/2)
    c.closePath()
    c.fillStyle=color
    c.fill()
  }
  c.save()
  c.globalAlpha=1-off
  c.textAlign='center'
  c.textBaseline='middle'
  c.font=size+'px B, system-ui'
  const wide=Math.min(w-28,c.measureText(q.title).width+size*1.1),high=size*1.24
  c.save()
  c.beginPath()
  c.rect(0,y-high,w,high*3)
  c.clip()
  const from=x-(1-on)*(w*.7)
  slab(from+5,y+5,wide,high,'#04122a99')
  slab(from,y,wide,high,'#dcff41')
  c.fillStyle='#071a33'
  c.fillText(q.title,from,y+size*.05,wide-size*.5)
  c.font=Math.max(14,size*.46)+'px B, system-ui'
  const small=Math.min(w-40,c.measureText(line).width+30),sy=y+high/2+size*.42
  c.globalAlpha=(1-off)*facts
  slab(x+(1-facts)*w*.25,sy,small,size*.78,'#071a33f0')
  c.fillStyle='#ffffff'
  c.fillText(line,x+(1-facts)*w*.25,sy+1,small-14)
  c.restore()
  c.restore()
}

export function drawAir(sys,c,project){
  c.save()
  for(const q of sys.parts){
    const t=q.age/q.life
    if(q.type==='ribbon33'){ribbon33(q,c,project,false);continue}
    if(q.type==='ring'||q.type==='badge33')continue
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

// A ribbon follows the sampled arc. Taper along its length, rather than a
// screen-space axis, so the wake stays attached when the camera swings.
export function wake88(c,state,tip,project,radius,quiet){
 const {power,kind,phase,trail,strike,strikeSpin}=state
 if(!(power>=.74)||state.gone||state.ball.inNet||!(trail?.length>1)||
    !['shot','header','volley'].includes(kind)||!['flight','out'].includes(phase))return
 const points=trail.map(p=>project(p.x,p.y,p.z))
 points.push(tip)
 const n=points.length-1,spin=strike==='curl'?(Math.sign(strikeSpin)||1):0
 const [fire,core]=spin?['#00a4ff','#79fff1']:kind==='volley'?['#ff3158','#ffbb81']:
   strike==='loft'?['#7758ff','#bde3ff']:['#ff630c','#ffe384']
 const force=Math.min(1,(power-.74)/.26),width=radius*(.68+.46*force)
 const [x,y]=tip,span=Math.hypot(x-points[0][0],y-points[0][1])
 if(span<radius*.8)return
 const normals=points.map(([a,b],i)=>{
   const [u,v]=points[Math.max(0,i-1)],[l,h]=points[Math.min(n,i+1)]
   const k=width/(Math.hypot(h-v,l-u)||1)
   return [(h-v)*k,(u-l)*k]
 })
 function edge(i,offset){
   const [a,b]=points[i],[u,v]=normals[i]
   c.lineTo(a+offset*u,b+offset*v)
 }
 function ribbon(size,color,opacity,side=0,start=0,end=n){
   c.beginPath()
   for(const sign of [1,-1])for(let j=start;j<=end;j++){
     const i=sign>0?j:end+start-j,t=i/n
     const w=side?Math.sin(Math.PI*(i-start)/(end-start)):t
     edge(i,side*(1.48-.83*t)+spin*.38*Math.sin(t*Math.PI)+size*w*sign)
   }
   c.globalAlpha=opacity*alpha
   c.fillStyle=color;c.fill()
 }
 const alpha=c.globalAlpha*Math.min(1,span/(radius*4))*(.48+.52*force)
 c.save()
 ribbon(1.05,fire,quiet?.42:.8)
 ribbon(.59,core,.88)
 if(!quiet){
   c.globalCompositeOperation='lighter'
   ribbon(1.52,fire,.23)
   ribbon(.23,'#fffceb',.87)
   const r=width*2.35,g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,core+'ba');g.addColorStop(1,fire+'00')
   c.fillStyle=g;c.globalAlpha=alpha;c.fillRect(x-r,y-r,2*r,2*r)
   if(n>=6&&span>radius*3){
     // No frame counter or RNG. Live and replay share the same simulation clock.
     const t=(state.time-state.kickTime)||0
     for(const s of [-1,1]){
       const f=Math.floor((.5+.5*Math.sin(t*35+s))*n*.22)
       ribbon(.082,core,.77,s,1+f,n-1)
       if(force>.4)ribbon(.067,fire,.94,1.4*s,f,f+3)
     }
   }
 }
 c.restore()
}
