// v96: a relation kept at its best pays back. The four bonds of the club and the two full sets
// of people each carry one premium. It is won at 100 points and kept until anything in it falls
// below 90, so one lost match does not take it away and neglect does.
import {kin37} from './kin37.mjs'
import {room38,keys38} from './room38.mjs'
export const top96=100,keep96=90
// What each premium is worth. The match, the training and the sponsors read these numbers.
export const worth96={drill:.1,aim:3,mood:3,pay:.1,rest:3,turn:1}
export const peaks96=[
 {id:'coach',tie:0,name:'Indywidualny plan',gives:'Punkty z treningu +10%'},
 {id:'team',tie:1,name:'Grają pod ciebie',gives:'Celność partnerów +3 pkt'},
 {id:'fans',tie:2,name:'Nazwisko na trybunach',gives:'Morale +3 po meczu u siebie'},
 {id:'brands',tie:4,name:'Twarz marki',gives:'Wypłaty sponsorów +10%'},
 {id:'home',set:'Komplet bliskich',name:'Dom za plecami',gives:'Energia +3 po każdym meczu'},
 {id:'room',set:'Komplet szatni',name:'Szatnia idzie za tobą',gives:'Jedna akcja więcej w meczu klubu'}
]
// The partner joins the close ones once the bond with her has first reached 70 points. A new relationship
// starts far lower, and it must not take away a set that the family and the friend have earned.
// An older save has no mark: she counts when the bond stands at 70 now or there was an engagement.
export const join96=70
export function joined96(c){
 const l=c?.life
 if(!l?.since)return false
 if(!l.in96&&((c.ties[3]||0)>=join96||l.engaged||l.married))l.in96=1
 return !!l.in96
}
// The partner who is not in the set yet, with her points, for the card.
export const waits96=c=>c?.life?.since&&!joined96(c)?[kin37(c).partner?.name||'Partnerka',c.ties[3]||0]:null
// The people of a set with their points.
export function people96(c,id){
 if(!c?.world)return []
 if(id==='home'){
  const k=kin37(c)
  return [['Rodzina',k.family],['Igor',k.friend],...(joined96(c)?[[k.partner?.name||'Partnerka',c.ties[3]||0]]:[])]
 }
 const m=room38(c)
 return m?keys38.map(k=>[m.people[k].name,m.people[k].tie]):[]
}
const points=(c,p)=>p.set?people96(c,p.id).map(x=>x[1]):[c.ties[p.tie]||0]
// Brings the premiums up to date and returns the ones in hand, for example {coach:1,home:1}.
export function held96(c){
 if(!c?.world)return {}
 const h=c.b96||{}
 for(const p of peaks96){
  const v=points(c,p),low=v.length?Math.min(...v):0
  if(low>=top96)h[p.id]=1
  else if(low<keep96)delete h[p.id]
 }
 if(Object.keys(h).length)c.b96=h
 else delete c.b96
 return h
}
// For the screen: every premium with its state and how many of its people stand at 100.
export function view96(c){
 const h=held96(c)
 return peaks96.map(p=>{
  const people=p.set?people96(c,p.id):null,v=points(c,p)
  return {...p,on:!!h[p.id],low:v.length?Math.min(...v):0,full:v.filter(x=>x>=top96).length,all:v.length,people,wait:p.id==='home'?waits96(c):null}
 })
}
// After a match: what was won and what was lost since the kick-off.
export function turn96(c,had){
 const now=held96(c),notes=[]
 for(const p of peaks96){
  if(now[p.id]&&!had[p.id])notes.push('Premia zdobyta · '+p.name)
  if(!now[p.id]&&had[p.id])notes.push('Premia utracona · '+p.name)
 }
 return notes
}
