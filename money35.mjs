// v35: wages, the bills of a rich player, his companies and the club he grew up
// supporting. Results follow from decisions, nothing here is a lottery.
import {upkeep35} from './shop.mjs'
import {countries,leagues,teams} from './season26.mjs'
import {base31} from './ratings31.mjs'
import {hash31} from './transfers31.mjs'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
// What a club pays for one match. Strong clubs pay many times more, but the full
// rate is for an established star, not for a seventeen-year-old after one good year.
export function wage35({interest,power,star,age,share=1/24}){
  const level=2**(Math.max(0,power-45)/10)-1
  const standing=clamp(.1+.09*star,0,1)*(age<=18?.5:age<=20?.7:age<=22?.85:1)
  // v54: from 32 on a contract gets shorter and thinner.
  return (interest+power)*share*(1+level*standing)*(age<32?1:Math.max(.25,.92-.09*(age-32)))
}
export const firms35=[
  {id:'bistro',name:'Restauracja',price:2500,season:4,text:'Stolik dla rodziny, drużyny i sąsiadów'},
  {id:'brand',name:'Linia odzieżowa',price:9000,season:7,text:'Twój numer na bluzach i czapkach'},
  {id:'school',name:'Szkółka piłkarska',price:25000,season:10,text:'Twoje ćwiczenia, twoi trenerzy'}
]
export const plans35={
  grow:{name:'Rozwijaj firmę',text:'Bez wypłaty. Od przyszłego sezonu wyższy zysk.'},
  pay:{name:'Wypłać zysk',text:'Stała wypłata na koniec sezonu.'},
  face:{name:'Zostań twarzą firmy',text:'Zysk wyższy o 60%. Kibice −5, wymaga 70 pkt u kibiców.'}
}
export const top35=6
export function profit35(firm,level,plan='pay'){
  return plan==='grow'?0:Math.round(firm.price*(.06+.015*level)*(plan==='face'?1.6:1))
}
// Works of the childhood club: one a season, in this order.
export const works35=[
  ['Nowe stroje i piłki',100],['Boisko ze sztuczną trawą',300],['Akademia dla dzieci',800],['Nowa trybuna',2000],
  ['Sztab i skauci',5000],['Baza treningowa',12000],['Nowoczesny stadion',30000],['Fundusz transferowy',50000]
]
export function work35(level){return works35[Math.min(level,works35.length-1)]}
// Three small clubs from the player's country, always the same three.
export function homes35(c){
  const at=countries.indexOf(teams[c.world?.nation]?.[0])
  const land=at>=0?at:c.origin||0
  const pool=leagues.filter(l=>l[1]===land&&l[2]===3).flatMap(l=>l[3]).filter(id=>!/ (U\d+|II|III|B)( |$)/.test(teams[id][0]))
  return pool.map(id=>[id,hash31(id,c.number||0,String(c.name||'').length)]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(a=>a[0])
}
// Money lifts the club slowly. It still has to win its matches to go up.
export function homePower35(c,id,power){
  const h=c.home35
  return h&&h.id===id&&h.level?Math.max(power,Math.min(86,Math.round(base31[id]+h.level*5.5))):power
}
// End of the season: companies pay out, houses and cars cost.
export function yearEnd35(c){
  let income=0
  const lines=[]
  for(const firm of firms35){
    const f=c.firms35?.[firm.id]
    if(!f)continue
    const plan=f.plan==='face'&&c.ties[2]<70?'pay':f.plan
    if(plan==='grow')f.level=Math.min(top35,f.level+1)
    const gain=profit35(firm,f.level,plan)
    if(plan==='face')c.ties[2]=Math.max(0,c.ties[2]-5)
    if(plan==='grow'&&f.level===top35)f.plan='pay'
    f.earned=(f.earned||0)+gain
    income+=gain
    lines.push([firm.name,gain,plan])
  }
  c.cash=Math.round((c.cash+income)*100)/100
  const bill=upkeep35(c),paid=Math.min(bill,Math.floor(c.cash))
  if(bill){
    c.cash=Math.round((c.cash-paid)*100)/100
    if(paid<bill)c.shop.arrears35=(c.shop.arrears35||0)+bill-paid
  }
  return {income,lines,bill,paid}
}
// v50: a place among the best scorers and passers of the league pays extra wages.
export const podium50=[3,2,1]
// rows: every player of the league with g, a and no id for the player himself.
export function places50(rows){
 const me=rows.find(p=>!p.id)
 return ['g','a'].map(key=>me?.[key]?1+rows.filter(p=>p[key]>me[key]).length:0)
}
export const prize50=(places,salary)=>places.reduce((n,p)=>n+(podium50[p-1]||0)*salary,0)
