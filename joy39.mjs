// v39: how you celebrate. Eight celebrations, each earned in the career, each with
// one small effect per match. The one you repeat becomes your signature.
import {kin37} from './kin37.mjs'
import {ground50} from './side50.mjs'
import {why92} from './health.mjs'
const cap=(n,max=100)=>Math.max(0,Math.min(max,Math.round(n)))
export const joys39=[
 {id:'slizg',name:'Ślizg na kolanach',need:'Od początku kariery',gain:'Kibice +1',open:()=>true,does:()=>({K:1})},
 {id:'taniec',name:'Taniec z drużyną',need:'Zaufanie drużyny od 65 pkt',gain:'Drużyna +2',open:c=>c.ties[1]>=65,does:()=>({D:2})},
 {id:'serce',name:'Serce dla bliskich',need:'Więź z rodziną od 70 pkt',gain:'Rodzina +2',open:c=>kin37(c).family>=70,does:()=>({R:2})},
 {id:'cisza',name:'Uciszenie trybun',need:'Gol w wygranym meczu na wyjeździe',gain:'Na wyjeździe kibice +3 · u siebie kibice −2',open:(c,r,at)=>!!r&&r.goals>0&&r.score[0]>r.score[1]&&at==='away',does:at=>({K:at==='home'?-2:3})},
 {id:'skrzyzowane',name:'Skrzyżowane ręce',need:'Hat-trick',gain:'Morale +3 · drużyna −1',open:c=>c.triples>0||c.bestGoals>=3,does:()=>({M:3,D:-1})},
 {id:'skok-w-trybuny',name:'Skok w trybuny',need:'Zaufanie kibiców od 75 pkt',gain:'Kibice +4 · w lidze żółta kartka',card:true,open:c=>c.ties[2]>=75,does:()=>({K:4})},
 {id:'salto',name:'Salto',need:'50 goli w karierze',gain:'Kibice +3 · energia −3',open:c=>c.goals>=50,does:()=>({K:3,E:-3})},
 {id:'kolyska',name:'Kołyska',need:'Narodziny dziecka',gain:'Partnerka +2 · morale +1',open:c=>!!kin37(c).kid,does:()=>({P:2,M:1})}
]
export const signature39=15
// v92: the dance by the corner flag was the same dance, so it became the one with the team.
function state(c){
 const j=c.joy39??={pick:'slizg',open:['slizg'],used:{}}
 if(j.open.includes('choragiewka')){
  j.open=j.open.filter(id=>id!=='choragiewka')
  if((j.pick==='choragiewka'||j.used.choragiewka)&&!j.open.includes('taniec'))j.open.push('taniec')
  if(j.used.choragiewka)j.used.taniec=(j.used.taniec||0)+j.used.choragiewka
  delete j.used.choragiewka
 }
 if(j.pick==='choragiewka')j.pick='taniec'
 return j
}
export function joy39(c,r,at){
 const j=state(c)
 // Once earned, a celebration stays, even if the bond behind it cools down.
 for(const x of joys39)if(!j.open.includes(x.id)&&x.open(c,r,at)){
  j.open.push(x.id)
  if(r)c.log.push('Nowa cieszynka · '+x.name)
 }
 return j
}
export function pickJoy39(c,i){
 const j=joy39(c),x=joys39[i]
 if(!x||!j.open.includes(x.id)||c.seed!=null)return false
 j.pick=x.id
 return true
}
export const chosen39=c=>joys39.find(x=>x.id===joy39(c).pick)||joys39[0]
export function roundJoy39(c,r,game){
 const x=chosen39(c),j=c.joy39
 if(r.goals){
  const now={},gains=x.does(ground50(game)),signed=(j.used[x.id]||0)>=signature39
  if(signed)gains.K=(gains.K||0)+1
  const add=(name,before,after)=>{if(after!==before)now[name]=after-before;return after}
  for(const [code,n] of Object.entries(gains)){
   const i='TDKPS'.indexOf(code)
   if(i===3&&!c.life?.since)continue
   if(i>=0)c.ties[i]=add(['trener','drużyna','kibice','partnerka','sponsorzy'][i],c.ties[i],cap(c.ties[i]+n))
   else if(code==='M')c.morale=add('morale',c.morale,cap(c.morale+n))
   else if(code==='E')c.energy=add('energia',c.energy,cap(c.energy+n))
   else if(code==='R'){const k=kin37(c);k.family=add('rodzina',k.family,cap(k.family+n))}
  }
  j.used[x.id]=(j.used[x.id]||0)+1
  c.log.push('Cieszynka · '+x.name+Object.entries(now).map(([k,n],i)=>(i?', ':': ')+k+' '+(n>0?'+':'−')+Math.abs(n)).join(''))
  if(j.used[x.id]===signature39)c.log.push('Znak firmowy · '+x.name+': od teraz kibice +1 za każdym razem')
  // Referees show a card for jumping into the stands. Four of them mean a pause.
  if(x.card&&game.t.kind==='league'&&!r.red&&!r.yellows){
   const h=c.health??={bans:{},yellow:0}
   h.yellow=(h.yellow||0)+1
   if(h.yellow>=4){h.yellow=0;h.bans.league=Math.max(h.bans.league||0,1);why92(h,'league','czwarta żółta kartka w lidze');c.log.push('Czwarta żółta kartka · mecz pauzy')}
   else c.log.push('Żółta kartka za skok w trybuny · '+h.yellow+' z 4')
  }
 }
 joy39(c,r,ground50(game))
}
export function medalsJoy39(c,family){
 const j=c.joy39||{open:[],used:{}}
 family('Repertuar cieszynek',j.open.length,[3,6,8])
 family('Znak firmowy',Math.max(0,...Object.values(j.used)),[15,50,150])
}
