// Use live match states and physics with only the players needed at this station.
// v63: the drill grows with the skill it trains (step63 in growth35.mjs): farther from
// the goal, one more man in the way and, from the third step on, wind that the
// screen shows. Below that the training ground is calm.
export function preparePractice(s,exercise,attempt,step=0){
  const windy=step>1&&[1,2,3,4].includes(exercise)
  s.wind=windy?Math.sign(Math.sin(s.seed)||1)*(step===2?1.2:2.2):0
  s.practice=exercise
  s.venue='training'
  s.pressing=false
  s.shotOnly=[1,2,4,5].includes(exercise)
  const {hero,keeper,ball}=s
  if(s.shotOnly&&exercise!==5){
    // Use the existing scenario seed to vary angle and distance within each band.
    const u=((s.seed>>>0)%997)/997
    const radius=(exercise===4?18:exercise===2?7:8)+attempt*(exercise===4?3:5)+u*2+step*1.2
    const angle=Math.sin(s.seed)*(.17+.09*attempt)
    const x=radius*Math.sin(angle),y=radius*Math.cos(angle)
    hero.x+=x-ball.x
    hero.y+=y-ball.y
    Object.assign(ball,{x,y})
    keeper.x=Math.max(-1.3,Math.min(1.3,x*.12))
    s.range=Math.round(radius)
  }
  const place=(p,x,y)=>Object.assign(p,{x,y,vx:0,vy:0,extra:false,wall:false,run33:null,calls33:false,open33:false})
  if(exercise===5){
    s.range=11
    s.mates=[]
    s.defenders=[]
    hero.x-=ball.x
    hero.y+=11-ball.y
    Object.assign(ball,{x:0,y:11})
    keeper.x=0
  }else if(exercise===0){
    s.mates=[]
    s.defenders=s.defenders.slice(0,1)
    s.duelPlayers=[hero,...s.defenders]
  }else if(exercise===3){
    s.mates=s.mates.slice(0,2)
    s.look33=null
    s.play33=null
    s.message='Podaj do partnera'
    s.mates.forEach((p,i)=>place(p,ball.x+(i?1:-1)*8,ball.y-12-i*5-step))
    s.defenders=s.defenders.slice(0,attempt+(step>1?1:0))
    s.defenders.forEach((p,i)=>place(p,ball.x+[-3,4,0][i],ball.y-9-i*3))
  }else{
    s.mates=[]
    const wall=exercise===4
    s.defenders=s.defenders.slice(0,wall?Math.min(4,2+attempt+(step>2?1:0)):Math.min(2,attempt+(step>2?1:0)))
    const length=Math.hypot(ball.x,ball.y)
    const dx=ball.x/length,dy=ball.y/length
    s.defenders.forEach((p,i)=>{
      const side=wall?(i-(s.defenders.length-1)/2)*.68:(i?1:-1)*2.1
      const d=wall?9.15:length*.49
      place(p,ball.x-d*dx+side*dy,ball.y-d*dy-side*dx)
      p.wall=wall
    })
  }
  s.players=[hero,...s.mates,...s.defenders,...(s.shotOnly?[keeper]:[])]
  s.homeKeeper=null
  return s
}
