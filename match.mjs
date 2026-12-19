import {create} from './game.mjs'
import {setupDuel} from './duel.mjs'
import {setupStage} from './chain.mjs'
import {simulate,resultLines,chainLines,introLines,endLines} from './commentary.mjs'

// Highlight types. Chains start deep (three actions) or in midfield (two).
export const TYPES=['shot','press','dribble','header','free','intercept','corner','defend','chainMid','chainDeep','penalty','volley']
const SCENARIO=[0,1,2,3,4,5,6,7,1,1,8,9]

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
function mirror(s){
  for(const p of [...s.players,s.ball]){p.x*=-1;p.vx*=-1}
}
export function generate(seed,index=0){
  const type=schedule(seed)[index]
  const random=generator(seed^Math.imul(index+1,0x51633e2d))
  const s=create(SCENARIO[type])
  Object.assign(s,{seed:Math.floor(random()*4294967296),matchSeed:seed,index,type,
    minute:2+Math.floor(index*7.4+random()*5),final:index===11,
    wind:(random()-.5)*4,attackSide:random()<.5?-1:1,finishAccuracy:random()})
  s.keeper.skill=.56+random()*.38
  if(type===8||type===9)setupStage(s,type===9?0:1)
  else if(type===2||type===7){
    if(random()<.5)mirror(s)
    setupDuel(s)
  }else{
    if([0,1,3,4].includes(type)){
      const dx=(random()-.5)*(type===3?4:8),dy=(random()-.5)*(type===3?2:5)
      for(const p of [s.hero,s.ball]){p.x+=dx;p.y+=dy}
      for(const p of s.defenders){
        if(p.extra)continue
        p.x+=type===4?dx*.55:(random()-.5)*3
        p.y+=type===4?dy:(random()-.5)*2
      }
      s.pressing=type===1 || (type===0&&random()<.6)
    }
    for(const p of s.mates){
      if(p.extra)continue
      p.x+=random()*3-1.5
      p.y+=random()*2-1
    }
    if(type===5)s.ball.vx=8+random()*4
    if(type!==6&&type!==10&&random()<.5)mirror(s)
  }
  if(type!==10)s.keeper.x+=random()*.65-.325
  if(index===0)s.feed=introLines(s.minute,s.score,generator(seed^0x1b873593))
  return s
}

// Copies what lasts for the whole match into the next state.
function carry(s,n,minute){
  n.score=s.score.slice()
  n.attrs={...s.attrs}
  n.skill=s.skill
  n.fatigue=Math.min(.85,Math.max(0,s.fatigue+.025-(s.minute<=45&&minute>45?.12:0)))
  Object.assign(n,{matchSeed:s.matchSeed,index:s.index,type:s.type,final:s.final,minute,
    wind:s.wind,attackSide:s.attackSide,finishAccuracy:s.finishAccuracy})
  n.keeper.skill=s.keeper.skill
  return n
}

// Same minute: the attack moves on after a completed pass.
export function nextInChain(s){
  const random=generator(s.seed^0x68e31da4)
  const stage=s.chain.stage+1
  const side=Math.max(-12,Math.min(12,(s.receiver?.x??0)*.55))
  let n
  if(stage===1){
    n=create(1)
    n.seed=Math.floor(random()*4294967296)
    setupStage(n,1,side)
  }else{
    // Final third: shoot, or find a partner who finishes.
    n=create(random()<.5?0:1)
    n.seed=Math.floor(random()*4294967296)
    const dx=side*.45
    for(const p of n.players){
      if(p===n.keeper||p.gk)continue
      p.x=Math.max(-32,Math.min(32,p.x+dx))
    }
    n.ball.x+=dx
    n.pressing=random()<.5
    n.chain={stage}
    n.message='Pod polem karnym · strzelaj lub podaj'
  }
  carry(s,n,s.minute)
  n.feed=resultLines(s,n.score,random).concat(chainLines(s,n))
  return n
}

// A tip over the bar or round the post gives a corner in the same minute.
export function followUp(s){
  const random=generator(s.seed^0x2545f491)
  const n=create(6)
  n.seed=Math.floor(random()*4294967296)
  carry(s,n,s.minute)
  if(s.ball.x>0)mirror(n)
  n.feed=resultLines(s,n.score,random)
  n.followed=true
  return n
}

export function advanceMatch(s){
  const n=generate(s.matchSeed,s.index+1)
  const random=generator(s.seed^0xa511e9b3)
  const score=s.score.slice()
  const lines=resultLines(s,score,random)
  lines.push(...simulate(random,s.minute,n.minute,score))
  n.score=score
  n.attrs={...s.attrs}
  n.skill=s.skill
  n.fatigue=Math.min(.85,Math.max(0,s.fatigue+.025-(s.minute<=45&&n.minute>45?.12:0)))
  n.feed=lines
  return n
}

// What comes after a finished highlight: the next action, or null at full time.
export function proceed(s){
  if(s.chainNext&&s.chain&&s.chain.stage<2)return nextInChain(s)
  if(s.followUp==='corner')return followUp(s)
  if(!s.final)return advanceMatch(s)
  return null
}

export function fullTime(s){
  const random=generator(s.seed^0x7feb352d)
  const score=s.score.slice()
  const lines=resultLines(s,score,random)
  lines.push(...simulate(random,s.minute,91,score),...endLines(score))
  return {lines,score}
}
