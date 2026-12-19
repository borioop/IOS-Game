import {pose} from './keeper.mjs'
import {ARENA} from './duel.mjs'
import {createFx,spawn,stepFx,drawGround,drawAir,frameWobble} from './fx.mjs'
// Broadcast camera. Pitch coordinates are metres; HUD coordinates are CSS pixels.
const tau = 2 * Math.PI
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
let cached
let effects=createFx(),effectsOwner=null,cam=null,camOwner=null,lastFrame=0
// Where each player looks (radians on the pitch: 0 = towards the far goal,
// away from the camera; PI = towards the camera). View-only, eased per frame.
let faces=new WeakMap()
// How fast each player really moves, measured from his position between
// frames: a body that does not move never shows a running stride.
let motion=new WeakMap()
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

// Pixels per metre on the duel screen, for turning finger motion into metres.
// Vertical scale of the world. Player figures are drawn larger than life for
// readability, so heights (ball, goal, keeper) share the same exaggeration:
// a ball at head height is drawn at the figure's head, not at its chest.
const HEIGHT=1.22
export function duelScale(w,h){return {x:Math.min(w/11,h/16),y:h*.052}}

// Eases camera values. A new highlight (new state object) snaps the camera.
function follow(target,dt){
  if(!cam){cam={...target};return cam}
  for(const key in target){
    const up=key==='focus'&&target[key]>cam[key]
    const rate={focus:up?5:1.9,zoom:3,offset:3.2,depth:3,look:3.6,wide:3}[key]||4
    cam[key]+=(target[key]-cam[key])*(1-Math.exp(-dt*rate))
  }
  return cam
}

export function render(c,w,h,state,overlay) {
  const {hero,ball:b,players,time=0}=state
  const now=performance.now()
  const dt=Math.min(.05,Math.max(0,(now-lastFrame)/1000))
  lastFrame=now
  if(effectsOwner!==state){effects=createFx();effectsOwner=state}
  if(state.fx?.length)for(const e of state.fx.splice(0))spawn(effects,e)
  stepFx(effects,dt)
  if(camOwner!==state){cam=null;camOwner=state}
  const edge=Math.round(clamp(h*.17,76,176))
  const top=edge+clamp(h*.072,30,78)+Math.min(50,w*.032)
  const span=Math.max(96,h-top-(h<520?85:132))
  const duel=state.phase==='run'||(state.phase==='end'&&!!state.duelPlayers&&!state.beat)
  const duelZoom=Math.min(w/11,h/16)

  // Camera targets. Everything below projects through the eased values.
  const shotKind=['shot','header','volley','rebound'].includes(state.kind)||b.inNet
  let focusTarget=0
  if(state.phase==='flight'&&shotKind)focusTarget=clamp((11-b.y)/9,0,1)
  if((state.phase==='catch'||state.phase==='end'&&state.finish)&&cam)focusTarget=cam.focus
  if(state.phase==='out'||state.gone)focusTarget=0
  // Passing stages: a high, flatter broadcast view (weaker perspective) so most
  // of the pitch and both teams fit, with the centre circle reading as a circle.
  const pass=!!state.passOnly
  const tiltTarget=pass?.006:.012
  let offsetTarget=clamp(b.y-25,0,80),depthTarget=clamp(Math.max(hero.y,b.y)-offsetTarget+2,22,32)+clamp((offsetTarget-55)/14,0,1)*11
  const zoomTarget=pass?clamp(w/42,6.5,30):clamp(Math.min(w/31,span/14),8,42)
  if(pass){
    const ratio=.8,ahead=span*.66/(ratio*zoomTarget)
    offsetTarget=clamp(b.y-ahead,0,80)
    const k=ratio*zoomTarget*(1-tiltTarget*(b.y-offsetTarget))/span
    depthTarget=1/(k+tiltTarget)
  }
  // Near a corner flag (either side) the camera widens towards the goal.
  // Signed: negative on the left, positive on the right.
  const wideTarget=pass?0:Math.sign(b.x)*clamp((Math.abs(b.x)-8)/25,0,1)*clamp(1-offsetTarget/8,0,1)
  const {offset,depth,zoom:baseZoom,look,wide,focus,tilt}=follow({
    offset:offsetTarget,depth:depthTarget,zoom:zoomTarget,look:clamp(b.x,-26,26),wide:wideTarget,focus:focusTarget,tilt:tiltTarget},dt)
  const magnify=y=>1/(1-clamp(y-offset,-90,.576/tilt)*tilt)
  const spread=Math.abs(wide)
  const zoom=(1-spread)*baseZoom+spread*Math.min(w/49,span/14)
  const safe=(w*.5-18)/(magnify(b.y)*zoom)
  const pan=14*wide+(1-spread)*Math.sign(look)*Math.max(Math.min(Math.abs(look),12)*.15,Math.abs(look)-safe)
  function project(x,y,z=0){
    if(duel)return [w/2+x*duelZoom,h*.71+(y-19)*h*.052-z*duelZoom]
    const perspective=magnify(y)
    y-=offset
    return [w/2+(x-pan)*zoom*perspective, top+span*y*perspective*(1/depth-tilt)-z*zoom*perspective*HEIGHT]
  }
  const scaleAt=y=>duel?duelZoom:zoom*magnify(y)
  function path(points,color,width=0){
    c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
    if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
    else {c.fillStyle=color;c.fill()}
  }
  const pitch=(pts,color,width)=>path(pts.map(p=>project(...p)),color,width)
  function oval(x,y,rx,ry,col,width=0){
    c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,tau)
    if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}
    else{c.fillStyle=col;c.fill()}
  }

  // Ground marks: shadows and the hero ring always sit under bodies and ball.
  function groundMark(p){
    const [x,y]=project(p.x,p.y)
    const s=p.team==='keeper'?scaleAt(p.y):duel?duelZoom*1.22:clamp(zoom*magnify(p.y)*1.31,12,51)
    if(p.team==='keeper'){
      oval(x,y,s*(.78+Math.abs(p.dive||0)),s*.18,'#00142972')
      return
    }
    c.save()
    c.translate(x,y)
    c.scale(s,s)
    if(p===hero){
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
    c.restore()
  }
  function ballShadow(){
    if(state.gone||b.z>14)return
    const [bx,by]=project(b.x,b.y)
    const r=duel?duelZoom*.3:clamp(zoom*magnify(b.y)*.26,5,12)
    const lift=clamp(b.z/3,0,1)
    oval(bx,by,r*(1+lift*.5),r*.44*(1+lift*.5),'rgba(0,22,45,'+(.48*(1-lift*.6))+')')
    if(b.z>.5&&b.y>0) oval(bx,by,r*1.4,r*.67,'#fff9',1)
  }

  function goalie(p,holding){
    const scale=scaleAt(p.y)
    const parts=pose(p)
    const draw=({from,to,r,color})=>{
      const a=project(from[0],p.y,from[1]),d=project(to[0],p.y,to[1])
      const radius=r*scale
      if(from===to)oval(...a,radius,radius*.94,color)
      else path([a,d],color,radius*2)
    }
    for(const part of parts)if(!part.glove)draw(part)
    // A caught ball sits between the chest and the gloves.
    // Drawn a little smaller so the body and arms stay readable around it.
    if(holding)football(.74)
    for(const part of parts)if(part.glove){
      const [x,y]=project(part.from[0],p.y,part.from[1])
      oval(x,y,part.r*scale,part.r*scale,'#082742',.75)
      draw(part)
    }
  }

  // Measured velocity, eased; a jump between highlights counts as standing.
  function pace(p){
    let m=motion.get(p)
    if(!m){m={x:p.x,y:p.y,vx:0,vy:0};motion.set(p,m);return m}
    if(dt>0){
      const dx=p.x-m.x,dy=p.y-m.y,jump=Math.hypot(dx,dy)>2.5,k=1-Math.exp(-dt*14)
      m.vx+=((jump?0:dx/dt)-m.vx)*k
      m.vy+=((jump?0:dy/dt)-m.vy)*k
      if(Math.hypot(m.vx,m.vy)<.05)m.vx=m.vy=0
    }
    m.x=p.x;m.y=p.y
    return m
  }

  // Players watch the ball. Running fast they look where they go, but a
  // player backing off near the ball keeps his eyes on it.
  function facing(p,m){
    const bx=b.x-p.x,by=b.y-p.y,bd=Math.hypot(bx,by)
    const vx=m.vx,vy=m.vy,speed=Math.hypot(vx,vy)
    let dx=bd>.05?bx/bd:0,dy=bd>.05?by/bd:-1
    if(p===hero&&state.phase==='aim'&&bd<1.2){
      // Over the ball: shape the body towards the aim (or the goal).
      const a=state.aiming&&Number.isFinite(state.aimAngle)?state.aimAngle:Math.atan2(-p.x,p.y)
      dx=Math.sin(a);dy=-Math.cos(a)
    }else if(speed>1.1){
      let w=clamp((speed-1.1)/4,0,1)
      const away=vx*dx+vy*dy<0
      if(away&&bd<26&&speed<5.2)w*=.3
      if(p===hero&&state.phase==='run')w=1
      dx=dx*(1-w)+vx/speed*w
      dy=dy*(1-w)+vy/speed*w
    }
    const target=Math.atan2(dx,-dy)
    let yaw=faces.get(p)
    if(yaw===undefined)yaw=target
    else{
      let d=target-yaw
      d=Math.atan2(Math.sin(d),Math.cos(d))
      yaw+=d*(1-Math.exp(-dt*7))
    }
    faces.set(p,yaw)
    return yaw
  }

  function athlete(p){
    if(p.team==='keeper')return goalie(p,state.keeper.save?.type==='catch'&&!state.gone)
    const home=p.team==='home', gk=!!p.gk
    const active=p===hero
    const shirt=gk?'#5be38c':home?'#f7ffff':'#ff5749'
    const trim=gk?'#1d8a4f':home?'#a0c9d4':'#b42a32'
    const pants=gk?'#173b2c':home?'#102743':'#7b2037'
    const skin=['#b16846','#ffbd84','#773f2a','#df935f'][Math.abs(p.number||1)%4]
    const [x,y]=project(p.x,p.y)
    const s=duel?duelZoom*1.22:clamp(zoom*magnify(p.y)*1.31,12,51)
    const m=pace(p),speed=Math.hypot(m.vx,m.vy)
    // Legs follow the real movement only: standing still means standing.
    const running=clamp((speed-.2)/4,0,1)
    const stride=Math.sin(time*16+(p.number||0))*running
    // One swing per kick, timed from the kick itself: the flight clock
    // restarts on a goal and would replay it.
    const since=time-(state.kickTime??-9)
    const kicking=p===state.kicker && since<.26 && state.phase!=='aim' && ['shot','pass','dribble','volley'].includes(state.kickKind)
    const swing=kicking ? Math.sin(Math.PI*clamp(since/.26,0,1)) : 0
    const volley=kicking&&state.kickKind==='volley'
    const slide=p.slide||0
    const scorer=state.phase==='end'&&state.finish&&!state.enemyShot&&p.team==='home'&&(p===state.last||p===hero)
    const cheer=scorer?1:0
    const hop=cheer*Math.abs(Math.sin(time*8+(p.number||0)))*.16
    // On steep camera angles, plant the support foot alongside the ball.
    const lean=active && b.z<.6 && !duel ? clamp(1-Math.hypot(p.x-b.x,p.y-b.y)/1.4,0,1)*clamp(h/w-.8,0,1)*.86 : 0
    const breath=Math.sin(time*3+(p.number||0))*.017
    c.save()
    c.translate(x,y)
    c.scale(s,s)
    c.translate(-lean,-(p.jump||0)-Math.abs(stride)*.075-hop+slide*.32)
    const side=Math.sign(p.vx||1)
    // Facing: cosine 1 shows the back, -1 the front, the sine turns him side-on.
    const yaw=facing(p,m)
    const fc=Math.cos(yaw),fs=Math.sin(yaw),ac=Math.abs(fc),as=Math.abs(fs)
    // He strikes with the leg on the side he faces, so the swing never
    // crosses behind the standing leg, and leans back away from the strike.
    const striker=fs<-.05?-1:1
    c.rotate(slide*-1.15*side-striker*(volley?.42:.16)*swing+running*clamp(m.vx*.021,-.17,.17))
    const segment=(a,b,color,width)=>path([a,b],color,width)
    const dark='#102036'
    const W=.42+.58*ac
    const near=fs>=0?1:-1
    // A leg that strikes or stretches: the foot goes to its target and the
    // knee bends so thigh and shin keep their length (no rubber legs). Seen
    // from behind or in front, a leg along the view only looks shorter.
    const THIGH=.34,SHIN=.4
    const reach=(hip,target,leg)=>{
      let dx=target[0]-hip[0],dy=target[1]-hip[1],d=Math.hypot(dx,dy)||.001
      const max=(THIGH+SHIN)*.995
      if(d>max){dx*=max/d;dy*=max/d;d=max}
      const k=1+(d/(THIGH+SHIN)-1)*ac
      const a=THIGH*k,along=clamp((a*a-(SHIN*k)**2+d*d)/(2*d),0,a)
      const off=Math.sqrt(Math.max(0,a*a-along*along))
      const ux=dx/d,uy=dy/d
      // The knee leads: forwards (the way he faces) and upwards.
      let px=-uy,py=ux
      if(px*(fs+leg*.2*ac)-py*.35<0){px=-px;py=-py}
      return [[hip[0]+ux*along+px*off,hip[1]+uy*along+py*off],[hip[0]+dx,hip[1]+dy]]
    }
    for(const leg of [-near,near]){
      const st=stride*leg
      const lat=leg*W
      const hip=[.13*lat,-.78]
      // Fore and aft stride shows side-on; at an angle the legs barely cross.
      let knee=[.21*lat+st*(.11*ac+.17*fs*as),-.45]
      let foot=[.25*lat+st*(.14*ac+.32*fs*as),-.05+st*.14*ac-as*Math.max(0,-st)*.12]
      let target=null
      if(leg===striker&&swing)target=volley?[.25*lat+swing*(leg*.55*ac+.7*fs),-.05-.72*swing]
        :[foot[0]+swing*(leg*.2*ac+.6*fs),foot[1]-swing*(.38+.17*fc)]
      if(slide&&leg===side)target=[leg*(.25+.62*slide),-.05-.12*slide]
      if(target)[knee,foot]=reach(hip,target,leg)
      segment(knee,foot,dark,.2)
      segment(knee,foot,gk?'#173b2c':shirt,.14)
      segment(foot,[foot[0]+leg*.12*ac+fs*.17,foot[1]],dark,.15)
      segment(hip,knee,skin,.2)
      // The shorts follow the thigh instead of staying behind it.
      segment(hip,[hip[0]+(knee[0]-hip[0])*.58,hip[1]+(knee[1]-hip[1])*.58],pants,.255)
    }
    const shoulder=-1.24+breath
    const blend=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
    const arm=side=>{
      const sw=side*stride
      // Arms hang out to the sides seen from the front or the back and
      // straight down side-on, so a sleeve never lies across the chest.
      const sx=side*.19*W
      let elbow=[sx+side*.225*ac-sw*.18*fs,shoulder+(gk?.07:.265)+sw*.2*ac]
      let hand=[sx+side*(gk?.57:.31)*ac-sw*.34*fs,elbow[1]+(gk?-.2:.19)]
      if(swing){
        // Balance while striking: arms open a little (wide for a volley).
        const open=Math.max(W,.7),t=Math.min(1,swing*1.5)
        elbow=blend(elbow,volley?[side*.5*open,shoulder+.05]:[elbow[0]+side*.08,elbow[1]-.07],t)
        hand=blend(hand,volley?[side*.8*open,shoulder-.12]:[hand[0]+side*.19,hand[1]-.2],t)
      }
      if(cheer){elbow=[side*.38*W,shoulder-.32];hand=[side*.46*W+Math.sin(time*10)*.04,shoulder-.72]}
      segment(elbow,hand,skin,.137)
      if(gk) oval(...hand,.113,.126,'#e9fff1')
      segment([sx,shoulder],elbow,trim,.2)
      segment([sx,shoulder],[sx+(elbow[0]-sx)*.91,elbow[1]-.02],shirt,.165)
    }
    // Only truly side-on does the near arm hang in front of the shirt.
    // Otherwise both arms sit behind it and show at its edges.
    const profile=as>.85
    arm(-near)
    if(!profile)arm(near)
    path([[-.31*W,shoulder],[-.14*W,shoulder-.1],[.14*W,shoulder-.1],[.31*W,shoulder],[.24*W,-.72],[-.245*W,-.72]],trim)
    path([[-.31*W,shoulder],[-.12*W,shoulder-.1],[.17*W,shoulder-.1],[.24*W,shoulder],[.17*W,-.8],[-.23*W,-.76]],shirt)
    const accent=home?'#21d4a0':'#fff'
    if(fc>.3)path([[-.25*W,shoulder-.025],[-.13*W,shoulder-.087],[.13*W,shoulder-.087],[.23*W,shoulder-.03]],accent,.043)
    else if(fc<-.3)path([[-.12*W,shoulder-.09],[0,shoulder+.05],[.12*W,shoulder-.09]],accent,.04)
    c.fillStyle=home?dark:'#fff'
    c.textAlign='center'
    if(fc>.3||fc<-.35){
      // A big number on the back, a small one on the chest.
      const back=fc>0
      c.save()
      c.scale(.01*W,.01)
      c.font=back?'900 30px sans-serif':'900 15px sans-serif'
      c.fillText(String(p.number??''),back?0:-9,(back?-89:-100)+breath*100)
      c.restore()
    }
    if(profile)arm(near)
    // The head is a ball: hair covers the half turned away from the camera,
    // the face shows on the half turned towards it.
    const turn=fs*.03,hy=shoulder-.25
    const hair=p.number%5===0?'#87421d':'#1f1923'
    oval(turn,hy,.214,.241,skin)
    c.save()
    c.beginPath();c.ellipse(turn,hy,.214,.241,0,0,tau);c.clip()
    const back=clamp((fc+1)/2,0,1)
    // Hug the back edge of the head, so a turned head never shows a strand
    // of hair across the face.
    const hr=.226*back
    if(back>.2)oval(turn-fs*(.226-hr),shoulder-.3,hr,.205,hair)
    oval(turn,shoulder-.405,.24,.115,hair)
    c.restore()
    oval(turn-.05-fs*.05,shoulder-.444,.15,.076,hair)
    // Eyes sit either side of where he looks; only those facing the camera show.
    for(const eye of [-.42,.42]){
      const a=yaw+eye
      if(Math.cos(a)<-.05)oval(turn+.2*Math.sin(a),shoulder-.207,.024,.026,dark)
    }
    // The marker would cover a ball held above the head for a header.
    if(active && !cheer && !(state.phase==='aim'&&b.z>1)) {
      const t=shoulder-.73+Math.sin(time*4)*.05
      path([[-.27,t-.18],[.27,t-.18],[0,t+.09]],dark)
      path([[-.205,t-.15],[.205,t-.15],[0,t+.044]],'#56ffbe')
    }
    c.restore()
  }

  function football(size=1){
    if(state.gone)return
    const [x,y]=project(b.x,b.y,b.z)
    const radius=(duel?duelZoom*.29:clamp(zoom*magnify(b.y)*.216,4.1,13))*size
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
  function trail(){
    if(state.gone || !(state.trail?.length>1) || state.power<.74 ||
      !['shot','header','volley'].includes(state.kind) || !['flight','out'].includes(state.phase) || b.inNet)return
    const points=state.trail.map(q=>project(q.x,q.y,q.z))
    points.push(project(b.x,b.y,b.z))
    const width=clamp(zoom*magnify(b.y)*.45,7,18)*state.power
    const side=(q,i,k)=>{
      const [x,y]=q,[a,d]=points[i-1]||q,[e,f]=points[i+1]||q
      const factor=k*width*i/(points.length-1)/(Math.hypot(e-a,f-d)||1)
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
      path([...points.map((q,i)=>side(q,i,k)),...points.map((q,i)=>side(q,i,-k)).reverse()],glow)
    }
    const halo=c.createRadialGradient(tipX,tipY,0,tipX,tipY,width*2.35)
    halo.addColorStop(0,'#ffd559ae')
    halo.addColorStop(1,'#ff8b1800')
    oval(tipX,tipY,width*2.35,width*2.35,halo)
    c.restore()
  }

  c.save()
  c.lineCap=c.lineJoin='round'
  if(effects.shake>.05){
    c.translate(Math.sin(now*.09)*effects.shake,Math.cos(now*.11)*effects.shake*.6)
  }
  if(duel){
    drawDuel()
    c.restore()
    return project
  }
  if(focus>.001){
    const scale=1+focus*Math.min(1.6,w*.34/(zoom*4.5)-1)
    c.translate(w/2,h*.47*focus+top*(1-focus))
    c.scale(scale,scale)
    c.translate(-w/2,-top)
  }
  const scroll=Math.min(edge,Math.max(0,top-project(0,0)[1]))
  const stadium=stand(w,h,edge)
  if(scroll>0)c.drawImage(stadium,0,scroll*2,w*2,(h-scroll)*2,0,0,w,h)
  else c.drawImage(stadium,0,0,w,h)
  c.fillStyle='#0b624e'
  c.fillRect(-w,h,w*3,h)
  c.lineCap=c.lineJoin='round'
  for(let i=0;i<110;i+=9){
    if(i<offset-40||i>offset+60)continue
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
  if(offset>40){
    for(const [x,y] of [[20.16,16.5],[9.16,5.5]])
      pitch([[-x,105],[-x,105-y],[x,105-y],[x,105]],chalk,lw)
    oval(...project(0,94),lw*1.6,lw,chalk)
    const limit=Math.acos(5.5/9.15)
    pitch(Array.from({length:45},(_,i)=>{
      const a=limit*(i/22-1)
      return [9.15*Math.sin(a),94-9.15*Math.cos(a)]
    }),chalk,lw)
  }
  for(const [x,y] of [[20.16,16.5],[9.16,5.5]])
    pitch([[-x,0],[-x,y],[x,y],[x,0]],chalk,lw)
  oval(...project(0,11),lw*1.6,lw,chalk)
  const angle=Math.acos(5.5/9.15)
  pitch(Array.from({length:45},(_,i)=>{
    const a=angle*(i/22-1)
    return [9.15*Math.sin(a),11+9.15*Math.cos(a)]
  }),chalk,lw)
  for(const side of [-1,1]){
    pitch(Array.from({length:17},(_,i)=>[side*(34-Math.cos(i*Math.PI/32)),Math.sin(i*Math.PI/32)]),chalk,lw)
  }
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
  // Back of the far goal: floor, rear mesh and side nets are behind everything.
  pitch([[-3.66,0],[-3.66,-1.7],[3.66,-1.7],[3.66,0]],'#00223788')
  for(let i=0;i<=30;i++){
    const x=-3.66+i*.244
    pitch([...Array.from({length:11},(_,n)=>net(x,n*.244)),[x,-1.7,2.44]],'#dbffff91',.7)
  }
  for(let j=0;j<=10;j++){
    const z=.244*j
    pitch([[-3.66,0,z],[-3.66,-1.7,z],...Array.from({length:31},(_,n)=>net(-3.66+n*.244,z)),[3.66,-1.7,z],[3.66,0,z]],'#dbffff91',.7)
  }
  for(let i=1;i<7;i++){
    const y=-1.7*i/7
    for(const side of [-3.66,3.66]) pitch([[side,y],[side,y,2.44]],'#dbffff91',.7)
  }
  for(const flag of [-1,1]){
    pitch([[flag*34,0],[flag*34,0,1.9]],chalk,2)
    pitch([[flag*34,0,1.9],[flag*32.65,0,1.57],[flag*34,0,1.25]],'#ff5148')
  }

  // Ground layer.
  const visible=players.filter(p=>p.y>offset-40&&p.y<offset+62)
  for(const p of visible)groundMark(p)
  ballShadow()
  drawGround(effects,c,project)

  // Depth-sorted layer: far (small y) first. The goal frame sits at y=0, the
  // own goal at y=105, so a player in front of a post is never covered by it.
  const holding=state.keeper.save?.type==='catch'&&!state.gone
  const items=visible.map(p=>({y:p.y,draw:()=>athlete(p)}))
  // A high ball is drawn over the players just behind it: seen from above,
  // it is above their heads, never hidden inside a body.
  if(!holding)items.push({y:b.y+(b.y>0&&b.y<.4?.4:0)+(b.z>1.1&&b.y>.5?1.6:0),draw:()=>{trail();football()}})
  items.push({y:0,draw:farFrame})
  if(offset>40)items.push({y:105,draw:ownGoal})
  items.sort((p,q)=>p.y-q.y)
  for(const item of items)item.draw()
  drawAir(effects,c,project)
  overlay?.(project)
  if(effects.flash>.02){
    c.fillStyle='rgba(220,255,245,'+(effects.flash*.22)+')'
    c.fillRect(-w,-h,w*3,h*3)
  }
  c.restore()

  function farFrame(){
    const wobble=frameWobble(effects)
    // Roof mesh sits above a ball resting in the net.
    for(let i=0;i<=30;i++){
      const x=-3.66+i*.244
      pitch([[x,0,2.44],net(x,2.44)],'#e5fffe63',.55)
    }
    for(let i=1;i<=7;i++)pitch([[-3.66,-1.7*i/7,2.44],[3.66,-1.7*i/7,2.44]],'#efffff70',.55)
    c.save()
    c.translate(wobble,0)
    const frame=[[-3.66,0],[-3.66,0,2.44],[3.66,0,2.44],[3.66,0]]
    pitch(frame,'#174457',lw*2.7)
    pitch(frame,'#fff',lw*1.8)
    c.restore()
  }
  function ownGoal(){
    const box=[[-3.66,105],[-3.66,105,2.44],[3.66,105,2.44],[3.66,105]]
    pitch(box,'#153343',lw*2.7)
    pitch(box,'white',lw*1.8)
    for(let i=0;i<=30;i++){
      const x=-3.66+.244*i
      pitch([[x,105,2.44],[x,106.7,2.44],[x,106.7]],'#d5ffff80',.8)
    }
    for(let i=0;i<=10;i++)pitch([[-3.66,106.7,.244*i],[3.66,106.7,.244*i]],'#d5ffff80',.8)
  }

  function drawDuel(){
    c.fillStyle=gradient(c,0,h,'#092f39','#117352','#168768')
    c.fillRect(-20,-20,w+40,h+40)
    for(let i=0;i<10;i+=2){
      c.fillStyle='#fffeee09'
      c.fillRect(0,h*i/10,w,h/10)
    }
    for(const x of [-ARENA.x-.1,ARENA.x+.1])pitch([[x,ARENA.top-2],[x,ARENA.bottom+3]],'#c5ffe498',2)
    const field=state.duelPlayers || [hero,state.defenders[0]]
    const defending=!!state.defending
    // The line to cross (attack) or to protect (defence).
    const lineY=state.line??(defending?20.6:12.2)
    const [lx0,ly]=project(-ARENA.x,lineY),[lx1]=project(ARENA.x,lineY)
    const pulse=.55+.45*Math.sin(time*5)
    c.save()
    c.shadowBlur=12
    c.shadowColor=defending?'#ff7b65':'#6dffc8'
    c.setLineDash([12,9])
    c.lineDashOffset=-time*30
    path([[lx0,ly],[lx1,ly]],defending?'#ffb4a3':'#a8ffda',4)
    c.setLineDash([])
    c.restore()
    c.fillStyle=defending?'#ff8a7444':'#6dffc833'
    c.fillRect(lx0,defending?ly:ly-h*.05,lx1-lx0,h*.05)
    c.globalAlpha=pulse
    c.fillStyle=defending?'#ffd2c7':'#d9fff0'
    c.font='800 '+Math.min(13,w*.034)+'px system-ui'
    c.textAlign='center'
    c.fillText(defending?'NIE PRZEPUŚĆ ZA LINIĘ':'PRZEJDŹ ZA LINIĘ',w/2,defending?ly+h*.033:ly-h*.018)
    c.globalAlpha=1
    const mode=defending?'2 na 1':'1 na 1'
    const textX=w>h*1.6?w*.18:w/2, textY=w>h*1.6?h*.46:h*.12
    c.fillStyle='#f6ffff'
    c.textAlign='center'
    c.font='900 '+Math.min(24,w*.058,h*.05)+'px system-ui'
    c.fillText((defending?'OBRONA   /   ':'DRYBLING   /   ')+mode,textX,textY)
    if(!state.playing&&state.phase==='run'){
      c.font='600 '+Math.min(15,w*.039,h*.035)+'px system-ui'
      c.fillText('Prowadź palcem w dowolną stronę',textX,textY+h*.045)
      const [x,y]=project(hero.x,hero.y)
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const len=duelZoom*1.7
        const ex=x+dx*len,ey=y-duelZoom*.6+dy*len*.8
        path([[x+dx*duelZoom*.75,y-duelZoom*.6+dy*duelZoom*.55],[ex,ey]],'#a5ffce',3)
        path([[ex-dx*8-dy*7,ey-dy*8-dx*7],[ex,ey],[ex-dx*8+dy*7,ey-dy*8+dx*7]],'#a5ffce',3)
      }
    }
    if(state.target&&state.playing&&state.phase==='run'){
      const [tx,ty]=project(state.target.x,state.target.y)
      oval(tx,ty,duelZoom*.32,duelZoom*.14,'#b6ffe066',2)
    }
    if(state.duelPass){
      const {from,to}=state.duelPass
      c.setLineDash([5,7])
      path([project(from.x,from.y),project(to.x,to.y)],'#f5ffe7a8',2)
      c.setLineDash([])
    }
    for(const p of field)groundMark(p)
    ballShadow()
    drawGround(effects,c,project)
    const items=field.map(p=>({y:p.y,draw:()=>athlete(p)}))
    items.push({y:b.y,draw:football})
    items.sort((p,q)=>p.y-q.y)
    for(const item of items)item.draw()
    drawAir(effects,c,project)
  }

  if(state.phase==='end' && state.finish){
    const good=!state.enemyShot
    const title=!good?'GOL RYWALI':state.assist?'ASYSTA!':/woleja/.test(state.finish)?'WOLEJ!':'GOL!'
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
