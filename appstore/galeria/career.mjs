// The careers behind the App Store pictures: played by the bot of bot35.mjs, with
// the real rules. Only the club is chosen here, so that no kit in the pictures
// reminds anybody of a famous real one.
import {career35,players35} from '../../bot35.mjs'
import {rookie,sign,settle,resume,setup,absent,skip,activity} from '../../career.mjs'
import {accept,upcoming,team} from '../../world.mjs'
import {chooseStory} from '../../stories.mjs'
import {shopAction} from '../../shop.mjs'
import {kin37,turn37} from '../../kin37.mjs'
import {optionsFor,timeTogether} from '../../life.mjs'
import {leagues} from '../../season26.mjs'
import {hash31} from '../../transfers31.mjs'
const homes=[262,4,11,86,322,6]
// A good spell of matches with moves of every kind.
export function spell(c,n,{until,rate=8.1}={}){
 for(let i=0;i<n;i++){
  if(c.stage==='report'){if(c.world.end)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);resume(c)}
  if(until?.(c))break
  if(absent(c)){skip(c);continue}
  if(c.energy>=55)activity(c,i%5,3);if(c.energy<50)shopAction(c,'buyDrink0')
  if(c.age>=18&&optionsFor(c).length)timeTogether(c,0)
  setup(c);c.seed=11+i;const h=k=>hash31(c.seed,k),goals=h(1)<.55?h(2)<.3?2:1:0,assists=h(3)<.35?1:0,mine=goals+assists+(h(4)<.4?1:0),theirs=h(5)<.45?0:h(6)<.6?1:2
  const actions=[...Array(goals)].map((_,k)=>({kind:h(7+k)<.25?'header':'shot',ok:true,goal:true,minute:Math.round(12+h(9+k)*70),distance:Math.round(9+h(11+k)*20)})).concat([{kind:'pass',ok:true,minute:50,distance:26,assist:!!assists},{kind:'dribble',ok:true,minute:61},{kind:'tackle',ok:true,minute:70}])
  settle(c,{seed:c.seed,score:[mine,theirs],goals,assists,success:6,attempts:8,rating:Math.min(9.6,rate-1.2+goals*.7+assists*.5+(mine>theirs?.5:0)),completedPasses:6,passes:7,shots:goals+1,onTarget:goals+1,wonDuels:1,duels:1,tackles:1,minutes:90,energyUsed:22,actions,timeline:[],workRate:'medium'})
 }
 return c
}
const tidy=(c,name)=>{
 Object.assign(c,{name,number:9,stage:'hub',event:false});for(const k of ['seed','story','badgeNotice','previewSeed','scenes52'])delete c[k]
 c.health={bans:{},yellow:0};if(c.world.saga40)delete c.world.saga40.show;if(c.ev49)delete c.ev49.off
 return c
}
export function star(name,rounds=22,start=4,seasons=3){
 const {c}=career35(players35.great,seasons,start)
 // One more season, then the summer window with a real signature.
 spell(c,140);if(!c.world.end)throw Error('season')
 if(c.story!=null)chooseStory(c,0)||chooseStory(c,1);delete c.story
 const offer=c.world.market?.offers[0];if(!offer)throw Error('no offers')
 const pool=c.world.next||c.world.divisions,top=id=>leagues[pool.findIndex(ids=>ids.includes(id))]?.[2]===1
 offer.id=homes.find(id=>id!==c.world.me&&top(id));if(!accept(c,0))throw Error('no transfer');resume(c);spell(c,rounds)
 if(c.stage==='report'&&c.story!=null)chooseStory(c,0)||chooseStory(c,1)
 delete c.story;if(c.stage==='report'&&!c.world.end)resume(c)
 tidy(c,name);Object.assign(c,{energy:92,morale:88});Object.assign(kin37(c),{family:78,friend:71,seen:{family:turn37(c)-1,friend:turn37(c)-2}});c.shop={...c.shop,stock:3}
 return c
}
// The other side of a final in the pictures: a club of the same league, never the national
// team that may stand next in the calendar.
export const rival=c=>{const ids=c.world.divisions.find(d=>d.includes(c.world.me));return ids.find(id=>team(id)==='Leeds Weavers')??ids.find(id=>id!==c.world.me)}
export function young(name,rounds=0){
 const c=Object.assign(rookie(name,'Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;spell(c,rounds,{rate:7.4});if(c.stage==='report'){delete c.story;resume(c)}
 return tidy(c,name)
}
if(process.argv[1]?.endsWith('galeria/career.mjs')){const c=star('Jan Lis'),y=young('Jan Lis',3);for(const x of [c,y]){const f=upcoming(x);console.log(team(x.world.me),x.season,x.age,x.played,x.cash,x.salary,'goals',x.goals,f&&team(f.opponent),f?.t.name,'ties',x.ties,'love',!!x.life?.since,x.shop?.life,'honors',(x.archive||[]).flatMap(a=>a.honors).join('; ').slice(0,300))}}
