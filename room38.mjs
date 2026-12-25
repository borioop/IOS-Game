// v38: five people in the dressing room. They are real players of the current
// squad, so a transfer means getting to know a new room.
import {athlete,team} from './world.mjs'
import {image38} from './voice38.mjs'
const cap=(n,max=100)=>Math.max(0,Math.min(max,Math.round(n)))
// Code in the effects of an answer, role, photo, rule from 70 points, one evening
// together: [title, bond, morale, energy, trainer, team].
export const mates38={
 zartownis:{code:'Z',role:'Żartowniś',pic:'zartownis',rule:'Po porażce morale +2',way:['Wymyślcie kawał na jutro',7,4,0,0,0]},
 kolega:{code:'L',role:'Kolega z szatni',pic:'kolega',rule:'Po słabszym meczu morale +2',way:['Wracajcie razem z treningu',8,2,0,0,0]},
 weteran:{code:'W',role:'Weteran',pic:'weteran',rule:'Po twojej asyście drużyna +1',way:['Obejrzyjcie razem ostatni mecz',6,0,-2,2,0]},
 mlody:{code:'Y',role:'Najmłodszy w składzie',pic:'mlody',rule:'Po wygranej kibice +1',way:['Zostań z nim po treningu',8,0,-3,0,2]},
 rywal:{code:'N',role:'Rywal o miejsce',pic:'rywal',rule:'Dzielicie się wysiłkiem: energia +1 po meczu',way:['Zagrajcie jeden na jednego',6,0,-4,3,0]}
}
export const keys38=Object.keys(mates38)
const byCode=Object.fromEntries(keys38.map(k=>[mates38[k].code,k]))
const slots={Napastnik:2,Pomocnik:5,Obrońca:8}
// Who is who. The rival is the player who sits out when you play.
function cast(c){
 const ids=c.world.rosters[c.world.me],spare=ids[slots[c.role]??2]
 const rest=ids.filter(id=>id&&id!==spare).map(id=>({id,...athlete(c,id)})).sort((a,b)=>a.age-b.age||a.id-b.id)
 const mid=rest.slice(1,-1),seed=c.world.me*7+(c.number||0)
 const joker=mid.splice(seed%mid.length,1)[0]
 return {rywal:spare,mlody:rest[0].id,weteran:rest.at(-1).id,zartownis:joker.id,kolega:mid[(seed*3)%mid.length].id}
}
export function room38(c){
 if(!c.world)return
 const w=c.world
 let m=c.room38
 if(m?.club!==w.me){
  // Friends from the old club stay in the phone.
  if(m)c.mates38=[...(c.mates38||[]),...Object.values(m.people).filter(p=>p.tie>=70).map(p=>({name:p.name,club:m.club,season:c.season}))].slice(-12)
  m=c.room38={club:w.me,people:{}}
 }
 const ids=w.rosters[w.me]
 if(m.season!==c.season||keys38.some(k=>!ids.includes(m.people[k]?.id))){
  const now=cast(c),taken=()=>Object.values(m.people).map(p=>p.id)
  for(const k of keys38)if(!ids.includes(m.people[k]?.id))delete m.people[k]
  for(const k of keys38)if(!m.people[k]){
   // Two of the five friends never share a name.
   const used=Object.values(m.people).map(p=>p.name),free=[now[k],...ids].filter(id=>id&&!taken().includes(id)),id=free.find(id=>!used.includes(athlete(c,id).name))??free[0]
   m.people[k]={id,name:athlete(c,id).name,tie:k==='rywal'?35:50,seen:c.played}
  }
  m.season=c.season
 }
 return m
}
export const mate38=(c,code)=>byCode[code]&&room38(c)?.people[byCode[code]]
export function names38(c,text){
 if(!text.includes('{'))return text
 const p=room38(c)?.people
 for(const k of keys38)text=text.replaceAll('{'+k+'}',p?.[k]?.name||mates38[k].role)
 return text.replaceAll('{dawny}',dawny(c)?.name||'Dawny kolega')
}
const dawny=c=>c.mates38?.find(m=>m.club===c.report?.unitOpponent)
export function roundRoom38(c,r){
 const m=room38(c)
 if(!m)return
 const [a,b]=r.score,p=m.people,notes=[]
 const good=k=>p[k].tie>=70
 if(good('zartownis')&&a<b&&c.morale<100){c.morale=cap(c.morale+2);notes.push(p.zartownis.name+' rozładował ciszę · morale +2')}
 if(good('kolega')&&(r.rating||6)<6.5&&c.morale<100){c.morale=cap(c.morale+2);notes.push(p.kolega.name+' czekał przy autokarze · morale +2')}
 if(good('weteran')&&r.assists&&c.ties[1]<100){c.ties[1]=cap(c.ties[1]+1);notes.push(p.weteran.name+' pochwalił cię przy wszystkich · drużyna +1')}
 if(good('mlody')&&a>b&&c.ties[2]<100){c.ties[2]=cap(c.ties[2]+1);notes.push(p.mlody.name+' zabrał cię pod trybunę · kibice +1')}
 if(good('rywal')&&c.energy<100){c.energy=cap(c.energy+1);notes.push(p.rywal.name+' wziął część wysiłku na siebie · energia +1')}
 c.log.push(...notes.slice(0,2))
 // Your goal is one more match on the bench for him. Neglected bonds cool down.
 if(r.goals&&p.rywal.tie>20&&!good('rywal'))p.rywal.tie--
 if(r.assists)p.kolega.tie=cap(p.kolega.tie+1)
 for(const k of keys38)if(c.played-(p[k].seen??0)>14&&p[k].tie>40)p[k].tie--
 if(m.bet){
  delete m.bet
  if(r.goals){p.zartownis.tie=cap(p.zartownis.tie+6);c.ties[1]=cap(c.ties[1]+5);c.log.push('Wygrane wyzwanie · '+p.zartownis.name+' czyści buty, drużyna +5')}
  else{c.energy=cap(c.energy-3);p.zartownis.tie=cap(p.zartownis.tie+4);c.log.push('Przegrane wyzwanie · czyścisz buty całej szatni, energia −3')}
 }
}
const settled=(c,n)=>c.world.tenure>=n
const looks=(c,id)=>image38(c)?.id===id
// Same shape as the stories at home. `who` names the person a story needs: when
// he leaves the club, the story ends with him.
export const chains38={
 wkupne:{title:'Wkupne',room:1,when:c=>settled(c,1)&&c.world.tenure<=4,again:c=>c.world.me,lines:[
  ['wkupne','Krzesło stoi na środku szatni, a na nim mikrofon. {zartownis} już nagrywa. W tym klubie nowy zawsze śpiewa.','Zaśpiewaj przebój z wesela',{D:7,Z:8,E:-2},'Postaw wszystkim kolację',{D:6,L:6,PLN:-4}],
  ['wkupne','Nowy klub, ta sama tradycja. {zartownis} podaje ci mikrofon i listę piosenek. Wszystkie są o złamanym sercu.','Weź najsmutniejszą',{D:6,Z:9,M:2},'Wciągnij na krzesło cały sztab',{D:7,T:4,Z:3}]],
  start:c=>c.moves26?.length?1:0},
 pozyczka:{title:'Do pierwszego',room:1,who:'kolega',when:c=>settled(c,6)&&c.cash>=40,lines:[
  ['pozyczka','{kolega} długo wiąże buty, choć trening już się skończył. Prosi o pożyczkę do końca miesiąca i nie patrzy ci w oczy.','Pożycz mu i nikomu nie mów',{L:10,PLN:-20},'Umów go z klubowym doradcą',{L:4,T:3},[1,14],[2,18]],
  ['zwrot','Na twoim miejscu leży koperta. W środku jest cała kwota i dwa bilety na koncert.','Idźcie na ten koncert razem',{L:9,M:4,PLN:20},'Oddaj bilety najmłodszym',{Y:7,D:4,PLN:20}],
  ['pozyczka','{kolega} pokazuje ci zeszyt z wydatkami. Pierwszy raz od roku wyszedł na plus.','Pokażcie go młodszym',{Y:5,L:5,D:2},'Uczcijcie to w barze mlecznym',{L:8,M:3}]]},
 buty:{title:'Wojna na żarty',room:1,who:'zartownis',when:c=>settled(c,8),lines:[
  ['buty-poprzeczka','Twoje buty wiszą na poprzeczce. {zartownis} patrzy w niebo i gwiżdże.','Zestrzel je piłką z szesnastki',{D:5,Z:6,E:-2},'Zdejmij je i zaplanuj zemstę',{Z:7,M:4},[1,10],[2,8]],
  ['buty-poprzeczka','{zartownis} zawiesza na poprzeczce własne buty i ustawia piłkę. Do strzału czeka już cała szatnia.','Zagrajcie o mycie bidonów',{D:7,Z:5},'Oddaj swój strzał najmłodszemu',{Y:8,Z:4}],
  ['dzwonek','Trwa odprawa, a z jednej szafki leci na cały głos disco polo. {zartownis} blednie. Wczoraj podmieniłeś mu dzwonek.','Przyznaj się od razu',{D:5,T:3},'Zachowaj kamienną twarz',{Z:9,M:4}]]},
 miejsce:{title:'Ta sama pozycja',room:1,who:'rywal',again:c=>c.world.me,when:(c,r)=>settled(c,5)&&(r.minutes??90)>=60,lines:[
  ['lawka-woda','Po meczu {rywal} podaje ci bidon. Grasz na jego pozycji, a on oglądał to z ławki.','Zapytaj, co zrobiłby inaczej',{N:10,T:2},'Powiedz, że o miejsce trzeba walczyć',{M:5,T:3,N:-6},[2,12],[1,8]],
  ['gazeta-rywal','W gazecie anonimowy piłkarz twierdzi, że grasz za nazwisko. {rywal} siedzi obok i nie podnosi wzroku znad kawy.','Zapytaj go w cztery oczy',{N:11,M:-2},'Odpowiedz tylko na boisku',{M:4,T:4},[2,14],[2,20]],
  ['lawka-woda','{rywal} sam idzie do trenera. Chce spróbować ustawienia, w którym gracie razem, a nie zamiast siebie.','Zostańcie to przećwiczyć',{N:9,D:4,E:-4},'Rozrysujcie to trenerowi',{N:6,T:6}]]},
 tasma:{title:'Kawałek taśmy',room:1,who:'weteran',when:c=>settled(c,10),lines:[
  ['tasma','{weteran} pisze coś na kawałku taśmy i przykleja go wewnątrz twojej szafki. „Przeczytaj po najgorszym meczu” – mówi.','Obiecaj, że poczekasz',{W:9,T:2},'Przeczytaj, kiedy wyjdzie',{W:3,M:6},[1,16],[1,16]],
  ['tasma','To był ten mecz. Odklejasz taśmę i czytasz: „Jutro też jest trening”. Nic więcej.','Zostaw ją na drzwiach szafki',{M:8,W:6},'Napisz własną dla najmłodszego',{Y:9,M:4}]]},
 numer:{title:'Twój numer',room:1,who:'mlody',when:c=>settled(c,20)&&c.age>=22,lines:[
  ['numer-koszulki','Kierownik drużyny trzyma dwie koszulki z twoim numerem. {mlody} nosi go od dziecka i pyta, kto dostanie go po tobie.','Obiecaj mu go przy świadkach',{Y:11,D:3},'Powiedz, że musi go wygrać na treningu',{T:4,Y:5,M:3}]]},
 premia:{title:'Premia do podziału',room:1,when:c=>settled(c,14),lines:[
  ['glosowanie','Prezes daje drużynie premię do podziału. {rywal} chce równych części, {weteran} liczy minuty na boisku.','Zagłosuj za równym podziałem',{D:8,N:8,W:-3},'Zagłosuj za minutami',{PLN:30,W:7,N:-5}]]},
 sam:{title:'Jeden magnes',room:1,when:(c,r)=>settled(c,8)&&r.goals>=1&&r.shots>=4,lines:[
  ['tablica-jeden','Na tablicy został jeden magnes. {weteran} stawia go na środku: „Tak wyglądała druga połowa. Grałeś sam”.','Dołóż dziesięć pozostałych',{D:8,W:6},'Pokaż mu wynik',{M:6,K:3,W:-4}]]},
 przeciek:{title:'Przeciek',room:1,when:c=>settled(c,12)&&c.season>=2,lines:[
  ['telefony','Wasz skład trafił do internetu na dwie godziny przed odprawą. Trener stawia na stole koszyk i prosi o telefony.','Oddaj swój jako pierwszy',{T:7,D:2},'Poproś o rozmowę bez trenera',{D:8,T:-3},[1,6],[1,6]],
  ['telefony','Na korytarzu {mlody} przyznaje ci się szeptem. Wysłał zdjęcie składu bratu, a brat całej klasie.','Idźcie razem do trenera',{T:6,Y:5},'Załatw to w szatni',{Y:9,D:5,T:-2}]]},
 autokar:{title:'Nocny autokar',room:1,when:c=>settled(c,4),lines:[
  ['autokar','Trzecia w nocy, deszcz, do domu dwieście kilometrów. {mlody} zasypia ci na ramieniu.','Nie ruszaj się do samego końca',{Y:9,D:2,E:-3},'Zrób zdjęcie na tablicę w szatni',{Z:7,D:4}]]},
 zaklad:{title:'Wyzwanie o szczotkę',room:1,who:'zartownis',again:c=>c.season,when:c=>settled(c,9)&&c.season>=2&&c.role!=='Obrońca',lines:[
  ['zaklad-buty','{zartownis} kładzie przed tobą szczotkę. Strzelisz w następnym meczu albo przez tydzień czyścisz buty całej szatni.','Przyjmij wyzwanie',{Z:5,M:3},'Wyczyśćcie je razem już dziś',{D:5,Z:5,E:-2}]],
  acts:{'0.0':['bet','Gol w następnym meczu: drużyna +5. Bez gola: energia −3']}},
 nastepca:{title:'Najmłodszy',room:1,who:'mlody',again:c=>c.world.me,when:c=>settled(c,7)&&c.age>=20,lines:[
  ['mlody','{mlody} trzeci raz wiąże te same buty. Za godzinę debiutuje.','Opowiedz mu, jak bałeś się przed swoim',{Y:11},'Obiecaj mu pierwsze podanie',{Y:7,D:5},[1,26,1],[1,26,1]],
  ['mlody','{mlody} strzela pierwszego gola i nie biegnie do kamery. Biegnie do ciebie.','Zanieś go pod trybunę',{Y:7,K:6},'Szepnij mu, żeby wrócił do obrony',{T:6,Y:5},[2,40,2],[2,40,2]],
  ['mlody','{mlody} prosi trenera o twoją pozycję. „Sam mnie uczyłeś, że miejsce trzeba wygrać” – mówi.','Uściśnij mu dłoń i podejmij walkę',{T:7,Y:5,E:-4},'Zacznij go szykować na następcę',{Y:12,D:6}]]},
 dawny:{title:'Po drugiej stronie',room:1,now:1,when:c=>!!dawny(c)&&c.report.unitOpponent===dawny(c).club,again:c=>c.season+'-'+c.report?.unitOpponent,lines:[
  ['dawny-kolega','{dawny} czeka na ciebie w tunelu. Kiedyś dzieliliście szatnię, dziś graliście przeciwko sobie.','Wymieńcie się koszulkami',{M:7,K:3},'Umówcie się na kolację',{M:9,PLN:-1}]]},
 zegarek:{title:'Twarz zegarka',room:2,when:c=>looks(c,'pewnosc'),lines:[
  ['reklama-zegarek','Producent zegarków szuka kogoś, kto patrzy w obiektyw tak jak w oczy bramkarza. Pomyślał o tobie.','Zagraj w reklamie sam',{PLN:60,S:7,D:-3},'Weź do niej całą szatnię',{D:8,S:4}]]},
 szalik:{title:'Szalik z twoim nazwiskiem',room:2,when:c=>looks(c,'pokora'),lines:[
  ['szaliki','Przed stadionem sprzedają szaliki z twoim nazwiskiem. Stoisz w kolejce i nikt cię jeszcze nie poznał.','Kup jeden i odejdź po cichu',{M:9},'Podpisz wszystkie, które zostały',{K:9,E:-2}]]},
 drzwi:{title:'Trzech pod drzwiami',room:2,when:c=>looks(c,'zespol'),lines:[
  ['pod-drzwiami','Trzech najmłodszych stoi pod twoim pokojem hotelowym. Boją się poprosić trenera o wolne, więc przyszli do ciebie.','Idź z nimi do trenera',{D:7,Y:6,T:-2},'Naucz ich, jak to powiedzieć',{Y:8,T:4}]]},
 studio:{title:'Fotel eksperta',room:2,when:c=>looks(c,'szczerosc'),lines:[
  ['studio-tv','Telewizja daje ci na jeden wieczór fotel eksperta. Warunek jest prosty: mówisz dokładnie to, co myślisz.','Powiedz wszystko, także o sobie',{K:9,S:4,T:-2},'Weź trenera do studia',{T:8,K:3}]]},
 ramka:{title:'Pusta ramka',room:2,when:c=>looks(c,'dystans'),lines:[
  ['pusta-ramka','W korytarzu klubu wiszą portrety całej drużyny. Pod twoim nazwiskiem jest pusta ramka, bo nie odpisujesz fotografowi.','Zostaw ją pustą',{M:5,E:5},'Wstaw tam rysunek dziecka z trybun',{K:9,M:2}]]}
}
export function farewellRoom38(c){
 const m=c.room38,best=m&&Object.values(m.people).sort((a,b)=>b.tie-a.tie)[0],old=c.mates38?.at(-1)
 if(best?.tie>=70)return ['Szatnia',best.name+' wnosi do szatni tort w kształcie twojego buta.'+(old&&old.name!==best.name?' '+old.name+' przyjechał aż z '+'klubu '+team(old.club)+'.':'')]
 if(old)return ['Szatnia',old.name+' przyjechał z klubu '+team(old.club)+'. Dzieliliście kiedyś szatnię.']
 return ['Szatnia','Na twoim krześle leży koszulka z podpisami całej drużyny.']
}
export function medalsRoom38(c,family){
 const ties=Object.values(c.room38?.people||{}).map(p=>p.tie)
 family('Swój człowiek w szatni',ties.filter(t=>t>=70).length,[1,3,5])
 family('Przyjaciele z dawnych klubów',c.mates38?.length,[1,3,6])
}
