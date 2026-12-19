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
function football(c,{x,y,r,turn,roll=0}){
  c.save()
  c.translate(x,y)
  c.scale(r,r)
  c.shadowBlur=8
  c.shadowColor='#0009'
  c.shadowOffsetY=2
  disc(c,0,0,1,'#fcfff9')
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
function pitch(w,h){
  if(grass?.width===w&&grass.height===h)return grass
  grass=document.createElement('canvas')
  grass.width=w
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
  sky.addColorStop(0,'#06162f')
  sky.addColorStop(.55,'#1b5477')
  sky.addColorStop(1,'#82cbd1')
  c.fillStyle=sky
  c.fillRect(0,0,w,skyline)
  for(let tier=0;tier<2;tier++){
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

export function closeup(c,w,h,ball,aim,remaining){
  c.save()
  c.drawImage(pitch(w,h),0,0)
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
  c.textAlign='center'
  c.font='800 '+Math.min(26,w*.056,h*.058)+'px system-ui'
  c.fillStyle='white'
  c.shadowBlur=7
  c.shadowColor='#002719'
  c.fillText(aim.kind==='header'?'Uderz głową':ball.rebound?'Dobij piłkę':'Dotknij piłki',w/2,h*(aim.kind==='header'?.635:.19))
  const width=Math.min(w*.64,320)
  c.fillStyle='#ffffff33'
  if(Number.isFinite(remaining))c.fillRect((w-width)/2,h*.846,width,4)
  c.fillStyle=remaining<.22?'#ffba61':'#95ffcd'
  if(Number.isFinite(remaining))c.fillRect((w-width)/2,h*.846,width*remaining,4)
  c.font='bold 14px system-ui'
  c.fillText('MOC  '+Math.round(aim.power*100)+'%',w/2,h*.92)
  football(c,ball)
  c.restore()
}
