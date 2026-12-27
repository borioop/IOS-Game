// v47: the shoot-out of a level knockout tie. Five kicks each, then kick for
// kick. The player takes one of the first five himself, the rest is told.
function generator(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}
// Is it over after `n` kicks of ours and `m` of theirs, with these goals?
export function settled47(a,b,n,m){
  if(n<=5&&m<=5)return a>b+5-m||b>a+5-n
  return n===m&&a!==b
}
// taker: the first choice for penalties kicks as late as he surely still can.
export function draw47(seed,edge=0,taker=false){
  const random=generator(seed^0x31d5a9c7),first=random()<.5?0:1,rate=.75+Math.max(-1,Math.min(1,edge))*.05
  const ours=Array.from({length:40},()=>random()<rate),theirs=Array.from({length:40},()=>random()<1.5-rate)
  const plan={first,ours,theirs,slot:3}
  if(taker)for(const slot of [4,5]){
    const {tally,over}=told47({...plan,slot})
    if(over)break
    plan.slot=slot
    plan.before=tally
  }
  return plan
}
// The kicks before the player's own, or after it once he has kicked.
export function told47(plan,kick){
  const kicks=[],tally=[0,0],taken=[0,0]
  let over=false,passed=false
  for(let n=0;n<80&&!over;n++){
    const side=n%2?1-plan.first:plan.first,i=taken[side]
    const mine=side===0&&i===plan.slot-1
    if(mine&&kick==null)break
    const ok=mine?kick:(side?plan.theirs:plan.ours)[i]
    taken[side]++
    if(ok)tally[side]++
    if(kick==null||passed||mine)kicks.push({side,ok,number:taken[side],tally:tally.slice(),...(mine?{mine}:{})})
    if(mine)passed=true
    over=settled47(tally[0],tally[1],taken[0],taken[1])
  }
  return {kicks,tally,over}
}
const GOOD=['Pewnie, tuż przy słupku.','Bramkarz rzuca się w drugą stronę.','Mocno pod poprzeczkę!','Spokojnie po ziemi, w sam róg.']
const BAD=['Bramkarz broni!','Nad poprzeczką!','Słupek!','Za lekko, bramkarz łapie piłkę.']
export function lines47(plan,kicks,score,minute=120){
  return kicks.map(({side,ok,number,tally,mine})=>({minute,score:score.slice(),tone:'pen47',side,
    pen47:{side,ok,tally},
    text:(mine?ok?'Trafiasz! ':'Nie trafiasz. ':side?'Rywale, seria '+number+'. ':'Nasz zespół, seria '+number+'. ')+
      (mine?'':(ok?GOOD:BAD)[(number*3+side+(plan.ours.length?plan.ours.filter(Boolean).length:0))%4])}))
}
