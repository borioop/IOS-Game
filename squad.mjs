// Fill both teams to eleven players. The players that a highlight needs stay
// first in their lists (hero, mates[0..1], defenders[0..2]). The others hold a
// slot of the team shape. The shape follows the ball, so extras drift with play.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))

// Home attacks towards y=0. Offsets are metres from the ball (dx scales with ball.x).
const HOME=[
  {number:2,x:21,dy:19},{number:5,x:7.5,dy:23},{number:4,x:-7.5,dy:23},{number:3,x:-21,dy:19},
  {number:6,x:0,dy:11},{number:8,x:12,dy:3},{number:10,x:-12,dy:3},
  {number:7,x:19,dy:-12},{number:9,x:0,dy:-16},{number:11,x:-19,dy:-12}
]
// Away defends y=0 in a 4-4-2 block, compressed between the ball and its goal.
const AWAY=[
  {number:2,x:20,line:0},{number:3,x:6.5,line:0},{number:4,x:-6.5,line:0},{number:5,x:-20,line:0},
  {number:7,x:21,line:1},{number:6,x:7,line:1},{number:8,x:-7,line:1},{number:11,x:-21,line:1},
  {number:9,x:4,line:2},{number:10,x:-6,line:2}
]

function awayLine(ball,line){
  // Back line between the ball and goal, midfield a few metres goal-side of the
  // ball, strikers level with or just past it.
  const back=clamp(ball.y*.42,5.5,38)
  // In the final third the midfield has already been passed: it chases back.
  if(ball.y<30)return [back,ball.y+3.5,ball.y+11][line]
  const mid=clamp(Math.min(ball.y-4,back+11),back+5,64)
  const top=clamp(ball.y+4,mid+6,80)
  return [back,mid,top][line]
}

export function slot(team,number,ball){
  const shift=clamp(ball.x,-24,24)
  if(team==='home'){
    const s=HOME.find(p=>p.number===number)
    if(!s)return null
    return {x:clamp(s.x+shift*.42,-31,31),y:clamp(ball.y+s.dy,s.dy<0?8:3,97)}
  }
  const s=AWAY.find(p=>p.number===number)
  if(!s)return null
  return {x:clamp(s.x*.92+shift*.5,-31,31),y:awayLine(ball,s.line)}
}

const player=(team,number,x,y)=>({team,number,x,y,vx:0,vy:0,jump:0,dive:0,extra:true})

// Adds missing players. Slots too close to an existing player move aside.
export function fillSquad(s){
  const ball=s.ball
  const taken=[...s.players]
  const free=(x,y)=>{
    for(let k=0;k<6;k++){
      if(taken.every(p=>Math.hypot(p.x-x,p.y-y)>4.2))break
      x+=x>=ball.x?3.2:-3.2
      y+=1.6
    }
    return [clamp(x,-32,32),clamp(y,2,102)]
  }
  for(const [team,list,table] of [['home',s.mates,HOME],['away',s.defenders,AWAY]]){
    const used=new Set([team==='home'?s.hero.number:-1,...list.map(p=>p.number)])
    for(const {number} of table){
      if(used.has(number))continue
      const target=slot(team,number,ball)
      const [x,y]=free(target.x,target.y)
      const p=player(team,number,x,y)
      list.push(p)
      taken.push(p)
    }
  }
  if(!s.homeKeeper){
    s.homeKeeper=Object.assign(player('home',1,clamp(ball.x*.06,-2,2),101.8),{gk:true})
  }
  s.players=[s.hero,...s.mates,...s.defenders,s.keeper,s.homeKeeper]
  return s
}

// Off-the-ball shape for extras: jog to the slot, a little behind the ball's pace.
export function anchor(s,p){
  if(p.gk)return {x:clamp(s.ball.x*.06,-2.5,2.5),y:101.8}
  return slot(p.team,p.number,s.ball)||{x:p.x,y:p.y}
}
