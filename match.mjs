import {create,startRun} from './game.mjs'
import {setupDuel} from './duel.mjs'
import {setupBuild} from './buildup.mjs'

// A seed and an index reproduce the whole highlight, including the contact path.
function generator(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}
function schedule(seed){
  const random=generator(seed)
  const order=[0,1,2,3,4,5,6,7,8,9,10,11]
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
}
export function generate(seed,index=0){
  const type=schedule(seed)[index]
  const random=generator(seed^Math.imul(index+1,0x51633e2d))
  const s=create([0,1,2,3,4,5,6,7,1,1,2,7][type])
  Object.assign(s,{seed:Math.floor(random()*4294967296),matchSeed:seed,index,type,
    minute:2+Math.floor(index*7.4+random()*5),final:index===11,
    wind:(random()-.5)*4,attackSide:random()<.5?-1:1,finishAccuracy:random()})
  s.keeper.skill=.56+random()*.38
  if(type===8||type===9)setupBuild(s,type===9)
  else if([2,7,10,11].includes(type)){
    startRun(s)
    s.duo=type>=10
    s.pair=s.duo && random()<.65
    if(s.duo)setupDuel(s)
    else if(!s.defending)s.defenders[0].x=random()*1.8-.9
  }else{
    if([0,1,3,4].includes(type)){
      const dx=(random()-.5)*(type===3?4:8),dy=(random()-.5)*(type===3?2:5)
      for(const p of [s.hero,s.ball]){p.x+=dx;p.y+=dy}
      for(const p of s.defenders){
        p.x+=type===4?dx*.55:(random()-.5)*3
        p.y+=type===4?dy:(random()-.5)*2
      }
      s.pressing=type===1 || (type===0&&random()<.6)
    }
    for(const p of s.mates){
      p.x+=random()*3-1.5
      p.y+=random()*2-1
    }
    if(type===5)s.ball.vx=8+random()*4
    if(type!==6&&random()<.5){
      for(const p of [...s.players,s.ball]){p.x*=-1;p.vx*=-1}
    }
  }
  s.keeper.x+=random()*.65-.325
  return s
}
export function advanceMatch(s){
  const n=generate(s.matchSeed,s.index+1)
  n.score=s.score.slice()
  n.attrs={...s.attrs}
  n.skill=s.skill
  n.fatigue=Math.min(.85,Math.max(0,s.fatigue+.025-(s.minute<=45&&n.minute>45?.12:0)))
  const random=generator(s.seed^0xa511e9b3)
  for(let minute=s.minute+1;minute<n.minute;minute++){
    if(random()<.11){
      const side=random()<.5?0:1,goal=random()<.17
      n.events.push({minute,side,goal})
      if(goal)n.score[side]++
    }
  }
  return n
}
