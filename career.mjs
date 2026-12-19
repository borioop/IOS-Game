import {recordRound,seasonEnd} from './league.mjs'
import {storyRound} from './stories.mjs'
import {shopRound,shopSetup} from './shop.mjs'
export const skills=['Szybkość','Siła','Technika','Wizja','Wolne']
export const clubs=['Port Gdynia','Sokół Brzeg','Fala Hel','Iskra Piła','Bór Puck','Świt Toruń']
export const costs={train:18,social:12,rest:22}
export function rookie(name,role,number){
  return {version:1,name,role,number,age:16,stage:'trial',club:null,energy:100,cash:0,
    ability:[17,15,19,18,14],ties:[54,50,35,0,0],week:0,season:1,goals:0,assists:0,
    table:clubs.map(()=>({pts:0,gf:0,ga:0})),morale:55,form:0,log:[],played:0}
}
export function offers(c){
  return [1,2,0].slice(0,1+Number(c.trial>=1)+Number(c.trial>=3))
}
export function sign(c,id){
  if(c.stage!=='offer'||!offers(c).includes(id))return
  Object.assign(c,{club:id,stage:'hub',salary:id===0?2:1,bonus:id===1?0:1,energy:100})
  if(id===1)c.ties[0]=38
  c.event=true
  c.log=['Pierwszy kontrakt · '+clubs[id]]
}
export function fixtures(week){
  const ring=[0,1,2,3,4,5]
  for(let i=0;i<week%5;i++)ring.splice(1,0,ring.pop())
  return [0,1,2].map(i=>[ring[i],ring[5-i]])
}
export function rival(c){
  return fixtures(c.week).find(p=>p.includes(c.club)).find(i=>i!==c.club)
}
export function ranking(c){
  return clubs.map((name,i)=>({name,i,...c.table[i]})).sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf)
}
export function activity(c,n,gain=2){
  if(c.stage!=='hub'||c.seed!=null)return
  const cost=n===5?costs.social:costs.train
  if(c.energy<cost)return
  if(n===5&&c.ties[1]>=100||n!==5&&c.ability[n]>=100)return
  c.energy-=cost
  if(n===5){
    c.ties[1]=Math.min(100,c.ties[1]+6)
    c.morale=Math.min(100,c.morale+4)
    c.log.unshift('Wspólny posiłek · drużyna +6, morale +4')
  }else{
    c.lastTraining??={}
    c.lastTraining[n]=c.played
    c.ability[n]=Math.min(100,c.ability[n]+gain)
    c.log.unshift(skills[n]+' +'+gain+' · trening')
  }
}
export function recovery(c){
  return Math.max(10,costs.rest-Math.max(0,c.age-30))
}
export function bench(c){
  return c.ties[0]<42||c.energy<12
}
export function setup(c){
  const trial=c.stage==='trial'
  const [v,p,t,w,f]=c.ability.map(x=>.38+x*.006)
  return shopSetup(c,{entry:!trial&&bench(c)?34:0,leftFoot:c.foot==='Lewa',workRate:c.rate||'medium',opponent:{defense:c.hard?85:55},seed:c.seed,number:c.number,trial,limit:trial?4:bench(c)?2+Math.floor(c.ties[1]/20):Math.min(12,7+Math.floor(c.ties[1]/20)),
    fatigue:1-Math.min(100,c.energy+recovery(c))/100,skill:.54+c.form*.012+c.morale*.002,
    keeper:(c.hard?.10:0)+(trial?.62:.62+.045*(5-rival(c))),
    attrs:{speed:v,acceleration:v,strength:p,technique:t,vision:w,finishing:(t+p)/2+(c.role==='Napastnik'?.06:0),
      passing:(w+t)/2+(c.role==='Pomocnik'?.06:0),dribbling:(v+t)/2,composure:t,stamina:v,heading:p,weakFoot:t,positioning:w+(c.role==='Obrońca'?.06:0)},free:f})
}
export function settle(c,r){
  if(c.seed==null||r.seed!==c.seed)return false
  delete c.seed
  c.report=r
  if(c.stage==='trial'){
    c.trial=Math.floor((c.tests||[]).reduce((a,b)=>a+b,0)/5)+r.goals*2+r.assists*2+r.success
    c.stage='offer'
    return true
  }
  const [a,b]=r.score
  const pay=c.salary+r.goals*c.bonus
  c.cash+=pay
  c.goals+=r.goals
  c.assists+=r.assists
  c.history??=[]
  c.history.push({season:c.season,week:c.week+1,club:c.club,opponent:rival(c),seed:r.seed,
    score:r.score,rating:r.rating,goals:r.goals,assists:r.assists,minutes:r.minutes,
    best:(r.actions||[]).filter(a=>a.goal).sort((a,b)=>b.distance-a.distance)[0]})
  c.played++
  const change=r.goals*2+r.assists*2+r.success-2
  c.form=Math.max(-10,Math.min(10,c.form+Math.sign(change)))
  c.morale=Math.max(0,Math.min(100,c.morale+(a>b?5:a<b?-3:0)))
  for(let i=0;i<3;i++)c.ties[i]=Math.max(0,Math.min(100,c.ties[i]+[change,r.success,r.goals*3+r.assists][i]))
  for(const [i,j] of fixtures(c.week)){
    const [x,y]=i===c.club?[a,b]:j===c.club?[b,a]:[(i+c.week*3+j)%4,(j+c.season+i*2)%4]
    for(const [id,g,h] of [[i,x,y],[j,y,x]]){
      const team=c.table[id]
      team.pts+=g>h?3:g===h?1:0
      team.gf+=g
      team.ga+=h
    }
  }
  c.energy=Math.max(0,Math.min(100,c.energy+recovery(c))+15-(r.energyUsed||0)+(r.drinkUsed?20:0))
  c.energy=Math.min(100,c.energy)
  c.log=['Wypłata +'+pay+' · pensja i gole','Trener '+(change>=0?'+':'')+change+' · skuteczność akcji','Drużyna +'+r.success+' · udane zagrania']
  const interval=c.hard?5:8
  if(c.played%interval===0)c.ability.forEach((v,i)=>{
    if(c.played-(c.lastTraining?.[i]??0)<interval)return
    const loss=Math.min(Math.max(0,v-1),1+(i<2?Math.max(0,Math.floor((c.age-28)/3)):0))
    c.ability[i]-=loss
    if(loss)c.log.push(skills[i]+' −'+loss+' · przerwa w treningu')
  })
  recordRound(c,r,clubs)
  shopRound(c,r)
  c.week++
  c.stage='report'
  if(c.week===10)seasonEnd(c,clubs)
  storyRound(c,r)
  return true
}
export function resume(c){
  if(c.stage!=='report')return
  delete c.story
  if(c.week===10){
    c.season++
    c.age++
    c.week=0
    c.table=rookie().table
  }
  c.stage='hub'
}

export function welcome(c,sing){
  if(!c.event)return
  c.event=false
  if(sing){
    c.ties[1]+=10
    c.morale+=5
    c.log.unshift('Występ w szatni · drużyna +10, morale +5')
  }else{
    c.energy=Math.min(100,c.energy+5)
    c.ties[1]+=3
    c.log.unshift('Rozmowa z kapitanem · drużyna +3')
  }
}
