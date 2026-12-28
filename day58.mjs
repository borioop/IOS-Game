// v58: one task for one real day, done inside the normal career: in the next
// matches, in training or on a free evening. There is no other mode and no
// streak: a missed day takes nothing away.
// v62: the goal is a sentence, the reward is money (one match wage) and a word
// with the people it concerns. The third task of a week pays three wages more and
// puts one isotonic drink in the bag.
import {upcoming,team,account} from './world.mjs'
import {full35} from './growth35.mjs'
import {giftDrink46,cashLabel} from './shop.mjs'
import {panorama} from './panorama.mjs'
const cap=n=>Math.max(0,Math.min(100,n))
const ties=['Trener','Drużyna','Kibice']
const once='Możesz to zrobić w jednym meczu, w dwóch też się liczy.',any='Liczy się każdy twój dzisiejszy mecz.'
// `from` says where the progress comes from: a match report, a session or an evening.
export const days58=[
 {id:'podania',need:3,tie:1,from:'match',goal:'Podaj celnie 3 razy',how:once,count:r=>r.completedPasses||0},
 {id:'udzial',need:1,tie:2,from:'match',goal:'Strzel gola lub asystuj',how:any,count:r=>(r.goals||0)+(r.assists||0)},
 {id:'wieczor',need:1,mood:4,from:'evening',goal:'Zaplanuj wolny wieczór',how:'W części Życie, niżej: z bliskimi, z kolegą z drużyny albo na naukę.',count:()=>1},
 {id:'strzaly',need:2,tie:2,from:'match',goal:'Oddaj 2 celne strzały',how:once,count:r=>r.onTarget||0,when:c=>c.role!=='Obrońca'},
 {id:'trening',need:1,tie:0,from:'training',goal:'Trenuj na 3 gwiazdki',how:'Zrób to w zakładce Trening: trzy udane próby z trzech.',count:r=>r.score===3?1:0,when:c=>[0,1,2,3,4].some(i=>!full35(c,i))},
 {id:'mecze',need:2,tie:1,from:'match',goal:'Rozegraj 2 mecze',how:'Wynik nie ma znaczenia.',count:()=>1},
 {id:'pojedynek',need:1,tie:0,from:'match',goal:'Wygraj pojedynek',how:any,count:r=>r.wonDuels||0},
 {id:'wygrana',need:1,tie:2,from:'match',goal:'Wygraj mecz',how:any,count:r=>r.score?.[0]>r.score?.[1]?1:0}
]
export const dayOf58=(now=new Date())=>{const d=new Date(now);return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
// Monday opens a new week.
export const weekOf58=day=>Math.floor((day+3)/7)
export const cash62=c=>Math.max(5,Math.round(c.salary||0))
export const bonus62=c=>3*cash62(c)
export const reward58=(c,t)=>cashLabel(cash62(c))+' · '+(t.mood?'Morale +'+t.mood:ties[t.tie]+' +2')
const pay=(c,n)=>{c.cash=Math.round((c.cash+n)*100)/100;const y=account(c);y.other=Math.round(((y.other||0)+n)*100)/100}
// The task follows from the date alone. Nothing is written before the first
// progress, so looking at the game never changes a career.
export function day58(c,now=new Date()){
 if(!c?.world||c.played<3)return
 const day=dayOf58(now),kept=c.day58?.day===day?c.day58:null
 const pool=days58.filter(t=>!t.when||t.when(c)),t=days58.find(t=>t.id===kept?.id)||pool[(day*5+(c.number||0))%pool.length]
 const week=c.week58?.week===weekOf58(day)?c.week58.done:0
 return {day,id:t.id,goal:t.goal,need:t.need,have:Math.min(t.need,kept?.have||0),done:!!kept?.done,reward:reward58(c,t),cash:cash62(c),week,task:t}
}
// Returns what happened, or nothing when this was not about the task of the day.
export function note58(c,from,r,now=new Date()){
 const d=day58(c,now)
 if(!d||d.done||d.task.from!==from)return
 const n=d.task.count(r)
 if(!n)return
 const have=Math.min(d.need,d.have+n),done=have>=d.need
 c.day58={day:d.day,id:d.id,have,...(done?{done:true}:{})}
 let drink=false,cash=0
 if(done){
  if(d.task.mood)c.morale=cap(c.morale+d.task.mood)
  else c.ties[d.task.tie]=cap(c.ties[d.task.tie]+2)
  c.week58={week:weekOf58(d.day),done:d.week+1}
  drink=c.week58.done===3
  cash=d.cash+(drink?bonus62(c):0)
  pay(c,cash)
  if(drink)giftDrink46(c,'Trzy zadania dnia w tygodniu')
  c.log.unshift('Zadanie dnia · '+d.goal+' · '+d.reward)
 }
 return {goal:d.goal,have,need:d.need,done,reward:d.reward,drink,...(done?{cash}:{}),...(drink?{bonus:bonus62(c)}:{})}
}
// One line on the first screen.
export function dayStrip58(c,btn,now){
 const d=day58(c,now)
 return d?btn('day58','<span><small>Zadanie dnia'+(d.done?' · jutro nowe':d.need>1?' · '+d.have+' z '+d.need:'')+'</small><strong>'+d.goal+'</strong></span><em>'+(d.done?'Zrobione':'+'+cashLabel(d.cash))+'</em>','day58'+(d.done?' done58':'')):''
}
// v87: the card of the goals chapter. What to do and what it pays stand open, the weekly extra is the help.
export function dayPanel58(c,{card87,line87,meter,guide},now){
 const d=day58(c,now)
 return !d?'':'<div id="dzien87">'+card87('zadanie-dnia','Zadanie dnia',d.goal,
  (d.done?'<div class="count87">Zrobione</div><p>Nowe zadanie czeka jutro.</p>':line87('Postęp',d.have+' / '+d.need)+meter(100*d.have/d.need)+line87('Nagroda',d.reward).replace('line87','line87 prize87')+'<p>'+d.task.how+'</p>')+
  line87('Zadania w tym tygodniu',Math.min(d.week,3)+' / 3'),
  guide('Co daje trzecie zadanie?',d.week<3?'Trzecie zadanie w tygodniu daje dodatkowo '+cashLabel(bonus62(c))+' i izotonik do torby.':'Premia za trzy zadania w tym tygodniu jest już u ciebie.'))+'</div>'
}
export const dayResult58=x=>x?'<div class="brief43 told58 '+(x.done?'':'lost')+'"><small>Zadanie dnia</small><strong>'+x.goal+'</strong><b>'+(x.done?x.reward:x.have+' z '+x.need)+'</b>'+(x.drink?'<span>Trzecie zadanie w tym tygodniu: '+cashLabel(x.bonus||0)+' i izotonik do torby</span>':'')+'</div>':''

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
