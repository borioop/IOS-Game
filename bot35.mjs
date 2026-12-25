// A career played without pictures: how money, skills and clubs develop over the
// years. node bot35.mjs [seasons] prints one table per kind of player.
import {rookie,sign,settle,resume,activity,absent,skip,setup} from './career.mjs'
import {overall,upcoming,division,accept,starRating,team} from './world.mjs'
import {leagues} from './season26.mjs'
import {hash31} from './transfers31.mjs'
import {shopAction} from './shop.mjs'
import {incident} from './health.mjs'
import {chooseStory} from './stories.mjs'
import {potential35} from './growth35.mjs'
import {offers43,takeDare43} from './dare43.mjs'
import {double46,open62} from './ads46.mjs'
// skill: how often a move works. drill: result of a training from 0 to 3.
// every: how much energy the player keeps before a training.
export const players35={
  weak:{skill:0,drill:1,energy:58,role:'Napastnik'},
  good:{skill:1,drill:2,energy:58,role:'Pomocnik'},
  great:{skill:2,drill:3,energy:58,role:'Napastnik'}
}
// watch: takes the advert after every match and for the second training.
export function career35({skill,drill,energy,role,dare,watch},seasons,start=1){
  let seed=119+skill*7+start*1009,ads=0
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const c=Object.assign(rookie('Bot '+start,role,8),{stage:'offer',trial:4,nationality:0})
  const years=[]
  sign(c,0);c.event=false
  for(let step=0;c.season<=seasons&&step<3000;step++){
    const w=c.world,tier=leagues[division(w)][2]
    if(absent(c))skip(c)
    else{
      const train=()=>c.energy>=energy&&activity(c,c.ability.indexOf(Math.min(...c.ability)),drill)
      train()
      if(watch&&c.energy>=energy&&open62(c))train()
      if(c.energy<48)shopAction(c,'buyDrink0')
      for(let i=0;i<4;i++)if(!c.shop?.deals[i])shopAction(c,'buyDeal'+i)
      for(const key of ['agent','physio','coach'])if(!c.shop?.staff[key])shopAction(c,'buyHire'+key)
      if(!c.shop?.wear)shopAction(c,'buyBoot3')
      c.seed=1+Math.floor(rand()*1e9)
      const f=upcoming(c),cfg=setup(c),chance=.15+.12*skill+.002*(overall(c)-w.power[f.opponent])
      const actions=[]
      let goals=0,assists=0,success=0,yellows=0,used=0,red=false,injury
      for(let i=0;i<cfg.limit;i++){
        used+=3.1
        const ok=rand()<chance
        // What kind of move it was. A second generator keeps the careers as they were.
        const h=hash31(c.seed,i*7+3),kind=['pass','pass','shot','shot','shot','header','dribble','tackle'][Math.floor(h*8)],g=goals
        if(ok){success++;if(rand()<.3)goals++;else if(rand()<.2)assists++}
        const goal=goals>g,shot=goal&&!['shot','header'].includes(kind)?'shot':kind
        actions.push({kind:shot,ok,goal,minute:Math.max(cfg.entry||1,Math.round((i+1)*90/(cfg.limit+1))),...(['shot','header'].includes(shot)?{distance:shot==='header'?7:Math.round(9+hash31(c.seed,i*7+5)*19)}:{})})
        const e=incident(c.seed,i,!ok&&rand()<.16,'medium',Math.min(1,cfg.fatigue+used/100),cfg.physio,yellows,cfg.hurt49)
        if(e.yellow)yellows++
        if(e.red||e.injury){red=e.red;injury=e.injury;break}
      }
      settle(c,{seed:c.seed,score:[goals+assists+Number(rand()<.55),Math.floor(rand()*3)],goals,assists,success,
        rating:Math.min(10,5+success*.4+goals*.5+assists*.3),completedPasses:success,passes:success+1,shots:goals+1,
        energyUsed:Math.round(used),red,injury,yellows,actions,minutes:90,timeline:[]})
      ads+=c.rewardBase||0
      if(watch)double46(c,c.report.seed)
      if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1)
    }
    if(w.market){
      const pool=w.next||w.divisions,level=o=>leagues[pool.findIndex(ids=>ids.includes(o.id))][2]
      const best=w.market.offers.map((o,i)=>[i,level(o),w.power[o.id]]).sort((a,b)=>a[1]-b[1]||b[2]-a[2])[0]
      if(best&&(best[1]<tier||w.market.forced||best[2]>w.power[w.me]+3))accept(c,best[0])
    }
    if(w.end)years.push({season:c.season,age:c.age,tier,team:team(w.me),cash:Math.round(c.cash*100),ads:Math.round(ads*100),
      salary:Math.round(c.salary*100),ovr:Math.round(overall(c)),potential:potential35(c),star:starRating(c),goals:c.goals})
    if(w.end&&c.age===40)break
    resume(c)
    if(dare!=null&&offers43(c).length)takeDare43(c,(dare+c.season)%offers43(c).length)
    if(!Number.isFinite(c.cash)||c.cash<0)throw Error('Portfel poniżej zera')
  }
  return {c,years}
}
if(process.argv[1]?.endsWith('bot35.mjs')){
  const [,,seasons=10,start=1,only]=process.argv
  if(only){
    const {c,years}=career35(players35[only],+seasons,+start)
    console.log(JSON.stringify({years,finances:c.finances}))
  }else for(const [name,p] of Object.entries(players35)){console.log(name);console.table(career35(p,+seasons,+start).years)}
}
