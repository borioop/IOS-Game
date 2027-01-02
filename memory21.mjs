import {panorama} from './panorama.mjs'
import {scripts21} from './arcs21.mjs'
import {team,athlete,teamData,account} from './world.mjs'
import {lands,tongue90} from './lands90.mjs'
import {contextArt} from './episodes.mjs'

// A season offset is measured from the first encounter, not from career start.
const timing=[[0,1,3],[0,0,2],[0,1,2],[1,3,7],[0,1,4],[0,2,10],[1,4,8],[0,0,1],[0,1,3],[0,0,1],[0,2,5],[0,0,2],[0,0,1],[0,0,0]]
// „Kuba” is a country now, so a friend with this name is called Kacper, in old saves too.
const own=name=>name==='Kuba'?'Kacper':name
const names=['Kacper','Iga','Oskar','Witek','Adrian','Lena','Artur','Anita','Alex','Marek','Nadia','Bruno','Maks','Daniel']
const profiles=['Ambitny','Cierpliwa','Przedsiębiorczy','Oddany szkółce','Pewny siebie','Dociekliwa','Wymagający','Systematyczna','Spontaniczna osoba','Dyskretny','Pomysłowa','Bezpośredni','Towarzyski','Skrupulatny']
const bonus=[
 'DT TM DK KT TM MK KM','MT TM MT MT TM KD MK','KD KM KD MK KD DK DM','KD TK DK KT DK DT MK',
 'KM DM MK KD TK DK MK','MK KT KM MD TK KM MD','TM TD MT DT MD TD KM',
 'TD TD TM TM KM DK MK','PM PM PM PM PM PM MP','TD TM DT TM TK KD DK',
 'KD KM DT KD DK KM MD','DT TM MD DT TM MD MK','TD TM DK MK KM DT KD','KD KM DM DT DM KM MK'
]
const payments={'0.3.0':-2,'2.0.0':-8,'2.1.0':-3,'2.2.0':-5,'2.3.0':15,'3.0.0':-4,'3.3.0':-3,'5.5.1':35,'7.5.1':-4,'8.2.1':-2,'8.5.1':-6,'10.0.0':-5,'10.1.0':-4,'10.3.0':-3,'10.4.1':-4,'12.0.0':-2}
export const sagas=scripts21.map((s,i)=>{
 const [head,...lines]=s.split('\n').map(l=>l.split('|'))
 return {title:head[0],role:head[1],lines,i}
})
export const scenes21=[]
const opening=i=>3000+i*10
export function arcInfo(id){
 if(!Number.isInteger(id)||id<3000)return
 const i=Math.floor((id-3000)/10),j=id%10
 if(!sagas[i]?.lines[j])return
 return {...sagas[i],j,part:Math.ceil(j/2)}
}
for(const {lines,i,title} of sagas){
 for(const [j,[question,a,b]] of lines.entries()){
  const id=opening(i)+j
  const effects=k=>{
   const stat=bonus[i].split(' ')[j][k],price=payments[i+'.'+j+'.'+k]||0
   return {[stat]:price<0?8:k?4:5,...(price?{PLN:price}:{})}
  }
  scenes21.push([id,question,a,effects(0),b,effects(1)])
  contextArt[id]=[title,72+i]
 }
}
function person(c,i,r){
 const w=c.world
 const club=i===4?r.unitOpponent:w.me
 const roster=w.rosters[club]||[]
 const player=[0,4,11].includes(i)?roster.filter(Boolean).map(id=>athlete(c,id)).sort((a,b)=>i===11?b.age-a.age:a.age-b.age)[0]:null
 const origin=i===6?c.firstClub21??w.me:w.me
 const place=team(origin)
 return {name:player?.name||(i===8&&c.kin37?.partner?.name)||names[i],club:place,origin,...(i===8?{met:c.life.month??c.life.since}:{}),season:c.season,trust:40,path:[],next:opening(i)}
}
export function flagMoments(c,r){
 if(!c.world)return
 const flags=c.flags21??={}
 if(r.injury)flags.injury=true
 for(const a of r.actions||[])if(a.restart==='penalty'&&['shot','header','volley'].includes(a.kind)){
   if(!a.goal)flags.penalty=true
   if(c.arcs21?.[1]?.path.length>=3)flags.retry=true
 }
 if(c.arcs21?.[8]&&!c.life?.since)c.arcs21[8].ended=true
 c.firstClub21??=c.world.me
}
export function pickArc(c,r){
 if(!c.world||!r.summary||c.played<2)return
 const w=c.world,flags=c.flags21||{},book=c.arcs21??={}
 const foreign=tongue90(teamData[w.me][3])!==tongue90(lands[c.origin??0])
 const late=c.age>=40||c.last63?.season===c.season
 const allowed=[c.played>=4,flags.penalty,c.age>=18&&c.cash>=8,c.season>=2,
  !r.summary.national&&(r.goals||c.pressRival),true,c.played>=8,flags.injury,!!c.life?.since,
  c.played>=25,!!c.shop?.life?.foundation||c.played>=18,!r.summary.national&&w.tenure>=20&&c.ties[0]>=80&&c.ties[1]>=80,foreign,late]
 const due=Object.keys(book).map(Number).filter(i=>{
   const x=book[i]
   if(x.path.length>=4||x.due>c.played||x.year>c.season)return false
   if(i===8&&(x.ended||!c.life?.since||x.met!==(c.life.month??c.life.since)))return false
   if(i===1&&x.path.length===3&&!flags.retry)return false
   return true
 }).sort((a,b)=>book[a].due-book[b].due)
 const urgent=[13,7,1,12].find(i=>allowed[i]&&!book[i])
 if(urgent==null&&c.played-(c.lastArc21??-5)<3)return
 const fresh=[5,6,0,4,8,11,10,9,2,3].find(i=>allowed[i]&&!book[i]&&c.age+timing[i][2]<=40)
 const i=urgent??due[0]??fresh
 if(i==null)return
 book[i]??=person(c,i,r)
 return book[i].next
}
export function trustChange(c,index){
 const arc=arcInfo(c.story)
 if(!arc)return 0
 const value=c.arcs21?.[arc.i]?.trust??40
 const preferred=arc.i===5?[0,0,1,1,0,0,1][arc.j]:(arc.i+arc.j+arc.part)%2
 const delta=index===preferred?12:5
 return Math.min(100-value,delta)
}
export function resolveArc(c,index){
 const arc=arcInfo(c.story)
 if(!arc)return
 const {i,j,part}=arc
 const book=c.arcs21??={}
 const x=book[i]??={name:names[i],club:'',season:c.season,trust:40,path:[]}
 x.trust+=trustChange(c,index)
 x.path.push({j,index,season:c.season,played:c.played})
 c.lastArc21=c.played
 if(i===2&&(j===0||j===2)&&index===0)x.share=true
 if(part===3){
   delete x.next
   c.finishedThreads=(c.finishedThreads||0)+1
   c.finals21=(c.finals21||0)+1
   return
 }
 let branch=index
 if(i===2&&part===1)branch=x.share?0:1
 x.next=opening(i)+part*2+1+branch
 x.due=c.played+(i===13?3:part===0?4:8)
 x.year=x.season+timing[i][part]
}
export function arcPayment(c,amount){
 c.cash=Math.round((c.cash+amount)*100)/100
 if(c.world){
   const year=account(c)
   if(amount<0)year.expenses-=amount
   else year.other=(year.other||0)+amount
 }
}
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function intro21(c,text){
 const arc=arcInfo(c.story)
 if(!arc)return '<b>'+text+'</b>'
 const x=c.arcs21?.[arc.i]
 const previous=x?.path.at(-1)
 const recall=previous?'W sezonie '+previous.season+' wybrałeś „'+arc.lines[previous.j][1+previous.index]+'”.':''
 return '<div class="person21"><small>ROZDZIAŁ '+(arc.part+1)+' / 4 · '+arc.role+'</small><strong>'+safe(own(x?.name)||names[arc.i])+' · '+(x?.trust??40)+'/100</strong>'+
 (x?.origin!==undefined&&x.origin!==c.world?.me?'<p>Poznaliście się w klubie '+safe(x.club)+'.</p>':'')+
 (recall?'<p>'+recall+'</p>':'')+'</div><b>'+text.replace('{osoba}',safe(own(x?.name)||names[arc.i]))+'</b>'
}
export function people21(c){
 const items=Object.entries(c.arcs21||{}).sort((a,b)=>(b[1].path.at(-1)?.played||0)-(a[1].path.at(-1)?.played||0))
 if(!items.length)return ''
 // v96: built like the family album: one banner with a count that opens the list, each person a row
 // with a small photo, an orange line and the name. A row opens the story with that person.
 const face=i=>{const k=Number(i);return '<span aria-hidden="true" class="face96"><span class="strip bank6" style="aspect-ratio:3.55;background-position:'+(k%2?99.6:.4)+'% '+(.25+Math.floor(k/2)*99.5/6)+'%;background-size:202% 716%"></span></span>'}
 return '<section class="people21"><details class="album37 folk96"><summary>'+panorama('ludzie','Ludzie mojej kariery','Poznane osoby · '+items.length+' / '+sagas.length,'cast24')+'</summary>'+items.map(([i,x])=>{
  const arc=sagas[i],done=x.path.length===4
  const state=x.ended&&!done?'Po rozstaniu':done?(x.trust>=75?'Bliska relacja':'Wspólna historia'):'Rozdziały '+x.path.length+' / 4'
  return '<details class="one96" name="crowd93"><summary class="memory37">'+face(i)+'<div><small>'+arc.role+' · '+state+'</small><strong>'+safe(x.name)+'</strong><span class="bond96" role="img" aria-label="Więź '+x.trust+' / 100"><span style="--now:'+x.trust+'%"></span><b>'+x.trust+'</b></span></div></summary><div class="person21"><small>'+arc.title+' · '+profiles[i]+'</small><p>'+safe(x.club)+' · od sezonu '+x.season+'</p><p class="state93"><span>Więź <b>'+x.trust+' / 100</b></span><span>'+state+'</span></p>'+
   '<ol class="path24">'+x.path.map(p=>'<li><small>SEZON '+p.season+' · MECZ '+p.played+'</small>'+arc.lines[p.j][1+p.index]+'</li>').join('')+'</ol>'+
   (+i===6?'<p>Od 60 pkt więzi mentor poleci cię trenerowi przy debiucie w nowym klubie (+3).</p>':'')+'</div></details>'
 }).join('')+'</details></section>'
}

export function mentorReferral(c,national){
 const x=c.arcs21?.[6],w=c.world
 if(!x||national||w.tenure!==1||x.trust<60||w.me===x.origin||x.referred?.includes(w.me))return
 ;(x.referred??=[]).push(w.me)
 const gain=Math.min(3,100-c.ties[0])
 if(gain>0){
   c.ties[0]+=gain
   c.log.push('Rekomendacja od pierwszego trenera · zaufanie w nowym klubie +'+gain)
 }
}
