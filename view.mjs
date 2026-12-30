import {pose as bodyPose,fieldBody,keeperBody,drawPlayer} from './player2d.mjs'
import {sceneLight,turf,splashes90,precipitation,safe45} from './weather.mjs'
import {bank} from './sounds.mjs'
import {approved} from './approved.mjs'
import {stadiumMix,recordings,impacts,impactKey} from './stadiumAudio.mjs'
import {pcm34,request34} from './samples34.mjs'
import {POST,BAR,rearPoint,roofPoint} from './physics.mjs'
import {pose} from './keeper.mjs'
import {ARENA} from './duel.mjs'
import {camera31,layout31,lens31} from './frame31.mjs'
import {offsideLine31} from './game.mjs'
import {crew92,stage89,frame89,aside89,dance91,joyStart89,pace89,banner90,lead90} from './stage89.mjs'
import {turn50} from './side50.mjs'
import {noticed50,keen50} from './choice47.mjs'
import {wake88,createFx,spawn,stepFx,drawGround,drawAir,drawBadge33,frameWobble} from './fx.mjs'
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
// A supporting player who stands still in a still picture is drawn once, in the very
// dots of the screen, and then copied. While he turns after the ball, runs, or the
// camera moves, he is drawn live: a picture used once costs more than the drawing.
const still88=new WeakMap()
// The other players: mostly short hair, now and then someone with long hair, a bun or a mohawk.
// The same man looks the same in every match of his club, and the same number differs between clubs.
const cuts90=[0,1,2,1,0,1,5,0,2,1,0,6,1,0,2,0,1,3,0,1,4,2,0]
export function look90(n,tint=''){
  let h=n*7919+17
  for(let i=0;i<tint.length;i++)h=Math.imul(h^tint.charCodeAt(i),16777619)>>>0
  h=(h^h>>>13)>>>0
  return {cut:cuts90[h%23],beard:(h>>>9)%4?0:2,brown:(h>>>13)%3===0}
}
function drawStationary(c,p,body,style,light){
  const m=c.getTransform(),old=still88.get(p)
  const same=old&&old.light===light&&old.shirt===style.shirt&&old.compact===style.compact&&
    Math.abs(old.yaw-body.yaw)<1e-3&&Math.abs(old.a-m.a)<1e-4&&Math.hypot(old.e-m.e,old.f-m.f)<.05
  if(!same||m.b||m.c){
    still88.set(p,{yaw:body.yaw,a:m.a,e:m.e,f:m.f,light,shirt:style.shirt,compact:style.compact,frames:0,image:old?.image})
    return drawPlayer(c,body,style,light)
  }
  if(++old.frames<6)return drawPlayer(c,body,style,light)
  const left=Math.floor(old.e-60*old.a),top=Math.floor(old.f-248*old.a)
  if(old.frames===6){
    const image=old.image||=document.createElement('canvas')
    image.width=Math.ceil(120*old.a)+2
    image.height=Math.ceil(264*old.a)+2
    const ctx=image.getContext('2d')
    ctx.setTransform(old.a,0,0,old.a,old.e-left,old.f-top)
    drawPlayer(ctx,body,style,light)
  }
  c.save()
  c.setTransform(1,0,0,1,0,0)
  c.drawImage(old.image,left,top)
  c.restore()
}
// v90: every club has a keeper of its own: skin, hair, beard and the colour of his shirt come
// from the club, so the return match is played against the same man. His shirt is one that no
// team on the pitch wears, and the two keepers never wear the same.
const gloveShirts=['#ffc32b','#ff7339','#b86bff','#ff6aa8','#41c8ff','#e6ecf5','#ff5252']
const gloveSkins=['#ffdbbd','#f2b27e','#d58e58','#b16846','#80452f','#49281f']
// Light hair goes with light skin only.
const gloveHairs=[['#1b1721','#563326','#563326','#91441e','#b57c44','#f4ce78','#f4ce78'],['#1b1721','#1b1721','#563326','#563326','#91441e','#b57c44','#f4ce78'],
  ['#1b1721','#1b1721','#563326','#91441e'],['#1b1721','#1b1721','#563326'],['#1b1721'],['#1b1721']]
const gloveCuts=[0,1,0,2,6,1,0,5,0,3,1,4,6,0,1,2,0,1,0]
const goalkeepers=new Map()
// How far apart two colours are for the eye (CIEDE2000), not for the numbers: two reds that
// differ by a hundred steps are still two reds on the pitch.
const labs90=new Map()
function lab90(hex){
  if(!labs90.has(hex)){
    const [r,g,b]=[1,3,5].map(i=>{const v=parseInt(hex.slice(i,i+2),16)/255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92})
    const [x,y,z]=[(.4124564*r+.3575761*g+.1804375*b)/.95047,.2126729*r+.7151522*g+.072175*b,(.0193339*r+.119192*g+.9503041*b)/1.08883].map(t=>t>216/24389?Math.cbrt(t):(24389/27*t+16)/116)
    labs90.set(hex,[116*y-16,500*(x-y),200*(y-z)])
  }
  return labs90.get(hex)
}
export function between90(one,two){
  const [L1,a1,b1]=lab90(one),[L2,a2,b2]=lab90(two),rad=Math.PI/180,seven=x=>Math.sqrt(x**7/(x**7+25**7))
  const G=.5*(1-seven((Math.hypot(a1,b1)+Math.hypot(a2,b2))/2)),A1=a1*(1+G),A2=a2*(1+G),C1=Math.hypot(A1,b1),C2=Math.hypot(A2,b2)
  const hue=(b,a)=>a||b?(Math.atan2(b,a)/rad+360)%360:0,h1=hue(b1,A1),h2=hue(b2,A2),grey=!(C1*C2)
  let d=h2-h1;if(grey)d=0;else if(d>180)d-=360;else if(d<-180)d+=360
  const L=(L1+L2)/2,C=(C1+C2)/2,H=grey?h1+h2:Math.abs(h1-h2)<=180?(h1+h2)/2:(h1+h2+(h1+h2<360?360:-360))/2
  const T=1-.17*Math.cos((H-30)*rad)+.24*Math.cos(2*H*rad)+.32*Math.cos((3*H+6)*rad)-.2*Math.cos((4*H-63)*rad)
  const l=(L2-L1)/(1+.015*(L-50)**2/Math.sqrt(20+(L-50)**2)),c=(C2-C1)/(1+.045*C),h=2*Math.sqrt(C1*C2)*Math.sin(d/2*rad)/(1+.015*C*T)
  return Math.sqrt(l*l+c*c+h*h-Math.sin(60*Math.exp(-(((H-275)/25)**2))*rad)*2*seven(C)*c*h)
}
const apart90=(a,b)=>between90(a,b)>20
export function gloves90(club='',kit,other,snow=false){
  const pair=[kit?.home||'#f7ffff',kit?.away||'#ff5749'],taken=other?[...pair,other]:pair
  // Halves and stripes show the second colour too, and white is lost in the snow. When
  // nothing suits them all, the two main colours and the other keeper decide.
  const also=[...[kit?.homeTrim,kit?.awayTrim].filter((v,i)=>v&&[0,3].includes(kit.styles?.[i])),...snow?['#e6ecf5']:[]]
  const key=club+taken.join('')+also.join('')
  if(!goalkeepers.has(key)){
    let h=2166136261
    for(let i=0;i<club.length;i++)h=Math.imul(h^club.charCodeAt(i),16777619)
    // Two names that differ by one letter are still two different men.
    const roll=n=>{h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);h=(h^h>>>16)>>>0;return h%n}
    const skin=[0,1,2,3,1,2,0,4,3,5][roll(10)];let hair=gloveHairs[skin][roll(gloveHairs[skin].length)]
    const fits=gloveShirts.filter(c=>taken.every(k=>apart90(c,k))),best=fits.filter(c=>also.every(k=>apart90(c,k))),free=best.length?best:fits,shirt=gloveShirts[roll(gloveShirts.length)],second=free[roll(free.length||1)]
    if(goalkeepers.size>40)goalkeepers.clear()
    const cut=gloveCuts[roll(gloveCuts.length)],some=[0,0,1,0,2,0,1,3,0,2][roll(10)]
    // Long hair or a bun: dark, and with a beard.
    const long=cut===3||cut===4,beard=long?2:some
    if(long&&hair!=='#1b1721')hair='#563326'
    goalkeepers.set(key,{skin:gloveSkins[skin],hair,cut,beard,
      gkShirt:free.includes(shirt)?shirt:second||'#b86bff',pants:'#302951'})
  }
  return goalkeepers.get(key)
}
// The last drawn pose of every player, by his place in the squad. It works the same live
// and in the replay, and captureFrame() does not have to copy it.
const handover=[]
export function drawn91(i){return handover[i]?.body}
function blendBody(to,from,k){
  const mix=(a,b)=>a+(b-a)*k,pair=(a,b)=>[mix(a[0],b[0]),mix(a[1],b[1])]
  for(const key of ['root','trunk','neck','face'])to[key]=pair(from[key],to[key])
  for(const key of ['roll','lean','tilt'])to[key]=mix(from[key],to[key])
  for(const group of ['arms','legs'])to[group].forEach((part,i)=>{
    for(const key in part){
      if(Array.isArray(part[key]))part[key]=pair(from[group][i][key],part[key])
      else if(key==='shoeAngle')part[key]=mix(from[group][i][key],part[key])
    }
  })
}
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
// Where the scorer stood when the ball went in, and which goal that was.
const goalSpot89=new WeakMap()
// How far a scorer slides on his knees, in metres.
const SLIDE=1.5
// Where the player of a close-up was on the screen when the camera set off.
const entry90=new WeakMap()
// Where the camera of the match stood at that moment.
const held90=new WeakMap()
// The pitch under a close-up that stands still.
const rest90={}
// The darker edges of a close-up, painted once: a gradient over the whole screen in every
// picture is dear on a phone, a small image stretched over it is nearly free.
let edges90=null
function dark90(c,w,h,ease){
  if(!edges90){
    edges90=document.createElement('canvas');edges90.width=64;edges90.height=128
    const g=edges90.getContext('2d'),q=w/64,k=h/128
    g.scale(1/q,1/k)
    const light=g.createRadialGradient(w/2,h*.6,h*.2,w/2,h*.6,h*.72)
    light.addColorStop(0,'#04122a00');light.addColorStop(1,'#04122ab0')
    g.fillStyle=light;g.fillRect(0,0,w,h);edges90.size90=w+'x'+h
  }else if(edges90.size90!==w+'x'+h){edges90=null;return dark90(c,w,h,ease)}
  c.save();c.globalAlpha=ease;c.imageSmoothingEnabled=true;c.drawImage(edges90,0,0,w,h);c.restore()
}

// Save presentation state as well as coordinates, so replay uses the same camera and poses.
export function captureFrame(state){
 const poses=state.players.map(p=>[faces.get(p),motion.get(p)])
 return structuredClone({state,poses,camera:cam,effects:liveEffects,now:lastFrame})
}
// The replay opens with the swing. Live the ball leaves at once, as it always did, so
// the picture before the contact is made here: the first frame with the ball still waiting
// at the boot. `windup88` (seconds to the contact) then runs down to zero.
export function swing89(frame){
 const s=frame.state,q=s.origin88
 if(!q||!s.kicker||s.kicker!==s.hero||s.time-s.kickTime>.08)return null
 const f=structuredClone({...frame,effects:null})
 Object.assign(f.state.ball,{x:q.x,y:q.y,z:q.z})
 Object.assign(f.state,{trail:[],fx:[],windup88:0})
 f.effects=createFx()
 return f
}
export function render(c,w,h,state,overlay,recorded=null) {
  const {hero,ball:b,players}=state
  // After the goal and after the whistle the picture may stand between two steps of the match.
  const time=(state.time||0)+(!recorded&&(state.goalTime!=null||state.phase==='end')?lead90.time:0)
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
  // After the whistle the camera goes to the player. Reduced motion keeps the wide picture.
  // A replay is the goal once more from the camera of the match, without any close-up.
  const scene=duel||calm33()||recorded?null:stage89(state,time)
  const goalFor=p=>state.finish&&!state.told90&&!state.enemyShot&&p.team==='home'&&(p===state.last||p===hero||crew92(state,p))
  // After the whistle the match lets the players run out their last steps, two metres and
  // more. A dance, a head in the hands and a breath are on the spot: the camera going after
  // the runner pulled the whole pitch back under his boots. A scorer stays where the goal
  // found him, the others are drawn stopping softly within half a metre.
  const told=recorded?null:state.finish?state.goalTime:state.whistle88
  const spot=p=>{
    if(told==null||!goalFor(p)&&p!==scene?.who&&!(p===hero&&state.phase==='end'&&state.reaction88))return p
    let at=goalSpot89.get(p)
    if(!at||at.told!==told)goalSpot89.set(p,at={told,x:p.x,y:p.y})
    if(state.finish)return at
    const dx=p.x-at.x,dy=p.y-at.y,far=Math.hypot(dx,dy),k=far>1e-6?.5*(1-Math.exp(-far/.5))/far:0
    return {x:at.x+dx*k,y:at.y+dy*k}
  }
  const {wing,...aim31}=camera31(state,w,h)
  // While the picture glides to one player the camera of the match stands still: only its
  // place along the pitch goes with the glide. Going on after the ball and a runner nobody
  // sees any more, it pulled the grass under a man who stands.
  let camera=recorded?.camera
  if(!camera&&scene&&cam){
    let from=held90.get(state)
    if(from?.kind!==scene.kind)held90.set(state,from={kind:scene.kind,offset:cam.offset})
    cam.offset=from.offset+(clamp(spot(scene.who).y-19,0,80)-from.offset)*scene.ease
    camera=cam
  }else camera??=follow({...aim31,focus:focusTarget},dt)
  const {offset,depth,focus,tilt}=camera
  const {magnify,zoom,...lens}=lens31(camera,b,w,h,wing)
  const danceOf=p=>dance91(state,p)
  // The clock of the dance runs a little faster than the match and starts with the camera.
  const danced=()=>1.65*Math.max(0,(state.goalTime==null?state.elapsed||0:time-state.goalTime)-(calm33()?0:joyStart89))
  // Where a player is drawn: on his knees he slides on, in front of the hero he steps aside.
  // The camera waits near the end of the slide and lets him come into the picture: going with
  // him it showed a man who does not move and a pitch that runs away.
  const slides=p=>goalFor(p)&&danceOf(p)==='slizg'
  const placeX=p=>spot(p).x+(scene?aside89(scene,p,spot(scene.who)):0)+(slides(p)?SLIDE*(1-(1-clamp(danced()/1.9,0,1))**2):0)
  const aimX=p=>spot(p).x+(slides(p)?SLIDE*.72:0)
  const pan=scene?lens.pan+(aimX(scene.who)-lens.pan)*scene.ease:lens.pan
  function project(x,y,z=0){
    if(duel)return [w/2+x*duelZoom,h*.71+(y-19)*h*.052-z*duelZoom]
    const perspective=magnify(y)
    y-=offset
    return [w/2+(x-pan)*zoom*perspective, top+span*y*perspective*(1/depth-tilt)-z*zoom*perspective*HEIGHT]
  }
  const scaleAt=y=>duel?duelZoom:zoom*magnify(y)
  const sizeAt=y=>duel?duelZoom*1.22:clamp(zoom*magnify(y)*1.31,12,51)
  // Over the ball the hero stands beside it, not on it.
  const leanOf=p=>p===hero&&b.z<.6&&!duel?clamp(1-Math.hypot(p.x-b.x,p.y-b.y)/1.4,0,1)*clamp(h/w-.8,0,1)*.86:0
  // One picture for the whole pitch: closer to the goal for a finish, then to the player.
  const lift89={scale:1,x:0,y:0}
  if(!duel&&focus>.001){
    const scale=1+focus*clamp(w*.34/(zoom*4.5)-1,0,1.6)
    Object.assign(lift89,{scale,x:w/2*(1-scale),y:h*.47*focus+top*(1-focus)-scale*top})
  }
  if(scene){
    const p=scene.who,at=spot(p),s=sizeAt(at.y),[x,y]=project(aimX(p),at.y)
    const now90={x:x-leanOf(p)*s,y,tall:1.95*s},shift=lift89.scale
    let start=entry90.get(state)
    if(start?.who!==p||start.kind!==scene.kind||start.size!==w+'x'+h)entry90.set(state,start={who:p,kind:scene.kind,size:w+'x'+h,
      x:lift89.x+shift*now90.x,y:lift89.y+shift*now90.y,tall:shift*now90.tall,down:lift89.y})
    Object.assign(lift89,frame89(scene,start,now90,w,h))
  }
  const push88=lift89.scale
  function path(points,color,width=0){
    c.beginPath()
    for(const [x,y] of points)c.lineTo(x,y)
    if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
    else {c.fillStyle=color;c.fill()}
  }
  // Close to one player most of the pitch is outside the picture: what nobody sees is not drawn.
  const unseen=(pts,gap=4)=>{
    if(!scene)return false
    let l=1e9,r=-1e9,u=1e9,d=-1e9
    for(const [x,y] of pts){l=Math.min(l,x);r=Math.max(r,x);u=Math.min(u,y);d=Math.max(d,y)}
    return lift89.x+push88*(r+gap)<0||lift89.x+push88*(l-gap)>w||lift89.y+push88*(d+gap)<0||lift89.y+push88*(u-gap)>h
  }
  const pitch=(pts,color,width)=>{const seen=pts.map(p=>project(...p));if(!unseen(seen))path(seen,color,width)}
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
      if(y<-25||y>h+25||x<-25||x>w+25||unseen([[x,y]],20))continue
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
  // Keep the foot, selection ring and shadow in one camera frame. Offset
  // the whole rig at impact, then ease it back to the running position.
  function contactAnchor88(x,y,s){
    const age=time-state.kickTime-(state.windup88||0)
    const q=state.origin88,base=y-s*(hero.jump||0)
    if(age>=.32)return [x,base]
    const action=state.sideVolley?'sideVolley':state.kickKind==='shot'?
      (['curl','loft'].includes(state.strike)?state.strike:'drive'):state.kickKind
    const yaw=Math.PI-(faces.get(hero)??Math.atan2(q.x-hero.x,hero.y-q.y))
    const pose0=fieldBody(time,{yaw,phase:0,speed:0,power:state.power,leftFoot:state.leftFoot},action,0)
    const side=state.leftFoot?1:-1
    const part=action==='header'?pose0.face:pose0.legs.find(l=>l.s===side).ankle
    const crown=action==='header',toe=action==='sideVolley'?-side*12:crown?30*Math.sin(yaw):0
    const [bx,by]=project(q.x,q.y,q.z)
    const k=clamp(1-age/.32,0,1),blend=k*k*(3-2*k)
    const dx=bx-x-(pose0.root[0]+part[0]+toe)*s/122,dy=by-base-(pose0.root[1]+part[1]-(crown?30:0))*s/122
    // Live, a ball in the air is met up to 1.3 m ahead: a step towards it, no slide back across the grass.
    const near=recorded?blend:blend*Math.min(1,.62*s/Math.max(1,Math.hypot(dx,dy)))
    return [x+dx*near,base+dy*near]
  }
  const drop=state.windup88&&['volley','header'].includes(state.kickKind)?state.windup88:0
  const visibleBall=drop?{x:b.x-state.origin88.incoming*drop*9,y:b.y+drop*2,z:b.z+drop*(3.2-4.9*drop)}:b
  // Ground marks: shadows and the hero ring always sit under bodies and ball.
  function groundMark(p){
    const at=spot(p),[x,y]=project(placeX(p),at.y)
    const s=p.team==='keeper'?scaleAt(p.y):sizeAt(at.y)
    if(unseen([[x-3*s,y-1.7*s],[x+3*s,y+1.7*s]]))return
    if(p.team==='keeper'){
      oval(x,y,s*(.78+Math.abs(p.dive||0)),s*.18,'#00142972')
      return
    }
    c.save()
    if(p===hero&&p===state.kicker&&state.origin88&&time-state.kickTime<.32&&state.phase!=='aim'){
      c.translate(...contactAnchor88(x,y,s))
    }else c.translate(x-(scene?leanOf(p)*s*scene.ease:0),y)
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
    if(p===hero&&!(scene?.ease>=1)){
      c.globalAlpha=scene?1-scene.ease:1
      oval(0,0,.81,.38,'#5fffd02e')
      oval(0,0,.8,.39,'#071f35cc',.18)
      oval(0,0,.8,.39,'#5affc4',.107)
      c.globalAlpha=1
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
    const [bx,by]=project(visibleBall.x,visibleBall.y)
    const r=duel?duelZoom*.3:clamp(zoom*magnify(b.y)*.26,5,12)
    const lift=clamp(b.z/3,0,1)
    oval(bx,by,r*(1+lift*.5),r*.44*(1+lift*.5),'rgba(0,22,45,'+(.48*(1-lift*.6))+')')
    if(b.z>.5&&b.y>0) oval(bx,by,r*1.4,r*.67,'#fff9',1)
  }

  const light2d=state.weather?.hour==='Noc'?'night':state.weather?.hour==='Zachód'?'sunset':'day'
  // 0 close to the camera, 1 far away: how much the figure is simplified.
  const far88=size=>Math.round(10*clamp((46-size*push88)/14,0,1))/10
  const snow90=state.weather?.sky==='snow',theirs90=()=>gloves90(state.gloves90?.[1],state.kit,undefined,snow90)
  function goalie(p,holding){
    const age=state.elapsed||0
    const reach=b.inNet&&!holding?Math.sin(Math.PI*clamp(age/.48,0,1)):0
    const look=b.inNet?clamp(age/.32,0,1):0
    const rig={limbs:[]}
    pose(p,{reach,look,side:Math.sign(b.x-p.x),lift:clamp(b.z-1,-1,1)},rig)
    const scale=scaleAt(p.y)*(duel?1:HEIGHT)/122
    const {base,body}=keeperBody(time,rig,([x,z])=>project(x,p.y,z),scale,p.save?.type)
    // The ball is drawn in pitch coordinates between the chest and both gloves.
    const transform=holding&&c.getTransform()
    c.save()
    c.translate(...base)
    c.scale(scale,scale)
    drawPlayer(c,body,{...theirs90(),compact:far88(scale*122)},light2d,holding?()=>{
      c.save()
      c.setTransform(transform)
      football()
      c.restore()
    }:null)
    c.restore()
  }

  // Measured velocity, eased; a jump between highlights counts as standing. v91: measured
  // where he is drawn, so whoever steps out of the picture of a scorer uses his legs.
  function pace(p){
    const x=placeX(p),{y}=spot(p)
    let m=motion.get(p)
    if(!m){m={x,y,vx:0,vy:0};motion.set(p,m);return m}
    if(dt>0){
      const dx=x-m.x,dy=y-m.y,jump=Math.hypot(dx,dy)>2.5,k=1-Math.exp(-dt*14)
      if(!jump)m.phase=(m.phase||0)+Math.hypot(dx,dy)/3
      m.vx+=((jump?0:dx/dt)-m.vx)*k
      m.vy+=((jump?0:dy/dt)-m.vy)*k
      if(Math.hypot(m.vx,m.vy)<.05)m.vx=m.vy=0
    }
    m.x=x;m.y=y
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
    const home=p.team==='home',gk=!!p.gk,active=p===hero
    const at=spot(p),[x,y]=project(placeX(p),at.y)
    const s=sizeAt(at.y)
    const m=pace(p),speed=clamp((Math.hypot(m.vx,m.vy)-.2)/4,0,1)
    const phase=m.phase||0,yaw=Math.PI-facing(p,m)
    if(active&&!recorded&&!goalFor(p)&&speed>.3)footstep(Math.floor(phase*2),p.x,speed,state.weather)
    if(x < -s*2||x>w+s*2||y < -s||y>h+s*3.4)return
    // Close to one player the others outside the picture are not drawn at all.
    // Someone who only stands or runs needs far less room than a dive or a dance.
    const room=s*(active||p.slide||goalFor(p)?2:1)
    if(scene&&(lift89.x+push88*(x+room)<0||lift89.x+push88*(x-room)>w||lift89.y+push88*(y+s)<0||lift89.y+push88*(y-s*3.4)>h))return
    const own=gk&&gloves90(state.gloves90?.[0],state.kit,theirs90().gkShirt,snow90)
    const style=own||active&&state.appearance||{},n=Math.abs(p.number||1),other=active?null:look90(n,home?state.kit?.home:state.kit?.away)
    // Brown hair goes with the two lighter skins only.
    const appearance={
      shirt:own?own.gkShirt:home?state.kit?.home||'#f7ffff':state.kit?.away||'#ff5749',
      trim:own?'#302951':home?state.kit?.homeTrim||'#a0c9d4':state.kit?.awayTrim||'#b42a32',
      pants:own?own.pants:home?'#102743':'#7b2037',pattern:gk?undefined:state.kit?.styles?.[home?0:1],
      skin:style.skin||['#b16846','#ffbd84','#773f2a','#df935f'][n%4],
      hair:style.hair||(other?.brown&&n%2?'#87421d':'#1f1923'),cut:style.cut??(other?.cut||0),
      beard:style.beard??(other?.beard||0),ink:style.ink,bands:style.bands,boots:style.boots,
      number:p.number??1,name:style.name||'',
      captain:active&&state.captain31,compact:far88(s)
    }
    const age=time-(state.kickTime??-9)-(state.windup88||0)
    const kicking=p===state.kicker&&age>=-.45&&age<(state.sideVolley?.57:.41)&&state.phase!=='aim'
    const shot=['curl','loft'].includes(state.strike)?state.strike:'drive'
    const action=kicking&&({shot,pass:'pass',dribble:'pass',volley:state.sideVolley?'sideVolley':'volley',header:'header'})[state.kickKind]
    // Beside a partner who scored the hero makes room on his legs, not in his dance.
    const scorer=goalFor(p)&&!(scene&&p!==scene.who&&speed>0)
    // His dance begins when he stands again, from where he looks: it used to flip in one picture.
    if(goalFor(p)&&!scorer){m.late91=danced();delete m.goalYaw}
    let body
    const reaction=active&&state.phase==='end'&&state.reaction88
    if(reaction){
      const t=(time-state.whistle88)*pace89[reaction]
      const angle=m.reactionYaw??=Math.atan2(Math.sin(yaw),Math.cos(yaw))
      const turn=clamp(t/.85,0,1),front=Math.sign(angle||1)*(scene?reaction==='hurt'?.95:.6:1.95)
      const face=angle+(front-angle)*turn*turn*(3-2*turn)
      body=bodyPose(reaction,t,{yaw:face,speed:reaction==='hurt'?.24:0})
    }else if(scorer){
      const raw=Math.max(0,danced()-(m.late91||0)),id=danceOf(p)
      const goalward=id==='skok-w-trybuny'?Math.PI:id==='salto'?1.28:id==='slizg'?.75:0
      // Hold the initial turn direction even when the ball crosses the centre of the net.
      const start=m.goalYaw??=yaw
      const d=goalward-start,k=clamp(raw/.73,0,1)
      // The dance goes on until the scene ends: it swings inside its steady part.
      const from=['salto','skok-w-trybuny'].includes(id)?2.25:1.3,to=2.6
      const t=raw<to?raw:from+(to-from)*(.5+.5*Math.cos((raw-to)/1.65*2.2))
      const landed=id==='salto'?.95*clamp((raw-1.75)/.5,0,1):0 // show the face after the landing
      body=bodyPose(id,t,{yaw:-landed+start+Math.atan2(Math.sin(d),Math.cos(d))*k*k*(3-2*k)})
    }else if(p.slide){
      body=bodyPose('tackle',.16+.68*p.slide,{yaw})
    }else{
      body=fieldBody(time,{yaw,phase,speed,power:state.power??.9,leftFoot:active&&state.leftFoot},action,age)
    }
    // Ease from the previous pose. A strike keeps its own timing.
    const tag=reaction||(scorer?'joy':p.slide?'tackle':action||'run')
    const place=handover[players.indexOf(p)]??={}
    if(place.tag!==tag){place.from=(!action||reaction||scorer||p.slide)&&Math.abs(time-place.seen)<.1?place.body:null;place.since=time;place.tag=tag}
    if(place.from){
      const k=clamp((time-place.since)/.16,0,1)
      if(k<1&&time>=place.since)blendBody(body,place.from,k*k*(3-2*k))
      else place.from=null
    }
    place.body=body;place.seen=time
    if(gk)for(const arm of body.arms){
      arm.gesture='glove'
      // Our keeper waits with open gloves; only a kick or a sprint uses the arms of a field player.
      const k=action||p.slide?0:1-.75*speed,side=arm.shoulder[0]<body.trunk[0]?-1:1
      const to=[arm.shoulder[0]+side*17,arm.shoulder[1]+14]
      arm.elbow=arm.elbow.map((v,i)=>v+(to[i]-v)*k)
      arm.hand=arm.hand.map((v,i)=>v+([to[0]+side*13,to[1]-22][i]-v)*k)
    }
    const lean=leanOf(p)
    c.save()
    const [px,py]=active&&action&&state.origin88?contactAnchor88(x,y,s):[x-lean*s,y-s*(p.jump||0)]
    c.translate(px,py)
    c.scale(s/122,s/122)
    if(!active&&!p.slide&&!scorer&&!kicking&&speed===0&&!gk){
      drawStationary(c,p,body,appearance,light2d)
    }else drawPlayer(c,body,appearance,light2d)
    if(active&&!goalFor(p)&&!reaction&&!(state.phase==='aim'&&b.z>1)&&!(scene?.ease>=1)){
      if(scene)c.globalAlpha=1-scene.ease
      const top=body.root[1]+body.face[1]-51+Math.sin(time*4)*4
      path([[-25,top-18],[25,top-18],[0,top+6]],'#102036')
      path([[-18,top-15],[18,top-15],[0,top+1]],'#56ffbe')
    }
    c.restore()
  }

  function football(){
    if(state.gone)return
    let [x,y]=project(visibleBall.x,visibleBall.y,visibleBall.z)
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
  function trail(){
    if(state.trail?.length>1)wake88(c,state,project(b.x,b.y,b.z),project,clamp(zoom*magnify(b.y)*.26,5,12),calm33())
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
  if(push88!==1||lift89.x||lift89.y){
    c.translate(lift89.x,lift89.y)
    c.scale(push88,push88)
  }
  const scroll=Math.min(edge,Math.max(0,top-project(0,0)[1]))
  const chalk=state.weather?.sky==='snow'?'#305870bf':'#eeffefc9',lw=clamp(zoom*.095,1.3,3)
  // Far marks on the grass are looked for only where the close-up shows them.
  const seen90=scene?(x,y)=>{const q=project(x,y);return unseen([q],20)?[-1e4,-1e4]:q}:project
  // Everything that lies still under the players: the stand, the light, the grass and the lines.
  function lawn90(rings){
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
    turf(c,w,h,state.weather,edge-scroll,seen90,false,now,rings)
    // Keep the luminous fascia legible even when the stand is in mist.
    const fascia=state.venue&&state.venue!=='stadium'?16:clamp(edge*.155,14,26)
    if(edge-scroll>=fascia){
      c.globalAlpha=.88
      c.drawImage(stadium,0,(edge-fascia)*2,w*2,fascia*2,0,(edge-fascia-scroll)*h/(h-scroll),w,fascia*h/(h-scroll))
      c.globalAlpha=1
    }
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
  }
  // When the camera of a close-up has arrived, nothing of this changes any more: it is painted
  // once and copied, and the phone has its time for the players.
  const m90=scene?.ease>=1&&!(effects.shake>.05)?c.getTransform():null,{width:wide90,height:tall90}=c.canvas||{}
  const tag90=m90&&[m90.a,m90.e,m90.f,wide90,tall90].map(v=>v.toFixed(1)).join()
  const still=tag90&&rest90.state===state&&rest90.tag===tag90
  if(!still){
    Object.assign(rest90,{state:m90?state:null,tag:tag90,painted:false})
    lawn90(true)
  }else{
    if(!rest90.painted){
      const picture=rest90.picture||=document.createElement('canvas'),screen=c
      picture.width=wide90;picture.height=tall90
      c=picture.getContext('2d')
      c.setTransform(m90)
      lawn90(false)
      c=screen
      rest90.painted=true
    }
    c.save()
    c.setTransform(1,0,0,1,0,0)
    c.drawImage(rest90.picture,0,0)
    c.restore()
    splashes90(c,w,h,state.weather,edge-scroll,seen90,false,now)
  }
  c.lineCap=c.lineJoin='round'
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
  if(!state.windup88&&state.weather&&b.z<.35&&!state.gone){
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
  const items=visible.map(p=>({y:spot(p).y,draw:()=>athlete(p)}))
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
  // The edges get darker, the light stays on him.
  if(scene)dark90(c,w,h,scene.ease)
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

  // The board of the goal comes in with the camera; under the banner of the celebration
  // only the confetti falls.
  const cheer=scene?.kind==='joy'&&time-state.goalTime>=banner90
  if(state.finish&&!state.told90&&(cheer||state.phase==='end'&&!recorded&&(!scene||state.enemyShot))){
    const good=!state.enemyShot
    const title=!good?'GOL RYWALI':state.assist?'ASYSTA!':/woleja/.test(state.finish)?'WOLEJ!':'GOL!'
    const accent=good?'#dcff40':'#ff6638'
    // An injury in the same action: the board is above the player before the camera sets off.
    const above=scene||state.reaction88==='hurt'
    // Between the score of the match (lower on a phone with a cutout) and the head of the player.
    const under=104+Math.max(0,safe45()-9),size=Math.min(w*.86,h*.74,490,above?2.53*(h*.37-under):490)
    // The board slams in from the side, the confetti wears the club colours.
    if(!goalSince361.has(state))goalSince361.set(state,now)
    const age=calm33()?1:clamp((now-goalSince361.get(state))/360,0,1)
    const slam=1-(1-age)**3,over=Math.sin(Math.PI*age)*.09
    const party=[state.kit?.home||'#7bffc7',state.kit?.homeTrim||'#ffa746','#ffffff','#dcff40']
    c.save()
    // Above the player who celebrates, below the score of the match.
    c.translate(w*.5-(state.joy89?0:(1-slam)*w*1.1),above?Math.max(h*.2,under+size*.2):h*.49)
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
    if(!state.joy89){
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
      c.fillText(state.practice!=null?'TRENING':turn50(state.pen47?[state.pen47.tally[0]+1,state.pen47.tally[1]]:state.score).join('  –  '),0,63)
    }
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
 // v92: a page that was read ahead starts here, still inside the tap.
 else window.addEventListener('otstart92',wake)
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
