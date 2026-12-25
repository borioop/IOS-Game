import {rookie,sign,settle,resume,activity,absent,skip,setup} from './career.mjs'
import {overall,upcoming,division,accept,starRating} from './world.mjs'
import {leagues} from './season26.mjs'
import {shopAction} from './shop.mjs'
import {incident} from './health.mjs'
import {chooseStory} from './stories.mjs'
import {writeFileSync} from 'node:fs'
const runs=[]
for(const skill of [0,1,2]){
 let seed=119+skill
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const c=Object.assign(rookie('Bot','Pomocnik',8),{stage:'offer',trial:4,nationality:0})
 sign(c,0);c.event=false
 let gross=0,ad=0,missed=0,energy=0,attempts=0,first=null,injuries=0,cards=0
 const years=[],ratings=Array(11).fill(0)
 for(let step=0;c.season<=25;step++){
  if(step>3000)throw Error('calendar')
  const w=c.world,tier=leagues[division(w)][2]
  if(tier===1&&!first)first=c.age
  if(absent(c)){
   const before=c.cash
   if(!skip(c))throw Error('absence')
   gross+=c.cash-before;missed++
  }else{
   if(c.energy>=58)activity(c,c.ability.indexOf(Math.min(...c.ability)),skill+1)
   if(c.energy<48)shopAction(c,'buyDrink0')
   for(let i=0;i<4;i++)if(!c.shop?.deals[i])shopAction(c,'buyDeal'+i)
   if(!c.shop?.staff.agent)shopAction(c,'buyHireagent')
   if(!c.shop?.staff.physio)shopAction(c,'buyHirephysio')
   if(!c.shop?.wear)shopAction(c,'buyBoot3')
   c.seed=1+Math.floor(rand()*1e9)
   const f=upcoming(c),cfg=setup(c),before=c.cash
   const chance=.19+.12*skill+.002*(overall(c)-w.power[f.opponent])-.04
   let goals=0,assists=0,success=0,yellows=0,red=false,injury,used=0
   energy+=c.energy
   for(let i=0;i<cfg.limit;i++){
    used+=3.1;attempts++
    const ok=rand()<chance
    if(ok){success++;if(rand()<.18)goals++;else if(rand()<.12)assists++}
    const e=incident(c.seed,i,!ok&&rand()<.16,'medium',Math.min(1,cfg.fatigue+used/100),cfg.physio,yellows,cfg.hurt49)
    if(e.yellow)yellows++
    if(e.red||e.injury){red=e.red;injury=e.injury;break}
   }
   if(injury)injuries++
   cards+=yellows+Number(!!red&&!yellows)
   const rating=Math.min(10,5+success*.4+goals*.5+assists*.3)
   ratings[Math.floor(rating)]++
   const score=[goals+assists+Number(rand()<.55),Math.floor(rand()*4)]
   settle(c,{seed:c.seed,score,goals,assists,rating,success,energyUsed:Math.round(used),red,injury,yellows})
   gross+=c.cash-before;ad+=c.rewardBase
   if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1)
  }
  if(w.market){
   const pool=w.next||w.divisions
   const best=w.market.offers.map((o,i)=>[i,leagues[pool.findIndex(ids=>ids.includes(o.id))][2]]).sort((a,b)=>a[1]-b[1])[0]
   if(best[1]<tier||w.market.forced){const before=c.cash;accept(c,best[0]);gross+=c.cash-before}
  }
  if(w.end)years.push({objective:w.close22,season:c.season,tier,cash:+c.cash.toFixed(2),ad,gross:Math.round(gross),ovr:overall(c),sr:starRating(c),energy:Math.round(energy/c.played),opportunities:+(attempts/c.played).toFixed(2)})
  if(w.end&&c.age===40){if(w.market)throw Error("retirement");break}
  resume(c)
  if(!Number.isFinite(c.cash)||c.cash<0)throw Error('wallet')
 }
 runs.push({skill,age:c.age,played:c.played,kept:c.kept22||0,targets:c.targets22||0,first,missed,injuries,cards,ratings,years})
 writeFileSync(process.argv[2]||'balance.json',JSON.stringify(runs,null,2))
}
