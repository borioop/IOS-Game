// v54: a career that can go wrong. Trust, mood and popularity follow the last
// matches instead of climbing for ever, the coach rotates, a small club answers
// an argument with its own one, and the market can read a date of birth.
import {hash31} from './transfers31.mjs'
const clamp=(x,a=0,b=100)=>Math.min(b,Math.max(a,x))
const abroad=h=>h.kind==='national'||h.kind==='qual'
export const marks54=(c,n,national=false)=>(c.history||[]).filter(h=>Number.isFinite(h.rating)&&abroad(h)===!!national).slice(-n).map(h=>h.rating)
const mean=list=>list.reduce((a,b)=>a+b,0)/(list.length||1)
// ---- Where the bars go by themselves ----------------------------------------
// Coach, dressing room, supporters and mood of a player with these last matches.
export function aims54(c,national=false){
  const marks=marks54(c,5,national),avg=marks.length?mean(marks):6.3
  const w=c.world||{},time=national?w.caps||0:w.tenure??c.played??0
  const loyal=national?0:[100,250,500].filter(n=>time>=n).length
  // A man signed for the bench is judged against the bench: his bar starts higher.
  const start=national?45:45+Math.max(0,(w.role31?.need||45)-45)*.6
  return [clamp(Math.round(start+(avg-6)*20),10,90),
    clamp(Math.round(44+Math.min(18,time*.4)+(avg-6)*7+loyal*4),20,86),
    clamp(Math.round(34+(avg-6)*13+(c.highStar||0)*1.5+loyal*8),15,90),
    clamp(Math.round(50+(c.form||0)*3.2),15,82),
    clamp(Math.round(38+(avg-6)*9+(c.highStar||0)*3),20,88)]
}
const pull54=[[.15,4,3],[.08,3,0],[.08,3,0],[.14,5,3],[.08,2,0]]
export function drift54(i,now,aim){
  const [low,down,up]=pull54[i],gap=aim-now,share=gap<0&&now>80?.28:low,n=Math.floor(Math.abs(gap)*share+.3)
  return gap<0?-Math.min(down,n):Math.min(up,n)
}
// A bar above 70 takes a rise more and more slowly.
export function steep54(from,to){
  if(to<=from||to<=70)return to
  let v=Math.max(from,Math.min(to,70)),rest=to-v
  for(;rest>0;rest--)v+=Math.min(1,rest)*Math.max(.05,Math.min(1,(100-v)/30))
  return Math.min(100,Math.round(v))
}
// v65: a match nobody can hold against him: a win with a goal, an assist or a
// good mark, and a great mark whatever the score.
export function good65(r){
  if(!r)return false
  const [a,b]=r.pens47?.tally||r.score||[0,0],made=(r.goals||0)+(r.assists||0)
  return r.rating>=8||a>b&&(made>0||r.rating>=7)
}
// The last step of the bars after a match. Every part has its own reason.
// After a good match the way back to the average waits: it may slow a rise
// down, but it never takes a bar below what it was before the match.
export function level54(c,before,note,{national=false,shield,good=false}={}){
  const deals=c.shop?.deals?.some?.(x=>x)??Object.values(c.shop?.deals||{}).some(x=>x),bars=deals&&!national?[0,1,2,3,4]:[0,1,2,3]
  const get=i=>i===3?c.morale:c.ties[i],set=(i,v)=>{if(i===3)c.morale=v;else c.ties[i]=v}
  const was=i=>i===3?before.morale:before.ties[i]
  for(const i of bars)set(i,steep54(was(i),get(i)))
  note('Im wyżej, tym trudniej o kolejne punkty')
  const aims=aims54(c,national)
  for(const [i,reason] of [[0,'Średnia ostatnich ocen'],[1,'Codzienność w szatni'],[2,'Pamięć trybun'],[3,'Nastrój idzie za formą'],[4,'Marki patrzą na formę i nazwisko']]){
    if(!bars.includes(i))continue
    const old=get(i);let now=clamp(old+drift54(i,old,aims[i]))
    if(shield==='fans'&&i===2||shield==='morale'&&i===3)now=Math.max(now,Math.min(old,was(i)))
    if(good&&i<4)now=Math.max(now,Math.min(old,was(i)+(was(i)<90?1:0)))
    set(i,now);note(reason)
  }
}
// ---- The coach picks a team -------------------------------------------------
export const top54=need=>Math.max(65,need+8)
const roll54=(c,salt)=>hash31(c.number||0,c.season||1,(c.played||0)+(c.missed||0),salt)
// Rotation: the closer to the first team, the rarer the bench. Never twice in a row.
export function rotated54(c,trust,need){
  const share=clamp(.55-.45*(trust-need)/(top54(need)-need),0,1),turn=(c.played||0)+(c.missed||0)
  const at=t=>hash31(c.number||0,c.season||1,t,54)<share
  return at(turn)&&!at(turn-1)
}
export function start54(c,trust,need){return trust>=need&&(trust>=top54(need)||!rotated54(c,trust,need))}
// Under 25 the coach may leave the player at home, under 10 he always does.
export function left54(c){
  const w=c.world
  if(!w||c.ties[0]>=25||(w.tenure||0)<3)return ''
  return c.ties[0]<10||roll54(c,55)<.55?'Poza kadrą meczową · decyzja trenera':''
}
// A week of honest work is seen from the stands too.
export const patience54=trained=>trained?5:3
export const extra54=trust=>trust>=85?1:0
// A substitute gets his share of the match, not the whole of it.
export const minutes54=(limit,entry)=>Math.round(entry?Math.max(3,limit*Math.min(1,1.3*(1-entry/90))):limit)
// ---- The national team ------------------------------------------------------
export const cap54=6.5
export function call54(c){
  const w=c.world,club=marks54(c,8),avg=mean(club)
  if(w.trust<15)return 'Selekcjoner stawia na innych · zaufanie '+w.trust+' / 15'
  if(club.length>=3&&avg<cap54)return 'Średnia ostatnich ocen '+avg.toFixed(1).replace('.',',')+' · potrzeba 6,5'
  if(c.age>=34&&club.length>=3&&avg<7.2)return 'Selekcjoner odmładza kadrę · potrzeba średniej ocen 7,2'
  const last=(c.history||[]).filter(h=>Number.isFinite(h.rating)),at=last.findLastIndex(abroad),three=marks54(c,3,true)
  if(three.length===3&&mean(three)<5.9&&last.length-1-at<8)return 'Po słabych meczach w kadrze wracasz do klubu · jeszcze '+(8-(last.length-1-at))+' spotk.'
  return ''
}
export const crew54=w=>w.nation54??={crew:50,fans:50}
export const bars54=(c,national)=>national?[c.world.trust,(c.world.nation54||{crew:50}).crew,(c.world.nation54||{fans:50}).fans]:c.ties.slice(0,3)
// During a match for the country the first three bars belong to the country.
export function enter54(c){
  const own=c.ties.slice(0,3)
  crew54(c.world)
  c.ties.splice(0,3,...bars54(c,true))
  return {own,trust:c.world.trust}
}
export function leave54(c,{own,trust}){
  const w=c.world,s=crew54(w)
  // Something may have moved the trust of the national coach directly.
  w.trust=clamp(c.ties[0]+w.trust-trust);s.crew=c.ties[1];s.fans=c.ties[2]
  c.ties.splice(0,3,...own)
}
export const names54=['Selekcjoner','Drużyna narodowa','Kibice kadry']
export const armband54=salary=>Math.max(1,Math.round(salary*.1))
export const caps54=salary=>Math.max(3,Math.round(salary*.25))
// ---- Things and people around -----------------------------------------------
export const comfort54=16
export const joy54=70
// ---- Age --------------------------------------------------------------------
const worth=[[27,1],[28,.96],[29,.9],[30,.8],[31,.68],[32,.55],[33,.43],[34,.32],[35,.22],[36,.15],[37,.1],[99,.06]]
export const worth54=age=>worth.find(([limit])=>age<=limit)[1]
// What a year takes: speed and strength first, then technique and vision.
export const years54=(age,n,care)=>age<=30?0:n<2?Math.max(1,Math.ceil((age-29)/1.7)-care):Math.max(0,Math.ceil((age-31)/3)-Math.min(1,care))
// Training cannot bring back every year.
export const fall54=(age,n)=>age<=30?0:n<2?2.2*(age-30):n<4?1.2*Math.max(0,age-31):.7*Math.max(0,age-31)
export const cut54=(now,salary,age)=>age>=32&&now<salary?Math.max(now,Math.round(salary*.7)):salary
// Does the club let a veteran go when his contract ends?
export const release54=(c,output)=>c.age>=33&&(c.ties[0]<50||output<24+(c.age-33)*5)
// And does anybody else call? One answer for every window, the same after a restart.
export function silence54(c,output){
  if(c.age<34)return false
  return hash31(c.number||0,c.season,c.age,57)>clamp(1.12-(c.age-33)*.11+(output-35)*.013,.02,1)
}
// ---- Talks about a contract -------------------------------------------------
const answers54=[
  ['Wiek','Staż','„Doświadczenie szanujemy. Metrykę też umiemy czytać.”',c=>c.age>=30],
  ['Słaba seria','Gole','„Liczby ładne, ale z zeszłego miesiąca. Ostatnie mecze widzieliśmy wszyscy.”',c=>(c.form||0)<0],
  ['Zdrowie','Forma','„Dopiero wróciłeś po urazie. Doktor prosi, żebyśmy się nie spieszyli.”',c=>(c.well22?.returns||0)>0&&(c.well22?.run||0)<12],
  ['Budżet','Agent','„Twój agent zna rynek, a ja znam naszą kasę. Ona zna jeszcze mniej cyfr.”',(c,room)=>room<=3],
  ['Długa umowa','Gracz','„Umowa obowiązuje jeszcze długo. Nam się nie spieszy.”',c=>(c.world.until??0)-c.season>=3],
  ['Mocna kadra','Forma','„Na twojej pozycji mam jeszcze dwóch ludzi. Obaj w formie.”',c=>c.ties[0]<70]
]
// At most two answers. Each one takes a point of strength from one card.
export function counters54(c,cards,room){
  const used=new Set(),list=[]
  for(const [name,hits,text,when] of answers54){
    const card=cards.findIndex(a=>a&&a[0].startsWith(hits)&&a[1]>1)
    if(list.length>1||card<0||used.has(card)||!when(c,room))continue
    used.add(card);list.push({name,text,card})
    cards[card]=[cards[card][0],cards[card][1]-1,name]
  }
  return list
}
export function odds54(c,t,cost,strength){
  return clamp(.6+(strength-cost)*.24+(c.ties[0]-70)*.005+(t.agent?.06:0)-Object.keys(t.changes).length*.05,.05,.96)
}
export const fee54=salary=>Math.max(3,Math.round(salary*4))
export const label54=p=>p>=.66?['good','Duża szansa']:p>=.4?['fair','Średnia szansa']:['low','Mała szansa']
export const force54=n=>n>=3?'Mocny argument':n===2?'Dobry argument':'Słaby argument'
