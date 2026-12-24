import {account,division} from './world.mjs'
export function careerMonth(c){
 const size=c.world?.divisions?.[division(c.world)]?.length||18
 return (2025+c.season)*12+6+Math.min(11,Math.floor((c.week||0)*12/(2*size-2)))
}
// Every way to spend time together has its own photo.
export const privateArt36={'Spotkanie w kawiarni':'kawiarnia','Powrót do kawiarni':'rocznica','Wspólna podróż':'podroz','Kameralny ślub':'maly-slub',Wesele:'wesele',Zaręczyny:'zareczyny','Jeszcze nie teraz':'jeszcze-nie',
  'Wspólne mieszkanie':'wspolny-dom','Wspólny weekend':'wspolny-weekend','Spacer nad rzeką':'spacer','Kolacja we dwoje':'kolacja','Wspólne gotowanie':'gotowanie','Wyjście do kina':'kino',
  'Wieczór z planszówkami':'planszowki',Koncert:'koncert','Piknik w parku':'piknik','Wyjazd za miasto':'za-miasto'}
export function optionsFor(c){
 const l=c.life||{},points=c.ties[3]||0
 if(!l.since)return [
  ['Spotkanie w kawiarni','Poznaj kogoś przy wspólnym stoliku',0,22,4,'meet'],
  ['Wieczór z rodziną','Zadzwoń do bliskich',0,0,6,'family']]
 if(l.celebrate22)return [
  ['Powrót do kawiarni','Rocznica • wróćcie do miejsca pierwszej randki',0,9,6,'anniversary'],
  ['Wspólna podróż','Rocznica • wracacie wypoczęci, energia +8',Math.max(3,Math.round(c.salary*.75)),14,10,'holiday']]
 if(l.engaged&&!l.married)return [['Kameralny ślub','Zaproś najbliższych',0,7,10,'marry'],['Wesele','Świętuj z rodziną i drużyną',20,15,12,'marry']]
 if(points>=85&&c.age>=18&&c.season-l.since>=2&&!l.married&&!l.engaged)return [['Zaręczyny','Zaplanuj wspólną przyszłość',0,5,8,'engage'],['Jeszcze nie teraz','Wróć do rozmowy za mecz',0,0,2,'wait']]
 if(points>=65&&c.age>=18&&!l.home)return [['Wspólne mieszkanie','Regeneracja +3 po meczu',8,8,7,'home'],['Wspólny weekend','Zostańcie przy obecnym układzie',0,2,4,'wait']]
 const pairs=[['Spacer nad rzeką','Kolacja we dwoje'],['Wspólne gotowanie','Wyjście do kina'],['Wieczór z planszówkami','Koncert'],['Piknik w parku','Wyjazd za miasto']]
 const [a,b]=pairs[(c.played+(c.missed||0))%pairs.length]
 return [[a,'Czas tylko dla was',0,5,3,'date'],[b,'Zaplanuj coś specjalnego',2,9,6,'date']]
}
export function timeTogether(c,index){
 const turn=c.played+(c.missed||0)
 if(c.stage!=='hub'||c.event||c.seed!=null||c.life?.turn===turn||c.club==null)return false
 const option=optionsFor(c)[index]
 if(!option||option[2]>c.cash)return false
 const [title,,cost,points,mood,kind]=option
 const l=c.life??={}
 if(kind==='family'&&c.morale===100)c.energy=Math.min(100,c.energy+3)
 if(kind==='meet'){l.since=c.season;l.month=careerMonth(c)}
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
 const away=c.played+(c.missed||0)-l.turn
 if(away>=4){
   c.ties[3]=Math.max(0,c.ties[3]-3)
   c.log.push('Brakuje czasu dla bliskich · relacja −3')
   if(c.ties[3]===0){
     c.life={}
     c.morale=Math.max(0,c.morale-10)
     c.log.unshift('Rozstanie · morale −10')
   }
 }else if(l.married)c.morale=Math.min(100,c.morale+2)
}
