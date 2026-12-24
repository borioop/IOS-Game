import {panorama} from './panorama.mjs'
import {account} from './world.mjs'
import {cashLabel} from './shop.mjs'
const round=n=>Math.round(n*100)/100
const plans=[
 ['Weekend bez telefonów',2,1,6,5],
 ['Podróż śladami debiutu',5,2,9,10],
 ['Rodzinny zjazd',9,3,12,15],
 ['Wakacje po sezonie',14,4,15,20]
]
export function savePay(c,pay){
 const s=c.savings23
 if(!s?.rate)return 0
 const amount=round(Math.min(c.cash,pay*s.rate/100))
 if(amount<=0)return 0
 s.balance=round(s.balance+amount)
 c.cash=round(c.cash-amount)
 const y=account(c)
 y.deposits=round((y.deposits||0)+amount)
 return amount
}
function project(c){
 const s=c.savings23||{},i=(s.trips||0)%plans.length
 const [title,min,factor,points,energy]=plans[i]
 const cost=Math.max(min,Math.round(c.salary*factor))
 const turn=c.played+(c.missed||0)
 const lock=!c.life?.since?'Wymaga związku':s.year===c.season?'Kolejny wyjazd w przyszłym sezonie':c.life.turn===turn?'Po następnym meczu':s.plan27&&s.balance-cost<s.plan27.base?'Kapitał w programie sponsorskim':(s.balance||0)<cost?'Brakuje '+cashLabel(cost-(s.balance||0)):''
 return {title,cost,points,energy,turn,lock}
}
export function budgetAction(c,id){
 if(!c.world||c.stage!=='hub'||c.event||c.seed!=null)return false
 const s=c.savings23||{balance:0,rate:0}
 if(['reserve0','reserve10','reserve25','reserve50'].includes(id)){
   s.rate=Number(id.slice(7))
 }else if(id==='startFund'&&!s.plan27&&s.balance>=1){
   s.plan27=offer27(c,s)
 }else if(id==='cancelFund'&&s.plan27){
   delete s.plan27
 }else if(id==='withdraw'&&s.balance>0&&!s.plan27){
   const y=account(c)
   y.withdrawals=round((y.withdrawals||0)+s.balance)
   c.cash=round(c.cash+s.balance)
   s.balance=0
 }else if(id==='familyTrip'){
   const p=project(c)
   if(p.lock)return false
   s.balance=round(s.balance-p.cost)
   const y=account(c)
   y.expenses=round(y.expenses+p.cost)
   s.year=c.season
   s.trips=(s.trips||0)+1
   s.last=p.title
   c.life.turn=p.turn;c.life.last=p.title
   c.dates22=(c.dates22||0)+1
   if(c.pledge22?.i===0)c.pledge22.count++
   c.ties[3]=Math.min(100,c.ties[3]+p.points)
   c.energy=Math.min(100,c.energy+p.energy)
 }else return false
 c.savings23=s
 return true
}
export function budgetPanel(c){
 if(!c.world)return ''
 const s=c.savings23||{balance:0,rate:0},p=project(c)
 return '<details class="budget23"><summary>Oszczędności · '+cashLabel(s.balance)+'</summary><div class="promise22"><small>ODKŁADAJ Z KAŻDEJ WYPŁATY</small><strong>'+s.rate+'% pensji i premii meczowych</strong><div class="rates23">'+[0,10,25,50].map(n=>'<button data-id="reserve'+n+'" aria-pressed="'+(s.rate===n)+'">'+n+'%</button>').join('')+'</div><p>Sponsorzy i nagrody zostają w portfelu. Możesz wycofać środki bez opłat. Wybierz 0%, żeby przestać odkładać.</p>'+
 '<button data-id="withdraw" '+(s.balance&&!s.plan27?'':'disabled')+'>Wypłać '+cashLabel(s.balance)+'</button><small>PORTFEL I REZERWA</small><strong>'+cashLabel(c.cash+s.balance)+'</strong></div>'+
 fund27(c,s)+'<div class="promise22"><small>WSPÓLNY CEL · RAZ NA SEZON</small>'+
 (s.year===c.season?'<strong>'+s.last+'</strong>Wyjazd za wami. Następny cel w przyszłym sezonie.':'<strong>'+p.title+'</strong><progress value="'+Math.min(s.balance,p.cost)+'" max="'+p.cost+'"></progress>Cel · '+cashLabel(p.cost)+'<p>Relacja do +'+p.points+' · Energia do +'+p.energy+'. Zastępuje spotkanie we dwoje. Koszt zależy od aktualnej pensji.</p><button data-id="familyTrip" '+(p.lock?'disabled':'')+'>'+(p.lock||'Zapłać z rezerwy · '+cashLabel(p.cost))+'</button>')+'</div></details>'
}

function offer27(c,s){
 const base=Math.min(s.balance,c.salary*20)
 const rate=4+Number(Object.keys(c.shop?.deals||{}).length>0)+Number((c.shop?.life?.foundation||0)>0)
 return {base,rate,gain:round(base*rate/100),due:c.played+10}
}
export function mature27(c){
 const s=c.savings23,p=s?.plan27
 if(!p||c.played<p.due)return 0
 delete s.plan27
 c.cash=round(c.cash+p.gain)
 s.profit27=round((s.profit27||0)+p.gain)
 return p.gain
}
function fund27(c,s){
 const p=s.plan27||offer27(c,s)
 const remaining=p.due-c.played
 return '<article class="card26">'+panorama('rezerwa',s.plan27?'Kapitał w grze':'Zainwestuj rezerwę','Program sponsorski · '+p.rate+'%','cast24')+
 '<div class="body26"><div class="stats26"><div><small>Kapitał</small><b>'+cashLabel(p.base)+'</b></div><div><small>Zysk</small><b>'+cashLabel(p.gain)+'</b></div><div><small>Występy</small><b>'+(10-remaining)+'/10</b></div></div>'+
 '<div class="ticks26" style="grid-template-columns:repeat(10,1fr)">'+Array.from({length:10},(_,i)=>'<i class="'+(i<10-remaining?'hit':'')+'"></i>').join('')+'</div>'+
 '<p>Po 10 występach zysk trafia do portfela. Kapitał zostaje w rezerwie. Limit to 20 pensji. Stawka przy starcie to 4% oraz po 1 pkt proc. za aktywnego sponsora i fundację.</p>'+
 (s.plan27?'<p>Aby wypłacić rezerwę, zrezygnuj z zysku. Emerytura przed terminem również kończy program bez zysku.</p><button data-id="cancelFund">Zrezygnuj z zysku</button>':'<button data-id="startFund" '+(p.base<1?'disabled':'')+'>'+(p.base<1?'Odłóż minimum 100 zł':'Uruchom program')+'</button>')+
 (s.profit27?'<p>Zarobiono łącznie · '+cashLabel(s.profit27)+'</p>':'')+'</div></article>'
}
