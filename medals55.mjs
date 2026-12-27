// v55: the rest of Appendix B. The facts come from record55.mjs, the archive of
// seasons and the history of matches. A medal appears only when a match, a table
// or a signature proves it.
import {crown83,both83} from './tour83.mjs'
import {sagas} from './memory21.mjs'
const honour=(a,start)=>a.honors.some(h=>h.startsWith(start))
export function medals55(c,family){
 const s=c.feats55||{},f=c.feats49||{},years=c.archive||[],games=c.history||[],tab=name=>{family.tab=name}
 const size=x=>Object.keys(x||{}).length,flags=c.ev49?.flags||{},totals=c.totals||{},shop=c.shop,life=shop?.life||{}
 const ageAt=a=>c.age-(c.season-a.season),whole=test=>Object.entries(s.years||{}).filter(([n,y])=>n<c.season&&y.n>=20&&test(y))
 tab('Mecz')
 family('Pierwszy cały mecz',!!s.fullGame)
 family('Pierwsze podanie na min. 25 metrów',!!f.long)
 family('Pierwszy odbiór',!!totals.tackles)
 family('Pierwszy udany drybling',!!f.dribble)
 family('Pierwsza celna główka',!!f.header)
 family('Zablokowane strzały',s.block,[1,10,30])
 family('Przechwyty pod własną bramką',s.intercept,[1,10,50])
 family('Wybicia sprzed własnej bramki',s.clear,[1,10,50])
 family('Trzy asysty w jednej połowie',!!s.threeHelps)
 family('Gol w obu meczach dwumeczu',s.twoLegs,[1,5])
 family('Twój karny w wygranej serii',s.penShoot,[1,3,8])
 family('Zawodnik meczu przeciw byłemu klubowi',!!s.exStar)
 tab('Umiejętności')
 family('Pierwszy trening na trzy gwiazdki',!!c.sessions?.perfect)
 family('Odbudowana umiejętność',s.rebuilt,[1,3])
 family('Wielki mecz po trzech słabych',s.bounce,[1,3])
 family('Pełna energia przed finałem',!!s.ready)
 family('Sezony bez utraty umiejętności',whole(y=>!y.loss).length,[1,3])
 let run=0,best=0,last
 for(const [n,y] of whole(y=>y.star>=10)){run=last===n-1?run+1:1;last=+n;best=Math.max(best,run)}
 family('Dziesiąta gwiazda bez przerwy (sezony)',best,[1,3,5])
 tab('Sezon')
 family('Pierwszy ukończony sezon',c.season>1)
 family('Zawodnik miesiąca',s.months,[1,5,15])
 family('Jedenastka kolejki',s.week,[1,10,50])
 family('Miesiąc z golem w każdym meczu ligi',s.monthGoals,[1,3])
 family('Pierwsza dziesiątka strzelców',!!s.top10)
 family('Pierwsza trójka strzelców',!!s.top3)
 family('Najlepszy strzelec jesieni',!!s.autumn)
 family('Korona króla strzelców w ostatniej kolejce',!!s.lastRound)
 family('Korona króla strzelców z przewagą dziesięciu goli',!!s.ten)
 const crowned=years.filter(a=>honour(a,'Król strzelców ·'))
 family('Korony króla strzelców w różnych rozgrywkach',new Set(crowned.flatMap(a=>a.honors.filter(h=>h.startsWith('Król strzelców ·')))).size,[2,3])
 family('Król strzelców przed dwudziestymi urodzinami',crowned.some(a=>ageAt(a)<20))
 family('Król strzelców po trzydziestym trzecim roku życia',crowned.some(a=>ageAt(a)>33))
 const grade={}
 for(const h of games)if(Number.isFinite(h.rating)&&h.season<c.season)(grade[h.season]??=[]).push(h.rating)
 family('Sezony ze średnią 9,0',Object.values(grade).filter(l=>l.length>=20&&l.reduce((n,x)=>n+x,0)/l.length>=9).length,[1,3])
 let tens=0,most=0
 for(const h of games){tens=h.rating>=10?tens+1:0;most=Math.max(most,tens)}
 family('Perfekcyjne występy z rzędu',most,[2,3,5])
 family('Rekord klubu w jednym sezonie ligi',s.clubMarks,[1,3])
 family('Rekord ligi w jednym sezonie',!!s.leagueMarks)
 family('Najlepszy strzelec w historii klubu',size(s.tops),[1,2])
 family('Mistrzostwo zapewnione z twoim golem',s.titleGoal,[1,3])
 family('Utrzymanie w ostatniej kolejce',!!s.escape)
 const league={}
 for(const h of games)if(h.kind==='league'&&h.season<c.season)(league[h.season]??=[]).push(h)
 const won=h=>h.score[0]>h.score[1]
 family('Komplet zwycięstw u siebie',Object.values(league).some(l=>{const home=l.filter(h=>h.away50===false);return home.length>=12&&home.every(won)}))
 family('Komplet zwycięstw w lidze',Object.values(league).some(l=>l.length>=20&&l.every(won)))
 family('Sezony bez opuszczonego meczu',whole(y=>!y.out).length,[1,3,8])
 family('Awans z różnych szczebli',new Set(years.filter(a=>a.honors.includes('Awans')).map(a=>a.tier)).size,[2])
 tab('Klub')
 family('Jeden klub przez dwanaście sezonów kariery',years.length>=12&&years.every(a=>a.team===years[0].team))
 family('Sto meczów z opaską',c.character20?.captain>=100)
 family('Odmowa wielkiemu klubowi',!!s.refused)
 for(const [k,name] of [[1,'Rekord transferowy klubu'],[2,'Rekord transferowy ligi'],[3,'Rekord transferowy świata']])family(name,(c.moves26||[]).some(m=>m.top>=k))
 family('Pożegnania z klubami',c.byes63?.length||0,[1,3])
 family('Trasa pożegnalna',!!c.last63)
 family('Podpis w ostatniej chwili',!!c.moves26?.some(m=>m.late55))
 tab('Kadra')
 family('Kadra przed osiemnastymi urodzinami',!!s.cap17)
 family('Wielkie turnieje z kadrą',size(s.cups),[1,3,5])
 family('Ćwierćfinał wielkiego turnieju',s.cupStage>=1)
 family('Półfinał wielkiego turnieju',s.cupStage>=2)
 family('Finał wielkiego turnieju',s.cupStage>=3)
 family('Gol w każdym meczu grupy',!!s.groupGoals)
 family('Gol w finale mistrzostw świata',!!s.finalGoal)
 family(both83(c),years.some(a=>honour(a,'Mistrzostwa świata'))&&years.some(a=>a.honors.some(h=>crown83(h)&&!/świata/.test(h))))
 family('Kapitan kadry do dwudziestego pierwszego roku życia',!!s.youngBand)
 family('Wielki finał wygrany z opaską kadry',!!s.bandCup)
 family('Twój karny w serii na wielkim turnieju',!!s.penShootCup)
 family('Najlepszy strzelec w historii kadry',!!s.nationTop)
 family('Pożegnanie z kadrą',!!flags.benefis)
 tab('Relacje')
 for(const [i,name] of [[3,'Partnerka'],[4,'Sponsorzy']])family(name+' na 100%',c.ties[i]>=100)
 family('Relacja odbudowana od zera',s.mended,[1,3])
 family('Cała szatnia po twojej stronie w pierwszym sezonie',!!s.newRoom)
 family('Podania w kole bez pomyłki',c.rondo50?.best,[1,10,50])
 family('Przyjaźń z szatni (sezony)',s.pal,[1,3,5])
 family('Mentor młodego kolegi',(c.kin37?.book?.nastepca?.path.length||0)>=2||!!s.mentor)
 family('Sezony singla w dobrym humorze',whole(y=>!y.love&&!y.sad).length,[1,3])
 tab('Styl życia')
 family('Pierwszy zakup',!!shop&&(life.personal||0)+(life.road||0)+(life.estate||0)+(life.wear||0)+size(shop.pairs)>0)
 family('Pierwszy agent',!!s.agent)
 family('Pierwsza podwyżka',(f.raise||0)>1)
 family('Wygrane negocjacje',c.deals55,[1,5,15])
 family('Jeden sponsor przez lata',s.dealYears,[1,3,5])
 family('Premie za każde dziesięć goli i asyst',s.tens,[1,5,20])
 family('Wartość rynkowa w zł',(s.value||0)*100,[1000000,10000000,50000000])
 family('Sezony bez ani jednej reklamy',c.ads46?0:c.season-1,[1,5,10])
 tab('Fabuła')
 for(const [i,saga] of sagas.entries())family('Historia · '+saga.title,(c.arcs21?.[i]?.path.length||0)>=4)
 family('Boisko twojego imienia',!!c.kin37?.book?.boisko?.path.length)
 family('Trening jako asystent trenera',!!flags.asystent)
 tab('')
 family.secret=true
 for(const [name,on] of [
  ['Pudło z kilku metrów i mimo to wygrana',s.sitter],['Wejście z ławki i gol pierwszym zagraniem',s.firstTouch],['Obiecany gol dla dziecka z eskorty',s.wish],
  ['Czerwona kartka w debiucie i hat-trick tydzień później',s.redThenThree],['Rzut rożny prosto do bramki',s.olimpico],['Trzy karne w jednym meczu',s.threePens],
  ['Odmowa wielkiemu klubowi i tytuł z małym',!!s.refused&&years.some(a=>a.team===s.refused.club&&a.season>=s.refused.season&&honour(a,'Mistrzostwo ·'))],
  ['Fałszywy doradca zdemaskowany',flags.oszustwo],['Podejrzany koktajl oddany lekarzowi',flags.czysty]
 ])family(name,!!on)
 family.secret=false
}
