// v89: after the whistle the camera goes to the player. He celebrates a goal, holds his
// head after a miss, gets his breath back or stays down hurt, and the picture glides to
// him from the place where the ball ended. The match itself knows nothing about it: the
// scene only reads the state, so the ball, the time and the result are never touched.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const glide=x=>{x=clamp(x,0,1);return x*x*x*(x*(6*x-15)+10)}
// start: seconds after the goal or the whistle, time: how long the camera travels,
// size: the figure as a part of the screen height, feet: where his boots stand.
const shots={
  joy:{start:.5,time:.72,size:.35,feet:.77},
  miss:{start:.12,time:.52,size:.38,feet:.78},
  tired:{start:.12,time:.7,size:.34,feet:.77},
  hurt:{start:.08,time:.55,size:.36,feet:.77}
}
// The dance begins when the camera sets off, so nobody misses its first step.
export const joyStart89=shots.joy.start-.08
// A reaction has only a moment before the next scene: it plays a little faster.
export const pace89={miss:1.45,tired:1,hurt:1.1}
// The opening of a replay: the whole swing from close by, then out after the ball.
export const replay89={kind:'swing',size:.3,feet:.7,after:0}
export const near89=(time,contact)=>1-glide((time-contact-40)/430)
// Who is in the picture: the scorer. After an assist you: the board above praises your pass.
export function stage89(state){
  if(state.practice!=null)return null
  const {hero,time=0}=state
  if(state.finish&&!state.enemyShot){
    if(state.goalTime==null)return null
    const t=time-state.goalTime-shots.joy.start
    if(t<=0)return null
    const mate=state.last&&state.last!==hero&&state.last.team==='home'?state.last:null
    return {...shots.joy,kind:'joy',who:mate&&!state.assist?mate:hero,ease:glide(t/shots.joy.time),after:Math.max(0,t-shots.joy.time)}
  }
  const shot=state.phase==='end'&&shots[state.reaction88]
  if(!shot||state.whistle88==null)return null
  const t=time-state.whistle88-shot.start
  return t<=0?null:{...shot,kind:state.reaction88,who:hero,ease:glide(t/shot.time),after:Math.max(0,t-shot.time)}
}
// From the camera of the match (a scale and a shift) to the player and nothing outside
// the drawn pitch: feet is where he stands on the flat picture, tall his height there.
export function frame89(scene,from,feet,tall,w,h){
  const [x,y]=feet
  const want=clamp(h*scene.size/Math.max(1,tall),1,4)*(1+.03*Math.min(1.6,scene.after))
  const low=Math.min(h*scene.feet,h-118) // the caption keeps its place under his boots
  const aim={scale:want,x:clamp(w/2-want*x,w-want*w,0),y:clamp(low-want*y,h-want*h,0)}
  const e=scene.ease,mix=(a,b)=>a+(b-a)*e
  return {scale:mix(from.scale,aim.scale),x:mix(from.x,aim.x),y:mix(from.y,aim.y)}
}
// Where a player is drawn. Whoever stands in front of the hero of the picture steps
// aside while the camera travels, so nobody covers a celebration.
export function aside89(scene,p){
  if(!scene||p===scene.who||p.team==='keeper')return 0
  const dx=p.x-scene.who.x,dy=p.y-scene.who.y
  return dy>-.6&&dy<7&&Math.abs(dx)<2.6?(dx<0?-1:1)*(2.6-Math.abs(dx))*scene.ease:0
}
