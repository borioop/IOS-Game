import {pose} from './keeper.mjs'
// Broadcast camera. Pitch coordinates are metres; HUD coordinates are CSS pixels.
const tau = 2 * Math.PI
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
let cached
function gradient(c, y, h, ...colors) {
  const g = c.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function stand(w,h,edge) {
  if(cached?.key === [w,h,edge].join()) return cached
  const layer = document.createElement('canvas')
  layer.key = [w,h,edge].join()
  layer.width = w*2
  layer.height = h*2
  const c = layer.getContext('2d')
  c.scale(2,2)
  let seed = 12
  const random = () => (seed = seed*16807%2147483647)/2147483647
  c.fillStyle = gradient(c,0,edge,'#050d23','#173351','#081625')
  c.fillRect(0,0,w,edge)
  const board = clamp(edge*.155,14,26)
  for(let y=edge-board-7;y>0;y-=5){
    c.fillStyle='#06132075'
    c.fillRect(0,y,w,2)
    for(let x=0;x<w;x+=4){
      if((x+w/5)%156<11) continue
      c.fillStyle = ['#378597','#daebe7','#df6949','#6e9db5','#102342','#305879'][Math.floor(random()*6)]
      c.globalAlpha = random()*.72
      c.fillRect(x+random()*2,y-random()*3,2+random(),4)
    }
    c.globalAlpha=1
  }
  for(const x of [w*.1,w*.9]){
    const halo=c.createRadialGradient(x,52,1,x,52,edge)
    halo.addColorStop(0,'#b3fafa9e')
    halo.addColorStop(1,'#58bdff00')
    c.fillStyle=halo
    c.fillRect(x-edge,0,edge*2,edge)
  }
  c.fillStyle=gradient(c,0,edge,'#040f20','#04152999','#031b2c33')
  c.fillRect(0,0,w,edge)
  c.fillStyle='#061828'
  c.fillRect(0,edge-board,w,board)
  c.textAlign='center'
  c.font='italic 900 '+Math.round(board*.59)+'px sans-serif'
  for(let i=-Math.ceil(w/board/12);i<=Math.ceil(w/board/12);i++){
    const x=w/2+i*board*6
    c.fillStyle=i%2?'#63ffc7':'#eefaff'
    c.fillText('ONE TOUCH',x,edge-board*.29)
    for(let n=0;n<3;n++) c.fillRect(x+board*(2.68+n*.21),edge-board*.69,board*.13,board*.41)
  }
  c.fillStyle='#90ffff52'
  c.fillRect(0,edge-board,w,1)
  c.fillStyle=gradient(c,edge,h-edge,'#16805d','#179461','#117454','#0b624e')
  c.fillRect(0,edge,w,h-edge)
  for(let i=0;i<w*h/18;i++){
    c.fillStyle=i%2?'#ebffbb0e':'#041e2a13'
    c.fillRect(random()*w,edge+random()*(h-edge),1.6,.9)
  }
  cached=layer
  return layer
}

export function render(c,w,h,state,underlay) {
  const {hero,ball:b,players,time=0}=state
  const edge=Math.round(clamp(h*.17,76,176))
  const top=edge+clamp(h*.072,30,78)+Math.min(50,w*.032)
  // Slide the camera's reference plane towards our own goal. All projection
  // calculations use the same local metres, including touch ray inversion.
  const offset=clamp(b.y-25,0,80)
  const deep=clamp((offset-55)/14,0,1)
  const depth=clamp(Math.max(hero.y,b.y)-offset+2,22,32)+deep*11
  const magnify=y=>1/(1-clamp(y-offset,-90,48)*.012)
  const span=Math.max(96,h-top-(h<520?85:132))
  const wide=clamp((-b.x-8)/25,0,1)*clamp(1-offset/8,0,1)
  const duel=state.phase==='run'||(state.phase==='end'&&['dribble','tackle'].includes(state.kind)&&state.playing)
  const duelZoom=Math.min(w/11,h/16)
  const zoom=duel?duelZoom:(1-wide)*clamp(Math.min(w/31,span/14),8,42)+wide*Math.min(w/49,span/14)
  // Pan towards the ball, keeping the near touchline in view on portrait screens.
  const safe=(w*.5-18)/(magnify(b.y)*zoom)
  const pan=-14*wide+(1-wide)*Math.sign(b.x)*Math.max(Math.min(Math.abs(b.x),12)*.15,Math.abs(b.x)-safe)
  function project(x,y,z=0){
    if(duel)return [w/2+x*duelZoom,h*.71+(y-19)*h*.052-z*duelZoom]
    const perspective=magnify(y)
    y-=offset
    return [w/2+(x-pan)*zoom*perspective, top+span*y*perspective*(1/depth-.012)-z*zoom*perspective*.94]
  }
  function path(points,color,width=0){
    c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
    if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
    else {c.fillStyle=color;c.fill()}
  }
  const pitch=(pts,color,width)=>path(pts.map(p=>project(...p)),color,width)
  function oval(x,y,rx,ry,col,width=0){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau)
    if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}
    else{c.fillStyle=col;c.fill()}
  }
  c.save()
  c.lineCap=c.lineJoin='round'
  if(duel){
    c.fillStyle=gradient(c,0,h,'#092f39','#117352','#168768')
    c.fillRect(0,0,w,h)
    for(let i=0;i<10;i+=2){
      c.fillStyle='#fffeee09'
      c.fillRect(0,h*i/10,w,h/10)
    }
    for(const x of [-4.7,4.7])pitch([[x,0],[x,30]],'#c5ffe498',2)
    const field=state.duelPlayers || [hero,state.defenders[0]]
    const mode=state.pair?'2 na 2':field.length===3?'1 na 2':'1 na 1'
    const textX=w>h*1.6?w*.18:w/2, textY=w>h*1.6?h*.46:state.defending&&state.duo?h*.14:h*.17
    const [x,y]=project(hero.x,hero.y)
    c.fillStyle='#f6ffff'
    c.textAlign='center'
    c.font='900 '+Math.min(24,w*.058,h*.05)+'px system-ui'
    c.fillText((state.defending?'ODBIÓR   /   ':'DRYBLING   /   ')+mode,textX,textY)
    if(!state.playing){
      c.font='600 '+Math.min(15,w*.039,h*.035)+'px system-ui'
      c.fillText('Dotknij i przesuń palec w bok',textX,textY+h*.055)
      for(const side of [-1,1]){
        const end=x+side*duelZoom*3
        path([[x+side*duelZoom,y],[end,y]],'#a5ffce',3)
        path([[end-side*10,y-8],[end,y],[end-side*10,y+8]],'#a5ffce',3)
      }
    }
    if(state.duelPass){
      const {from,to}=state.duelPass
      c.setLineDash([5,7])
      path([project(from.x,from.y),project(to.x,to.y)],'#f5ffe7a8',2)
      c.setLineDash([])
    }
    for(const p of [...field].sort((a,b)=>a.y-b.y))athlete(p)
    football()
    c.restore()
    return project
  }
  const miss=state.phase==='out'||state.gone
  const focus=miss?Math.min(.33,state.focus||0):state.focus||0
  if(miss){
    const [,y]=project(b.x,b.y,b.z)
    const lift=clamp(h*.22-y,0,h*.48)
    c.fillStyle='#061425'
    c.fillRect(0,0,w,h)
    c.translate(0,lift)
  }
  if(focus){
    const scale=1+focus*Math.min(1.6,w*.34/(zoom*4.5)-1)
    c.translate(w/2,h*.47*focus+top*(1-focus))
    c.scale(scale,scale)
    c.translate(-w/2,-top)
  }
  const scroll=Math.min(edge,Math.max(0,top-project(0,0)[1]))
  const stadium=stand(w,h,edge)
  if(scroll>0)c.drawImage(stadium,0,scroll*2,w*2,(h-scroll)*2,0,0,w,h)
  else c.drawImage(stadium,0,0,w,h)
  if(miss){
    c.fillStyle=gradient(c,-h*.5,h*.5,'#010616','#061425','#050d23')
    c.fillRect(-w,-h*.5,w*3,h*.5)
  }
  c.lineCap=c.lineJoin='round'
  for(let i=0;i<110;i+=9){
    if(i<offset-30||i>offset+44)continue
    pitch([[-120,i],[120,i],[120,i+4.5],[-120,i+4.5]],'#d5ffbc10')
  }
  c.fillStyle=gradient(c,edge-scroll,top-edge,'#042334aa','#00212b00')
  c.fillRect(0,edge-scroll,w,top-edge)
  const chalk='#eeffefc9',lw=clamp(zoom*.095,1.3,3)
  pitch([[-34,105],[-34,0],[34,0],[34,105],[-34,105]],chalk,lw)
  if(offset>0){
    pitch([[-34,52.5],[34,52.5]],chalk,lw)
    pitch(Array.from({length:97},(_,i)=>[9.15*Math.sin(tau*i/96),52.5+9.15*Math.cos(tau*i/96)]),chalk,lw)
    oval(...project(0,52.5),lw*1.6,lw,chalk)
  }
  if(offset>52){
    const box=[[-3.66,105],[-3.66,105,2.44],[3.66,105,2.44],[3.66,105]]
    for(const [x,y] of [[20.16,16.5],[9.16,5.5]])
      pitch([[-x,105],[-x,105-y],[x,105-y],[x,105]],chalk,lw)
    oval(...project(0,94),lw*1.6,lw,chalk)
    const limit=Math.acos(5.5/9.15)
    pitch(Array.from({length:45},(_,i)=>{
      const a=limit*(i/22-1)
      return [9.15*Math.sin(a),94-9.15*Math.cos(a)]
    }),chalk,lw)
    for(let i=0;i<=30;i++){
      const x=-3.66+.244*i
      pitch([[x,105,2.44],[x,106.7,2.44],[x,106.7]],'#d5ffff80',.8)
    }
    for(let i=0;i<=10;i++)pitch([[-3.66,106.7,.244*i],[3.66,106.7,.244*i]],'#d5ffff80',.8)
    pitch(box,'#153343',lw*2.7)
    pitch(box,'white',lw*1.8)
  }
  for(const [x,y] of [[20.16,16.5],[9.16,5.5]])
    pitch([[-x,0],[-x,y],[x,y],[x,0]],chalk,lw)
  if(state.scenario===6){
    pitch([[-34,0],[-34,0,1.9]],chalk,2)
    pitch([[-34,0,1.9],[-32.65,0,1.57],[-34,0,1.25]],'#ff5148')
    pitch(Array.from({length:17},(_,i)=>[-34+Math.cos(i*Math.PI/32),Math.sin(i*Math.PI/32)]),chalk,lw)
  }
  oval(...project(0,11),lw*1.6,lw,chalk)
  const angle=Math.acos(5.5/9.15)
  pitch(Array.from({length:45},(_,i)=>{
    const a=angle*(i/22-1)
    return [9.15*Math.sin(a),11+9.15*Math.cos(a)]
  }),chalk,lw)
  // Recessed net flexes only near the ball, behind the line.
  function net(x,z){
    const n=b.netImpact
    if(!n)return [x,-1.7,z]
    const d=Math.hypot(n.x-x,n.z-z)
    const t=n.age-d*.052
    const wave=t<0?0:Math.sin(22*t)*Math.exp(-5*t-.84*d)
    const push=(n.depth*Math.exp(-d*d)+n.force*wave)*Math.min(1,(3.66-Math.abs(x))*2)
    return [x,-1.7-push,z]
  }
  pitch([[-3.66,0],[-3.66,-1.7],[3.66,-1.7],[3.66,0]],'#00223788')
  for(let i=0;i<=30;i++){
    const x=-3.66+i*.244
    pitch([...Array.from({length:11},(_,n)=>net(x,n*.244)),[x,0,2.44]],'#dbffff91',.7)
  }
  for(let j=0;j<=10;j++){
    const z=.244*j
    pitch([[-3.66,0,z],...Array.from({length:31},(_,n)=>net(-3.66+n*.244,z)),[3.66,0,z]],'#dbffff91',.7)
  }
  for(let i=1;i<7;i++){
    const y=-1.7*i/7
    pitch([[-3.66,y,2.44],[3.66,y,2.44]],'#dbffff91',.7)
    for(const side of [-3.66,3.66]) pitch([[side,y],[side,y,2.44]],'#dbffff91',.7)
  }
  const frame=[[-3.66,0],[-3.66,0,2.44],[3.66,0,2.44],[3.66,0]]
  pitch(frame,'#174457',lw*2.7)
  pitch(frame,'#fff',lw*1.8)
  underlay?.(project)
  function goalie(p){
    const scale=zoom*magnify(p.y)
    oval(...project(p.x,p.y),scale*(.78+Math.abs(p.dive)),scale*.18,'#00142972')
    for(const {from,to,r,color} of pose(p)){
      const a=project(from[0],p.y,from[1]),d=project(to[0],p.y,to[1])
      const radius=r*scale
      if(from===to)oval(...a,radius,radius*.94,color)
      else path([a,d],color,radius*2)
    }
  }
  function athlete(p){
    if(p.team==='keeper')return goalie(p)
    if(!duel && (p.y<offset-35||p.y>offset+48))return
    const home=p.team==='home', keeper=p.team==='keeper', active=p===hero
    const shirt=keeper?'#ffcd42':home?'#f7ffff':'#ff5749'
    const trim=keeper?'#bd640b':home?'#a0c9d4':'#b42a32'
    const pants=home?'#102743':keeper?'#3a2c39':'#7b2037'
    const skin=['#b16846','#ffbd84','#773f2a','#df935f'][Math.abs(p.number||1)%4]
    const [x,y]=project(p.x,p.y)
    const s=duel?duelZoom*1.22:clamp(zoom*magnify(p.y)*1.31,12,51)
    const speed=Math.hypot(p.vx||0,p.vy||0)
    const moving=(state.aiming&&state.pressing&&p!==hero)||(state.phase==='run'&&state.playing)||(state.phase==='flight'&&!b.inNet)
    const running=moving?clamp(speed/4,0,1):0
    const stride=Math.sin(time*16+(p.number||0))*running
    const dive=p.dive||0
    const kicking=p===state.last && state.phase==='flight' && ['shot','pass','dribble'].includes(state.kind)
    const swing=kicking ? Math.sin(Math.PI*clamp(state.elapsed/.26,0,1)) : 0
    // On steep camera angles, plant the support foot alongside the ball.
    const lean=active && b.z<.6 ? clamp(1-Math.hypot(p.x-b.x,p.y-b.y)/1.4,0,1)*clamp(h/w-.8,0,1)*.86 : 0
    const breath=Math.sin(time*3+(p.number||0))*.017
    c.save()
    c.translate(x,y)
    c.scale(s,s)
    if(active) {
      oval(0,0,.81,.38,'#5fffd02e')
      oval(0,0,.8,.39,'#071f35cc',.18)
      oval(0,0,.8,.39,'#5affc4',.107)
    }
    c.save()
    c.transform(1,-.04,-.61,-.3,0,0)
    oval(0,-.96,.29,.69,'#04233452')
    oval(0,-1.8,.21,.23,'#04233452')
    c.restore()
    oval(.25,.05,.69,.19,'#05203957')
    oval(.04,0,.42,.12,'#001d38a8')
    c.translate(-lean,-(p.jump||0)-Math.abs(stride)*.075)
    c.rotate(dive*1.03-.16*swing+running*clamp((p.vx||0)*.021,-.17,.17))
    const segment=(a,b,color,width)=>path([a,b],color,width)
    const dark='#102036'
    for(const side of [-1,1]){
      const knee=[side*(.21+stride*.11),-.45]
      const follow=side===1?swing:0
      const foot=[side*(.25+stride*.14)+follow*.32,-.05+side*stride*.14-follow*.62]
      segment(knee,foot,dark,.2)
      segment(knee,foot,shirt,.14)
      segment(foot,[foot[0]+side*.12,foot[1]],dark,.15)
      segment([side*.13,-.78],knee,skin,.2)
      segment([side*.13,-.78],[side*.175,-.59],pants,.255)
    }
    const shoulder=-1.24+breath
    for(const side of [-1,1]){
      const elbow=[side*.415,shoulder+(keeper?.07:.265)+side*stride*.2-swing*.27]
      const hand=[side*(keeper?.76:.5),elbow[1]+(keeper?-.2:.19)]
      segment(elbow,hand,skin,.137)
      if(keeper) oval(...hand,.113,.126,'white')
      segment([side*.19,shoulder],elbow,trim,.2)
      segment([side*.19,shoulder],[elbow[0]*.91,elbow[1]-.02],shirt,.165)
    }
    path([[-.31,shoulder],[-.14,shoulder-.1],[.14,shoulder-.1],[.31,shoulder],[.24,-.72],[-.245,-.72]],trim)
    path([[-.31,shoulder],[-.12,shoulder-.1],[.17,shoulder-.1],[.24,shoulder],[.17,-.8],[-.23,-.76]],shirt)
    path([[-.25,shoulder-.025],[-.13,shoulder-.087],[.13,shoulder-.087],[.23,shoulder-.03]],home?'#21d4a0':'#fff',.043)
    c.fillStyle=home||keeper?dark:'#fff'
    c.textAlign='center'
    c.font='900 30px sans-serif'
    c.save()
    c.scale(.01,.01)
    c.fillText(String(p.number??''),0,-89+breath*100)
    c.restore()
    oval(0,shoulder-.25,.214,.241,skin)
    const hair=p.number%5===0?'#87421d':'#1f1923'
    oval(0,shoulder-(home?.29:.39),.225,home?.204:.132,hair)
    oval(-.05,shoulder-.444,.15,.076,hair)
    if(!home) for(const side of [-1,1]) oval(side*.086,shoulder-.207,.023,.023,dark)
    if(active) {
      const t=shoulder-.73+Math.sin(time*4)*.05
      path([[-.27,t-.18],[.27,t-.18],[0,t+.09]],dark)
      path([[-.205,t-.15],[.205,t-.15],[0,t+.044]],'#56ffbe')
    }
    c.restore()
  }

  function football(){
    const [x,y]=project(b.x,b.y,b.z)
    const radius=duel?duelZoom*.29:clamp(zoom*magnify(b.y)*.216,4.1,13)
    c.save()
    c.translate(x,y)
    c.rotate((b.x+b.y)*3)
    const light=c.createRadialGradient(-radius*.34,-radius*.38,radius*.14,0,0,radius)
    light.addColorStop(0,'#fff')
    light.addColorStop(.58,'#fcfff9')
    light.addColorStop(1,'#99aec1')
    oval(0,0,radius,radius,'#091d30',2)
    oval(0,0,radius,radius,light)
    for(let i=0;i<5;i++){
      c.rotate(tau/5)
      oval(0,-radius*.85,radius*.28,radius*.146,'#102038')
    }
    oval(0,0,radius*.34,radius*.34,'#102038')
    c.restore()
  }
  // Taper a luminous wake along actual simulation samples. Width and
  // brightness follow launch power. No prediction is used in this layer.
  if(!state.gone && state.trail?.length>1 && state.power>=.74 &&
      ['shot','header'].includes(state.kind) && ['flight','out'].includes(state.phase) && !b.inNet){
    const points=state.trail.map(q=>project(q.x,q.y,q.z))
    points.push(project(b.x,b.y,b.z))
    const width=clamp(zoom*magnify(b.y)*.45,7,18)*state.power
    const edge=(q,i,side)=>{
      const [x,y]=q,[a,d]=points[i-1]||q,[e,f]=points[i+1]||q
      const factor=side*width*i/(points.length-1)/(Math.hypot(e-a,f-d)||1)
      return [x+(f-d)*factor,y-(e-a)*factor]
    }
    const [tipX,tipY]=points.at(-1)
    c.save()
    c.globalCompositeOperation='lighter'
    const glow=c.createLinearGradient(...points[0],tipX,tipY)
    glow.addColorStop(0,'#ff5a1000')
    glow.addColorStop(.64,'#ff701335')
    glow.addColorStop(1,'#ffcb55ba')
    for(const k of [.95,.45,.17]){
      path([...points.map((q,i)=>edge(q,i,k)),...points.map((q,i)=>edge(q,i,-k)).reverse()],glow)
    }
    const halo=c.createRadialGradient(tipX,tipY,0,tipX,tipY,width*2.35)
    halo.addColorStop(0,'#ffd559ae')
    halo.addColorStop(1,'#ff8b1800')
    oval(tipX,tipY,width*2.35,width*2.35,halo)
    c.restore()
  }
  const [bx,by]=project(b.x,b.y)
  const r=clamp(zoom*.26,5,12)
  if(!state.gone&&!miss)oval(bx,by,r,r*.44,'#00162d7a')
  if(!state.gone&&!miss&&b.z>.5) oval(bx,by,r*1.4,r*.67,'#fff9',1)
  const layers=(state.gone?[...players]:[...players,b]).sort((p,q)=>p.y-q.y)
  // Keep the touch point visible while aiming, including aerial receptions.
  if(state.phase==='aim' && !state.gone)layers.push(...layers.splice(layers.indexOf(b),1))
  for(const p of layers)p===b?football():athlete(p)
  if(state.keeper?.save?.caught && !state.gone){
    const keeper=state.keeper
    for(const part of pose(keeper)){
      if(!part.glove)continue
      const [x,y]=project(part.from[0],keeper.y,part.from[1])
      const radius=part.r*zoom*magnify(keeper.y)
      oval(x,y,radius,radius,'#082742',.75)
      oval(x,y,radius*.92,radius*.92,'white')
    }
  }
  if(b.inNet){
    // Roof mesh and the front frame occlude the ball after it has crossed.
    for(let i=0;i<=30;i++){
      const x=-3.66+i*.244
      pitch([[x,0,2.44],net(x,2.44)],'#e5fffe63',.55)
    }
    for(let i=1;i<=7;i++)pitch([[-3.66,-1.7*i/7,2.44],[3.66,-1.7*i/7,2.44]],'#efffff70',.55)
    pitch(frame,'#fff',lw*1.8)
  }
  c.restore()
  if(state.phase==='end' && state.finish){
    const good=!state.enemyShot
    const title=!good?'GOL RYWALI':state.assist?'ASYSTA!':'GOL!'
    const accent=good?'#69ffca':'#ff967c'
    const size=Math.min(w*.8,h*.74,490)
    c.save()
    c.translate(w*.5,h*.49)
    c.scale(size/400,size/400)
    if(good){
      for(let i=0;i<60;i++){
        c.save()
        const t=(performance.now()*.001)*(.7+i%8*.08)
        c.translate(Math.sin(i*53)*330+Math.cos(t+i)*34,(i*67+t*125)%600-300)
        c.rotate(i+t*2)
        c.fillStyle=['#7bffc7','#ffa746','#fff','#5ef3fd'][i%4]
        c.fillRect(-2,-5,4,10*Math.sin(i+t))
        c.restore()
      }
    }
    path([[-180,-78],[208,-78],[180,78],[-208,78]],accent)
    path([[-191,-82],[202,-82],[169,72],[-224,72]],'#06172df7')
    path([[-191,-82],[-132,-82],[-154,72],[-224,72]],'#0c2838')
    c.textAlign='center'
    c.fillStyle=accent
    c.font='900 16px system-ui'
    c.fillText(state.minute+'′    /    ONE TOUCH',0,-49)
    c.fillStyle='#fff'
    c.font='italic 1000 85px system-ui'
    c.fillText(title,-4,25,345)
    c.fillStyle=accent
    c.font='900 25px system-ui'
    c.fillText(state.score.join('   –   '),0,58)
    c.restore()
  }
  return project
}
