// v48: small rules of a career that were still missing: the weekly focus, the
// warning of the personal coach, rewards for every ten, a change of position,
// the farewell match and the comparison of finished careers.
import {far50} from './records27.mjs'
import {train35,full35,value35} from './growth35.mjs'
import {team,overall,target22} from './world.mjs'
const skills=['Szybkość','Siła','Technika','Wizja','Rzuty wolne']
const money=n=>Math.round(n*100)/100
export const focusCost48=6
// The skill that works in the background when the player skips his own session.
export function focusRound48(c,r,trained){
 const n=c.focus48
 if(n==null||trained||r.injury||full35(c,n)||c.energy<focusCost48+12)return 0
 const {points}=train35(c,n,.6)
 ;(c.lastTraining??={})[n]=c.played
 c.energy-=focusCost48
 c.log.push('Plan tygodnia · '+skills[n]+' +'+String(points).replace('.',',')+' · energia −'+focusCost48+'%')
 return points
}
// Skills that start to fade within three matches, soonest first.
export function warn48(c){
 if(c.age<21)return []
 const wait=c.shop?.life?.gym35?18:12
 return c.ability.map((_,n)=>{
  const idle=c.played-(c.lastTraining?.[n]??0),left=idle<wait?wait-idle:5-(idle-wait)%5
  const floor=(c.peaks?.[n]||c.ability[n])*.85
  return {n,name:skills[n],left,late:idle>=wait,safe:value35(c,n)<=floor+.01}
 }).filter(x=>x.left<=3&&!x.safe).sort((a,b)=>a.left-b.left)
}
// A small envelope from the coach for every ten goals, assists or clean sheets.
const tens=[['goals','goli','Gole'],['assists','asyst','Asysty'],['clean','czystych kont','Czyste konta']]
export function tens48(c,r){
 const w=c.world
 if(c.club48?.id!==w.me)c.club48={id:w.me,goals:0,assists:0,clean:0}
 const k=c.club48,out=[]
 const add={goals:r.goals||0,assists:r.assists||0,clean:Number(c.role==='Obrońca'&&!r.score[1])}
 for(const [key,many] of tens){
  const before=Math.floor(k[key]/10);k[key]+=add[key]
  const now=Math.floor(k[key]/10)
  if(now>before)out.push([now*10+' '+many+' w klubie',money(c.salary*(now-before))])
 }
 return out
}
export const roles48=['Napastnik','Skrzydłowy','Pomocnik','Obrońca']
// The position can change before the season gets going, with the coach's blessing.
export function moveBlock48(c){
 const w=c.world,league=w?.events?.find(e=>e.kind==='league'&&e.ids.includes(w.me))
 return !w?'Dostępne w świecie rozgrywek':c.moved48===c.season?'Pozycję zmienisz raz w sezonie':c.ties[0]<60?'Trener oczekuje 60 punktów zaufania':(league?.round||0)>8&&!w.end?'Zmiana jest możliwa do ósmej kolejki':''
}
export function position48(c,i){
 const to=roles48[i]
 if(!to||to===c.role||moveBlock48(c)||c.stage!=='hub'||c.seed!=null)return false
 c.past48=[...(c.past48||[]),c.role]
 c.role=to;c.moved48=c.season
 c.world.target22=target22({...c,archive:[]})
 c.ties[0]=Math.max(0,c.ties[0]-5)
 c.log.unshift('Nowa pozycja · '+to+' · trener −5')
 return true
}
// The last match, against friends from the whole career. Nothing counts any more.
export function farewell48(c,config,seed){
 return {...config,seed,trial:false,exercise:undefined,entry:0,limit:9,bye48:true,tie47:undefined,brief43:undefined,challenge:0,healthEnabled:false,final32:false,fatigue:0,
  keeper:.62,sharp41:undefined,units41:undefined,rivalStar:undefined,venue:'stadium',theme:null,atHome:true,neutral50:false,attendance:Math.round((config.capacity||20000)*.99),
  stake39:{title:'Mecz pożegnalny',text:'Cały stadion wstaje, zanim sędzia zacznie'}}
}
export function bye48(c,r){
 if(c.bye48||!r||r.seed!==c.byeSeed48)return false
 delete c.byeSeed48
 c.bye48={score:r.score,goals:r.goals||0,assists:r.assists||0,rating:r.rating}
 return true
}
// Finished careers next to each other. The best value of a row is marked.
export function compare48(list){
 if(list.length<2)return null
 const cut=list.slice(0,3)
 const rows=[['Mecze',p=>p.played],['Gole',p=>p.goals],['Asysty',p=>p.assists],['Sezony',p=>p.archive?.length||0],['Trofea',p=>p.world?.medals||0],['Występy w kadrze',p=>p.world?.caps||0],['Najdalszy gol w metrach',p=>far50(p).goal?.distance||0],['Najdalsze podanie w metrach',p=>far50(p).pass?.distance||0],['Najwyższa gwiazda',p=>p.highStar||0],['Majątek',p=>money((p.cash||0)+(p.savings23?.balance||0))]]
 return {names:cut.map(p=>p.name),rows:rows.map(([name,of])=>{const v=cut.map(of),best=Math.max(...v);return {name,values:v,best:best>0&&v.some(x=>x!==best)?v.map(x=>x===best):v.map(()=>false)}})}
}
// How much harder the league of an offer is than the present one.
export function forecast48(c,id,from=c.world.me){
 const w=c.world,now=w.next||w.divisions
 const mean=x=>{const ids=now.find(d=>d.includes(x))||[x];return ids.reduce((s,i)=>s+w.power[i],0)/ids.length}
 const gap=Math.round(mean(id)-overall(c)),step=Math.round(mean(id)-mean(from))
 return {gap,step,label:gap>=25?'Bardzo trudno':gap>=14?'Trudno':gap>=4?'Wymagająco':'Na twoim poziomie',tone:gap>=25?'low':gap>=14?'fair':'good'}
}
// Shirts of every club and of the national team.
export function shirts48(c){
 const list=[...new Set((c.history||[]).filter(g=>g.team&&!['national','qual'].includes(g.kind)).map(g=>g.team))]
 if(c.world?.caps)list.push(team(c.world.nation))
 return list
}
