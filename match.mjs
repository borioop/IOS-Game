import {create} from './game.mjs'
import {setupStage} from './chain.mjs'
import {KINDS,build,decode,plan,setupOf,fairPress,onside,fits47,line53,tilt53} from './scenarios.mjs'
import {buildOwn53,choose53} from './own53.mjs'
import {dice53} from './real53.mjs'
import {HOME31,FORMATIONS31} from './squad.mjs'
import {holdLine31} from './frame31.mjs'
import {clock31,at31,tick31,end31,next31} from './clock31.mjs'
import {simulate,resultLines,chainLines,introLines,endLines,setupLines} from './commentary.mjs'
import {draw47,told47,lines47} from './pens47.mjs'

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
// Late in the game the score decides what kind of moment comes next.
const ATTACK=['shot','header','volley','corner','breakaway','cross','cutback','rebound','cornerHeader','angle']
const GUARD=['defend','intercept','breakaway','overload','lob']
function fitScore(pick,random,minute,score,previous,role){
  const lead=score[0]-score[1],name=TYPES[pick.type]
  const want=minute>=68&&lead<0&&GUARD.slice(0,2).includes(name)&&random()<.75?ATTACK:minute>=68&&lead>0&&!GUARD.includes(name)&&random()<.42?GUARD:null
  const pool=(want||(pick.type===previous?ATTACK:null))?.filter(n=>TYPES.includes(n)&&TYPES.indexOf(n)!==previous&&fits47(n,role))
  if(!pool?.length)return pick
  const type=TYPES.indexOf(pool[Math.floor(random()*pool.length)])
  return {type,setup:setupOf(type,Math.floor(random()*KINDS[type].count))}
}
// Kick-off to full time with a level score: used when a highlight is opened
// on its own, without the match that led to it.
function neutral(seed,index,limit,entry,clock){
  const random=generator(seed^0x2f6b1d35)
  let tick=entry?tick31(entry,0,clock):0
  for(let i=0;i<=index;i++)tick=next31(random,tick,limit-i,[0,0],clock)
  return tick
}
// Both formations stay the same for the whole match.
export function shape31(seed){
  const random=generator(seed^0x4b1d7e23)
  return [Math.floor(random()*HOME31.length),Math.floor(random()*FORMATIONS31.length)]
}
// Every match draws its own setups from the catalogue and its own rhythm.
export function generate(seed,index=0,limit=12,entry=0,rights=null,live=null){
  const clock=live?.clock||clock31(seed)
  const tick=live?live.tick:neutral(seed,index,limit,entry,clock),{minute,added}=at31(tick,clock)
  // v47: the position decides what a match is made of.
  const role=rights?.role47
  let pick=plan(seed,role,tilt53(rights))[index%12]
  const random=generator(seed^Math.imul(index+1,0x51633e2d))
  if(live)pick=fitScore(pick,generator(seed^Math.imul(index+7,0x3c6ef35f)),minute,live.score,live.type,role)
  const right=TYPES[pick.type]==='freeCross'?'free':TYPES[pick.type]
  if(rights&&rights[right]===false){
    const alternate=seedFor({Skrzydłowy:'cross',Pomocnik:'chainMid',Obrońca:'chainDeep'}[role]||'shot',(seed+index+1)>>>0)
    pick=plan(alternate)[0]
  }
  const kind=TYPES[pick.type],sceneSeed=Math.floor(random()*4294967296),real=rights?.units53
  // v53: a defender and a midfielder also work in front of their own goal.
  const own=real&&choose53(kind,role,dice53(sceneSeed,index,53))
  const s=own?Object.assign(buildOwn53(own,sceneSeed,shape31(seed)),{type:pick.type,setup:pick.setup,options:{}}):build(pick.setup,sceneSeed,shape31(seed))
  s.kind53=own||kind
  if(real)line53(s,real.defence,rights.edge||0,dice53(sceneSeed,54))
  Object.assign(s,{matchSeed:seed,rights,index,limit,entry,minute,added,tick,clock,final:index===limit-1})
  if(index===0){
    const from=entry?tick31(entry,0,clock):0
    const opening=introLines(entry?from+1:tick,s.score,generator(seed^0x1b873593),rights?.edge,clock)
    if(entry)opening.push({minute:entry,text:'Trener daje znak. Wchodzisz z ławki!',tone:'info',score:s.score.slice()},
      ...simulate(generator(seed^0x7a1c9e25),from,tick,s.score,rights?.edge,clock))
    s.feed=opening.concat(setupLines(s,s.score))
  }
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

// Completed passes in a row. A shot or a duel in between does not end the run,
// a lost pass does.
const run33=s=>s.kick33&&!s.pass33?0:s.streak33||0
// Copies what lasts for the whole match into the next state.
function carry(s,n,minute){
  n.score=s.score.slice()
  n.attrs={...s.attrs}
  n.skill=s.skill
  n.fatigue=Math.min(.85,Math.max(0,s.fatigue+.025-(s.minute<=45&&minute>45?.12:0)))
  Object.assign(n,{matchSeed:s.matchSeed,limit:s.limit,rights:s.rights,entry:s.entry,index:s.index,type:s.type,final:s.final,bonus:s.bonus,minute,added:s.added,tick:s.tick,clock:s.clock,...(s.extra47?{extra47:1}:{}),
    wind:s.wind,attackSide:s.attackSide,finishAccuracy:s.finishAccuracy})
  n.keeper.skill=s.keeper.skill
  n.streak33=run33(s)
  return n
}

// Where a completed pass leads: behind the defence alone at the keeper, on the
// wing to a cross or a cut-back, through the middle to the edge of the box.
function finale33(s,random){
  const p=s.receiver,wing=Math.abs(p?.x||0)>14
  const name=/PLECY|ULICZK/.test(s.pass33?.title||'')&&!wing?random()<.6?'breakaway':null
    :wing?random()<.55?'cross':random()<.5?'cutback':null:null
  if(!name)return null
  const type=TYPES.indexOf(name),want=(p.x>0)
  for(let k=0;k<40;k++){
    const id=setupOf(type,Math.floor(random()*KINDS[type].count)),{options}=decode(id)
    if(options.side!=null?!!options.side===want:Math.abs(options.x-p.x*.4)<6)return Object.assign(build(id,Math.floor(random()*4294967296),s.shape),{kind53:name})
  }
  return null
}

// Same minute: the attack moves on after a completed pass.
export function nextInChain(s){
  const random=generator(s.seed^0x68e31da4)
  const stage=s.chain.stage+1
  const side=Math.max(-12,Math.min(12,(s.receiver?.x??0)*.55))
  let n
  if(stage===1){
    n=create(1,s.shape)
    n.seed=Math.floor(random()*4294967296)
    setupStage(n,1,side)
  }else{
    // Final third: shoot, or find a partner who finishes.
    n=finale33(s,random)
    if(n){
      n.chain={stage}
      carry(s,n,s.minute)
      n.feed=resultLines(s,n.score,random).concat(chainLines(s,n))
      return n
    }
    n=create(random()<.5?0:1,s.shape)
    n.seed=Math.floor(random()*4294967296)
    const dx=side*.45
    for(const p of n.players){
      if(p===n.keeper||p.gk)continue
      p.x=Math.max(-32,Math.min(32,p.x+dx))
    }
    n.ball.x+=dx
    holdLine31(n)
    onside(n)
    n.pressing=random()<.5
    fairPress(n)
    n.chain={stage}
    n.message='Pod polem karnym · strzelaj lub podaj'
    n.kind53='shot'
  }
  carry(s,n,s.minute)
  n.feed=resultLines(s,n.score,random).concat(chainLines(s,n))
  return n
}

// A tip over the bar or round the post gives a corner in the same minute.
export function followUp(s){
  const random=generator(s.seed^0x2545f491)
  const n=create(6,s.shape)
  n.seed=Math.floor(random()*4294967296)
  carry(s,n,s.minute)
  if(s.ball.x>0)mirror(n)
  n.intro='Rzut rożny dla nas po interwencji bramkarza.'
  n.feed=resultLines(s,n.score,random).concat(setupLines(n,n.score))
  n.followed=true
  return n
}

// Saves from before v31 know only the minute.
function clockOf(s){
  const clock=s.clock||clock31(s.matchSeed)
  return {clock,tick:s.tick??tick31(s.minute,0,clock)}
}
// One goal down or level at the end: sometimes there is still one last chance.
function lastChance(s){
  const {clock,tick}=clockOf(s),lead=s.score[0]-s.score[1]
  if(!s.final||s.bonus||s.limit>=11||lead>0||lead<-1||s.minute<62||tick>=end31(clock)-1)return false
  return generator(s.matchSeed^0x19d3b7a1)()<(lead<0?.42:.26)
}
export function advanceMatch(s){
  const {clock,tick}=clockOf(s),bonus=s.final
  const limit=bonus?s.limit+1:s.limit
  const score=s.score.slice()
  const random=generator(s.seed^0xa511e9b3)
  const lines=resultLines(s,score,random)
  const rhythm=generator(s.matchSeed^Math.imul(s.index+3,0x6c8e9cf5)^(score[0]*17+score[1]*101))
  const from=bonus?Math.max(tick,tick31(90,0,clock)-1):tick
  const next=next31(rhythm,from,limit-s.index-1,score,clock)
  const n=generate(s.matchSeed,s.index+1,limit,s.entry,s.rights,{tick:next,score,type:s.type})
  lines.push(...simulate(random,tick,next,score,s.rights?.edge,clock))
  if(bonus){
    n.bonus=true
    n.intro='Ostatnia szansa! '+(n.intro||'')
  }
  lines.push(...setupLines(n,score))
  n.score=score
  n.attrs={...s.attrs}
  n.skill=s.skill
  n.streak33=run33(s)
  n.fatigue=Math.min(.85,Math.max(0,s.fatigue+.025-(s.minute<=45&&n.minute>45?.12:0)))
  n.feed=lines
  return n
}

// What comes after a finished highlight: the next action, or null at full time.
export function proceed(s){
  if(s.chainNext&&s.chain&&s.chain.stage<2)return nextInChain(s)
  if(s.followUp==='corner')return followUp(s)
  if(!s.final||lastChance(s))return advanceMatch(s)
  return null
}

export function fullTime(s){
  const random=generator(s.seed^0x7feb352d)
  const score=s.score.slice()
  const lines=resultLines(s,score,random)
  const {clock,tick}=clockOf(s)
  lines.push(...simulate(random,tick,end31(clock)+1,score,s.rights?.edge,clock),...endLines(score,clock))
  return {lines,score}
}

// v47: a level knockout tie goes to extra time with one highlight in it, and
// then to penalties. `done` is what fullTime told about the ninety minutes.
export function extraTime47(s,done){
  const random=generator(s.seed^0x4d1c93b7),{clock}=clockOf(s),long={...clock,extra:30}
  const score=done.score.slice(),lines=done.lines.slice(0,-1),from=end31(clock)
  lines.push({minute:90,...(clock.second?{added:clock.second}:{}),text:'Po 90 minutach nie ma rozstrzygnięcia. Gramy dogrywkę!',score:score.slice(),tone:'half'})
  const tick=from+4+Math.floor(random()*24)
  const n=generate(s.matchSeed,s.index+1,s.index+2,s.entry,s.rights,{tick,score,type:s.type,clock:long})
  lines.push(...simulate(random,from,tick,score,s.rights?.edge,long),...setupLines(n,score))
  return Object.assign(n,{score,attrs:{...s.attrs},skill:s.skill,fatigue:s.fatigue,streak33:run33(s),bonus:true,final:true,extra47:1,feed:lines})
}
// After that highlight, or without it when the player has left the pitch.
export function over47(s){
  const random=generator(s.seed^0x7feb352d),score=s.score.slice(),{clock,tick}=clockOf(s)
  const lines=resultLines(s,score,random)
  lines.push(...simulate(random,tick,end31(clock)+1,score,s.rights?.edge,clock))
  return {lines,score}
}
export function rest47(s,done){
  const random=generator(s.seed^0x4d1c93b7),{clock}=clockOf(s),long={...clock,extra:30},score=done.score.slice()
  const lines=[{minute:90,...(clock.second?{added:clock.second}:{}),text:'Po 90 minutach nie ma rozstrzygnięcia. Gramy dogrywkę!',score:score.slice(),tone:'half'}]
  lines.push(...simulate(random,end31(clock),end31(long)+1,score,s.rights?.edge,long))
  return {lines,score}
}
// The kick of the player in the shoot-out. The others before him are told first.
export function spot47(s,{lines,score},plan,short=false){
  const at=short?90:120
  const type=TYPES.indexOf('penalty'),random=generator(s.seed^0x1f83d9ab)
  const n=build(setupOf(type,Math.floor(random()*KINDS[type].count)),Math.floor(random()*4294967296),s.shape)
  n.kind53='penalty'
  carry(s,n,at)
  const told=told47(plan)
  return Object.assign(n,{score:score.slice(),added:0,final:true,bonus:true,pen47:{...plan,tally:told.tally},intro:'',
    feed:lines.concat({minute:at,score:score.slice(),tone:'half',text:short?'Remis po 90 minutach. Dogrywki nie ma, o wszystkim zdecydują rzuty karne!':'Koniec dogrywki. O wszystkim zdecydują rzuty karne!'},lines47(plan,told.kicks,score,at),
      {minute:at,score:score.slice(),tone:'you',text:'Teraz ty. Podchodzisz do piłki na jedenastym metrze…'})})
}
