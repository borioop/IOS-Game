import {account,division} from './world.mjs'
import {yearRounds90} from './lands90.mjs'
import {kin37,candidates37,trait37,traits37,split37,used37,turn37} from './kin37.mjs'
export function careerMonth(c){
 const size=c.world?.divisions?.[division(c.world)]?.length||18
 return (2025+c.season)*12+6+Math.min(11,Math.floor((c.week||0)*12/yearRounds90(c.world?.divisions?division(c.world):-1,size)))
}
// Every way to spend time together has its own photo.
export const privateArt36={'Spotkanie w kawiarni':'kawiarnia','Powrót do kawiarni':'rocznica','Wspólna podróż':'podroz','Kameralny ślub':'maly-slub',Wesele:'wesele',Zaręczyny:'zareczyny','Jeszcze nie teraz':'jeszcze-nie',
  'Wspólne mieszkanie':'wspolny-dom','Wspólny weekend':'wspolny-weekend','Spacer nad rzeką':'spacer','Kolacja we dwoje':'kolacja','Wspólne gotowanie':'gotowanie','Wyjście do kina':'kino',
  'Wieczór z planszówkami':'planszowki',Koncert:'koncert','Piknik w parku':'piknik','Wyjazd za miasto':'za-miasto'}
export function optionsFor(c){
 const l=c.life||{},points=c.ties[3]||0
 // Someone new. Each person has a job, a trait and a photo of the first meeting.
 if(!l.since)return candidates37(c).map(p=>[p.name,p.job+' · '+traits37[p.trait].name,0,22,4,'meet',p])
 if(l.celebrate22)return [
  ['Powrót do kawiarni','Rocznica • wróćcie do miejsca pierwszej randki',0,9,6,'anniversary'],
  ['Wspólna podróż','Rocznica • wracacie wypoczęci, energia +8',Math.max(3,Math.round(c.salary*.75)),14,10,'holiday']]
 if(l.engaged&&!l.married)return [['Kameralny ślub','Zaproś najbliższych',0,7,10,'marry'],['Wesele','Świętuj z rodziną i drużyną',20,15,12,'marry']]
 if(points>=85&&c.age>=18&&c.season-l.since>=2&&!l.married&&!l.engaged)return [['Zaręczyny','Zaplanuj wspólną przyszłość',0,5,8,'engage'],['Jeszcze nie teraz','Wróć do rozmowy po następnym meczu',0,0,2,'wait']]
 if(points>=65&&c.age>=18&&!l.home)return [['Wspólne mieszkanie','Regeneracja +3 po meczu',8,8,7,'home'],['Wspólny weekend','Zostańcie przy obecnym układzie',0,2,4,'wait']]
 const pairs=[['Spacer nad rzeką','Kolacja we dwoje'],['Wspólne gotowanie','Wyjście do kina'],['Wieczór z planszówkami','Koncert'],['Piknik w parku','Wyjazd za miasto']]
 const [a,b]=pairs[(c.played+(c.missed||0))%pairs.length],t=trait37(c)
 return [[a,'Czas tylko dla was',0,5+(t.cheap||0),3,'date'],[b,'Zaplanuj coś specjalnego',2,9+(t.special||0),6,'date']]
}
export function timeTogether(c,index){
 const turn=c.played+(c.missed||0)
 if(c.stage!=='hub'||c.event||c.seed!=null||used37(c)||c.club==null)return false
 const option=optionsFor(c)[index]
 if(!option||option[2]>c.cash)return false
 const [title,,cost,points,mood,kind,person]=option
 const l=c.life??={}
 if(kind==='meet'){l.since=c.season;l.month=careerMonth(c);kin37(c).partner={...person};delete kin37(c).broken}
 if(kind==='anniversary'||kind==='holiday'){
   delete l.celebrate22
   c.anniversaries22=(c.anniversaries22||0)+1
   if(kind==='holiday')c.energy=Math.min(100,c.energy+8)
 }
 if(kind==='home')l.home=true
 if(kind==='engage')l.engaged=true
 if(kind==='marry')l.married=true
 if(cost){c.cash=Math.round((c.cash-cost)*100)/100;account(c).expenses+=cost}
 c.ties[3]=Math.min(100,(c.ties[3]||0)+points)
 c.morale=Math.min(100,c.morale+mood)
 if(l.since&&kind!=='meet'){
   c.dates22=(c.dates22||0)+1
   if(c.pledge22?.i===0)c.pledge22.count++
 }
 l.turn=turn;l.last=title
 if(kind==='meet'||kind==='engage'||kind==='home'||kind==='marry')kin37(c).album.push({text:(kind==='meet'?'Pierwsze spotkanie':title)+' · '+kin37(c).partner?.name,pic:kind==='meet'?person.pic:privateArt36[title],season:c.season,age:c.age})
 return true
}
export function privateRound(c){
 const l=c.life
 if(!l?.since)return
 const years=Math.floor((careerMonth(c)-(l.month??((2025+l.since)*12+6)))/12)
 if(years>0&&years>(l.anniversary22||0)){
   l.anniversary22=years
   l.celebrate22=true
   c.log.push('Rocznica związku · zaplanuj wieczór w zakładce Klub')
 }
 const away=turn37(c)-l.turn,t=trait37(c)
 if(away>=(t.away||4)){
   const loss=t.loss||3
   c.ties[3]=Math.max(0,c.ties[3]-loss)
   c.log.push('Brakuje czasu dla bliskich · relacja −'+loss)
   if(c.ties[3]>0&&c.ties[3]<30){
     c.ties[0]=Math.max(0,c.ties[0]-1);c.ties[1]=Math.max(0,c.ties[1]-1)
     c.log.push('Partnerka mówi prasie, że klub nie oddaje jej wieczorów · trener i drużyna −1')
   }
   if(c.ties[3]===0){
     split37(c)
     c.morale=Math.max(0,c.morale-10)
     c.log.unshift('Rozstanie · morale −10')
   }
 }else if(l.married)c.morale=Math.min(100,c.morale+2)
}
