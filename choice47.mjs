// v47: what the player chose on the pitch. Pure functions over a match state.
const goal=3.66
// How much of the goal is open from a place, less with every metre.
export function sight47(x,y){
  const angle=Math.abs(Math.atan2(goal-x,Math.max(.1,y))-Math.atan2(-goal-x,Math.max(.1,y)))
  return angle/(1+Math.hypot(x,y)/25)
}
const near=(p,list,r)=>list.some(d=>Math.hypot(d.x-p.x,d.y-p.y)<r)
// Distance of a point from the line of a pass.
function inLane(d,a,b){
  const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy||1
  const t=Math.max(0,Math.min(1,((d.x-a.x)*dx+(d.y-a.y)*dy)/l))
  return Math.hypot(d.x-a.x-t*dx,d.y-a.y-t*dy)<1.3
}
// A partner stands alone in a clearly better place and the way to him is free.
export function open47(s,line=-9){
  if(s.restart||!s.ball)return false
  const own=sight47(s.ball.x,s.ball.y)
  return (s.mates||[]).some(p=>{
    const value=sight47(p.x,p.y)
    return p!==s.hero&&!p.gk&&p.y>=line&&value>.42&&value>own*1.5&&!near(p,s.defenders,2.4)&&!s.defenders.some(d=>inLane(d,s.ball,p))
  })
}
// v50: how many partners a player notices grows with Vision. `null` means all.
export const seen50=v=>v==null||v>=.85?99:v<.3?1:v<.5?2:v<.7?3:4
// The nearest ones first. Who is not noticed is still there and can be found with a pass.
export function noticed50(s,p){
  const n=seen50(s.vision50)
  if(n>98)return true
  const far=q=>Math.hypot(q.x-s.ball.x,q.y-s.ball.y),d=far(p)
  return s.mates.filter(q=>q!==p&&q!==s.hero&&(!q.gk||s.passOnly)&&(far(q)<d||far(q)===d&&s.mates.indexOf(q)<s.mates.indexOf(p))).length<n
}
export const keen50=.7
// Boots with "Podkręcenie": a finger still bends the ball for a moment after the
// shot. `used` is how much of the bend is gone, in metres a second.
export const bend47=3.4
export function curl47(s,dx,used){
  const step=Math.max(-bend47-used,Math.min(bend47-used,dx*.032))
  s.ball.vx+=step
  return used+step
}
export const bends47=s=>s.phase==='flight'&&s.last===s.hero&&['shot','volley'].includes(s.kind)&&!s.finish&&s.saveTime==null&&s.ball.y>2&&!s.ball.inNet
