// Fill both teams to eleven players. The players that a highlight needs stay
// first in their lists (hero, mates[0..1], defenders[0..2]). The others hold a
// slot of the team shape. The shape follows the ball, so extras drift with play.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))

// Away defends y=0. Lines are placed from the ball: 0 is the back line, 1 the
// midfield, 2 the strikers, 1.5 the row between them. Every rival has its own
// formation and keeps it for the whole match.
const row=(line,...list)=>list.map(([number,x])=>({number,x,line}))
export const FORMATIONS31=['4-4-2','4-3-3','5-3-2','3-5-2','4-2-3-1']
const AWAY=[
  [...row(0,[2,20],[3,6.5],[4,-6.5],[5,-20]),...row(1,[7,21],[6,7],[8,-7],[11,-21]),...row(2,[9,4],[10,-6])],
  [...row(0,[2,20],[3,6.5],[4,-6.5],[5,-20]),...row(1,[6,0],[7,11.5],[8,-11.5]),...row(2,[9,0],[10,18],[11,-18])],
  [...row(0,[2,22],[3,10.5],[4,0],[5,-10.5],[6,-22]),...row(1,[7,12],[8,0],[11,-12]),...row(2,[9,5],[10,-5])],
  [...row(0,[3,10.5],[4,0],[5,-10.5]),...row(1,[2,24],[7,11.5],[6,0],[8,-11.5],[11,-24]),...row(2,[9,5],[10,-5])],
  [...row(0,[2,20],[3,6.5],[4,-6.5],[5,-20]),...row(1,[6,6],[8,-6]),...row(1.5,[7,18],[10,0],[11,-18]),...row(2,[9,1])]
]
// Home attacks towards y=0. Attackers are placed against the away lines, not
// the ball, so the teams mix: the striker stands on the back line, wingers and
// inside forwards between the lines, the defenders behind the away strikers.
const part=(role,...list)=>list.map(([number,x])=>({number,x,role}))
export const HOME31=['4-3-3','4-4-2','3-5-2']
const HOME=[
  [...part('striker',[9,2]),...part('wing',[7,19],[11,-19]),...part('between',[8,10],[10,-10]),...part('pivot',[6,0]),
    ...part('fullback',[2,22],[3,-22]),...part('centre',[5,7],[4,-7])],
  [...part('striker',[9,6],[10,-6]),...part('wing',[7,21],[11,-21]),...part('pivot',[8,6],[6,-6]),
    ...part('fullback',[2,22],[3,-22]),...part('centre',[5,7],[4,-7])],
  [...part('striker',[9,5],[10,-6]),...part('wing',[7,23],[11,-23]),...part('between',[8,11],[2,-11]),...part('pivot',[6,0]),
    ...part('centre',[3,-13],[4,0],[5,13])]
]

function lines(ball,block=0){
  // Back line between the ball and goal, midfield a few metres goal-side of the
  // ball, strikers level with or just past it. `block` (-1..1) is how deep or
  // how high the rivals defend at this moment.
  const back=clamp(ball.y*(.42+.08*block),5.5,38)
  // In the final third the midfield has already been passed: it chases back.
  if(ball.y<30)return [back,ball.y+3.5,ball.y+11]
  const mid=clamp(Math.min(ball.y-4,back+11),back+5,64)
  const top=clamp(ball.y+4,mid+6,80)
  return [back,mid,top]
}
// A fixed personal offset per shirt so lines are never ruler-straight.
const jitter=(number,k)=>(((number*37+k*11)%7)-3)*.55

export function slot(team,number,ball,shape=[0,0]){
  const shift=clamp(ball.x,-24,24)
  const [back,mid,top]=lines(ball,shape[2])
  const rivals=AWAY[shape[1]]
  if(team==='home'){
    const s=HOME[shape[0]].find(p=>p.number===number)
    if(!s)return null
    const defence=clamp(Math.max(top+5,ball.y+15),20,96)
    // Deep in our half the attackers drop towards the ball to stay in reach.
    const y={
      striker:Math.max(back+.9,ball.y-34),wing:Math.max(back+2.6+Math.abs(jitter(number,1)),ball.y-26),
      between:Math.max((back+mid)/2+.5,ball.y-18),
      pivot:Math.max(mid+2.5,Math.min(ball.y+5,top),ball.y-10),fullback:defence-5,centre:defence
    }[s.role]
    const pull={striker:.35,wing:.25,between:.45,pivot:.5,fullback:.3,centre:.4}[s.role]
    let x=s.x+shift*pull+jitter(number,2)
    const py=clamp(y+jitter(number,3),3,97)
    // Attackers look for a gap: step sideways away from the nearest rival.
    if(s.role!=='centre'&&s.role!=='fullback'){
      let near=null,best=5.5
      for(const a of rivals){
        const q=away(a,ball,shift,[back,mid,top])
        const d=Math.hypot(q.x-x,q.y-py)
        if(d<best){best=d;near=q}
      }
      if(near)x+=(x>=near.x?1:-1)*(5.5-best)*.9
    }
    return {x:clamp(x,-31,31),y:py}
  }
  const s=rivals.find(p=>p.number===number)
  if(!s)return null
  return away(s,ball,shift,[back,mid,top])
}
function away(s,ball,shift,ys){
  const line=s.line%1?(ys[1]+ys[2])/2:ys[s.line]
  return {x:clamp(s.x*.92+shift*.5+jitter(s.number,4)*.6,-31,31),y:line+jitter(s.number,5)*.5}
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
  for(const [team,list,table] of [['home',s.mates,HOME[s.shape?.[0]||0]],['away',s.defenders,AWAY[s.shape?.[1]||0]]]){
    const used=new Set([team==='home'?s.hero.number:-1,...list.map(p=>p.number)])
    for(const {number} of table){
      if(used.has(number))continue
      const target=slot(team,number,ball,s.shape)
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
  return slot(p.team,p.number,s.ball,s.shape)||{x:p.x,y:p.y}
}
