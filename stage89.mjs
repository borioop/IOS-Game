// v89: after the whistle the camera goes to the player. He celebrates a goal, holds his
// head after a miss, gets his breath back or stays down hurt, and the picture glides to
// him from the place where the ball ended. The match itself knows nothing about it: the
// scene only reads the state, so the ball, the time and the result are never touched.
// v90: a goal is told in one order: the ball in the net, at once the scorer with his
// banner, then the goal once more from the camera of the match, and the match goes on.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const glide=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
// start: seconds after the goal or the whistle, time: how long the camera travels,
// size: the figure as a part of the screen height, feet: where his boots stand.
const shots={
  joy:{start:.3,time:.8,size:.35,feet:.77},
  miss:{start:.12,time:.52,size:.38,feet:.78},
  tired:{start:.12,time:.7,size:.34,feet:.77},
  hurt:{start:.08,time:.55,size:.36,feet:.77}
}
// The dance begins when the camera sets off, so nobody misses its first step.
export const joyStart89=.4
// A reaction has only a moment before the next scene: it plays a little faster.
export const pace89={miss:1.45,tired:1,hurt:1.1}
// Seconds after the goal: the banner of the celebration (or the board) comes in while the
// camera is on its way. The replay ends a moment earlier, with the ball in the net.
export const banner90=shots.joy.start+.06
export const netTime90=.26
// The match moves in steps of 1/120 s, a screen asks for a picture when it likes: once one
// step fits between two pictures, once three. What is left over is told here, so the camera
// and the dance move evenly.
export const lead90={time:0}
// Who is in the picture: whoever scored. After your pass too: the camera flying past him
// to you, at the other end of the attack, looked as if it had lost its way.
export function stage89(state,time=state.time||0){
  if(state.practice!=null||state.told90)return null
  const {hero}=state
  if(state.finish&&!state.enemyShot){
    if(state.goalTime==null)return null
    const t=time-state.goalTime-shots.joy.start
    if(t<=0)return null
    const mate=state.last&&state.last!==hero&&state.last.team==='home'?state.last:null
    // In a jump he needs room above his head: the banner stands there.
    const who=mate||hero,high=['salto','skok-w-trybuny'].includes(dance91(state,who))?{size:.27,feet:.82}:null
    return {...shots.joy,...high,kind:'joy',who,ease:glide(t/shots.joy.time),step:glide(t/shots.joy.time/.7),after:Math.max(0,t-shots.joy.time)}
  }
  const shot=state.phase==='end'&&shots[state.reaction88]
  if(!shot||state.whistle88==null)return null
  const t=time-state.whistle88-shot.start
  return t<=0?null:{...shot,kind:state.reaction88,who:hero,ease:glide(t/shot.time),step:glide(t/shot.time/.6),after:Math.max(0,t-shot.time)}
}
// v91: how a scorer celebrates. The hero in the way chosen in the career. Every partner has
// his own ways and takes one of them, so two goals of a match seldom look the same; the
// match keeps nothing, the same goal always gets the same dance. A finger on the lips is
// for a goal away from home. The hero is glad beside a partner who scored: never the same way.
const mates91=['taniec','slizg','serce','skrzyzowane','salto','skok-w-trybuny','cisza','kolyska']
const roll91=(state,p,n)=>{const v=Math.sin(((state.seed||0)>>>0)*1.7e-4+(p?.number||0)*12.9898+(state.minute||0)*3.17+n*78.233)*43758.5453;return v-Math.floor(v)}
// v92: the dance with the team is one: most of his team-mates dance where they stand.
export const crew92=(state,p)=>p!==state.hero&&p.team==='home'&&!p.gk&&state.last===state.hero&&!state.assist&&!state.pen47&&state.appearance?.joy==='taniec'&&roll91(state,p,4)<.75
export function dance91(state,p){
  const {hero,last,assist,appearance}=state,mate=last&&last!==hero?last:null
  if(p!==hero&&last===hero&&appearance?.joy==='taniec')return 'taniec'
  if(p===hero)return !mate&&!assist?appearance?.joy||'taniec':mate&&dance91(state,mate)==='taniec'?'skrzyzowane':'taniec'
  const roll=n=>roll91(state,p,n)
  const id=mates91[Math.floor(roll(1)*mates91.length)]
  // Two of them come half as often.
  return id==='cisza'&&!appearance?.away||['kolyska','skok-w-trybuny'].includes(id)&&roll(2)<.5?mates91[Math.floor(roll(3)*5)]:id
}
// The player leads the camera: from the place where he stood on the screen when it set off
// he moves in a straight line to the middle and grows evenly, whatever the camera of the
// match does meanwhile. `start` is his place and height on the screen at that moment and how
// far the picture was let down, `now` his place and height on the flat picture.
export function frame89(scene,start,now,w,h){
  const e=scene.ease,mix=(a,b)=>a+(b-a)*e,tall=Math.max(1,now.tall)
  const want=tall*clamp(h*scene.size/tall,1,4)
  const low=Math.min(h*scene.feet,h-118) // the caption keeps its place under his boots
  const scale=Math.max(1,start.tall**(1-e)*want**e/tall)
  // Nothing outside the drawn pitch comes into the picture.
  return {scale,x:clamp(mix(start.x,w/2)-scale*now.x,w-scale*w,0),y:clamp(mix(start.y,low)-scale*now.y,h-scale*h,Math.max(0,start.down)*(1-e))}
}
// Where a player is drawn. Whoever stands right in front of the hero of the picture steps
// aside while the camera travels, so nobody covers a celebration. He goes to one side and
// keeps to it, also when his last steps carry him across. Everybody else stays where the
// match left him, behind the scorer too: that is how a real picture looks.
const sides=new WeakMap()
export function aside89(scene,p,at=scene?.who){
  if(!scene||p===scene.who||p.team==='keeper')return 0
  const dx=p.x-at.x,dy=p.y-at.y
  let side=sides.get(p)
  if(side?.who!==scene.who||scene.ease<side.ease)sides.set(p,side={who:scene.who,way:dx<0?-1:1})
  side.ease=scene.ease
  const near=clamp((dy+.8)/.4,0,1)*clamp(7.5-dy,0,1)
  // v91: he is there before the camera, so his last step is over when the picture stands.
  return side.way*Math.max(0,2.6-side.way*dx)*near*(scene.step??scene.ease)||0
}
// The replay is slower than the match, so most of its pictures fall between two recorded
// ones. Every number that changed is set where it was at that moment: without it the ball
// and the players stood for one picture and jumped in the next.
function gaps(a,b,out,deep=2){
  for(const k in a){
    const p=a[k],q=b[k]
    if(typeof p==='number'){if(typeof q==='number'&&p!==q&&Number.isFinite(p)&&Number.isFinite(q))out.push([a,k,p,q-p])}
    else if(deep&&p&&q&&typeof p==='object'&&typeof q==='object'&&!Array.isArray(p))gaps(p,q,out,deep-1)
  }
  return out
}
const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
function between(a,b){
  const out=gaps(a.state.ball,b.state.ball,[]),{time,elapsed}=a.state
  // A player may keep a word about another one: only his own numbers.
  a.state.players.forEach((p,i)=>{
    gaps(p,b.state.players[i],out,p.team==='keeper'?1:0)
    const [face,pace]=a.poses[i],[later,next]=b.poses[i]
    if(face!=null&&later!=null)out.push([a.poses[i],0,face,turn(face,later)])
    if(pace&&next)gaps(pace,next,out,0)
  })
  out.push([a.state,'time',time,b.state.time-time],[a.state,'elapsed',elapsed,b.state.elapsed-elapsed])
  if(a.camera&&b.camera)gaps(a.camera,b.camera,out,0)
  return out
}
export function reel90(frames){
  const times=frames.map(f=>f.now);let at=-1,list=[]
  return {from:times[0],to:times.at(-1),at(time){
    let i=Math.max(0,at);while(i<frames.length-1&&times[i+1]<=time)i++
    const a=frames[i],b=frames[i+1]
    if(i!==at){at=i;list=b?between(a,b):[]}
    const k=b?clamp((time-times[i])/(times[i+1]-times[i]),0,1):0
    for(const [o,key,v,d] of list)o[key]=v+d*k
    a.now=time
    return a
  }}
}
