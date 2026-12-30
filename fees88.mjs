// v88: what clubs pay each other for a player, in millions of euros. The wages of the
// game stay as they are; the fee follows the real market: how good a player is and what
// he shows, his age and what he can still become, his prizes, his contract, and both
// clubs, the one that must sell and the one that can pay.
import {teams} from './season26.mjs'
import {leagues,money90} from './lands90.mjs'
import {hash31} from './transfers31.mjs'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
// Between two points of a table the value grows evenly in percent.
const curve=(points,x)=>{
 if(x<=points[0][0])return points[0][1]
 const i=points.findIndex(([a])=>x<=a)
 if(i<0)return points.at(-1)[1]
 const [a,p]=points[i-1],[b,q]=points[i]
 return p*(q/p)**((x-a)/(b-a))
}
// A player of 26 in the middle of his contract: his level on the scale of the clubs.
const level88=[[20,.01],[30,.025],[40,.09],[50,.35],[55,.8],[60,1.8],[65,3.8],[70,7],[75,12.5],[80,22],[84,34],[88,54],[92,85],[96,130],[100,180]]
const ages88=[[16,1.2],[18,1.35],[19,1.35],[20,1.3],[22,1.2],[24,1.1],[26,1],[27,.92],[28,.82],[29,.68],[30,.54],[31,.42],[32,.31],[33,.22],[34,.15],[35,.1],[36,.07],[37,.05],[40,.03]]
const left88=[[.01,.66],[.5,.72],[1,.85],[1.5,.91],[2,.97],[2.5,1],[3,1.05],[4,1.1]]
const roles88={Napastnik:1.08,Skrzydłowy:1.06,Pomocnik:1,Obrońca:.88,Bramkarz:.6}
// The most a club of this strength has ever put on the table, before its country counts.
const purse88=[[30,.03],[40,.15],[50,.7],[60,3.5],[65,7],[70,13],[74,23],[78,45],[82,88],[86,145],[90,230],[94,330],[99,430]]
// Poland, England, Spain, Italy, Germany, France, then the countries of v90 with numbers of their own.
const more90=key=>money90.map(m=>m[key])
const rich88=[.13,1.3,1,.9,1,.45].concat(more90('rich')),keen88=[.8,1.15,1,.96,1,.96].concat(more90('keen')),firm88=[.68,1.06,1,1,1,.97].concat(more90('firm'))
// Below the first league there is less television money: Poland, everybody else.
const tier88=(n,tier)=>(money90[n-6]?.share||(n?[1,.4,.15]:[1,.75,.5]))[tier-1]??1
// The records of the summer of 2026, by country and level. The one of the world is from 2017.
const book88=[[6,1.2,.3],[145,35,18],[135,14,1],[117,12,1],[100,14,1.5],[222,12,1]].concat(more90('book'))
export const world88=222
export const round88=m=>m>=100?Math.round(m):m>=10?Math.round(m*2)/2:m>=1?Math.round(m*10)/10:m>=.1?Math.round(m*40)/40:Math.max(.005,Math.round(m*200)/200)
export const money88=m=>m>=1?m.toLocaleString('pl-PL',{maximumFractionDigits:1})+'\u00a0mln\u00a0€':Math.round(m*1000).toLocaleString('pl-PL')+'\u00a0tys.\u00a0€'
// What the market thinks of the level: the skills, and the numbers where they were made.
// Prizes are a reason of their own, so that every percent on the card is the true one.
export const level88Of=({ability,output,previous,league})=>.4*ability+.6*clamp(league+((previous==null?output:.78*output+.22*previous)-30)*.22,20,100)
// The others are known by their level alone, and very few of them are worth a fortune.
export const rival88=level=>Math.min(level,80+(level-80)*.76)
// The prizes of the last three seasons, the newest first. An older one still counts, but less.
const prizes88=honors=>{
 const has=test=>honors.some(h=>test.test(h))
 return (has(/^Kryształowa Piłka/)?2:has(/^(Kryształowy But|Zawodnik turnieju · (Liga Elity|Mistrzostwa ))/)?1.35:has(/^(Piłkarz roku · Najwyższe|Król strzelców · |Najlepszy w lidze)/)?1.12:1)*
  (has(/^Liga Elity/)?1.05:1)*(has(/^Mistrzostwa /)?1.06:1)*(has(/^Mistrzostwo · /)?1.02:1)
}
export const fame88=(seasons=[],crystals=0)=>Math.min(2.4,Math.max(1,...seasons.slice(0,3).map((h,i)=>1+(prizes88(h||[])-1)*[1,.65,.35][i]))*(1+.03*Math.min(4,crystals)))
// The value of a player before two clubs sit down: no buyer, no seller, no hurry.
export function worth88({level,age,room=0,fame=1,role,left=2.5}){
 return round88(curve(level88,level)*curve(ages88,age)*(1+growth88(age,room))*fame*(roles88[role]||1)*(left<1?.9:1))
}
const growth88=(age,room)=>age>23?0:Math.min(.18,Math.max(0,room)*.01)
// One club of France has the money of England.
const paris88=teams.findIndex(t=>t[0]==='Paris Lumière')
// The place of a club: [country, level]. The season that is about to start decides.
export function seat88(w,id){
 const d=(w.next||w.divisions).findIndex(ids=>ids.includes(id))
 return d<0?[-1,1]:[leagues[d][1],leagues[d][2]]
}
// One deal. Every reason for the price is kept: [name, factor]. The first is an amount.
export function deal88(w,{from,to,level,age,room=0,fame=1,role,left=2.5,rival=false,winter=false,asked=false,listed=false,clause=false,free=false,rich=false,noise=1}){
 if(free)return {fee:0,parts:[]}
 const [n,tier]=seat88(w,to),[m]=seat88(w,from),buyer=w.power[to],seller=w.power[from]
 const base=curve(level88,level),parts=[['Umiejętności i liczby',round88(base)]]
 let v=base*noise
 const add=(name,x)=>{v*=x;if(Math.abs(x-1)>=.01)parts.push([name,Math.round((x-1)*100)])}
 add('Wiek',curve(ages88,age))
 add('Potencjał',1+growth88(age,room))
 add('Nagrody',fame)
 add('Pozycja na boisku',roles88[role]||1)
 add('Długość umowy',curve(left88,left))
 add('Klub sprzedający',(seller>=90?1.1:seller>=80?1:seller>=70?.92:.8)*(firm88[m]??.8))
 add('Klub kupujący',to===paris88?1.12:keen88[n]??.8)
 if(rival)add('Transfer do rywala',1.15)
 if(winter)add('Zimowe okno',1.05)
 if(asked)add('Chcesz odejść',.85)
 else if(listed)add('Lista transferowa',.85)
 if(clause)add('Swoboda transferu',.8)
 // Nobody pays more than he has: the closer to the limit, the harder every million.
 const purse=most88(w,to)*(rich?4/tier88(n,tier):1),paid=v/(1+(v/purse)**3)**(1/3)
 // A club that cannot pay even a quarter gets him for nothing or not at all.
 if(paid<v*.25)return {fee:0,parts:[],gift:true}
 if(paid<v*.97)parts.push(['Budżet kupującego',Math.round((paid/v-1)*100)])
 return {fee:round88(paid),parts}
}
const most88=(w,id)=>{const [n,tier]=seat88(w,id);return curve(purse88,w.power[id])*(id===paris88?1.25:rich88[n]??.4)*tier88(n,tier)}
// ---- Records ----------------------------------------------------------------
// The most a club has paid before this career began. It is written down once: a record
// of a club that gets weaker or goes down stays where it was.
const first88=(w,id)=>{const [n,tier]=seat88(w,id);return round88(Math.max((money90[n-6]?.least||(n?[2,.3,.1]:[.3,.05,.02]))[tier-1]??.1,Math.min((book88[n]?.[tier-1]??1)*.96,most88(w,id)*(.55+.25*hash31(id,88)))))}
export function open88(w){
 const b=w.fees88??={l:{},c:{}}
 for(const ids of w.next||w.divisions)for(const id of ids)b.c[id]??=first88(w,id)
}
export function record88(w,id){
 const [n,tier]=seat88(w,id),b=w.fees88||{},key=n+'.'+tier
 const league=Math.max(b.l?.[key]||0,book88[n]?.[tier-1]??1)
 return [b.c?.[id]??first88(w,id),league,Math.max(b.w||0,world88)]
}
// 1 is a record of the club, 2 of its league, 3 of the world.
export const rank88=(marks,fee)=>fee>marks[2]?3:fee>marks[1]?2:fee>marks[0]?1:0
export function book88Deal(w,id,fee){
 if(!fee)return {top:0,was:0}
 const marks=record88(w,id),top=rank88(marks,fee),b=w.fees88??={l:{},c:{}},[n,tier]=seat88(w,id)
 b.c[id]=Math.max(marks[0],fee)
 if(fee>marks[1])b.l[n+'.'+tier]=fee
 if(top>2)b.w=fee
 return {top,was:top?marks[top-1]:0}
}
