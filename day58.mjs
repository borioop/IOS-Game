// v58: one task for one real day, done inside the normal career: in the next
// matches, in training or on a free evening. There is no other mode and no
// streak: a missed day takes nothing away. Three done days in a week put one
// isotonic drink in the bag.
import {upcoming,team} from './world.mjs'
import {full35} from './growth35.mjs'
import {giftDrink46} from './shop.mjs'
import {panorama} from './panorama.mjs'
const cap=n=>Math.max(0,Math.min(100,n))
const ties=['Trener','Drużyna','Kibice']
// `from` says where the progress comes from: a match report, a session or an evening.
export const days58=[
 {id:'podania',need:3,tie:1,from:'match',goal:'Celne podania · 3',count:r=>r.completedPasses||0},
 {id:'udzial',need:1,tie:2,from:'match',goal:'Gol lub asysta',count:r=>(r.goals||0)+(r.assists||0)},
 {id:'wieczor',need:1,mood:4,from:'evening',goal:'Wieczór z bliskimi',count:()=>1},
 {id:'strzaly',need:2,tie:2,from:'match',goal:'Celne strzały · 2',count:r=>r.onTarget||0,when:c=>c.role!=='Obrońca'},
 {id:'trening',need:1,tie:0,from:'training',goal:'Trening na trzy gwiazdki',count:r=>r.score===3?1:0,when:c=>[0,1,2,3,4].some(i=>!full35(c,i))},
 {id:'mecze',need:2,tie:1,from:'match',goal:'Rozegrane mecze · 2',count:()=>1},
 {id:'pojedynek',need:1,tie:0,from:'match',goal:'Wygrany pojedynek',count:r=>r.wonDuels||0},
 {id:'wygrana',need:1,tie:2,from:'match',goal:'Wygrany mecz',count:r=>r.score?.[0]>r.score?.[1]?1:0}
]
export const dayOf58=(now=new Date())=>{const d=new Date(now);return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
// Monday opens a new week.
export const weekOf58=day=>Math.floor((day+3)/7)
export const reward58=t=>t.mood?'Morale +'+t.mood:ties[t.tie]+' +2'
// The task follows from the date alone. Nothing is written before the first
// progress, so looking at the game never changes a career.
export function day58(c,now=new Date()){
 if(!c?.world||c.played<3)return
 const day=dayOf58(now),kept=c.day58?.day===day?c.day58:null
 const pool=days58.filter(t=>!t.when||t.when(c)),t=days58.find(t=>t.id===kept?.id)||pool[(day*5+(c.number||0))%pool.length]
 const week=c.week58?.week===weekOf58(day)?c.week58.done:0
 return {day,id:t.id,goal:t.goal,need:t.need,have:Math.min(t.need,kept?.have||0),done:!!kept?.done,reward:reward58(t),week,task:t}
}
// Returns what happened, or nothing when this was not about the task of the day.
export function note58(c,from,r,now=new Date()){
 const d=day58(c,now)
 if(!d||d.done||d.task.from!==from)return
 const n=d.task.count(r)
 if(!n)return
 const have=Math.min(d.need,d.have+n),done=have>=d.need
 c.day58={day:d.day,id:d.id,have,...(done?{done:true}:{})}
 let drink=false
 if(done){
  if(d.task.mood)c.morale=cap(c.morale+d.task.mood)
  else c.ties[d.task.tie]=cap(c.ties[d.task.tie]+2)
  c.week58={week:weekOf58(d.day),done:d.week+1}
  drink=c.week58.done===3
  if(drink)giftDrink46(c,'Trzy zadania dnia w tygodniu')
  c.log.unshift('Zadanie dnia · '+d.goal+' · '+d.reward)
 }
 return {goal:d.goal,have,need:d.need,done,reward:d.reward,drink}
}
const pips=n=>'<i class="pips58" role="img" aria-label="Zadania w tym tygodniu: '+Math.min(3,n)+' z 3">'+[0,1,2].map(i=>'<b class="'+(i<n?'on':'')+'"></b>').join('')+'</i>'
const state=d=>d.done?'Zrobione':d.need>1?d.have+' / '+d.need:d.reward
// One line on the first screen.
export function dayStrip58(c,btn,now){
 const d=day58(c,now)
 return d?btn('day58','<span><small>Zadanie dnia</small><strong>'+d.goal+'</strong></span><em>'+state(d)+'</em>'+pips(d.week),'day58'+(d.done?' done58':'')):''
}
export function dayPanel58(c,now){
 const d=day58(c,now)
 return d?'<div class="dayCard58">'+panorama('zadanie-dnia',d.goal,'Zadanie dnia','cast24','<span>'+(d.done?'Zrobione · '+d.reward:(d.need>1?d.have+' / '+d.need+' · ':'')+d.reward)+'</span>')+
  '<div>'+pips(d.week)+'<p><b>Trzy zadania w tygodniu to izotonik do torby.</b> Zadania robisz w zwykłych meczach, na treningu i w wolny wieczór. Opuszczony dzień niczego nie zabiera.</p></div></div>':''
}
export const dayResult58=x=>x?'<div class="brief43 told58 '+(x.done?'':'lost')+'"><small>Zadanie dnia</small><strong>'+x.goal+'</strong><b>'+(x.done?x.reward+(x.drink?' · izotonik do torby':''):x.have+' / '+x.need)+'</b></div>':''

// ---- After a longer break: where the career stopped ----
export const away58=(last,now=Date.now())=>last&&now-last>=3*864e5?Math.floor((now-last)/864e5):0
export function backPanel58(c,days,{esc,place,waits}){
 const last=c.history?.at(-1),f=upcoming(c),row=(a,b)=>'<div class="back58"><small>'+a+'</small><strong>'+b+'</strong></div>'
 return panorama('powrot',esc(c.name),'Witaj z powrotem','major')+
  (last?.against?row('Ostatni mecz · '+last.competition,last.against+' · '+(last.away50?last.score[1]+':'+last.score[0]:last.score[0]+':'+last.score[1])+(last.goals?' · Gole '+last.goals:'')):'')+
  (place?row('Tabela',place):'')+
  (f?.opponent!=null?row('Następny mecz · '+f.t.name,team(f.opponent)):'')+
  (waits.length?row('Czeka na ciebie',waits.join(' · ')):'')
}
