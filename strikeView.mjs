import {noticed50} from './choice47.mjs'
import {seen53,line53to,HOME53} from './guard53.mjs'
const tau=2*Math.PI
function disc(c,x,y,r,color){
  c.fillStyle=color
  c.beginPath()
  c.arc(x,y,r,0,tau)
  c.fill()
}
export function arrow(c,origin,dx,dy,power){
  const length=Math.hypot(dx,dy)
  if(length<8)return
  const size=38+power*Math.min(innerHeight*.25,158)
  const color=power>.94?'#ffcd58':'#99ffbd'
  c.save()
  c.translate(...origin)
  c.rotate(Math.atan2(dx,-dy))
  c.shadowBlur=6
  c.shadowColor='#002536'
  c.beginPath()
  for(const [x,y] of [[-4,-10],[-8,-size+24],[-17,-size+24],[0,-size],[17,-size+24],[8,-size+24],[4,-10]]) c.lineTo(x,y)
  c.closePath()
  c.fillStyle=color
  c.fill()
  c.lineWidth=2
  c.strokeStyle='#083532'
  c.stroke()
  c.setLineDash([4,6])
  c.strokeStyle='#fff9'
  c.beginPath()
  c.moveTo(0,14)
  c.lineTo(0,Math.min(length,175))
  c.stroke()
  c.restore()
}

// v53: the way of a rival's shot, as soon as a defender reads it off his body.
export function read53(c,s,project){
  const g=s.guard53,seen=seen53(s)
  if(!g?.shot||!seen||g.gone)return
  const b=g.from,[x,y]=project(b.x,b.y),side=Math.sign(line53to(s)-s.hero.x)
  c.save()
  c.globalAlpha=seen
  c.setLineDash([7,6])
  c.lineWidth=3
  c.strokeStyle='#ff6238'
  c.beginPath()
  c.moveTo(x,y)
  c.lineTo(...project(b.x+(g.shot.x-b.x)*1,HOME53))
  c.stroke()
  if(!s.target){
    const [hx,hy]=project(s.hero.x,s.hero.y)
    c.setLineDash([])
    c.fillStyle='#ff6238'
    for(let k=0;k<3;k++){
      const at=hx+side*(30+k*13)
      c.beginPath();c.moveTo(at,hy-17);c.lineTo(at+side*10,hy-9);c.lineTo(at,hy-1);c.closePath();c.fill()
    }
  }
  c.restore()
}
const lime33='#dcff41'
function tag33(c,text,x,y,color,ink,size=14){
  c.save()
  c.font=size+'px B, system-ui'
  c.textAlign='center'
  c.textBaseline='middle'
  const wide=c.measureText(text).width+size*1.1,high=size*1.35,k=high*.16
  x=Math.max(wide/2+6,Math.min(innerWidth-wide/2-6,x))
  c.beginPath()
  c.moveTo(x-wide/2+k,y-high/2)
  c.lineTo(x+wide/2+k,y-high/2)
  c.lineTo(x+wide/2-k,y+high/2)
  c.lineTo(x-wide/2-k,y+high/2)
  c.closePath()
  c.fillStyle=color
  c.fill()
  c.fillStyle=ink
  c.fillText(text,x,y+size*.05)
  c.restore()
}
// v33: where partners go once the ball is played to them.
export function runs33(c,s,project,time=0){
  for(const p of s.mates){
    if(!p.run33||!(s.captain31||noticed50(s,p)))continue
    const steps=9,at=k=>project(p.x+(p.run33.x-p.x)*k,p.y+(p.run33.y-p.y)*k)
    c.save()
    for(let i=2;i<steps;i++){
      const [x,y]=at(i/steps),[u,v]=at((i+1)/steps),a=Math.atan2(v-y,u-x)
      const wave=.5+.5*Math.sin(i*.9-time*6)
      c.save()
      c.translate(x,y)
      c.rotate(a)
      c.globalAlpha=(.4+.6*wave)*(p.calls33?1:.7)
      c.lineWidth=5
      c.strokeStyle='#04182ecc'
      c.lineJoin='miter'
      for(let k=0;k<2;k++){
        c.beginPath()
        c.moveTo(-4,-5)
        c.lineTo(2,0)
        c.lineTo(-4,5)
        c.stroke()
        c.lineWidth=2.6
        c.strokeStyle=lime33
      }
      c.restore()
    }
    c.restore()
  }
}
// The spot where the ball comes down when it is lofted with this pull. It turns
// lime when a partner gets there first and amber when a rival is just as close.
// v52: a lofted ball that would come down behind the goal line has no landing spot. The
// ring stops on the line and says so, instead of hanging in the sky by the scoreboard.
export function target33(c,s,{x,y,metres,partner,contested},project){
  const b=s.ball,over=y<0&&b.y>0
  if(over){x=b.x+(x-b.x)*b.y/(b.y-y);y=0;partner=null}
  const [px,py]=project(x,y),[qx]=project(x+1.5,y),[,qy]=project(x,y-1.5)
  const rx=Math.max(9,Math.abs(qx-px)),ry=Math.max(4,Math.abs(qy-py)),color=contested?'#ffb545':partner?lime33:'#ffffff'
  c.save()
  c.beginPath()
  c.ellipse(px,py,rx,ry,0,0,tau)
  c.fillStyle=partner?color+'38':'#ffffff1f'
  c.fill()
  for(const [width,stroke] of [[5,'#04182eb0'],[2.4,color]]){
    c.lineWidth=width
    c.strokeStyle=stroke
    c.beginPath()
    c.ellipse(px,py,rx,ry,0,0,tau)
    c.stroke()
  }
  c.restore()
  tag33(c,over?'GÓRĄ ZA LINIĘ':'GÓRĄ '+Math.round(metres)+' m',px,py-ry-13,partner?color:over?'#ff7a4d':'#071a33e6',partner||over?'#071a33':'#ffffff',13)
}

// Twelve pentagonal panels on a rotating sphere. Sample seams along great circles.
const vertices=[[0,0,1],[0,0,-1]]
for(let i=0;i<10;i++){
  const a=i*tau/10
  vertices.push([2*Math.cos(a)/Math.sqrt(5),2*Math.sin(a)/Math.sqrt(5),(i%2?1:-1)/Math.sqrt(5)])
}
function unit(p){const d=Math.hypot(...p);return p.map(n=>n/d)}
const panels=vertices.map(v=>{
  const adjacent=vertices.filter(w=>Math.abs(v.reduce((a,n,i)=>a+n*w[i],0)-1/Math.sqrt(5))<.001)
  const a=Math.atan2(v[1],v[0])
  const order=w=>Math.atan2(-w[0]*Math.sin(a)+w[1]*Math.cos(a),
    (w[0]*Math.cos(a)+w[1]*Math.sin(a))*v[2]-w[2]*Math.hypot(v[0],v[1]))
  return adjacent.sort((p,q)=>order(p)-order(q)).map(w=>[unit(v.map((n,i)=>2*n+w[i])),unit(w.map((n,i)=>2*n+v[i]))])
})
function football(c,{x,y,r,turn,roll=0},winter){
  c.save()
  c.translate(x,y)
  c.scale(r,r)
  c.shadowBlur=8
  c.shadowColor='#0009'
  c.shadowOffsetY=2
  disc(c,0,0,1,winter?'#ff8c17':'#fcfff9')
  c.shadowBlur=c.shadowOffsetY=0
  c.clip()
  c.rotate(.31+roll)
  const rotate=([a,b,d])=>[a*Math.cos(turn)+d*Math.sin(turn),b,d*Math.cos(turn)-a*Math.sin(turn)]
  c.lineWidth=.014
  c.strokeStyle='#89979c'
  for(const panel of panels){
    const pts=panel.map(pair=>rotate(pair[0]))
    for(const [v,w] of panel){
      const p=rotate(v),q=rotate(w)
      if(p[2]<0||q[2]<0)continue
      c.beginPath()
      c.moveTo(p[0],p[1])
      c.lineTo(q[0],q[1])
      c.stroke()
    }
    if(pts.every(p=>p[2]<0)) continue
    c.fillStyle='#112437'
    c.beginPath()
    for(const [a,b,d] of pts){
      const scale=d<0?1/Math.hypot(a,b):1
      c.lineTo(a*scale,b*scale)
    }
    c.closePath()
    c.fill()
    c.stroke()
  }
  c.rotate(-.31-roll)
  const shade=c.createRadialGradient(-.36,-.39,.02,-.16,-.16,1.17)
  ;['#ffffff66','#ffffff00','#12365728','#00142ba6'].forEach((col,i)=>shade.addColorStop([0,.42,.71,1][i],col))
  disc(c,0,0,1,shade)
  c.restore()
}

let grass
function pitch(w,h,venue='stadium'){
  if(grass?.width===w&&grass.height===h&&grass.venue===venue)return grass
  grass=document.createElement('canvas')
  grass.width=w
  grass.venue=venue
  grass.height=h
  const c=grass.getContext('2d')
  const base=c.createLinearGradient(0,0,0,h)
  base.addColorStop(0,'#072e2c')
  base.addColorStop(.38,'#258154')
  base.addColorStop(.72,'#3b9753')
  base.addColorStop(1,'#155139')
  c.fillStyle=base
  c.fillRect(0,0,w,h)
  for(let i=-6;i<7;i+=2){
    c.fillStyle='#06341a1c'
    c.beginPath()
    c.moveTo(w*(.48+i*.13),0)
    c.lineTo(w*(.61+i*.13),0)
    c.lineTo(w*(.04+i*.33),h)
    c.lineTo(w*(-.29+i*.33),h)
    c.fill()
  }
  // Draw the turf once per viewport. The camera looks down at a shallow angle.
  let seed=94271
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(const color of ['#001c1942','#cbef852b','#b0e99329','#12361a40']){
    c.strokeStyle=color
    c.lineWidth=1.15
    c.beginPath()
    const n=Math.min(30000,w*h/19)
    for(let i=0;i<n;i++){
      const x=w*rand(),y=h*rand(),size=(.18+y/h)*(.8+5*rand())
      c.moveTo(x,y)
      c.lineTo(x+size*(rand()-.6),y-size)
    }
    c.stroke()
  }
  // The tiered stands give a fixed horizon while the ball rises and falls.
  const skyline=h*.395
  const sky=c.createLinearGradient(0,0,0,skyline)
  const open=venue==='village'||venue==='training'
  sky.addColorStop(0,open?'#2f6f9c':'#06162f')
  sky.addColorStop(.55,open?'#6fa6c4':'#1b5477')
  sky.addColorStop(1,open?'#dfe0c8':'#82cbd1')
  c.fillStyle=sky
  c.fillRect(0,0,w,skyline)
  if(open){
    // A village ground has trees, a fence and a few neighbours, not a stand.
    for(const [colour,rise,size] of [['#4c6a63',.075,.036],['#2d4a41',.04,.03]]){
      c.fillStyle=colour
      c.fillRect(0,skyline-h*rise*.72,w,h*rise)
      for(let x=-20;x<w+30;x+=w*.045){
        c.beginPath()
        c.arc(x+rand()*w*.03,skyline-h*rise*(.62+rand()*.5),h*size*(.55+rand()*.6),0,Math.PI*2)
        c.fill()
      }
    }
    for(let i=0;i<w/(venue==='village'?13:26);i++){
      const x=rand()*w,y=skyline-h*.021,s=h*.0042
      c.fillStyle=['#282f49','#fe833d','#e3e5e5','#2a69a6'][Math.floor(rand()*4)]
      c.fillRect(x,y,s*1.9,s*4.4)
      c.fillStyle='#f0b083';c.beginPath();c.arc(x+s*.95,y-s*1.1,s*1.15,0,Math.PI*2);c.fill()
    }
    c.fillStyle='#e8efe9'
    for(let x=0;x<w;x+=w/9)c.fillRect(x,skyline-h*.026,2,h*.026)
    c.fillRect(0,skyline-h*.018,w,1.6)
  }else for(let tier=venue==='town'?1:0;tier<2;tier++){
    const y=skyline-h*(.125-.061*tier)
    c.fillStyle='#132742'
    c.fillRect(0,y,w,h*.065)
    for(let i=0;i<w*h/74;i++){
      c.fillStyle=['#a47757','#59949d','#aca697','#376585','#293c55'][Math.floor(rand()*5)]
      c.fillRect(rand()*w,y+rand()*.051*h,2,2.7)
    }
    c.fillStyle='#8fd5d7'
    c.fillRect(0,y-1,w,1.3)
  }
  c.fillStyle='#102442'
  c.fillRect(0,skyline-h*.015,w,h*.023)
  c.fillStyle='#80e5bd'
  for(let i=0;i<w;i+=16)c.fillRect(i,skyline,12,2)
  const shade=c.createRadialGradient(w/2,h*.46,0,w/2,h*.46,Math.hypot(w,h)*.54)
  shade.addColorStop(.27,'#06262200')
  shade.addColorStop(1,'#001d20b0')
  c.fillStyle=shade
  c.fillRect(0,0,w,h)
  return grass
}

// Screen-space effects on the contact screen: turf bursts at every bounce,
// ripples where a tap missed, and a burst when the foot meets the ball.
function effects(c,contact,ball,dt){
  const fx=contact.fx??={parts:[],seen:0}
  const path=contact.path
  const progress=path.stationary?0:Math.min(1,contact.time/path.duration)
  while(path.bounces&&fx.seen<path.bounces.length&&path.bounces[fx.seen].at<=progress){
    const {power}=path.bounces[fx.seen++]
    fx.parts.push({type:'ring',x:ball.x,y:ball.ground,r:ball.r*(.9+power),age:0,life:.45})
    for(let i=0;i<8+10*power;i++){
      const a=-Math.PI*(.1+.8*Math.random())
      const v=ball.r*(2.5+5*power)*(.4+.6*Math.random())
      fx.parts.push({type:'blade',x:ball.x+(Math.random()-.5)*ball.r,y:ball.ground,vx:Math.cos(a)*v,vy:Math.sin(a)*v,
        rot:Math.random()*6,vrot:(Math.random()-.5)*20,len:ball.r*(.12+.1*Math.random()),age:0,life:.5+.3*Math.random(),
        color:path.surface?.sky==='snow'?'#f9ffff':['wet','rain','storm'].includes(path.surface?.sky)?'#bdeaff':['#c3f58a','#82d968','#5bb85e','#e9ffc0'][i%4]})
    }
    fx.parts.push({type:'dust',x:ball.x,y:ball.ground-ball.r*.2,r:ball.r*(.8+power),age:0,life:.55})
  }
  for(const q of fx.parts){
    q.age+=dt
    if(q.type==='blade'){
      q.vy+=ball.r*14*dt
      q.x+=q.vx*dt
      q.y+=q.vy*dt
      q.rot+=q.vrot*dt
    }
  }
  fx.parts=fx.parts.filter(q=>q.age<q.life)
  for(const q of fx.parts){
    const t=q.age/q.life
    c.save()
    if(q.type==='ring'){
      c.globalAlpha=(1-t)*.7
      c.strokeStyle='#efffd8'
      c.lineWidth=Math.max(1.5,q.r*.06*(1-t))
      c.beginPath()
      c.ellipse(q.x,q.y,q.r*(.5+t),q.r*(.13+.25*t),0,0,tau)
      c.stroke()
    }else if(q.type==='blade'){
      c.globalAlpha=1-t*t
      c.strokeStyle=q.color
      c.lineWidth=Math.max(1.5,q.len*.22)
      c.translate(q.x,q.y)
      c.rotate(q.rot)
      c.beginPath()
      c.moveTo(-q.len/2,0)
      c.lineTo(q.len/2,0)
      c.stroke()
    }else if(q.type==='dust'){
      const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*(1+t))
      g.addColorStop(0,'#efffe4')
      g.addColorStop(1,'#efffe400')
      c.globalAlpha=.35*(1-t)
      c.fillStyle=g
      c.beginPath()
      c.ellipse(q.x,q.y,q.r*(1+t),q.r*.55*(1+t),0,0,tau)
      c.fill()
    }
    c.restore()
  }
  for(const tap of contact.taps||[]){
    tap.age+=dt
    if(tap.age>.45)continue
    const t=tap.age/.45
    c.save()
    c.globalAlpha=1-t
    c.strokeStyle='#ffffffcc'
    c.lineWidth=2.5*(1-t)+.5
    c.beginPath()
    c.arc(tap.x,tap.y,10+t*34,0,tau)
    c.stroke()
    c.restore()
  }
}

// The strike itself: a white core, a hot ring and speed streaks.
export function strikeFlash(c,mark,ball){
  const t=Math.min(1,mark.age/.16)
  const r=(ball?.r||40)
  c.save()
  c.globalCompositeOperation='lighter'
  const flare=c.createRadialGradient(mark.x,mark.y,0,mark.x,mark.y,r*1.3)
  flare.addColorStop(0,'#ffffff')
  flare.addColorStop(.3,'#fffa8a')
  flare.addColorStop(1,'#ff990000')
  c.globalAlpha=1-t*.6
  c.fillStyle=flare
  c.fillRect(mark.x-r*1.3,mark.y-r*1.3,r*2.6,r*2.6)
  c.globalCompositeOperation='source-over'
  c.strokeStyle='#64ffaa'
  c.lineWidth=4*(1-t)+1
  c.beginPath()
  c.arc(mark.x,mark.y,r*(.3+1.2*t),0,tau)
  c.stroke()
  c.strokeStyle='#ffffffcc'
  c.lineWidth=2
  for(let i=0;i<10;i++){
    const a=i*tau/10+.3
    const r0=r*(.5+1.1*t),r1=r0+r*.35
    c.beginPath()
    c.moveTo(mark.x+Math.cos(a)*r0,mark.y+Math.sin(a)*r0)
    c.lineTo(mark.x+Math.cos(a)*r1,mark.y+Math.sin(a)*r1)
    c.stroke()
  }
  c.restore()
}

import {sceneLight,turf,precipitation} from './weather.mjs'
import {CHIP33} from './physics.mjs'
// Height on the ball, in radii below its middle, where a pass leaves the grass.
const SPLIT33=(CHIP33-.095)/.91
// v61: thousands of blades of grass are drawn once, before the first kick. Done
// at the kick, they held the picture for a moment.
export function lawn61(c,w,h,venue){
  c.drawImage(pitch(w,h,venue),0,0,1,1,0,0,1,1)
}
export function closeup(c,w,h,ball,aim,remaining,contact,dt=1/60){
  c.save()
  c.drawImage(pitch(w,h,contact?.venue),0,0)
  const surface=contact?.path?.surface
  sceneLight(c,w,h,surface)
  turf(c,w,h,surface,h*.402)
  precipitation(c,w,h,surface,true)
  const {x,y,r,ground}=ball
  const altitude=Math.max(0,(ground-y-r)/r)
  c.save()
  c.translate(x+r*.075,ground-r*.03)
  c.scale(r*(1.12+.08*altitude),r*(.24+.05*altitude))
  const shade=c.createRadialGradient(0,0,0,0,0,1)
  shade.addColorStop(0,'#001908dc')
  shade.addColorStop(1,'#00150800')
  c.globalAlpha=1/(1+altitude*.58)
  disc(c,0,0,1,shade)
  c.restore()
  if(contact)effects(c,contact,ball,dt)
  c.textAlign='center'
  c.font=Math.round(Math.min(37,w*.083,h*.07))+'px B, system-ui'
  c.fillStyle='white'
  c.shadowBlur=7
  c.shadowColor='#002719'
  const title=aim.kind==='header'?'Uderz głową':ball.rebound?'Dobij piłkę':aim.kind==='volley'||contact?.path?.volley?'Uderz z woleja':
    aim.kind==='pass'?'Dotknij piłki · podanie':'Dotknij piłki'
  // White letters disappear on snow: there the words over the grass are dark.
  const onSnow=aim.kind==='header'&&surface?.sky==='snow'
  if(onSnow){c.fillStyle='#081830';c.shadowBlur=0}
  c.fillText(title.toUpperCase(),w/2,h*(aim.kind==='header'?.635:.19))
  c.font='600 '+Math.min(14,w*.036)+'px system-ui'
  c.fillStyle=onSnow?'#081830':'#d9ffe9'
  if(!contact?.path?.stationary)c.fillText('Stukaj, aż trafisz w piłkę',w/2,h*(aim.kind==='header'?.672:.225))
  const width=Math.min(w*.64,320)
  c.fillStyle='#ffffff33'
  if(Number.isFinite(remaining))c.fillRect((w-width)/2,h*.846,width,4)
  c.fillStyle=remaining<.22?'#ffba61':'#95ffcd'
  if(Number.isFinite(remaining))c.fillRect((w-width)/2,h*.846,width*remaining,4)
  c.font='22px B, system-ui'
  c.fillStyle=surface?.sky==='snow'?'#081830':'white'
  c.fillText('MOC  '+Math.round(aim.power*100)+'%',w/2,h*.92)
  football(c,ball,surface?.sky==='snow')
  if(contact?.split33){
    // The pass goes over the rivals when the ball is hit below this line.
    const cut=y+r*SPLIT33,half=r*Math.sqrt(1-SPLIT33*SPLIT33),high=contact.split33==='high'
    c.save()
    c.shadowBlur=0
    c.beginPath()
    c.arc(x,y,r*.985,Math.asin(SPLIT33),Math.PI-Math.asin(SPLIT33))
    c.closePath()
    c.fillStyle='#dcff4138'
    c.fill()
    c.setLineDash([r*.11,r*.07])
    for(const [width,color] of [[5,'#061b35b0'],[2.5,lime33]]){
      c.lineWidth=width
      c.strokeStyle=color
      c.beginPath()
      c.moveTo(x-half,cut)
      c.lineTo(x+half,cut)
      c.stroke()
    }
    c.restore()
    const size=Math.max(13,Math.min(17,r*.2))
    tag33(c,'PO ZIEMI',x,y-r-size*1.1,'#071a33e6','#ffffff',size)
    tag33(c,'GÓRĄ',x,y+r+size*1.15,lime33,'#071a33',high?size*1.25:size)
  }
  // A ball in the air at hip height can be struck first time.
  if(aim.kind!=='header'&&aim.kind!=='pass'&&title!=='Uderz z woleja'&&(ball.air??0)>.55&&!contact?.path?.stationary){
    c.font=Math.round(Math.min(21,w*.055))+'px B, system-ui'
    c.fillStyle='#ffe07a'
    c.shadowBlur=6
    // Over the ball, or under it when the ball is close to the words at the top.
    c.fillText('WOLEJ',x,y-r*1.25<h*.27?y+r*1.42:y-r*1.25)
  }
  c.restore()
}
