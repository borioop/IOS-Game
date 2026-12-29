import {sceneLight,turf,precipitation} from './weather.mjs'
import {bank} from './sounds.mjs'
import {approved} from './approved.mjs'
import {stadiumMix,recordings,impacts,impactKey} from './stadiumAudio.mjs'
import {pcm34,request34} from './samples34.mjs'
import {POST,BAR,rearPoint,roofPoint} from './physics.mjs'
import {pose} from './keeper.mjs'
import {ARENA} from './duel.mjs'
import {camera31,layout31,lens31} from './frame31.mjs'
import {offsideLine31} from './game.mjs'
import {noticed50,keen50} from './choice47.mjs'
import {createFx,spawn,stepFx,drawGround,drawAir,drawBadge33,frameWobble} from './fx.mjs'
// Broadcast camera. Pitch coordinates are metres; HUD coordinates are CSS pixels.
const tau = 2 * Math.PI
const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
let cached
let liveEffects=createFx(),effectsOwner=null,cam=null,camOwner=null,lastFrame=0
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
// v39: cards in the colours of the hosts, then flares with coloured smoke.
function drawTifo39(c,w,from,to,[base,trim],random){
  for(let y=from;y<to;y+=5)for(let x=w*.16+random()*3;x<w*.84;x+=5){
    if(random()<.07)continue
    c.fillStyle=Math.floor((x+y*1.3)/38)%2?base:trim
    c.globalAlpha=.8+random()*.2
    c.fillRect(x,y,4.4,4.2)
  }
  c.globalAlpha=1
  for(const at of [.07,.2,.8,.93]){
    const x=w*(at+random()*.03),y=to-3,r=Math.max(26,(to-from)*.9)
    for(let i=0;i<5;i++){
      const sx=x+(random()-.4)*r*.8,sy=y-i*r*.24,size=r*(.34+i*.1)
      const smoke=c.createRadialGradient(sx,sy,1,sx,sy,size)
      smoke.addColorStop(0,(i%2?trim:base)+'70');smoke.addColorStop(1,base+'00')
      c.fillStyle=smoke;c.fillRect(sx-size,sy-size,size*2,size*2)
    }
    const fire=c.createRadialGradient(x,y,0,x,y,r*.42)
    fire.addColorStop(0,'#fff3d0');fire.addColorStop(.18,'#ff8a3cd0');fire.addColorStop(1,'#ff4a1c00')
    c.fillStyle=fire;c.fillRect(x-r,y-r,r*2,r*2)
  }
}
function stand(w,h,edge,venue,academy,tifo) {
  // The boards carry our lettering: a layer drawn before the font arrived is drawn again.
  const key=[w,h,edge,venue,academy,tifo,document.fonts?.check?.('13px B')??true].join()
  if(cached?.key===key) return cached
  const layer = document.createElement('canvas')
  layer.key = key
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
      // Rows of empty seats when nobody is let in.
      const bare=tifo==='pusto'
      c.fillStyle = bare?'#2c4f7d':['#378597','#daebe7','#df6949','#6e9db5','#102342','#305879'][Math.floor(random()*6)]
      c.globalAlpha = bare?.34:random()*.72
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
  if(tifo&&tifo!=='pusto'&&(!venue||venue==='stadium'))drawTifo39(c,w,edge*.3,edge-board-6,tifo,random)
  c.fillStyle='#061828'
  c.fillRect(0,edge-board,w,board)
  c.textAlign='center'
  c.font=Math.round(board*.76)+'px B, sans-serif'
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
  if(venue&&venue!=='stadium'){
    const village=venue==='village',training=venue==='training'
    const sky=training?['#44bde7','#ffe597']:village?['#87a8bd','#f2dbc3']:['#443076','#ff805c']
    c.fillStyle=gradient(c,0,edge,...sky)
    c.fillRect(0,0,w,edge)
    for(let i=0;i<80;i++){
      const x=random()*w,y=edge*(.38+random()*.24)
      c.fillStyle=training?'#23535b':village?'#394d37':'#322951'
      if(village||training){
        c.beginPath();c.arc(x,y+15,7+random()*17,0,tau);c.fill()
        c.fillRect(x-3,y+10,6,edge-y)
      }else{
        c.fillRect(x,y,24,edge-y)
        c.fillStyle='#ffba6990'
        for(let j=0;j<4;j++)c.fillRect(x+4,y+j*7+3,4,3)
      }
    }
    const rail=edge*.72
    c.fillStyle=training?'#175749':village?'#607135':'#1f2749'
    c.fillRect(0,rail,w,edge-rail)
    // Nobody is let in: the terraces stay empty, and so do the cards and the flares.
    if(!training&&tifo!=='pusto'){
      const rows=village?1:5
      for(let j=0;j<rows;j++)for(let x=0;x<w;x+=5){
        if(village&&random()<.63)continue
        const y=rail+3-j*5+random()*3
        c.fillStyle=['#282f49','#fe833d','#e3e5e5','#2a69a6'][Math.floor(random()*4)]
        c.fillRect(x,y,4,9);c.fillStyle='#f6b785';c.fillRect(x+.6,y-3,3,3)
      }
      if(tifo)drawTifo39(c,w,village?rail-3:rail-22,rail+9,tifo,random)
    }
    c.fillStyle='#0c2436'
    for(let x=1;x<w;x+=30)c.fillRect(x,rail-12,2,edge-rail+10)
    for(let j=0;j<4;j++)c.fillRect(0,rail-6+j*5,w,1)
    c.fillStyle='#0b1837';c.fillRect(0,edge-16,w,16)
    c.font='13px B, sans-serif'
    for(let x=w/2-330;x<w+90;x+=110){
      c.fillStyle=training?'#dcff40':'#ffb25d'
      c.fillText(training?academy:village?'ONE TOUCH':'ONE TOUCH',x,edge-3)
    }
    if(village){
      c.fillStyle=gradient(c,edge,h,'#638446','#4d7837','#366339')
      c.fillRect(0,edge,w,h)
    }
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

// Reduced motion: badges appear in place instead of sliding in.
const quiet33=globalThis.matchMedia?.('(prefers-reduced-motion:reduce)')
const calm33=()=>!!quiet33?.matches
// When each goal board appeared, for its entrance.
const goalSince361=new WeakMap()

// Save presentation state as well as coordinates, so replay uses the same camera and poses.
export function captureFrame(state){
 const poses=state.players.map(p=>[faces.get(p),motion.get(p)])
 return structuredClone({state,poses,camera:cam,effects:liveEffects,now:lastFrame})
}
export function render(c,w,h,state,overlay,recorded=null) {
  const {hero,ball:b,players,time=0}=state
  const now=recorded?.now??performance.now()
  const dt=recorded?0:Math.min(.05,Math.max(0,(now-lastFrame)/1000))
  if(recorded){
    players.forEach((p,i)=>{
      const [face,speed]=recorded.poses[i]
      if(face!=null)faces.set(p,face)
      if(speed)motion.set(p,speed)
    })
  }else{
    lastFrame=now
    if(effectsOwner!==state){liveEffects=createFx();effectsOwner=state}
    if(state.fx?.length)for(const e of state.fx.splice(0)){spawn(liveEffects,e);impactSound(e,state)}
    stepFx(liveEffects,dt)
    if(camOwner!==state){cam=null;camOwner=state}
  }
  const effects=recorded?.effects??liveEffects
  const {edge,top,span}=layout31(w,h)
  const duel=state.practice===0||state.phase==='run'||(state.phase==='end'&&!!state.duelPlayers&&!state.beat)
  const duelZoom=Math.min(w/11,h/16)

  // Camera targets. Everything below projects through the eased values.
  const shotKind=['shot','header','volley','rebound'].includes(state.kind)||b.inNet
  let focusTarget=0
  if(state.phase==='flight'&&shotKind)focusTarget=clamp((11-b.y)/9,0,1)
  if((state.phase==='catch'||state.phase==='end'&&state.finish)&&cam)focusTarget=cam.focus
  if(state.phase==='out'||state.gone)focusTarget=0
  // A ball on the roof of the net is worth a look before the camera pulls out.
  if(state.roof33&&!state.gone&&(state.phase==='out'||state.phase==='end'))focusTarget=.62
  const {wing,...aim31}=camera31(state,w,h)
  const camera=recorded?.camera??follow({...aim31,focus:focusTarget},dt)
  const {offset,depth,focus,tilt}=camera
  const {magnify,zoom,pan}=lens31(camera,b,w,h,wing)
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

  function wornGrass(){
    if(state.venue!=='village')return
    c.save()
    for(let i=1;i<= (duel?44:760);i++){
      const ax=((i*.618034)%1-.5)*(duel?12:68),ay=duel?6+i*i*.413%20:i*i*.41721%105
      const [x,y]=project(ax,ay)
      if(y<-25||y>h+25||x<-25||x>w+25)continue
      const r=Math.abs(project(ax+.25+i%7*.072,ay)[0]-x)
      for(let k=0;k<14;k++){
        const j=i*47+k*13
        c.fillStyle=k%3?'#ac814044':'#29190840'
        c.fillRect(x+Math.cos(j)*r*(j%11)/11,y+Math.sin(j)*r*.31,Math.max(1,r*.26),Math.max(1,r*.13))
      }
    }
    c.restore()
  }
  // The captain reads the rival line: everything beyond it is offside.
  function offside31(){
    if(!state.captain31&&!(state.vision50>=keen50))return
    const flying=state.phase==='flight'&&state.kickLine31!=null&&state.elapsed<.9
    const line=state.phase==='aim'?offsideLine31(state):flying?state.kickLine31:null
    if(line==null)return
    c.save()
    c.globalAlpha=flying?1-state.elapsed/.9:1
    if(state.captain31){
      pitch([[-34,0],[34,0],[34,line],[-34,line]],'#ff623817')
      const width=clamp(zoom*.13,2,4)
      pitch([[-34,line],[34,line]],'#04122acc',width+2.4)
      pitch([[-34,line],[34,line]],'#ffd84a',width)
    }
    // A player with good Vision spots an offside partner without the line.
    const beyond=state.phase==='aim'?state.mates.filter(p=>p.y<line-.01&&(state.captain31||noticed50(state,p))):[]
    for(const p of beyond){
      const [x,y]=project(p.x,p.y),r=scaleAt(p.y)*1.15
      oval(x,y,r,r*.47,'#ff4d3d',2.4)
    }
    if(!state.captain31)return c.restore()
    // The label takes the edge of the screen with fewer players on it.
    const y=project(0,line)[1]
    const busy=[0,0]
    for(const p of players){
      const [px,py]=project(p.x,p.y)
      if(py>y-26&&py<y+44){if(px<118)busy[0]++;if(px>w-118)busy[1]++}
    }
    const left=busy[0]!==busy[1]?busy[0]<busy[1]:project(b.x,b.y)[0]>w/2
    const text='LINIA SPALONEGO'
    c.font='13px B, system-ui'
    const wide=c.measureText(text).width+14
    const x=left?6:w-wide-6
    c.fillStyle='#ffd84a';c.fillRect(x,y-17,wide,17)
    c.fillStyle='#05132c';c.textAlign='left';c.textBaseline='middle';c.fillText(text,x+7,y-8)
    c.restore()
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
    if(state.phase==='aim'&&!state.shotOnly&&p!==hero&&p.team==='home'&&(!p.gk||state.passOnly)&&noticed50(state,p)){
      oval(0,0,.76,.35,'#081530bb',.19)
      oval(0,0,.76,.35,'#cbff64',.10)
    }
    // Colour-blind mode: our players stand on a ring, the rivals on a square.
    if(state.clear44&&p!==hero){
      if(p.team==='home')oval(0,0,.62,.3,'#ffffffd0',.07)
      else{c.beginPath();c.rect(-.56,-.24,1.12,.48);c.lineWidth=.2;c.strokeStyle='#101a2e';c.stroke();c.lineWidth=.1;c.strokeStyle='#ffb000';c.stroke()}
    }
    if(p===hero){
      oval(0,0,.81,.38,'#5fffd02e')
      oval(0,0,.8,.39,'#071f35cc',.18)
      oval(0,0,.8,.39,'#5affc4',.107)
    }
    c.save()
    // A soft contact shadow avoids displaced coloured silhouettes on wet grass.
    const evening=state.weather?.hour==='Zachód'
    if(state.weather?.hour==='Noc'){
      oval(-.63,.32,.72,.15,'#03132c4d')
      oval(.63,.32,.72,.15,'#03132c4d')
    }
    c.transform(1,-.04,evening?1.14:-.61,evening?-.55:-.3,0,0)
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
    const age=state.elapsed||0
    const reach=b.inNet&&!holding?Math.sin(Math.PI*clamp(age/.48,0,1)):0
    const look=b.inNet?clamp(age/.32,0,1):0
    const parts=pose(p,{reach,look,side:Math.sign(b.x-p.x),lift:clamp(b.z-1,-1,1)})
    const draw=({from,to,r,color})=>{
      const a=project(from[0],p.y,from[1]),d=project(to[0],p.y,to[1])
      const radius=r*scale
      if(from===to)oval(...a,radius,radius*.94,color)
      else path([a,d],color,radius*2)
    }
    for(const part of parts)if(!part.glove)draw(part)
    // A caught ball sits between the chest and the gloves.
    // Drawn a little smaller so the body and arms stay readable around it.
    if(holding)football()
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
    const shirt=gk?'#5be38c':home?state.kit?.home||'#f7ffff':state.kit?.away||'#ff5749'
    const trim=gk?'#1d8a4f':home?state.kit?.homeTrim||'#a0c9d4':state.kit?.awayTrim||'#b42a32'
    const pants=gk?'#173b2c':home?'#102743':'#7b2037'
    const ink48=active?state.appearance?.ink:null,cut48=active&&state.appearance?.cut||0
    // v63: the hero plays in the pair he wears, the others in plain dark ones.
    const shoe=active&&state.appearance?.boots||null
    const skin=(active&&state.appearance?.skin)||['#b16846','#ffbd84','#773f2a','#df935f'][Math.abs(p.number||1)%4]
    const [x,y]=project(p.x,p.y)
    const s=duel?duelZoom*1.22:clamp(zoom*magnify(p.y)*1.31,12,51)
    const m=pace(p),speed=Math.hypot(m.vx,m.vy)
    // Legs follow the real movement only: standing still means standing.
    const running=clamp((speed-.2)/4,0,1)
    if(active&&!recorded&&running>.3)footstep(Math.floor((time*16+(p.number||0))/Math.PI+.5),p.x,running,state.weather)
    const stride=Math.sin(time*16+(p.number||0))*running
    // One swing per kick, timed from the kick itself: the flight clock
    // restarts on a goal and would replay it.
    const since=time-(state.kickTime??-9)
    const duration=({drive:.31,curl:.36,loft:.29})[state.strike]||.26
    const kicking=p===state.kicker && since<duration && state.phase!=='aim' && ['shot','pass','dribble','volley'].includes(state.kickKind)
    const curl=kicking&&state.strike==='curl',drive=kicking&&state.strike==='drive',loft=kicking&&state.strike==='loft'
    const progress=clamp(since/duration,0,1)
    const swing=kicking?Math.sin(Math.PI*(1-(1-progress)**1.65)):0
    const sweep=curl?Math.sin(Math.PI*progress)*Math.sign(state.strikeSpin):0
    const outside=curl&&state.strikeSpin*(state.leftFoot?-1:1)>0
    const weight=kicking?Math.sin(progress*Math.PI)**2:0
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
    const yaw=facing(p,m)+sweep*.52
    const fc=Math.cos(yaw),fs=Math.sin(yaw),ac=Math.abs(fc),as=Math.abs(fs)
    // He strikes with the leg on the side he faces, so the swing never
    // crosses behind the standing leg, and leans back away from the strike.
    const striker=kicking&&active&&ac>.75?(state.leftFoot?-1:1):fs<-.05?-1:1
    c.translate(-striker*weight*(outside?.19:.115),weight*(.08-.15*progress))
    c.rotate(slide*-1.15*side-striker*(volley?.42:loft?.29:drive?-.09:.16)*swing+.19*sweep+running*clamp(m.vx*.021,-.17,.17))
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
    const blend=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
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
      if(leg===striker&&curl)target=[.25*lat+.38*fs*swing+(outside?.46:-.45)*sweep,-.05-(outside?.35:.46)*swing]
      if(leg===striker&&drive)target=[.25*lat+swing*(leg*.15+.75*fs),-.05-.64*swing]
      if(leg===striker&&loft)target=[.25*lat+.36*fs*swing,-.05-.69*swing]
      if(slide&&leg===side)target=[leg*(.25+.62*slide),-.05-.12*slide]
      if(target)[knee,foot]=reach(hip,target,leg)
      segment(knee,foot,dark,.2)
      segment(knee,foot,gk?'#173b2c':shirt,.14)
      segment(foot,[foot[0]+leg*.12*ac+fs*.17,foot[1]],dark,shoe?.18:.15)
      if(shoe)segment(foot,[foot[0]+leg*.12*ac+fs*.17,foot[1]],shoe,.125)
      segment(hip,knee,skin,.2)
      if(ink48?.includes(3)){
        segment(knee,blend(knee,foot,.36),skin,.168)
        // The leg rig uses screen sides. Hide the lateral design while
        // edge-on so it cannot jump to the opposite leg during a turn.
        if(leg*fc>0){
          c.save();c.globalAlpha*=Math.min(1,ac*3)
          segment(blend(knee,foot,.16),blend(knee,foot,.36),'#22344cce',.103)
          c.restore()
        }
      }
      // The shorts follow the thigh instead of staying behind it.
      segment(hip,[hip[0]+(knee[0]-hip[0])*.58,hip[1]+(knee[1]-hip[1])*.58],pants,.255)
    }
    const shoulder=-1.24+breath
    const arm=side=>{
      const sw=side*stride
      // Arms hang out to the sides seen from the front or the back and
      // straight down side-on, so a sleeve never lies across the chest.
      const lateral=side*fc
      const sx=lateral*.19+side*.035*as
      let elbow=[sx+lateral*.225-sw*.18*fs,shoulder+(gk?.07:.265)+sw*.2*ac]
      let hand=[sx+lateral*(gk?.57:.31)-sw*.34*fs,elbow[1]+(gk?-.2:.19)]
      if(swing){
        // Balance while striking: arms open a little (wide for a volley).
        const open=Math.max(W,.7),t=Math.min(1,swing*1.5)
        elbow=blend(elbow,volley?[lateral*.5*open,shoulder+.05]:[elbow[0]+lateral*.08,elbow[1]-.07],t)
        hand=blend(hand,volley?[lateral*.8*open,shoulder-.12]:[hand[0]+lateral*(curl?.43:drive?.32:.19),hand[1]-(curl?.38:.2)],t)
      }
      if(cheer){elbow=[lateral*.38+side*.14*as,shoulder-.32];hand=[lateral*.46+side*.19*as+Math.sin(time*10)*.04,shoulder-.72]}
      segment(elbow,hand,skin,.137)
      // Local elbow-to-wrist coordinates keep cuffs perpendicular to the
      // forearm, including when a player celebrates with hands in the air.
      if(ink48?.includes(side<0?0:1)||active&&state.appearance?.bands){
        const dx=hand[0]-elbow[0],dy=hand[1]-elbow[1],length=Math.hypot(dx,dy)
        c.save();c.translate(...elbow);c.rotate(Math.atan2(dy,dx))
        if(ink48?.includes(side<0?0:1)){
          c.fillStyle='#22344cdd'
          c.fillRect(length*(side<0?.36:0),-.056,length*(side<0?.27:.65),.112)
          if(side>0)path([[length*.34,-.05],[length*.46,0],[length*.34,.05]],skin,.018)
        }
        if(active&&state.appearance?.bands){
          c.fillStyle='#ff8a1f';c.fillRect(length*.68,-.076,.22*length,.152)
        }
        c.restore()
      }
      if(gk) oval(...hand,.113,.126,'#e9fff1')
      segment([sx,shoulder],blend([sx,shoulder],elbow,.76),trim,.2)
      segment([sx,shoulder],blend([sx,shoulder],elbow,.69),shirt,.165)
    }
    // Only truly side-on does the near arm hang in front of the shirt.
    // Otherwise both arms sit behind it and show at its edges.
    const profile=as>.85
    arm(-near)
    if(!profile)arm(near)
    path([[-.31*W,shoulder],[-.14*W,shoulder-.1],[.14*W,shoulder-.1],[.31*W,shoulder],[.24*W,-.72],[-.245*W,-.72]],trim)
    path([[-.31*W,shoulder],[-.12*W,shoulder-.1],[.17*W,shoulder-.1],[.24*W,shoulder],[.17*W,-.8],[-.23*W,-.76]],shirt)
    if(state.kit&&!gk){
      const style=state.kit.styles[home?0:1]
      if(style===0)for(const x of [-.14,.11])path([[x*W,shoulder],[(x+.06)*W,shoulder],[(x+.06)*W,-.81],[x*W,-.81]],trim)
      if(style===1)path([[-.24*W,shoulder+.15],[.21*W,shoulder+.15],[.19*W,shoulder+.28],[-.24*W,shoulder+.28]],trim)
      if(style===2)path([[-.23*W,-.95],[.22*W,shoulder],[.22*W,shoulder+.14],[-.23*W,-.81]],trim)
      if(style===3)path([[0,shoulder-.1],[.21*W,shoulder],[.17*W,-.8],[0,-.8]],trim)
    }
    const accent=state.kit?trim:home?'#21d4a0':'#fff'
    if(fc>.3)path([[-.25*W,shoulder-.025],[-.13*W,shoulder-.087],[.13*W,shoulder-.087],[.23*W,shoulder-.03]],accent,.043)
    else if(fc<-.3)path([[-.12*W,shoulder-.09],[0,shoulder+.05],[.12*W,shoulder-.09]],accent,.04)
    c.fillStyle=parseInt(shirt.slice(1,3),16)*.3+parseInt(shirt.slice(3,5),16)*.6+parseInt(shirt.slice(5),16)*.1>155?dark:'#fff'
    c.textAlign='center'
    if(fc>.3||fc<-.35){
      // A big number on the back, a small one on the chest.
      const back=fc>0
      c.save()
      c.scale(.01*W,.01)
      c.font=back?'900 30px sans-serif':'900 15px sans-serif'
      c.strokeStyle=c.fillStyle==='#ffffff'?'#102036b0':'#ffffffae'
      c.lineWidth=back?3:2
      c.strokeText(String(p.number??''),back?0:-9,(back?-89:-100)+breath*100)
      c.fillText(String(p.number??''),back?0:-9,(back?-89:-100)+breath*100)
      c.restore()
    }
    if(profile)arm(near)
    // All facial features use the same visible hemisphere. At the silhouette
    // the two ends of a feature meet, even as the yaw wraps through ±pi.
    const turn=fs*.03,hy=shoulder-.305
    const hair=(active&&state.appearance?.hair)||(p.number%5===0?'#87421d':'#1f1923')
    const beard=active&&state.appearance?.beard
    const az=Math.atan2(fs,-fc)
    const projectFace=(angle,y)=>turn+.214*Math.sqrt(Math.max(0,1-(y/.241)**2))*Math.sin(clamp(az+angle,-Math.PI/2,Math.PI/2))
    if(cut48===3)oval(turn-fs*.09,hy+.083,.237,.274,hair)
    segment([turn,hy+.165],[0,shoulder-.052],skin,.156)
    if(ink48?.includes(2))path([[-.055,shoulder-.074],[0,shoulder-.042],[.055,shoulder-.074]],'#22344c',.024)
    if(cut48===4)oval(turn-fs*.19,hy-.22+fc*.055,.098,.098,hair)
    oval(turn,hy,.214,.241,skin)
    c.save()
    c.beginPath();c.ellipse(turn,hy,.214,.241,0,0,tau);c.clip()
    if(cut48!==6){
      // Project the temple-to-nape meridian. The near side is always skin.
      c.save()
      if(cut48===1||cut48===5)c.globalAlpha*=.38
      c.translate(turn,hy)
      c.scale(fs<0?-1:1,1)
      c.beginPath()
      c.moveTo(-.23,-.25);c.lineTo(0,-.241)
      c.bezierCurveTo(.118*fc,-.241,.214*fc,-.133,.214*fc,0)
      c.bezierCurveTo(.214*fc,.133,.118*fc,.241,0,.241)
      c.lineTo(-.23,.25);c.fillStyle=hair;c.fill()
      if(cut48!==5)oval(0,-.184,.27,.112,hair)
      c.restore()
    }
    if(beard){
      c.save()
      if(beard===1)c.globalAlpha*=.42
      if(beard===3){
        for(const dir of [-1,1]){
          const a=projectFace(0,.108),b=projectFace(dir*.56,.108)
          if(Math.abs(b-a)>.001)oval((a+b)/2,hy+.108,Math.abs(b-a)/2,.024,hair)
        }
      }else{
        const jaw=[]
        for(let i=-6;i<=6;i++){
          const y=(beard===1?.168:.134)-.063*(i/6)**2
          jaw.push([projectFace(i*.245,y),hy+y])
        }
        const edge=jaw[0][1]-hy
        for(let i=1;i<=10;i++){
          const y=edge+(.241-edge)*i/10
          jaw.push([projectFace(1.47,y),hy+y])
          jaw.unshift([projectFace(-1.47,y),hy+y])
        }
        if(Math.abs(az)<Math.PI/2+1.47)path(jaw,hair)
      }
      c.restore()
    }
    for(const eye of [-.42,.42]){
      const vis=clamp(Math.cos(az+eye)*2.5,0,1)
      if(vis>0)oval(projectFace(eye,.024),hy+.024,.022*vis,.026,dark)
    }
    c.restore()
    if(cut48===2)for(let i=-2;i<3;i++)oval(turn+i*.084,hy-.149-(2-Math.abs(i))*.033,.077,.078,hair)
    else if(cut48===5)for(let i=-1;i<2;i++)oval(turn-fs*i*.09,hy-.232+Math.abs(i)*.03,.055,.091,hair)
    else if(cut48!==6)oval(turn-.032*ac-fs*.038,hy-.202,.159,.074,hair)
    // The marker would cover a ball held above the head for a header.
    if(active && !cheer && !(state.phase==='aim'&&b.z>1)) {
      const t=shoulder-.84+Math.sin(time*4)*.05
      path([[-.27,t-.18],[.27,t-.18],[0,t+.09]],dark)
      path([[-.205,t-.15],[.205,t-.15],[0,t+.044]],'#56ffbe')
    }
    c.restore()
  }

  function football(){
    if(state.gone)return
    let [x,y]=project(b.x,b.y,b.z)
    const scale=zoom*magnify(b.y)
    const radius=duel?duelZoom*.29:clamp(scale*.216,4.1,13)
    // Drawn larger than it is, the ball must still sit on top of the mesh.
    if(!b.inNet&&b.roofTop?.on)y-=Math.max(0,radius-scale*.14)
    c.save()
    if(b.inNet){
      // The visible ball is larger than its physical radius on small screens.
      const side=Math.sign(b.x)||1
      const [edge]=project(...sidePoint(side,b.y,b.z))
      x=side*Math.min(side*x,side*edge-radius-1)
    }
    c.translate(x,y)
    c.rotate(b.turn??(b.x+b.y)*3)
    const light=c.createRadialGradient(-radius*.34,-radius*.38,radius*.14,0,0,radius)
    const winter=state.weather?.sky==='snow'
    light.addColorStop(0,winter?'#fff375':'#fff')
    light.addColorStop(.58,winter?'#ff9023':'#fcfff9')
    light.addColorStop(1,winter?'#d43410':'#99aec1')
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
  if(effects.shake>.05&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches){
    c.translate(Math.sin(now*.09)*effects.shake,Math.cos(now*.11)*effects.shake*.6)
  }
  if(duel){
    drawDuel()
    c.restore()
    precipitation(c,w,h,state.weather,false,now)
    return project
  }
  if(focus>.001){
    const scale=1+focus*clamp(w*.34/(zoom*4.5)-1,0,1.6)
    c.translate(w/2,h*.47*focus+top*(1-focus))
    c.scale(scale,scale)
    c.translate(-w/2,-top)
  }
  const scroll=Math.min(edge,Math.max(0,top-project(0,0)[1]))
  const stadium=stand(w,h,edge,state.venue,state.academy||'AKADEMIA',state.tifo39)
  // Continue the horizon beyond the transformed layer, including camera shake.
  c.drawImage(stadium,0,0,w*2,1,-w,-2*h,3*w,2*h+1)
  c.drawImage(stadium,0,0,1,h*2,-w,0,w,h)
  c.drawImage(stadium,w*2-1,0,1,h*2,w,0,w,h)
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
  sceneLight(c,w,h,state.weather,false,now)
  wornGrass()
  turf(c,w,h,state.weather,edge-scroll,project,false,now)
  // Keep the luminous fascia legible even when the stand is in mist.
  const fascia=state.venue&&state.venue!=='stadium'?16:clamp(edge*.155,14,26)
  if(edge-scroll>=fascia){
    c.globalAlpha=.88
    c.drawImage(stadium,0,(edge-fascia)*2,w*2,fascia*2,0,(edge-fascia-scroll)*h/(h-scroll),w,fascia*h/(h-scroll))
    c.globalAlpha=1
  }
  const chalk=state.weather?.sky==='snow'?'#305870bf':'#eeffefc9',lw=clamp(zoom*.095,1.3,3)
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
  // A ball that has gone behind the goal is seen through the net.
  const behind33=!b.inNet&&!state.gone&&b.y< -1.68&&b.z<2.5&&Math.abs(b.x)<4.4
  if(behind33){ballShadow();football()}
  // Recessed net flexes only near the ball, behind the line.
  const net=(x,z)=>rearPoint(b,x,z)
  // Back of the far goal: floor, rear mesh and side nets are behind everything.
  pitch([[-3.66,0],[-3.66,-1.7],[3.66,-1.7],[3.66,0]],'#00223788')
  for(let i=0;i<=30;i++){
    const x=-3.66+i*.244
    pitch([...Array.from({length:11},(_,n)=>net(x,n*.244))],'#dbffff91',.7)
  }
  for(let j=0;j<=10;j++){
    const z=.244*j
    pitch(Array.from({length:31},(_,n)=>net(-3.66+n*.244,z)),'#dbffff91',.7)
  }
  function sidePoint(side,y,z){
    const n=b.sideImpact
    if(!n||n.side!==side||n.age>.95)return [side*3.66,y,z]
    const d=Math.hypot(n.y-y,n.z-z)
    const t=Math.max(0,n.age-d*.045)
    const anchor=clamp(-y*5,0,1)*clamp((1.7+y)*5,0,1)*clamp((2.44-z)*4,0,1)
    const wave=Math.sin(t*23)*Math.exp(-5*t-1.6*d)
    const push=(.3+.85*n.power)*anchor*wave*(n.inside?1:-1)
    return [side*(3.66+push),y,z]
  }
  function sideMesh(side){
    const active=b.sideImpact?.side===side&&b.sideImpact.age<.45
    const color=active?'#eaffffd0':'#dbffff81'
    for(let i=0;i<=10;i++)pitch(Array.from({length:12},(_,j)=>sidePoint(side,-1.7*j/11,i*.244)),color,.72)
    for(let i=1;i<11;i++)pitch(Array.from({length:11},(_,j)=>sidePoint(side,-1.7*i/11,j*.244)),color,.72)
  }
  for(const side of [-1,1])if(!b.inNet||side!==b.sideImpact?.side)sideMesh(side)
  for(const flag of [-1,1]){
    pitch([[flag*34,0],[flag*34,0,1.9]],chalk,2)
    const breeze=state.weather?.wind||0
    const tip=breeze?Math.sign(breeze)*(.65+.065*Math.abs(breeze)):-flag*1.35
    pitch([[flag*34,0,1.9],[flag*34+tip,0,1.57+Math.sin(now*.009* (1+Math.abs(breeze)*.1))*.13],[flag*34,0,1.25]],'#ff5148')
  }

  // Ground layer.
  const visible=players.filter(p=>p.y>offset-40&&p.y<offset+62)
  offside31()
  for(const p of visible)groundMark(p)
  if(state.weather&&b.z<.35&&!state.gone){
    const wet=['storm','wet','rain'].includes(state.weather.sky)
    const snow=state.weather.sky==='snow'
    if(wet||snow){
      const speed=Math.hypot(b.vx,b.vy)
      const [x,y]=project(b.x,b.y)

      if(speed>3)for(let i=0;i<18;i++){
        const f=(i*.613+now*.004)%1
        const [px,py]=project(b.x-b.vx*f*.06+Math.sin(i)*f*.47,b.y-b.vy*f*.06,f*(1-f)*(i%4)*.36)
        oval(px,py,1.6-f,1.7-f,snow?'#ffffffcc':'#bdeaff99')
      }
    }
  }
  // v33: over the net roof the order is mesh, ball, crossbar, and the shadow
  // lies on the mesh.
  const above33=!b.inNet&&b.y<=.02&&b.y>=-1.7&&b.z>2.3&&Math.abs(b.x)<3.7
  if(!behind33&&!above33)ballShadow()
  drawGround(effects,c,project)

  // Depth-sorted layer: far (small y) first. The goal frame sits at y=0, the
  // own goal at y=105, so a player in front of a post is never covered by it.
  const holding=state.keeper.save?.type==='catch'&&!state.gone
  const items=visible.map(p=>({y:p.y,draw:()=>athlete(p)}))
  // A high ball is drawn over the players just behind it: seen from above,
  // it is above their heads, never hidden inside a body.
  if(!holding&&!behind33)items.push({y:above33?-.001:b.y+(b.y>0&&b.y<.4?.4:0)+(b.z>1.1&&b.y>.5?1.6:0),draw:()=>{trail();football()}})
  items.push({y:b.inNet||!above33?0:-1.75,draw:roof33},{y:0,draw:farFrame})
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
  precipitation(c,w,h,state.weather,false,now)
  drawBadge33(effects,c,w,h,calm33())

  function roof33(){
    if(b.inNet&&b.sideImpact)sideMesh(b.sideImpact.side)
    const top=b.roofTop,live=top&&(top.on||top.age<1.3)
    const pulse=b.roofImpact?.age<.34
    const roofColor=pulse?'#efffffac':live?'#e9fffe8c':'#e5fffe63'
    const moving=b.roofImpact?.age<1||b.netImpact?.age<1.1||live
    const grid=moving&&Array.from({length:31},(_,i)=>Array.from({length:9},(_,j)=>roofPoint(b,-3.66+i*.244,j/8)))
    if(moving){
      for(const strand of grid)pitch(strand,roofColor,.62)
      for(let i=1;i<8;i++)pitch(grid.map(strand=>strand[i]),roofColor,.62)
    }else{
      for(let i=0;i<=30;i++){
        const x=-3.66+i*.244
        pitch([[x,0,2.44],[x,-1.7,2.44]],roofColor,.62)
      }
      for(let i=1;i<8;i++)pitch([[-3.66,-1.7*i/8,2.44],[3.66,-1.7*i/8,2.44]],roofColor,.62)
    }
    if(live)glow33(top,grid)
    if(!above33||state.gone||b.z>6)return
    const r=clamp(zoom*magnify(b.y)*.26,5,12),lift=clamp((b.z-2.55)/2,0,1)
    oval(...project(b.x,b.y,2.44-(top?.on?top.depth*.7:0)),r*(1.1+lift*.5),r*.46*(1+lift*.5),'rgba(0,22,45,'+(.46*(1-lift*.7))+')')
  }
  // The strands under the ball tighten and light up, and the wave of light
  // runs outwards with the wave in the mesh.
  function glow33(top,grid){
    const fade=Math.exp(-2.3*top.age)*(.6+.6*top.force),press=top.on?clamp(top.depth*5,0,1):0
    const lit=([x,y])=>{
      const d=Math.hypot(x-top.x,(y-top.y)*1.15),n=Math.hypot(x-b.x,y-b.y)
      return clamp(fade*Math.exp(-((d-top.age*5.5)**2)*5)+press*Math.exp(-n*n*4)*.8,0,1)
    }
    c.save()
    c.globalCompositeOperation='lighter'
    c.lineCap='butt'
    const strand=(p,q)=>{
      const a=(lit(p)+lit(q))/2
      if(a<.05)return
      c.globalAlpha=a
      pitch([p,q],'#e4ff6b',Math.max(1.3,zoom*.09))
    }
    for(let i=0;i<grid.length;i++)for(let j=0;j<8;j++)strand(grid[i][j],grid[i][j+1])
    for(let i=0;i<grid.length-1;i++)for(let j=1;j<8;j++)strand(grid[i][j],grid[i+1][j])
    c.restore()
  }
  function farFrame(){
    const wobble=frameWobble(effects)
    c.save()
    c.translate(wobble,0)
    const frame=[[-POST,0],[-POST,0,BAR],[POST,0,BAR],[POST,0]]
    pitch(frame,'#174457',zoom*.12+1)
    pitch(frame,'#fff',zoom*.12)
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
    sceneLight(c,w,h,state.weather,false,now)
    wornGrass()
    turf(c,w,h,state.weather,0,project,true,now)
    const field=state.duelPlayers || [hero,state.defenders[0]]
    const defending=!!state.defending
    // The line to cross (attack) or to protect (defence).
    const lineY=state.line??(defending?20.6:12.2)
    const [lx0,ly]=project(-ARENA.x,lineY),[lx1]=project(ARENA.x,lineY)
    const pulse=.55+.45*Math.sin(time*5)
    c.save()
    c.shadowBlur=12
    c.shadowColor=defending?'#ff7b65':'#6dffc8'
    if(state.weather?.sky==='snow')path([[lx0,ly],[lx1,ly]],'#173457',7)
    c.setLineDash([12,9])
    c.lineDashOffset=-time*30
    path([[lx0,ly],[lx1,ly]],defending?'#ffb4a3':'#a8ffda',4)
    c.setLineDash([])
    c.restore()
    c.fillStyle=defending?'#ff8a7444':'#6dffc833'
    c.fillRect(lx0,defending?ly:ly-h*.05,lx1-lx0,h*.05)
    c.globalAlpha=.85+.15*pulse
    c.fillStyle=state.weather?.sky==='snow'?'#102b4d':defending?'#ffd2c7':'#d9fff0'
    c.font='800 '+Math.min(13,w*.034)+'px system-ui'
    c.textAlign='center'
    c.fillText(defending?'NIE PRZEPUŚĆ ZA LINIĘ':'PRZEJDŹ ZA LINIĘ',w/2,defending?ly+h*.033:ly-h*.018)
    c.globalAlpha=1
    if(!state.playing&&state.phase==='run'){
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
    if(state.venue==='training'){
      for(const x of [lx0+9,lx1-9]){
        path([[x-8,ly+4],[x,ly-19],[x+8,ly+4]],'#ff662d')
        c.fillStyle='white';c.fillRect(x-4,ly-6,8,3)
      }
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
    const accent=good?'#dcff40':'#ff6638'
    const size=Math.min(w*.86,h*.74,490)
    // The board slams in from the side, the confetti wears the club colours.
    if(!recorded&&!goalSince361.has(state))goalSince361.set(state,now)
    const age=recorded||calm33()?1:clamp((now-goalSince361.get(state))/360,0,1)
    const slam=1-(1-age)**3,over=Math.sin(Math.PI*age)*.09
    const party=[state.kit?.home||'#7bffc7',state.kit?.homeTrim||'#ffa746','#ffffff','#dcff40']
    c.save()
    c.translate(w*.5-(1-slam)*w*1.1,h*.49)
    c.scale(1+over,1+over)
    c.scale(size/400,size/400)
    if(good){
      for(let i=0;i<60;i++){
        c.save()
        const t=(now*.001)*(.7+i%8*.08)
        c.translate(Math.sin(i*53)*330+Math.cos(t+i)*34,(i*67+t*125)%600-300)
        c.rotate(i+t*2)
        c.fillStyle=party[i%4]
        c.fillRect(-3,-6,6,12*Math.sin(i+t))
        c.restore()
      }
    }
    path([[-180,-78],[208,-78],[180,78],[-208,78]],accent)
    path([[-191,-82],[202,-82],[169,72],[-224,72]],'#06172df7')
    path([[-191,-82],[-132,-82],[-154,72],[-224,72]],'#0c2838')
    c.textAlign='center'
    c.fillStyle=accent
    c.font='22px B, system-ui'
    c.fillText(state.practice!=null?(state.academy||'AKADEMIA'):state.minute+(state.added?'+'+state.added:'')+'′    /    ONE TOUCH',0,-49)
    c.fillStyle='#fff'
    c.font='98px B, system-ui'
    c.fillText(title,-4,30,350)
    c.fillStyle=accent
    c.font='34px B, system-ui'
    c.fillText(state.practice!=null?'TRENING':state.score.join('  –  '),0,63)
    c.restore()
  }
  return project
}

// Fixed offline bank. Allocate decoded PCM only for the current match.
let audio,master
const buffers=new Map(),sequence={},lastHit={}
if(typeof window!=='undefined'){
 document.addEventListener('visibilitychange',()=>{
   if(!audio)return
   if(document.hidden)audio.suspend().catch(()=>{})
   else if(!window.otCareer?.muted)audio.resume().catch(()=>{})
 })
 const wake=()=>{
  if(window.otCareer?.muted)return
  try{
    if(!audio){
      // The player's own music keeps playing and the silent switch is respected.
      if(navigator.audioSession)navigator.audioSession.type='ambient'
      audio=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"})
      master=audio.createDynamicsCompressor()
      master.threshold.value=-12
      master.ratio.value=4
      master.connect(audio.destination)
      // The phone may take the sound away for a moment. It is asked back at once.
      audio.addEventListener('statechange',()=>{
        if(!['running','closed'].includes(audio.state)&&!document.hidden&&!window.otCareer?.muted)
          setTimeout(()=>audio.resume().catch(()=>{}),200)
      })
    }
    if(audio.state!=='running')audio.resume().catch(()=>{})
  }catch{}
 }
 window.addEventListener('pointerdown',wake)
 window.addEventListener('pointerup',wake)
 // A career match opens from a tap in the hub, so the teams may walk out with sound.
 if(window.otCareer)wake()
 // Contacts with the ball cannot wait for a file.
 if(!window.otCareer?.muted)for(const take of [...Object.values(impacts),bank.post,bank.bar].flat())request34(take)
}
const levels={ground:.32,soft:.43,longPass:.56,trap:.31,dribble:.22,tackle:.48,slide:.46,net:.58,netLow:.52,netWet:.58,sideNet:.38,roofNet:.49,
 post:.66,bar:.7,header:.5,block:.56,catch:.53,tip:.42,punch:.62,footSave:.6,groundWet:.33,puddle:.42,groundSnow:.3,
 run:.085,runWet:.1,runSnow:.1,dive:.42,boards:.5,fence:.42,whoosh:.24,whistleStart:.62,whistleFoul:.6,whistleEnd:.66}
// One contact sound, placed on the pitch. The caller sets its strength.
function strike(kind,p,{x=0,damp=1,delay=0,steady=false}={}){
  const a=audio,samples=impacts[kind]||recordings[kind]||approved[kind]||bank[kind]
  if(!samples||a?.state!=='running'||a.currentTime-(lastHit[kind]??-1)<.085)return
  lastHit[kind]=a.currentTime
  const i=sequence[kind]=((sequence[kind]??-1)+1)%samples.length,sound=pcm(kind+i,samples[i])
  if(!sound)return
  const src=a.createBufferSource(),gain=a.createGain()
  src.buffer=sound
  src.playbackRate.value=steady?1:(.97+.052*p+(Math.random()-.5)*.045)*(.81+.19*damp)
  gain.gain.value=(levels[kind]||.68)*(steady?1:.42+.58*p)*damp
  if(damp<1){
    const tone=a.createBiquadFilter()
    tone.type='lowpass';tone.frequency.value=7000*damp*damp;tone.Q.value=.55
    src.connect(tone).connect(gain)
  }else src.connect(gain)
  let out=gain
  if(a.createStereoPanner){
    out=a.createStereoPanner()
    out.pan.value=clamp(x/30,-.45,.45)
    gain.connect(out)
  }
  out.connect(master)
  src.start(a.currentTime+delay)
  // The soft chime of the first goal frame keeps ringing under the new aluminium.
  if((kind==='post'||kind==='bar')&&bank[kind]){
    const chime=a.createBufferSource(),tone=a.createBiquadFilter(),low=a.createGain(),n=i%bank[kind].length
    const ring=pcm('chime'+kind+n,bank[kind][n])
    if(!ring)return
    chime.buffer=ring
    tone.type='lowpass';tone.frequency.value=3200;tone.Q.value=.55
    low.gain.value=.3*(.42+.58*p)
    chime.connect(tone).connect(low).connect(out)
    chime.start()
  }
}
function pcm(key,data){
  if(!buffers.has(key)){
    const buf=pcm34(audio,data)
    if(!buf)return
    buffers.set(key,buf)
  }
  return buffers.get(key)
}
// v61: the contacts are made ready one by one before they are needed, never at the kick.
let ready61
function warm61(){
  ready61??=[...Object.entries(impacts),['chimepost',bank.post],['chimebar',bank.bar]].flatMap(([key,takes])=>takes.map((take,i)=>()=>pcm(key+i,take)))
  for(let n=0;n<2&&ready61.length;n++){
    const next=ready61.shift()
    if(!next())ready61.push(next)
  }
}
function impactSound(e,state){
  const {weather}=state,info={enemy:!!state.enemyShot,save:e.save,minute:state.minute}
  if(e.kind==='goal'){weatherSound(weather,e.score,'crossed',info);return}
  if(e.kind==='glove'||e.kind==='catch')weatherSound(weather,null,'saved',info)
  if(e.kind==='miss'){weatherSound(weather,null,'miss',info);return}
  if(e.kind==='post'||e.kind==='bar')weatherSound(weather,null,'woodwork',info)
  if(e.kind==='burst')weatherSound(weather,null,'skill',info)
  if(['post','bar','kick','glove','net'].includes(e.kind)&&!globalThis.otCareer?.noHaptics)
    globalThis.webkit?.messageHandlers?.impact?.postMessage(e.kind)
  const p=clamp(e.power??.5,0,1),kind=impactKey(e,weather)
  if(e.kind==='ground'&&p<.1)return
  // Recordings of wet turf and snow are already soft: only dry takes are damped.
  const damp=kind==='tackle'||kind==='slide'?({rain:.84,storm:.7,snow:.58,wet:.9}[weather?.sky]||1):1
  strike(kind,p,{x:e.x,damp})
}
let lastStep
function footstep(step,x,effort,weather){
  if(step===lastStep)return
  lastStep=step
  const sky=weather?.sky
  strike(sky==='snow'?'runSnow':['rain','storm','wet'].includes(sky)?'runWet':'run',effort,{x})
}
// Sounds of the referee, the ground and the replay, with the answer of the crowd.
const pitch={kickoff:'whistleStart',second:'whistleStart',free:'whistleFoul',penalty:'whistleFoul',foul:'whistleFoul',card:'whistleFoul',end:'whistleEnd',dive:'dive',replay:'whoosh'}
export function matchSound(cue,env,info={}){
  if(audio?.state!=='running'||globalThis.otCareer?.muted)return false
  const village=globalThis.otCareer?.venue==='village'
  const kind=cue==='boards'?village?'fence':info.z<1.1?'boards':null:pitch[cue]
  if(kind)strike(kind,info.power??.7,{x:info.x,steady:kind.startsWith('whistle')||kind==='whoosh',delay:cue==='kickoff'?.9:0})
  if(!['dive','boards','replay'].includes(cue))weatherSound(env,info.score??null,cue,info)
  return true
}

// A continuous filtered bed follows the current front across camera cuts.
let ambience,lastFront
export function weatherSound(env,score,cue,info){
 if(!audio||audio.state!=='running'||!env||globalThis.otCareer?.muted)return
 warm61()
 if(stadiumMix(audio,master,env,score,globalThis.otCareer,cue,info))return
 const front=env.sky+':'+env.wind
 if(front===lastFront)return
 if(!ambience){
   const src=audio.createBufferSource(),noise=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   src.buffer=noise;src.loop=true
   ambience=[310,2700].map((freq,i)=>{
     const filter=audio.createBiquadFilter(),gain=audio.createGain()
     filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=i?.65:1.3
     gain.gain.value=0
     src.connect(filter).connect(gain).connect(master)
     return gain.gain
   })
   src.start()
 }
 lastFront=front
 const intensity=Math.abs(env.wind)/11
 ambience[0].setTargetAtTime(.018+.14*intensity,audio.currentTime,.48)
 ambience[1].setTargetAtTime(({rain:.031,storm:.062,wet:.006})[env.sky]||0,audio.currentTime,.42)
}
