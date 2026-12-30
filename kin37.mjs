// v37: the people outside the club. Family, a friend from the yard, a partner with
// a name, children, a dog, school and languages. One free evening between matches.
import {contextArt} from './episodes.mjs'
import {teamData,upcoming} from './world.mjs'
import {lands,tongue90} from './lands90.mjs'
import {matchDay31} from './weather.mjs'
import {character} from './character.mjs'
import {perk50,lifestyle} from './shop.mjs'
import {chains40,text40} from './world40.mjs'
import {chains38,mates38,keys38,room38,names38,farewellRoom38} from './room38.mjs'
const cap=(n,max=100)=>Math.max(0,Math.min(max,Math.round(n)))
export const turn37=c=>c.played+(c.missed||0)
export function kin37(c){
 const k=c.kin37??={family:c.age>18?55:62,friend:c.age>18?45:58,seen:{family:turn37(c),friend:turn37(c)},book:{},album:[],study:{},done:{},own:c.age>19||undefined}
 // A relationship from an older save gets the name it already had in its story.
 if(c.life?.since&&!k.partner)k.partner={...people37[0],...(c.arcs21?.[8]?.name?{name:c.arcs21[8].name}:{})}
 return k
}
export const foreign37=c=>!!c.world&&teamData[c.world.me][3]!==lands[c.origin??0]
// v90: a language learnt in one country is good in every country that speaks it.
const speaks37=c=>[lands[c.origin??0],...(kin37(c).langs||[])].some(x=>tongue90(x)===tongue90(teamData[c.world.me][3]))
const stranger37=c=>foreign37(c)&&!speaks37(c)
export const stage37=c=>c.age<18?0:c.age<23?1:c.age<30?2:3
export const stages37=['Dom rodzinny','Pierwsze lata na swoim','Pełnia kariery','Po trzydziestce']

// Who you can meet. A trait changes how the relationship works.
export const traits37={
 spokoj:{name:'Spokojna',rule:'Zwykłe wieczory dają 3 pkt więcej',cheap:3},
 ambicja:{name:'Ambitna',rule:'Ma własny kalendarz. Relacja słabnie dopiero po 6 meczach bez spotkania',away:6},
 spontan:{name:'Spontaniczna',rule:'Wyjścia i wyjazdy dają 4 pkt więcej',special:4},
 cierpliwosc:{name:'Cierpliwa',rule:'Brak czasu kosztuje 1 pkt zamiast 3',loss:1}
}
export const people37=[
 {name:'Maja',job:'architektka',trait:'spokoj',pic:'poznanie-maja',line:'Rozlewa kawę na twój plan treningu i od razu szkicuje nowy'},
 {name:'Julia',job:'lekarka',trait:'ambicja',pic:'poznanie-julia',line:'Kończy nocny dyżur, kiedy ty wracasz z badań'},
 {name:'Klara',job:'skrzypaczka',trait:'spontan',pic:'poznanie-klara',line:'Po koncercie pyta, jak brzmi pełny stadion'},
 {name:'Olga',job:'weterynarka',trait:'cierpliwosc',pic:'poznanie-olga',line:'Jej pacjent zasypia na twoich butach'},
 {name:'Nina',job:'nauczycielka',trait:'spokoj',pic:'poznanie-nina',line:'Sprawdza zeszyty i nie poznaje cię z telewizji'},
 {name:'Hania',job:'szefowa kuchni',trait:'ambicja',pic:'poznanie-hania',line:'Po zamknięciu kuchni podaje ostatni talerz i dwa widelce'},
 {name:'Sara',job:'fotografka',trait:'spontan',pic:'poznanie-sara',line:'Ma sto zdjęć piłki i ani jednego twojego uśmiechu'},
 {name:'Weronika',job:'pilotka',trait:'cierpliwosc',pic:'poznanie-weronika',line:'Czekacie na ten sam opóźniony lot'}
]
export const alone54=2
export function candidates37(c){
 // v54: somebody new appears when the player has a life of his own.
 if(c.age<18||lifestyle(c)<alone54)return []
 const free=people37.filter(p=>!kin37(c).past?.includes(p.name)),list=free.length?free:people37
 const i=turn37(c)%list.length
 return [list[i],list[(i+1)%list.length]].filter((p,j,a)=>a.indexOf(p)===j)
}
export const trait37=c=>traits37[c.life?.since?kin37(c).partner?.trait:'']||{}

// Free time: [title, photo, cost, points, morale, energy, flag]
const familyTime=[
 [['Mecz z tatą','mecz-z-tata',0,5,4,0],['Zakupy z mamą','zakupy-z-mama',0,6,2,0],['Trening z Zuzą','siostra-boisko',0,7,4,-3]],
 [['Niedzielny obiad','niedzielny-obiad',0,6,3,0],['Rodzice na stadionie','rodzice-weekend',2,9,4,0]]]
const abroadTime=[['Telefon do domu','telefon-do-domu',0,4,3,0],['Bilety dla rodziny','bilety-dla-rodziny',6,12,7,0,'visit']]
const friendTime=[
 [['Bramki na garażach','garaze',0,6,4,-2],['Rowery nad rzekę','rowery',0,5,3,2],['Konsola do późna','konsola',0,8,5,-4]],
 [['Pizza z widokiem','pizza',0,6,4,0],['Wypad pod namiot','namiot',2,10,6,3]],
 [['Stary skład na orliku','orlik',0,8,5,-3],['Pizza z widokiem','pizza',0,6,4,0]]]
export const courses37=[
 {id:'jezyk',name:'Nauka języka',pic:'kurs-jezyka',need:5,cost:1,energy:3,gain:'Koniec tęsknoty · drużyna +8, kibice +6',when:stranger37},
 {id:'prawko',name:'Prawo jazdy',pic:'prawo-jazdy',need:3,cost:3,energy:2,gain:'Energia +1 po każdym meczu',when:c=>c.age>=18},
 {id:'matura',name:'Nauka do matury',pic:'nauka',need:6,cost:0,energy:4,gain:'Matura i droga na studia',when:c=>c.age<=21},
 {id:'studia',name:'Studia zaoczne',pic:'studia',need:10,cost:2,energy:4,gain:'Mocniejsza pozycja w negocjacjach',when:c=>kin37(c).done.matura&&c.age>=19},
 {id:'trener',name:'Kurs trenerski',pic:'kurs-trenerski',need:8,cost:3,energy:3,gain:'Zaufanie trenera spada o połowę wolniej',when:c=>c.age>=30}
]
const pair=(list,n)=>list.length<3?list:[list[n%list.length],list[(n+1)%list.length]]
export function times37(c){
 const k=kin37(c),n=turn37(c),s=stage37(c)
 const kidTime=['Wnuki u dziadków','wnuki',0,8,6,2]
 return {
  family:foreign37(c)?abroadTime:k.kid&&c.season>k.kid.season?[familyTime[1][n%2],kidTime]:pair(familyTime[s?1:0],n),
  friend:pair(friendTime[s===0?0:s===3?2:1],n),
  study:courses37.filter(x=>!k.done[x.id]&&(k.study[x.id]||0)<x.need&&x.when(c)).slice(0,2)
 }
}
export function used37(c){
 return kin37(c).turn===turn37(c)||c.life?.turn===turn37(c)
}
const busy=c=>c.stage!=='hub'||c.event||c.seed!=null||c.club==null||used37(c)
export function pay37(c,cost){
 c.cash=Math.round((c.cash-cost)*100)/100
 const y=(c.finances||=[]).find(y=>y.season===c.season)
 if(y)y.expenses+=cost
}
// The evening goes to one person only. `who` is family, friend or study.
export function spend37(c,who,i){
 const mate=who==='room'&&mates38[keys38[i]],person=mate&&room38(c)?.people[keys38[i]]
 const x=who==='room'?person:times37(c)[who]?.[i]
 if(busy(c)||!x)return false
 const k=kin37(c)
 if(mate){
  const [title,bond,mood,energy,coach,squad]=mate.way
  if(c.energy+energy<0)return false
  person.tie=cap(person.tie+bond);person.seen=c.played
  c.morale=cap(c.morale+mood);c.energy=cap(c.energy+energy);c.ties[0]=cap(c.ties[0]+coach);c.ties[1]=cap(c.ties[1]+squad)
  k.last=title
  c.log.unshift(title+' · '+person.name+' +'+bond)
 }else if(who==='study'){
  const effort=style37(c)==='Pracoholik'?0:x.energy
  if(x.cost>c.cash||c.energy<effort)return false
  if(x.cost)pay37(c,x.cost)
  c.energy-=effort
  k.study[x.id]=(k.study[x.id]||0)+1
  k.last=x.name
  c.log.unshift(x.name+' · '+k.study[x.id]+' / '+x.need)
  if(k.study[x.id]>=x.need&&x.id!=='matura')finish(c,x)
 }else{
  const [title,,cost,points,mood,energy,flag]=x
  if(cost>c.cash||c.energy+energy<0)return false
  if(cost)pay37(c,cost)
  k[who]=cap(k[who]+points);c.morale=cap(c.morale+mood);c.energy=cap(c.energy+energy)
  k.seen[who]=turn37(c)
  if(flag==='visit')k.visit=turn37(c)
  k.last=title
  k.evenings=(k.evenings||0)+1
  c.log.unshift(title+' · '+(who==='family'?'rodzina':'Igor')+' +'+points)
 }
 k.turn=turn37(c)
 return true
}
function finish(c,x){
 const k=kin37(c)
 if(x.id==='jezyk'){
  (k.langs??=[]).push(teamData[c.world.me][3]);k.study.jezyk=0
  c.ties[1]=cap(c.ties[1]+8);c.ties[2]=cap(c.ties[2]+6)
 }else k.done[x.id]=c.season
 if(x.id==='studia'){k.family=cap(k.family+6);c.morale=cap(c.morale+8)}
 k.album.push({text:x.id==='jezyk'?'Nowy język · '+teamData[c.world.me][3]:x.id==='studia'?'Dyplom ukończenia studiów':x.id==='trener'?'Licencja trenerska':'Prawo jazdy',pic:x.pic,season:c.season,age:c.age})
 c.log.unshift(x.name+' · ukończono. '+x.gain)
}
const style37=c=>c.world?character(c).lead:''
export const rest37=c=>{
 const k=c.kin37
 return k?(k.own?1:0)+(k.done.prawko?1:0)+(k.dog?1:0)-(nights37(c)?3:0):0
}
export const nights37=c=>!!c.kin37?.kid&&c.played-c.kin37.kid.played<8
export function lonely37(c){
 const k=c.kin37
 return !!k&&stranger37(c)&&k.land?.name===teamData[c.world.me][3]&&c.played-k.land.played<30&&
  !(turn37(c)-(k.visit??-99)<=8)&&c.ties[1]<70&&!(c.life?.home&&!k.apart)
}
// After every appearance: support, neglect and what is waiting at home.
export function round37(c,r,before){
 const k=kin37(c),n=turn37(c),style=style37(c)
 const slack=style==='Lojalny'?4:0
 const land=teamData[c.world.me][3]
 if(k.land?.name!==land)k.land={name:land,played:c.played}
 for(const [who,limit,label] of [['family',8,'Rodzina'],['friend',perk50(c,6)?14:10,'Igor']]){
  if(n-(k.seen[who]??n)>limit+slack&&k[who]>10){
   k[who]=Math.max(10,k[who]-2)
   if((n-k.seen[who])%4===1)c.log.push(label+' · od '+(n-k.seen[who])+' meczów bez spotkania, więź słabnie')
  }
 }
 const lost=r.score[0]<r.score[1]
 if(lost&&k.family>=70&&c.morale<100){c.morale=cap(c.morale+2);c.log.push('Telefon z domu po porażce · morale +2')}
 if(k.friend>=70&&before&&c.form<before.form){c.form++;c.log.push('Rozmowa z Igorem · forma nie spadła')}
 if(k.done.trener&&before&&c.ties[0]<before.ties[0]){
  const back=Math.floor((before.ties[0]-c.ties[0])/2)
  if(back){c.ties[0]+=back;c.log.push('Licencja trenerska · trener rozumie twój punkt widzenia, zaufanie +'+back)}
 }
 if(k.kid){
  c.morale=cap(c.morale+(nights37(c)?2:1))
  if(c.played-k.kid.played===8)c.log.push(k.kid.name+' przesypia noc · regeneracja wraca do normy')
 }
 if(k.dog&&lost)c.morale=cap(c.morale+1)
 if(k.apart&&c.life?.since)c.ties[3]=cap(c.ties[3]-1)
 if(lonely37(c)){c.morale=cap(c.morale-1);c.log.push('Tęsknota za domem · morale −1')}
 if(k.stake){
  const kept=r.goals>0
  delete k.stake
  if(kept){k.family=cap(k.family+8);c.morale=cap(c.morale+8);c.log.push('Gol dla rodziny na trybunach · rodzina +8, morale +8')}
  const x=k.book.trybuny
  if(x){x.next=kept?1:2;x.due=c.played}
 }
}
// The end of a relationship leaves the name in the past and opens its own story.
export function split37(c){
 const k=kin37(c)
 if(k.partner){(k.past??=[]).push(k.partner.name);k.album.push({text:'Rozstanie · '+k.partner.name,pic:'rozstanie',season:c.season,age:c.age})}
 delete k.partner;delete k.apart
 delete k.book.kryzys;delete k.book.zazdrosc;delete k.book.rocznica
 k.broken=c.played
 c.life={}
 c.ties[3]=0
}

// Scenes. R is the family, F is Igor. The last item of a line says what follows
// each answer: [scene, matches to wait, seasons to wait].
const winter=c=>{
 const f=upcoming(c)
 if(!f)return false
 const d=matchDay31(c.season,f.date)
 return d.getUTCMonth()===11&&d.getUTCDate()>=10
}
const early=c=>c.age<21,late=c=>c.age>=30
const love=c=>!!c.life?.since
export const chains37={
 pensja:{title:'Pierwsza wypłata',now:1,when:c=>c.age<18&&c.played<=4,lines:[
  ['pensja','Na koncie pojawia się pierwsza pensja. Mama pyta przy kolacji, co z nią zrobisz.','Kup rodzicom prezent',{PLN:-1,R:8,M:3},'Odłóż na prawo jazdy',{M:5}]]},
 pierwszygol:{title:'Pierwszy gol',now:1,when:(c,r)=>r.goals>0&&c.goals===r.goals&&c.played<60,lines:[
  ['pierwsza-pilka','Kierownik drużyny oddaje ci piłkę po pierwszym golu w zawodowej karierze. Jest jeszcze mokra.','Zawieź ją rodzicom',{R:8},'Oddaj ją do klubowej gabloty',{K:7}]]},
 trybuny:{title:'Trzy bilety',when:c=>c.age<20&&c.played>=5&&!foreign37(c),lines:[
  ['trybuny','Tata ma trzy bilety na twój najbliższy mecz. Rodzina jeszcze nigdy nie oglądała cię razem z trybun.','Obiecaj im gola',{R:3},'Poproś, żeby zostali po meczu',{R:6,M:2}],
  ['trybuny','Mama ma w telefonie nagranie twojego gola. Obraz tak się trzęsie, że widać głównie niebo.','Oprawcie jeden kadr w ramkę',{R:5},'Wyślij nagranie klubowi',{K:6}],
  ['brama-stadionu','Gola nie było. Tata czeka w deszczu pod bramą, trzyma kanapki i mówi, że widział twój powrót do obrony.','Pogadajcie w drodze do domu',{R:5,M:3},'Obiecaj następny raz',{R:2,M:4}]],
  acts:{'0.0':['stake','Gol w następnym meczu: rodzina +8 i morale +8']}},
 szkola:{title:'Szkoła i szatnia',when:c=>c.age<18&&c.played>=8,lines:[
  ['klasowka','Klasówka z matematyki wypada w dzień wyjazdu. Wychowawczyni proponuje, żebyś napisał ją wcześniej.','Napisz ją rano przed odjazdem',{R:5,E:-5},'Odpuść i odpocznij przed meczem',{E:6,R:-3},[1,10],[2,8]],
  ['klasa','Nauczyciel wiesza twoją koszulkę w klasie. Prosi, żebyś opowiedział młodszym, jak godzisz szkołę z treningami.','Poprowadź całą lekcję',{K:6,E:-3},'Odpowiedz na pytania w przerwie',{K:3,M:3}],
  ['nauka','Mama znajduje w plecaku trzy nietknięte zeszyty. Nie krzyczy. Siada obok i czeka, aż coś powiesz.','Ułóżcie razem plan nauki',{R:7,E:-3},'Powiedz, że stawiasz tylko na piłkę',{M:5,R:-4}]],
  acts:{'0.0':['study','Nauka do matury +1'],'2.0':['study','Nauka do matury +1']}},
 osiemnastka:{title:'Osiemnaste urodziny',now:1,when:c=>c.age===18,lines:[
  ['osiemnastka','Osiemnaście świeczek i stół za mały dla wszystkich. Kapitan pisze, że w szatni też czeka tort.','Zostań z rodziną i Igorem',{R:7,F:6,M:3},'Zaproś szatnię do siebie',{D:8,M:5,PLN:-2}]]},
 matura:{title:'Matura',now:1,when:c=>(kin37(c).study.matura||0)>=6,lines:[
  ['matura','W sali gimnastycznej słychać tylko długopisy. Ostatnie zadanie jest o prawdopodobieństwie. Liczysz je jak rzuty karne.','Zaufaj pierwszemu wynikowi',{R:8,M:8},'Sprawdź wszystko drugi raz',{R:12,E:-2}]],
  acts:{'0.0':['matura','Matura zdana · możesz iść na studia'],'0.1':['matura','Matura zdana · możesz iść na studia']}},
 mieszkanie:{title:'Pierwsze klucze',when:c=>c.age>=18&&!kin37(c).own&&c.cash>=16,lines:[
  ['klucze','Klucze do wynajętego mieszkania leżą na blacie. W środku są tylko materac i echo.','Wprowadź się dzisiaj',{M:7,PLN:-8,R:-2},'Zostań jeszcze rok z rodzicami',{R:8,E:4},[1,4],[0,20,1]],
  ['torba','Po tygodniu w lodówce masz tylko izotoniki. Pod drzwiami stoi torba od mamy, a w niej sześć pudełek z obiadem.','Zaproś rodziców na pierwszą kolację',{R:8,E:-3},'Oddzwoń i podziękuj',{R:4,M:4}]],
  acts:{'0.0':['own','Własny kąt · energia +1 po meczu']}},
 podworko:{title:'Igor z podwórka',when:c=>c.played>=12,lines:[
  ['transparent','Igor pisze pierwszy raz od miesiąca. Chce biletów i choć minuty w szatni.','Załatw bilety i wejście',{F:8,T:-2},'Daj bilety, szatnia po sezonie',{F:4,T:3},[1,8],[2,8]],
  ['szatnia-igor','Igor siada na twoim miejscu w szatni i milknie. Potem pyta: „Pamiętasz, jak rysowaliśmy herb na bluzach?”','Zróbcie zdjęcie przy szafce',{F:7,M:3},'Przedstaw go drużynie',{D:5,F:4},[3,20,1],[3,20,1]],
  ['transparent','Na trybunie rodzinnej Igor trzyma szalik z twoim podwórkowym przezwiskiem. Reporter pyta, co ono znaczy.','Opowiedz całą historię',{F:7,K:4},'Zostaw to między wami',{F:5,M:4},[3,20,1],[3,20,1]],
  ['kolacja-igor','„Zmieniłeś się” – mówi Igor i odkłada widelec. Przez całą kolację twój telefon dzwonił osiem razy.','Wyłącz go i posłuchaj',{F:9,M:2},'Opowiedz, jak wygląda twój tydzień',{F:2,T:3},[4,25,1],[5,15,1]],
  ['warsztat','Igor otwiera warsztat rowerowy przy waszym boisku. Nad ladą wisi zdjęcie z podstawówki. Stoicie na nim z jedną piłką.','Zostań pierwszym klientem',{F:9,PLN:-15},'Przetnij wstęgę przed kibicami',{F:5,K:5},[6,40,4],[6,40,4]],
  ['warsztat','Od wiosny Igor nie odpisuje. Od mamy wiesz, że przy waszym boisku otworzył warsztat rowerowy.','Idź tam bez zapowiedzi',{F:12,E:-4},'Wyślij życzenia na otwarcie',{F:5,M:2},[6,40,4],[6,40,4]],
  ['rysunek','Igor przynosi rysunek swojej córki. Jesteś na nim wyższy od bramki, a piłka ma twoją fryzurę.','Powieś go w szatni',{F:7,D:4},'Zaproś ich oboje na mecz',{F:8,K:3}]]},
 babcia:{title:'Mama dzwoni',when:c=>c.played>=18&&!foreign37(c),lines:[
  ['babcia-dom','„Babcia pyta, czy jeszcze pamiętasz drogę” – mówi mama. To dwie godziny jazdy w jedną stronę.','Pojedź w wolny dzień',{R:9,E:-5},'Zadzwoń do babci od razu',{R:4,M:4},[1,25,1],[1,25,1]],
  ['babcia','Babcia zna składy całej ligi. W grubym zeszycie zapisuje twoje gole piórem, a pudła ołówkiem.','Podpisz jej każdą stronę',{R:6,M:5},'Dopiszcie razem ostatni mecz',{R:5,E:4}]]},
 zuza:{title:'Młodsza siostra',when:c=>c.season>=2,lines:[
  ['numer-siostry','Zuza zapisuje się na pierwszy trening. Na plecach chce mieć twój numer.','Odprowadź ją na boisko',{R:8,E:-3},'Kup jej pierwsze korki',{R:7,PLN:-1},[1,40,2],[1,40,2]],
  ['szkola-siostry','Zuza chce rzucić szkołę dla piłki. „Tobie się udało” – mówi i patrzy ci prosto w oczy.','Opowiedz, ilu kolegom się nie udało',{R:7},'Poproś trenera, żeby ją ocenił',{R:4,T:3},[2,40,2],[3,40,1]],
  ['dyplom-siostry','Zuza kończy szkołę z wyróżnieniem. Uczelnia, o której marzy, jest na drugim końcu kraju.','Opłać jej studia',{R:10,PLN:-60},'Znajdźcie razem stypendium',{R:7,E:-3},[4,60,3],[4,60,3]],
  ['kontrakt-siostry','Juniorski kontrakt Zuzy leży na kuchennym stole. Wszyscy czekają, aż przeczytasz ostatnie zdanie.','Pokaż go swojemu agentowi',{R:8,PLN:-2},'Zostaw jej decyzję',{R:6,M:4},[5,60,2],[5,60,2]],
  ['laboratorium','Zuza bada urazy kolan u piłkarzy. Do pracy naukowej potrzebuje ochotników z ligi.','Zgłoś całą szatnię',{R:6,D:5},'Zostań pierwszym ochotnikiem',{R:7,E:5}],
  ['debiut-siostry','Zuza debiutuje w seniorkach. Przy wejściu do tunelu wiszą dwie koszulki z tym samym nazwiskiem.','Usiądź na trybunach w czapce',{R:10,E:-3},'Nagraj jej wiadomość przed meczem',{R:6,K:4}]]},
 kuzyn:{title:'Kuzyn Norbert',when:c=>c.age>=20&&c.cash>=30,lines:[
  ['kuzyn','Kuzyn Norbert przychodzi w garniturze i rozdaje wizytówki. Jest na nich napisane, że prowadzi twoją karierę.','Podziękuj mu i zostań przy agencie',{T:3,M:4,R:-3},'Daj mu jedno zadanie na próbę',{R:6},[1,15],[2,15]],
  ['kuzyn-dlugi','Na urodzinach babci Norbert siada na końcu stołu. Pod talerzem chowa wezwania do zapłaty.','Spłać długi w zamian za jego pracę',{R:9,PLN:-90},'Umów go z doradcą finansowym',{R:5,E:-2},[3,40,1],[3,40,1]],
  ['kuzyn','Norbert obiecał sponsorowi twój wizerunek i nikomu o tym nie powiedział. Agent kładzie przed tobą wydruk.','Zadzwoń do sponsora osobiście',{S:7,R:-2},'Opłać Norbertowi porządny kurs',{R:7,PLN:-3},[3,40,1],[3,40,1]],
  ['koperta','Norbert pracuje w warsztacie i pierwszy raz odpisuje na czas. Kładzie na ladzie kopertę: „Za tamte kłopoty”.','Przyjmij kopertę',{PLN:30,M:4},'Poproś, żeby zaprosił babcię na wakacje',{R:9}]]},
 zjazd:{title:'Zjazd klasowy',when:c=>c.age>=25,lines:[
  ['zjazd','Zjazd klasowy wypada trzy dni przed meczem. Ktoś pisze na grupie: „Gwiazda i tak nie przyjdzie”.','Wpadnij na dwie godziny',{F:7,M:5,E:-4},'Nagraj powitanie z całą szatnią',{D:4,F:3}]]},
 dwadziesciajeden:{title:'Dwudzieste pierwsze urodziny',now:1,when:c=>c.age===21,lines:[
  ['gazeta-21','„Koniec talentu, pora na piłkarza” – tak brzmi tytuł w dniu twoich 21. urodzin. Ktoś przykleił go w szafce.','Podpiszcie go całą szatnią',{D:6,M:3},'Obiecaj trenerowi, że to potwierdzisz',{T:6}]]},
 trenerosiedla:{title:'Pierwszy gwizdek',when:c=>c.season>=5&&!foreign37(c),lines:[
  ['zbiorka','Pan Wacław, twój pierwszy trener z osiedla, trafił do szpitala. Dawni chłopcy zbierają na jego rehabilitację.','Wpłać po cichu',{PLN:-30,M:9,F:4},'Ogłoś zbiórkę przed meczem',{K:8,F:3},[1,15],[1,15]],
  ['trener-osiedla','Pan Wacław wraca na boisko o kulach. Pierwsze, co robi, to krzyczy na najmłodszych za złe ustawienie.','Poprowadźcie razem trening',{F:5,K:5,E:-4},'Podaj mu stary gwizdek',{M:7,F:4}]]},
 pies:{title:'Rudy kundel',when:c=>c.age>=19&&(kin37(c).own||c.life?.home),lines:[
  ['schronisko','Klub odwiedza schronisko. Rudy kundel kładzie ci łapę na bucie. Akurat na tym od rzutów wolnych.','Zabierz go do domu',{M:7,PLN:-1},'Zostań opiekunem schroniska',{K:5,M:3},[1,12]],
  ['pies-spacer','Kapsel zjadł zaproszenie na galę i jedną sznurówkę. Na spacer czeka już przy drzwiach.','Idź na długi spacer nad rzekę',{E:6,M:4},'Weź go na rozruch z drużyną',{D:6,M:3}]],
  acts:{'0.0':['dog','Kapsel · energia +1 po meczu, morale +1 po porażce']}},
 tata:{title:'Telefon w nocy',when:c=>c.age>=27&&c.cash>=10,lines:[
  ['szpital','Mama mówi spokojniej niż zwykle i właśnie to cię niepokoi. Tata jest w szpitalu. Operacja jutro rano.','Jedź do niego natychmiast',{R:14,E:-8,T:-2},'Opłać najlepszego kardiologa',{R:8,PLN:-80},[1,10],[1,10]],
  ['okrazenie','Tata wraca do sił. Lekarz każe mu chodzić, więc chodzi wokół boiska podczas twojego treningu.','Zróbcie razem jedno okrążenie',{R:8,M:5},'Załatw mu krzesło przy linii',{R:6,T:3}]]},
 domrodzicow:{title:'Dom z ogrodem',when:c=>c.season>=5&&c.cash>=5000,lines:[
  ['dom-rodzicow','Rodzice od trzydziestu lat mieszkają na trzecim piętrze bez windy. Dom z ogrodem na skraju osiedla jest na sprzedaż.','Kup im dom',{R:20,M:12,PLN:-3500},'Odmaluj z nimi stare mieszkanie',{R:9,M:3,E:-5},[1,12],[0,60,2]],
  ['ogrod','W ogrodzie stoją dwie małe bramki. Tata twierdzi, że były w cenie domu.','Rozegrajcie pierwszy mecz',{R:6,M:6},'Posadźcie drzewo za bramką',{R:8}]],
  acts:{'0.0':['house','Dom dla rodziców · rodzina nie spadnie poniżej 40']}},
 trzydziestka:{title:'Trzydzieste urodziny',now:1,when:c=>c.age===30,lines:[
  ['trzydziestka','Trener przygotowania fizycznego kładzie obok tortu nowy plan. Jest w nim mniej sprintów i więcej snu.','Przyjmij plan od jutra',{E:9,T:4},'Najpierw pościgaj się z młodymi',{D:7,M:4,E:-4}]]},
 setny:{title:'Setny gol',now:1,when:(c,r)=>r.goals>0&&c.goals>=100&&c.goals-r.goals<100,lines:[
  ['setny-gol','Klub rozdaje na trybunach sto kartek z datami twoich goli. Kibice podnoszą je w tej samej chwili.','Zabierz jedną do domu',{R:6,M:6},'Podpisz wszystkie sto',{K:10,E:-3}]]},
 idol:{title:'Zawodnik z plakatu',when:c=>c.highStar>=6,lines:[
  ['idol','Po meczu ktoś czeka przy szatni. To piłkarz z plakatu, który przez lata wisiał nad twoim łóżkiem.','Poproś o jedną radę',{T:5,M:7},'Pokaż mu zdjęcie tego plakatu',{K:6,M:6}]]},
 boisko:{title:'Boisko twojego imienia',when:c=>c.age>=29&&c.highStar>=6&&!foreign37(c),lines:[
  ['boisko-nazwisko','Rada osiedla głosuje jednogłośnie. Boisko między blokami dostaje twoje nazwisko, choć w siatce wciąż jest dziura.','Kup nowe bramki i siatki',{K:9,R:5,PLN:-60},'Niech wstęgę przetnie Igor',{F:10,R:4}]]},
 przeprowadzka:{title:'Kartony',now:1,when:c=>love(c)&&c.ties[3]>=30&&foreign37(c)&&c.world.tenure>=1&&c.world.tenure<=4&&c.moves26?.length,again:c=>c.world.me,lines:[
  ['kartony','Kartony stoją jeszcze zamknięte. {partner} nie ma tu ani pracy, ani znajomych.','Szukajcie pracy razem',{P:9,E:-4},'Spróbujcie na odległość',{T:4,M:4,P:-3},[1,8],[2,10]],
  ['nowa-praca','{partner} wraca z pierwszego dnia w nowej pracy i zna już trzy słowa, których nie ma w żadnym słowniku.','Zapiszcie się na wspólny kurs',{P:6,PLN:-1},'Zaproście nowych znajomych',{P:5,M:4}],
  ['dystans','Obraz w telefonie zamarza w pół słowa. Od tygodni widujecie się tylko na ekranie.','Poproś o wolne i leć',{P:14,E:-4,T:-2},'Ustalcie stałą godzinę rozmów',{P:7,M:2}]],
  acts:{'0.1':['apart','Związek na odległość · relacja −1 po meczu'],'1.0':['lang','Nauka języka +2'],'2.0':['near','Koniec rozłąki'],'2.1':['near','Relacja przestaje słabnąć']}},
 tesknota:{title:'Obcy język',when:c=>c.world.tenure>=4&&stranger37(c),again:c=>teamData[c.world.me][3],lines:[
  ['tesknota','Przy kolacji cała drużyna śmieje się z żartu, którego nie rozumiesz. W hotelu jest potem bardzo cicho.','Zapisz się na kurs języka',{D:5,E:-2},'Kup rodzinie bilety na weekend',{R:9,M:6,PLN:-12},[1,14],[1,14]],
  ['przyspiewka','Pierwszy raz rozumiesz przyśpiewkę z trybun. Jest o tobie i nie do końca nadaje się do telewizji.','Zanuć ją w wywiadzie',{K:9},'Naucz się drugiej zwrotki z drużyną',{D:7,M:3}]],
  acts:{'0.0':['lang','Nauka języka +2'],'0.1':['visit','Tęsknota znika na 8 meczów']}},
 rocznica:{title:'Mecz czy rocznica',when:c=>love(c)&&c.life.celebrate22,lines:[
  ['rocznica-wyjazd','Wasza rocznica wypada w dzień wyjazdu. Bilety na koncert wiszą na lodówce od miesiąca.','Wróć nocnym pociągiem z kwiatami',{P:10,E:-5,PLN:-1},'Przełóżcie świętowanie na niedzielę',{P:4,M:4}]]},
 zazdrosc:{title:'Kolacja pod talerzem',when:c=>love(c)&&c.ties[3]<55&&turn37(c)-(c.life.turn??0)>=3,again:c=>c.season,lines:[
  ['spozniona-kolacja','„Widuję cię głównie w telewizji” – słyszysz w progu. Kolacja stoi przykryta drugim talerzem.','Odwołaj jutrzejszy wywiad',{P:11,K:-2},'Zaplanujcie razem wakacje',{P:6,M:3}]]},
 kryzys:{title:'Walizka',now:1,when:c=>love(c)&&c.ties[3]<30&&(c.life.month!=null?c.season>c.life.since||c.ties[3]<18:true),again:c=>c.season,lines:[
  ['kryzys','W przedpokoju stoi walizka. {partner} nie podnosi głosu i to jest najgorsze.','Zapiszcie się na terapię par',{P:22,PLN:-8},'Rozstańcie się w zgodzie',{E:6,T:3}]],
  acts:{'0.1':['split','Koniec związku']}},
 rozstanie:{title:'Po rozstaniu',now:1,when:c=>kin37(c).broken!=null&&!love(c)&&c.played-kin37(c).broken<=6,again:c=>kin37(c).broken,lines:[
  ['rozstanie','Z łazienki znika druga szczoteczka. Igor stoi pod drzwiami z pizzą i o nic nie pyta.','Wpuść go i przegadajcie noc',{F:9,M:6,E:-4},'Idź pobiegać sam',{T:5,M:3}]]},
 dziecko:{title:'We troje',when:c=>c.life?.married&&c.age>=23&&!kin37(c).kid&&!kin37(c).apart&&c.ties[3]>=60,lines:[
  ['buciki','{partner} kładzie na stole małe pudełko. W środku są najmniejsze buty, jakie widziałeś. Rozmawiacie o dziecku.','Powiedz, że też tego chcesz',{P:8,M:8},'Poproś jeszcze o rok',{P:2,E:5},[1,18],[0,30,1]],
  ['narodziny','Telefon dzwoni w połowie treningu. Dwie godziny później trzymasz w rękach kogoś, kto waży tyle co trzy piłki.','To Zosia',{M:14,P:6,R:6},'To Staś',{M:14,P:6,R:6},[2,30,1],[2,30,1]],
  ['pierwsze-kroki','{dziecko} stawia pierwsze kroki. Omija klocki i idzie prosto do piłki.','Nagraj to dla dziadków',{R:8,M:4},'Podaj piłkę lewą nogą',{M:7,P:3},[3,60,3],[3,60,3]],
  ['przedszkole','W przedszkolu pytają o zawód rodziców. {dziecko} odpowiada: „Spóźnia się na kolację”.','Zjedz jutro śniadanie w przedszkolu',{P:6,M:6,E:-3},'Zaproś całą grupę na stadion',{K:7,M:4},[4,50,2],[4,50,2]],
  ['maskotka','{dziecko} wychodzi z tobą na murawę. Ściska twoją rękę mocniej niż kapitan rywali.','Zróbcie rundę przy trybunach',{K:8,M:6},'Pokaż, gdzie siedzą dziadkowie',{R:8,M:5}]],
  acts:{'1.0':['Zosia','Przez 8 meczów energia −3, potem morale +1 po meczu'],'1.1':['Staś','Przez 8 meczów energia −3, potem morale +1 po meczu']}},
 swieta:{title:'Święta',when:winter,again:c=>c.season,lines:[
  ['swieta-dom','Dwa dni po świętach grasz mecz. Mama i tak nakrywa dla ciebie do stołu.','Wpadnij do domu na jedną noc',{R:9,M:4,E:-4},'Zjedz kolację z drużyną',{D:7,M:4}],
  ['swieta-klub','Na klubowej choince wiszą małe korki z imionami zawodników. Pod nią siedzi debiutant, który pierwszy raz spędza święta sam.','Zaproś go do siebie',{D:8,M:3},'Zadzwońcie razem do domów',{R:6,D:4}],
  ['swieta-rodzina','Przy stole robi się ciasno. Najmłodsi pytają, ile lat jeszcze będziesz grał.','Powiedz im szczerze',{R:8,M:4},'Weź ich na noworoczny trening',{R:5,K:5}],
  ['swieta-dom','Tata trzyma dla ciebie ostatni kawałek ciasta. Pilnuje go od dwóch dni, bo Zuza próbowała już trzy razy.','Zostań do rana',{R:9,E:-4,M:3},'Podzielcie go na wideorozmowie',{R:5,M:5}],
  ['swieta-klub','Kucharz klubowy gotuje świąteczny obiad. Trener udaje, że nie widzi dokładek.','Pomóż mu w kuchni',{D:6,M:4},'Zanieś talerz ochronie stadionu',{K:6,M:3}]],
  start:c=>early(c)?[0,3][c.season%2]:late(c)?[2,4,2][c.season%3]:[1,3,4][c.season%3]},
 wakacje:{title:'Przerwa letnia',now:1,when:c=>!!c.world?.end&&c.age<40,again:c=>c.season,lines:[
  ['wakacje-namiot','Pierwsze wolne od miesięcy. Igor ma namiot i dwa bilety na pociąg. Klub ma obóz indywidualny.','Jedź pod namiot',{F:9,M:8},'Zostań na obozie',{T:7,E:5}],
  ['wakacje-plaza','Plaża z bliskimi albo trzy tygodnie z trenerem od szybkości. Przerwa jest tylko jedna.','Leć na plażę z rodziną',{R:9,M:8,PLN:-40},'Trenuj przez całe lato',{T:8,D:3}],
  ['wakacje-jezioro','Ciało prosi o spokój, a agent o zdjęcia z egzotycznych wakacji.','Wynajmij dom nad jeziorem dla całej rodziny',{R:11,M:7,PLN:-90},'Pojedź na turniej charytatywny',{K:9,M:4}]],
  start:c=>[0,0,1,2][stage37(c)]},
 // The dressing room and the public image use the same rules.
 ...chains38,
 // The player's own club inside the changing world.
 ...chains40
}
const keys=Object.keys(chains37)
export const scenes37=[]
export const id37=(key,j)=>5000+keys.indexOf(key)*10+j
for(const key of keys)for(const [j,[pic,q,a,x,b,y]] of chains37[key].lines.entries()){
 scenes37.push([id37(key,j),q,a,x,b,y])
 contextArt[id37(key,j)]=[chains37[key].title,pic]
}
export function scene37(id){
 if(!Number.isInteger(id)||id<5000)return
 const key=keys[Math.floor((id-5000)/10)],j=id%10,line=chains37[key]?.lines[j]
 return line&&{key,j,line,...chains37[key]}
}
export function text37(c,text){
 const k=c.kin37
 return text40(c,names38(c,text)).replace('{partner}',k?.partner?.name||'Partnerka').replace('{dziecko}',k?.kid?.name||'Dziecko')
}
export const act37=(id,i)=>scene37(id)?.acts?.[scene37(id).j+'.'+i]
const must55=new Set(['kryzys','rozstanie','przeprowadzka'])
function open(c,key){
 const x=kin37(c).book[key],m=chains37[key]
 if(!x)return true
 if(!m.again||x.next!=null||x.mark===m.again(c))return false
 // v55: what changes the rules of the home always comes. The rest returns less and less often.
 const n=x.n||1,from=x.season??x.path.at(-1)?.season??0
 return must55.has(key)||c.season-from>=Math.min(n,4)
}
export function pick37(c,r){
 if(!c.world||r.summary?.national&&!c.world.end||c.age>=40&&c.world.end)return
 const k=kin37(c)
 const ask=(key,j)=>{
  const m=chains37[key]
  if(j===0&&open(c,key))k.book[key]={path:[],mark:m.again?.(c),next:m.start?.(c)??0,n:(k.book[key]?k.book[key].n||1:0)+1,season:c.season}
  k[m.room?'at38':'at37']=c.played
  if(m.room)Object.assign(k.book[key],{club:c.world.me,id:m.who&&room38(c).people[m.who].id})
  return id37(key,k.book[key].next)
 }
 const urgent=keys.find(key=>chains37[key].now&&open(c,key)&&chains37[key].when(c,r))
 if(urgent)return ask(urgent,0)
 if(c.world.end||k.stake)return
 // Home and the dressing room each keep their own distance between scenes.
 const rested=key=>c.played-(k[chains37[key].room?'at38':'at37']??-9)>=(chains37[key].room?5:4)
 const people=room38(c).people
 for(const key of keys){
  const {who,room}=chains37[key],x=k.book[key]
  // He left, or you did: the story ends with him.
  if(room&&x?.next!=null&&x.club!=null&&(x.club!==c.world.me||who&&x.id!==people[who].id)){delete x.next;delete x.due;delete x.year}
 }
 const due=keys.filter(key=>{
  const x=k.book[key]
  if(!rested(key)||x?.next==null||x.due>c.played||x.year>c.season)return false
  // A story about a partner waits until there is one, or ends with the relationship.
  if(['dziecko','przeprowadzka'].includes(key)&&!love(c)&&!(key==='dziecko'&&k.kid)){delete x.next;return false}
  if(key==='przeprowadzka'&&!foreign37(c)){delete x.next;delete k.apart;return false}
  return key!=='mieszkanie'||c.cash>=8
 }).sort((a,b)=>(k.book[a].due||0)-(k.book[b].due||0))[0]
 if(due)return ask(due,1)
 const fresh=keys.filter(key=>!chains37[key].now&&rested(key)&&open(c,key)&&chains37[key].when(c,r))
 // Take turns, so that neither side waits for the other to run out of stories.
 const turn=fresh.find(key=>!!chains37[key].room===((k.at38??-9)<(k.at37??-9)))??fresh[0]
 if(turn)return ask(turn,0)
}
export function resolve37(c,index){
 const s=scene37(c.story)
 if(!s)return false
 const k=kin37(c),x=k.book[s.key]??={path:[]}
 const act=act37(c.story,index)?.[0]
 x.path=[...x.path,{j:s.j,index,season:c.season}].slice(-6)
 delete x.next;delete x.due;delete x.year
 const next=s.line[6+index]
 if(next){x.next=next[0];x.due=c.played+next[1];x.year=c.season+(next[2]||0)}
 for(const [code,who] of [['R','family'],['F','friend']])if(s.line[3+index*2][code]>0)k.seen[who]=turn37(c)
 if(s.line[3+index*2].P>0&&c.life?.since)c.life.turn=Math.max(c.life.turn??0,turn37(c)-1)
 if(act==='stake'){k.stake=true;x.next=2;x.due=Infinity}
 else if(act==='study')k.study.matura=Math.min(6,(k.study.matura||0)+1)
 else if(act==='matura')k.done.matura=c.season
 else if(act==='own'||act==='dog'||act==='house'||act==='apart')k[act]=true
 else if(act==='near')delete k.apart
 else if(act==='lang')k.study.jezyk=Math.min(4,(k.study.jezyk||0)+2)
 else if(act==='visit')k.visit=turn37(c)
 else if(act==='bet'&&c.world)room38(c).bet=true
 else if(act==='split')split37(c)
 else if(act)k.kid={name:act,season:c.season,played:c.played}
 if(s.room){
  if(c.world)for(const key of keys38)if(s.line[3+index*2][mates38[key].code]>0)room38(c).people[key].seen=c.played
  return true
 }
 k.album.push({id:c.story,index,season:c.season,age:c.age,...(/\{/.test(s.line[1])?{name:s.key==='dziecko'&&s.j>1?k.kid?.name:k.partner?.name}:{})})
 k.album=k.album.slice(-160)
 return true
}
// The last match: who came, and what the choices away from the pitch lead to.
export function farewell37(c){
 const k=kin37(c),d=k.done
 const rows=[['Rodzina',k.family>=70?'Mama, tata i Zuza stoją w pierwszym rzędzie. Tata trzyma szalik z twojego debiutu.':k.family>=40?'Rodzice przyszli na ostatni mecz. Mama płacze już przy hymnie.':'Miejsca dla rodziny są puste. Mama dzwoni wieczorem.']]
 rows.push(['Igor',k.friend>=70?'Igor przyprowadził całe podwórko. Śpiewają głośniej niż trybuna za bramką.':k.friend>=40?'Igor macha z góry trybuny. Umawiacie się na jutro na orliku.':'Igor przysyła krótką wiadomość: „Dobra robota”.'])
 if(c.life?.since)rows.push(['Dom',[k.partner?.name||'Partnerka',k.kid?.name].filter(Boolean).join(' i ')+(k.kid?' czekają':' czeka')+' przy tunelu. Pierwszy wolny weekend od lat.'])
 if(c.world)rows.push(farewellRoom38(c))
 rows.push(['Od jutra',d.trener?'Masz licencję i telefon od klubu. W poniedziałek prowadzisz pierwszy trening juniorów.':d.studia?'Dyplom przestaje leżeć w szufladzie. Klub proponuje ci pracę w dziale sportowym.':k.langs?.length?'Znasz język i ludzi. Dawny klub szuka skauta na tamten rynek.':k.house||k.dog?'Kapcie, ogród i żadnej odprawy. Przez miesiąc to wystarczy.':'Pierwszy raz od dzieciństwa nikt nie układa ci planu dnia.'])
 return rows
}
// One line of memory above the question.
export function recall37(c){
 const s=scene37(c.story),last=s&&c.kin37?.book[s.key]?.path.at(-1)
 return !last||s.start?'':'Sezon '+last.season+' · „'+text37(c,s.lines[last.j][2+last.index*2])+'”'
}
export function medals37(c,family){
 const k=c.kin37||{done:{}},done=k.done||{}
 family('Bliscy',Math.min(k.family||0,k.friend||0),[70,85,100])
 family('Album rodzinny',k.album?.length,[5,15,30,60])
 family('Wieczory z bliskimi',k.evenings,[10,50,150])
 family('Matura',!!done.matura);family('Dyplom uczelni',!!done.studia);family('Prawo jazdy',!!done.prawko);family('Licencja trenerska',!!done.trener)
 family('Nowe języki',k.langs?.length,[1,2,3])
 family('We troje',!!k.kid);family('Dom dla rodziców',!!k.house);family('Najlepszy przyjaciel psa',!!k.dog)
}
