import {create} from './game.mjs'
import {setupStage} from './chain.mjs'
import {KINDS,build,plan,fairPress} from './scenarios.mjs'
import {simulate,resultLines,chainLines,introLines,endLines,setupLines} from './commentary.mjs'

// Highlight kinds (see scenarios.mjs). Chains start deep (three actions) or in
// midfield (two).
export const TYPES=KINDS.map(k=>k.name)

// A seed and an index reproduce the whole highlight, including the contact path.
function generator(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}
function mirror(s){
  for(const p of [...s.players,s.ball]){p.x*=-1;p.vx*=-1}
}
// Every match draws its own twelve setups from the catalogue.
export function generate(seed,index=0,limit=12,entry=0,rights=null){
  let pick=plan(seed)[index]
  if(rights&&rights[TYPES[pick.type]]===false){
    const alternate=seedFor('shot',(seed+index+1)>>>0)
    pick=plan(alternate)[0]
  }
  const {setup}=pick
  const random=generator(seed^Math.imul(index+1,0x51633e2d))
  const s=build(setup,Math.floor(random()*4294967296))
  Object.assign(s,{matchSeed:seed,rights,index,limit,entry,minute:entry?Math.round(entry+index*(87-entry)/(limit-1)):limit===12?2+Math.floor(index*7.4+random()*5):Math.round(4+index*83/(limit-1)),final:index===limit-1})
  if(index===0)s.feed=introLines(s.minute,s.score,generator(seed^0x1b873593),rights?.edge).concat(setupLines(s,s.score))
  if(entry&&index===0)s.feed.splice(s.feed.length-setupLines(s,s.score).length,0,
    {minute:entry,text:'Trener daje znak. Wchodzisz z ławki!',tone:'info',score:s.score.slice()})
  return s
}

// A match seed that opens with a given kind: the first one at or after
// `from` (for ?kind= in the URL and for the action picker, which starts the
// search at a random seed so every pick gives a different setup).
export function seedFor(kind,from=0){
  const type=TYPES.indexOf(kind)
  if(type<0)return undefined
  for(let i=0;i<20000;i++){
    const seed=(from+i)>>>0
    if(plan(seed)[0].type===type)return seed
  }
}

// Copies what lasts for the whole match into the next state.
function carry(s,n,minute){
  n.score=s.score.slice()
  n.attrs={...s.attrs}
  n.skill=s.skill
  n.fatigue=Math.min(.85,Math.max(0,s.fatigue+.025-(s.minute<=45&&minute>45?.12:0)))
  Object.assign(n,{matchSeed:s.matchSeed,limit:s.limit,rights:s.rights,entry:s.entry,index:s.index,type:s.type,final:s.final,minute,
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
    fairPress(n)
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
  n.intro='Rzut rożny dla nas po interwencji bramkarza.'
  n.feed=resultLines(s,n.score,random).concat(setupLines(n,n.score))
  n.followed=true
  return n
}

export function advanceMatch(s){
  const n=generate(s.matchSeed,s.index+1,s.limit,s.entry,s.rights)
  const random=generator(s.seed^0xa511e9b3)
  const score=s.score.slice()
  const lines=resultLines(s,score,random)
  lines.push(...simulate(random,s.minute,n.minute,score,s.rights?.edge),...setupLines(n,score))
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
  lines.push(...simulate(random,s.minute,91,score,s.rights?.edge),...endLines(score))
  return {lines,score}
}
