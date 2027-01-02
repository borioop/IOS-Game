// v95: the rules of the leagues of the countries after the sixth in words, by the code of the
// country and the level. No sentence starts with a number: lang44.mjs finds a line by its first
// word. The rules themselves stand in clubs90.mjs.
import {leagues,code90,real96,rules90} from './lands90.mjs'
// v96: with the real rules the first six countries have their words here too.
const code=n=>code90(n)||(real96?['PL','EN','ES','IT','DE','FR'][n]:undefined)
const of=(list,d)=>list[code(leagues[d]?.[1])]?.[leagues[d]?.[2]]
// rules: who goes up and down straight, then the play-offs of the clubs of this league, then
// who of them has to defend itself in the play-offs of the league below.
const closed='Z tej ligi nikt nie awansuje i nikt nie spada.',eight='Osiem najlepszych klubów turnieju gra o tytuł.',groups='Osiem najlepszych klubów turnieju gra w dwóch grupach po cztery, dwa razy z każdym rywalem i od zera. Zwycięzcy grup grają dwumecz o tytuł.'
const rules={
 NL:{
  3:['Dwa pierwsze kluby awansują. Z tej ligi nikt nie spada.'],
  2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Miejsca 3–6 grają baraże, a ich zwycięzca mierzy się z 16. drużyną najwyższej ligi.'],
  1:['Dwa ostatnie kluby spadają.','Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.']
 },
 SC:{
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.','Miejsca 2–4 grają baraże razem z przedostatnią drużyną drugiej ligi.'],
  2:['Pierwszy klub awansuje, ostatni spada.','Miejsca 2–4 grają baraże, a ich zwycięzca mierzy się z przedostatnią drużyną najwyższej ligi.','Przedostatni klub broni się przed spadkiem w barażach z miejscami 2–4 trzeciej ligi.'],
  1:['Ostatni klub spada, a przedostatni gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.']
 },
 TR:{
  1:['Trzy ostatnie kluby spadają.'],
  2:['Dwa pierwsze kluby awansują, cztery ostatnie spadają.','Miejsca 3–7 grają baraże, a ich zwycięzca też awansuje. Trzeci klub gra od razu w finale.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.','Miejsca 2–5 grają baraże, a ich zwycięzca też awansuje.']
 },
 PT:{
  1:['Dwa ostatnie kluby spadają.','Trzeci klub od końca gra o utrzymanie dwumecz z trzecim klubem niższej ligi.'],
  2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Trzeci klub gra o awans dwumecz z 16. drużyną najwyższej ligi.','Trzeci klub od końca gra o utrzymanie dwumecz z trzecim klubem niższej ligi.'],
  3:['Awansują dwa pierwsze kluby grupy o awans. Z tej ligi nikt nie spada.','Trzeci klub grupy o awans gra dwumecz z 16. drużyną drugiej ligi.']
 },
 BE:{
  1:['Dwa ostatnie kluby spadają.'],
  2:['Pierwszy klub awansuje, dwa ostatnie spadają.','Miejsca 2–5 grają baraże, a ich zwycięzca też awansuje.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.']
 },
 AT:{
  1:['Ostatni klub spada.'],
  2:['Pierwszy klub awansuje, dwa ostatnie spadają.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.']
 },
 CH:{
  1:['Ostatni klub spada, a przedostatni gra o utrzymanie dwumecz z drugim klubem niższej ligi.'],
  2:['Pierwszy klub awansuje, ostatni spada.','Drugi klub gra o awans dwumecz z przedostatnią drużyną najwyższej ligi.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.']
 },
 DK:{
  1:['Dwa ostatnie kluby spadają.'],
  2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.'],
  3:['Dwa pierwsze kluby awansują. Z tej ligi nikt nie spada.']
 },
 SE:{
  1:['Dwa ostatnie kluby spadają.','Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.'],
  2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Trzeci i czwarty klub grają baraż, a zwycięzca mierzy się z 14. drużyną najwyższej ligi.','Kluby z miejsc 13–14 grają o utrzymanie dwumecze z drugimi klubami obu grup trzeciej ligi.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.','Drugi klub gra o awans dwumecz z 13. albo 14. drużyną drugiej ligi.']
 },
 NO:{
  1:['Dwa ostatnie kluby spadają.','Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.'],
  2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Miejsca 3–6 grają baraże, a ich zwycięzca mierzy się z 14. drużyną najwyższej ligi.','Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży trzeciej ligi.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.','Drugie kluby obu grup grają baraż, a zwycięzca mierzy się z 14. drużyną drugiej ligi.']
 },
 RO:{
  1:['Dwa ostatnie kluby spadają.','Klub z miejsca 13 gra o utrzymanie dwumecz z czwartym klubem drugiej ligi, a klub z miejsca 14 z trzecim.','Kluby z miejsc 7 i 8 grają jeden mecz, a zwycięzca walczy z trzecim klubem ligi o Puchar Odkrywców.'],
  2:['Dwa pierwsze kluby awansują. Z każdej grupy o utrzymanie spadają dwa ostatnie kluby.','Trzeci klub gra o awans dwumecz z 14. drużyną najwyższej ligi, a czwarty klub z 13. drużyną.','Szóste drużyny obu grup o utrzymanie grają dwumecz, a przegrany też spada.'],
  3:['Dwa pierwsze kluby awansują. Z tej ligi nikt nie spada.','Trzecie kluby obu grup grają dwumecz, a zwycięzca też awansuje.']
 },
 IE:{
  1:['Ostatni klub spada, a przedostatni gra o utrzymanie jeden mecz ze zwycięzcą baraży drugiej ligi.'],
  2:['Pierwszy klub awansuje.','Miejsca 2–5 grają baraże, a ich zwycięzca mierzy się z przedostatnią drużyną najwyższej ligi.','Ostatni klub gra o utrzymanie dwumecz z pierwszym klubem trzeciej ligi.'],
  3:['Z tej ligi nikt nie spada.','Pierwszy klub gra o awans dwumecz z ostatnią drużyną drugiej ligi.']
 },
 // Stage 3, the Americas. The second sentence is also the page of every play-off of the league (title or promotion).
 BR:{
  1:['Cztery ostatnie kluby spadają.'],
  2:['Dwa pierwsze kluby awansują, cztery ostatnie spadają.','Miejsca 3–6 grają dwa baraże: trzeci klub z szóstym i czwarty z piątym. Obaj zwycięzcy też awansują.'],
  3:['Awansują po dwa najlepsze kluby z obu grup o awans. Z tej ligi nikt nie spada.','Zwycięzcy grup grają dwumecz o mistrzostwo ligi.']
 },
 AR:{
  1:['Spadają dwa kluby: ostatni w tabeli całego roku i ostatni w tabeli średniej z trzech lat. Gdy to ten sam klub, spada też przedostatni klub tabeli rocznej.',
   'O tytuł gra 16 najlepszych klubów turnieju. Do finału decyduje jeden mecz u wyżej sklasyfikowanego klubu, a finał jest na neutralnym stadionie.'],
  2:['Dwa ostatnie kluby spadają.','Zwycięzcy obu grup grają jeden mecz na neutralnym stadionie, a jego zwycięzca awansuje. Miejsca 2–8 z obu grup grają baraże o drugi awans, a w ćwierćfinale dołącza do nich przegrany tego meczu.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.','Miejsca 2–9 grają baraże, a ich zwycięzca też awansuje.']
 },
 US:{
  1:[closed,'W fazie finałowej gra 16 klubów: zwycięzcy pięciu dywizji i jedenaście najlepszych z pozostałych. Dwie pierwsze rundy to mecz i rewanż, a półfinały i finał to jeden mecz.'],
  2:[closed,'Po osiem najlepszych klubów z każdej konferencji gra w fazie finałowej. Mistrzowie konferencji spotykają się w finale.'],
  3:[closed,'Osiem najlepszych klubów gra w fazie finałowej.']
 },
 MX:{
  1:[closed,eight],2:[closed,eight],3:[closed,'Osiem najlepszych klubów gra o tytuł.']
 },
 CO:{
  1:['Spadają dwa kluby z najniższą średnią punktów z trzech lat.',groups],
  2:['Dwa ostatnie kluby tabeli całego roku spadają.',groups+' Mistrzowie obu turniejów grają dwumecz o awans. Gdy oba turnieje wygra ten sam klub, awansuje od razu. O drugi awans gra przegrany tego dwumeczu z najlepszym klubem tabeli rocznej.'],
  3:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.']
 },
 CL:{
  1:['Dwa ostatnie kluby spadają.'],
  2:['Pierwszy klub awansuje, ostatni spada.','Miejsca 2–8 grają baraże, a ich zwycięzca też awansuje. Drugi klub zaczyna od półfinału.'],
  3:['Awansuje zwycięzca grupy o awans. Z tej ligi nikt nie spada.']
 }
}
// The sentence after the play-offs, where the rule itself does not say "dwumecz".
const single='W tych meczach decyduje jeden mecz u wyżej sklasyfikowanego klubu.',seeded='Każda para gra mecz i rewanż. Przy remisie w dwumeczu dalej przechodzi wyżej sklasyfikowany klub, a w finale decydują dogrywka i rzuty karne.'
const both='Każda para gra mecz i rewanż.',neutral='Pary grają mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.'
const legs={
 NL:{2:both},
 SC:{2:both,3:both},
 TR:{2:neutral,3:neutral},
 BE:{2:both},
 SE:{2:both},
 NO:{2:both,3:both},
 IE:{2:'Pary grają mecz i rewanż, a na końcu decyduje jeden mecz.'},
 BR:{2:both+' Przy remisie w dwumeczu awansuje wyżej sklasyfikowany klub.'},
 AR:{2:'W pierwszej rundzie baraży decyduje jeden mecz, a przy remisie dalej przechodzi wyżej sklasyfikowany klub. Potem każda para gra mecz i rewanż.',3:single},
 US:{2:single,3:single},
 MX:{1:seeded,2:seeded,3:seeded},
 CL:{2:both}
}
// Leagues that split. before and after: the text of the league page before and after the split.
// heads: one heading for every part of the table. news: "Podział tabeli · ..." for a club of that part.
const sixes=[['Po 22 kolejkach tabela dzieli się na dwie szóstki.','Punkty zostają, a każdy klub gra jeszcze dziesięć meczów z rywalami ze swojej szóstki.'],
 ['Klub z dolnej szóstki nie wyprzedzi już górnej, nawet gdy zdobędzie więcej punktów.'],['Górna szóstka','Dolna szóstka'],
 ['Gracie w górnej szóstce. Zostało dziesięć kolejek.','Gracie w dolnej szóstce. Zostało dziesięć kolejek.']]
const part=([before,after,heads,news])=>({before,after,heads,news})
const late=part([['Po 33 kolejkach tabela dzieli się na dwie szóstki.','Punkty zostają, a każdy klub gra jeszcze pięć meczów z rywalami ze swojej szóstki.'],sixes[1],sixes[2],
 ['Gracie w górnej szóstce. Zostało pięć kolejek.','Gracie w dolnej szóstce. Zostało pięć kolejek.']])
const brazil=['Każdy klub gra z każdym tylko raz.','Po 23 kolejkach osiem najlepszych klubów tworzy dwie grupy po cztery i gra jeszcze sześć kolejek.','W grupach każdy klub zaczyna od zera.']
const chile=['Kluby grają najpierw w dwóch strefach, północnej i południowej, po dwa razy z każdym rywalem.','Po 14 kolejkach trzy najlepsze kluby z każdej strefy i lepszy z czwartych tworzą grupę o awans.','Obie grupy grają jeszcze 14 kolejek, a każdy klub zaczyna od zera.']
const split={
 AT:{1:part(sixes)},
 DK:{1:part(sixes),2:part(sixes),3:part(sixes)},
 CH:{1:late},SC:{1:late},
 // The parts are the eight, then the rest of group 1 and of group 2 ("Grupa 1" needs no new word).
 PT:{3:part([['Po 18 kolejkach cztery najlepsze kluby z każdej grupy tworzą grupę o awans i grają jeszcze 14 kolejek.','Pozostałe kluby grają w swojej grupie jeszcze 10 kolejek.','W grupie o awans każdy klub zaczyna od zera.','W pozostałych grupach kluby zaczynają z premią za miejsce i za zdobyte punkty.'],[],
  ['Grupa o awans','Grupa 1','Grupa 2'],
  ['Gracie w grupie o awans. Zostało czternaście kolejek.','Gracie dalej w swojej grupie. Zostało dziesięć kolejek.','Gracie dalej w swojej grupie. Zostało dziesięć kolejek.']])},
 // Stage 3: the two groups of the best eight and the clubs that have finished; north and south become two groups of seven.
 BR:{3:part([brazil,brazil,['Grupa A','Grupa B','Miejsca 9–24'],['Gracie w grupie o awans. Zostało sześć kolejek.','Gracie w grupie o awans. Zostało sześć kolejek.','Sezon ligowy dobiegł końca. O awans gra najlepsza ósemka.']])},
 CL:{3:part([chile,chile.slice(1),['Grupa o awans','Dolna grupa'],['Gracie w grupie o awans. Każdy klub zagra jeszcze dwanaście meczów.','Gracie w dolnej grupie. Każdy klub zagra jeszcze dwanaście meczów.']])},
 RO:{
  1:part([['Po 30 kolejkach każdemu klubowi zostaje połowa punktów, zaokrąglona w górę.','Pierwsza szóstka gra o tytuł jeszcze 10 kolejek, a miejsca 7–16 grają o utrzymanie jeszcze 9 kolejek.'],
   ['Kluby spoza pierwszej szóstki już jej nie wyprzedzą, nawet gdy zdobędą więcej punktów.','Przy równej liczbie punktów wyżej stoi klub, któremu nie zaokrąglono ich w górę.'],['Górna szóstka','Grupa o utrzymanie'],
   ['Gracie w górnej szóstce. Zostało dziesięć kolejek.','Gracie w grupie o utrzymanie. Zostało dziewięć kolejek.']]),
  2:part([['Każdy klub gra z każdym tylko raz.','Po 21 kolejkach tabela się dzieli. Pierwsza szóstka gra jeszcze 10 kolejek, a pozostałe kluby grają w dwóch grupach o utrzymanie jeszcze 7 kolejek.','Punkty zostają.'],
   ['Kluby spoza pierwszej szóstki już jej nie wyprzedzą, nawet gdy zdobędą więcej punktów.'],['Górna szóstka','Grupa o utrzymanie 1','Grupa o utrzymanie 2'],
   ['Gracie w górnej szóstce. Zostało dziesięć kolejek.','Gracie w grupie o utrzymanie. Zostało siedem kolejek.','Gracie w grupie o utrzymanie. Zostało siedem kolejek.']])
 }
}
// More on the page of the league. The sentence about reserve teams (stage 1) comes by itself
// where e.ids.some(reserve90): PT 2-3, BE 2-3, AT 2, CH 3, SE 3, RO 3.
// under: the reserve side goes down when its first team comes into the league (N16 of SILNIK.md).
const under='Gdy pierwszy zespół spada do ligi swoich rezerw, rezerwy spadają niżej, a najlepszy ze spadających klubów zostaje.'
const year='Ta liga gra od wiosny do jesieni. W sierpniu trwa druga połowa sezonu, a tabela zamyka się przed zimą.'
const south='Ta liga gra w roku kalendarzowym. W sierpniu trwa druga połowa sezonu, a tabela zamyka się pod koniec roku.'
const twice='Sezon to dwa turnieje, Apertura i Clausura, a każdy ma własnego mistrza.',final='Rok to dwa turnieje, Apertura i Finalización, a każdy ma własnego mistrza. W sierpniu trwa Finalización.'
const notes={
 SE:{1:[year],2:[year],3:[year]},NO:{1:[year],2:[year],3:[year]},IE:{1:[year],2:[year],3:['W lidze gra 15 drużyn, więc w każdej kolejce jedna ma wolne.',year]},
 PT:{2:[under]},
 AT:{2:[under]},
 BE:{2:['W lidze gra 15 drużyn, więc w każdej kolejce jedna ma wolne.',under],3:['Pierwsza grupa to głównie kluby z Flandrii, druga z Walonii i Brukseli.']},
 // On every level: only where the club of Liechtenstein plays (e.ids).
 CH:{1:['Klub z Liechtensteinu nie zajmuje miejsca w europejskich pucharach. Dostaje je następny klub.']},
 // Stage 3: the calendar year of the south and of the lower levels of the USA, and the two tournaments of a year.
 BR:{1:[south],2:[south],3:[south]},
 AR:{1:['Rok to dwa turnieje, Apertura i Clausura, a każdy ma własnego mistrza. W sierpniu trwa Clausura.','Liga ma jedną tabelę i 30 kolejek w roku: każdy gra z każdym raz, a jedna kolejka to same derby. Każdy turniej ma 15 kolejek.'],2:[south],3:[south]},
 US:{1:['Liga ma pięć dywizji po sześć klubów. Każdy gra z każdym raz i drugi raz z klubami swojej dywizji.','Mistrzem zostaje zwycięzca fazy finałowej.','Liga gra od lata do wiosny, z przerwą zimową od połowy grudnia do połowy lutego.'],
  2:['Każdy gra dwa razy z klubami swojej konferencji i osiem meczów z klubami drugiej.','Mistrzem zostaje zwycięzca fazy finałowej.',south],3:['Mistrzem zostaje zwycięzca fazy finałowej.',south]},
 MX:{1:[twice+' Każdy turniej ma 17 kolejek.'],2:[twice+' Każdy turniej ma 15 kolejek.'],3:['Mistrzem zostaje zwycięzca fazy finałowej.']},
 CO:{1:[final+' Każdy turniej ma 20 kolejek: każdy gra z każdym raz, a kolejka numer 10 to same derby.'],2:[final+' Każdy turniej ma 15 kolejek.'],3:[south]},
 CL:{1:[south],2:[south],3:[south]}
}
// The league page of a country whose second teams can climb: without a limit, or up to three.
export const climb95=['Drużyny rezerw mogą awansować najwyżej do drugiej ligi i tylko wtedy, gdy pierwszy zespół gra w najwyższej.',
 'Drużyny rezerw mogą awansować najwyżej do drugiej ligi, a grają w niej co najwyżej trzy.']
// The own club has no match in a round (BE 2): the next match, and the row in the list of rounds.
export const rest95={next:'W tej kolejce macie wolne.',row:'Wolna kolejka'}
// The own club waits for the last tie of the play-offs (the third club of TR 2).
export const waits95={TR:{2:'Zaczynacie od finału baraży'}}
// The name of the tie in which the loser goes down: 'Baraż o utrzymanie · Liga Rumuńska 2'.
export const stay95={RO:{2:'Baraż o utrzymanie'}}
// codes: the countries with a pause in the plan. The sentence is shown wherever the calendar of the league
// leaves more than `days` days free, so also in RO 2-3, PT 3 and CH 2-3, whose spring starts late.
export const winter95={codes:['AT','DK'],days:40,head:'Przerwa zimowa',text:'Zimą ta liga ma długą przerwę.'}
// The page of a cup. The sentence about reserve teams (stage 1) is shown to a reserve club only.
// two: a cup with ties over two legs. early: the league cup of Portugal in the first season.
export const two95={TR:'Półfinały pucharu kraju to mecz i rewanż.',BE:'Półfinały pucharu kraju to mecz i rewanż.',DK:'Ćwierćfinały i półfinały pucharu kraju to mecz i rewanż.'}
const early95=['W tym sezonie w pucharze ligi gra osiem klubów: sześć z najwyższej ligi i dwa z drugiej.','Od następnego sezonu zagrają w nim prawie wszystkie kluby z obu lig.','Półfinały i finał pucharu ligi są w styczniu w Leirii.']
const late96='Od 1/16 finału do półfinałów gra się mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.',ties96='Do półfinałów gra się mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.',pensText96='Remis w dwumeczu od razu rozstrzygają rzuty karne, bez dogrywki i bez bramek na wyjeździe. Dogrywka jest tylko w finale.',awayText96='Przy remisie w dwumeczu decydują bramki na wyjeździe, a potem od razu rzuty karne. Dogrywka jest tylko w finale.'
export const cups95={
 PT:{'Puchar ligi':['W pucharze ligi grają tylko kluby z dwóch najwyższych lig.','Sześć klubów wchodzi do pucharu ligi od ćwierćfinału. Pierwszeństwo mają te, które grają w Europie.','Półfinały i finał pucharu ligi są w styczniu w Leirii.']},
 CH:{'Puchar kraju':['Klub z Liechtensteinu nie gra w pucharze kraju.']},
 RO:{'Puchar kraju':['Kluby grające w Europie wchodzą do pucharu kraju od 1/8 finału.']},
 // Stage 3: the cups of the Americas as they are played, and the cups of the two continents by their names.
 BR:{'Puchar kraju':['Kluby z najwyższej ligi wchodzą do pucharu kraju od 1/16 finału.',late96]},
 AR:{'Puchar kraju':['W pucharze kraju grają 64 kluby: cała najwyższa liga i najlepsze kluby niższych lig z poprzedniego roku.','W każdej rundzie decyduje jeden mecz na neutralnym stadionie, a drabinka jest losowana raz, przed pierwszą rundą.']},
 US:{'Puchar kraju':['Kluby z najwyższej ligi i pięć najlepszych z drugiej wchodzą do pucharu kraju w rundzie 64 drużyn.','Kluby z Kanady nie grają w pucharze kraju.','Finał jest na stadionie jednego z finalistów.']},
 CO:{'Puchar kraju':['W pucharze kraju grają kluby z dwóch najwyższych lig.','Półfinały i finał pucharu kraju to mecz i rewanż.']},
 CL:{'Puchar kraju':['W pucharze kraju grają kluby z dwóch najwyższych lig.','Puchar kraju zaczyna się od ośmiu grup po cztery kluby, a z każdej dwa grają dalej.','Od 1/8 finału do półfinałów gra się mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.'],
  'Puchar ligi':['W pucharze ligi grają tylko kluby z najwyższej ligi.','Zwycięzcy czterech grup grają w półfinałach mecz i rewanż, a finał to jeden mecz.']}
}
export const cont95={
 'Wielki Puchar Południa':['W fazie grupowej grają 32 kluby w ośmiu grupach po cztery.','Do 1/8 finału awansują po dwa najlepsze kluby z każdej grupy, a trzecie przechodzą do Pucharu Dwóch Oceanów.',ties96,pensText96],
 'Puchar Dwóch Oceanów':['W fazie grupowej grają 32 kluby w ośmiu grupach po cztery.','Zwycięzcy grup awansują od razu do 1/8 finału.','Kluby z drugich miejsc grają o 1/8 finału dwumecz z trzecimi klubami grup Wielkiego Pucharu Południa.',ties96,pensText96],
 'Superpuchar Południa':['Zdobywca Wielkiego Pucharu Południa gra mecz i rewanż ze zdobywcą Pucharu Dwóch Oceanów.'],
 'Puchar Kanady':['W pucharze gra 15 klubów z Kanady: trzy z ligi USA, osiem z ligi Kanady i czterech mistrzów regionów.', 'Obrońca trofeum czeka w ćwierćfinale. Ćwierćfinały i półfinały to mecz i rewanż, a finał to jeden mecz na stadionie jednego z finalistów.', 'Zdobywca pucharu gra w następnym Wielkim Pucharze Północy.'],
 'Wielki Puchar Północy':['W pierwszej rundzie grają 22 kluby, a pięć najlepszych czeka na nie w 1/8 finału.','Do półfinałów gra się mecz i rewanż, a finał to jeden mecz na stadionie jednego z finalistów.',awayText96]
}
// The places of a country in the cups of its continent, on the page of its first league: who has the right first.
const first96='Pierwszeństwo mają mistrzowie i zdobywca pucharu kraju, potem decyduje tabela roku.',holders96='Zdobywcy obu pucharów kontynentu grają w następnym Wielkim Pucharze Południa.'
// Audit B2: the cup of the north of 2027: Canada has seats of its own, three more go to clubs of both leagues.
const more96='Kolejne miejsca dostają najmocniejsze z pozostałych klubów obu lig.'
export const america95={
 BR:[first96,holders96],AR:[first96,holders96],
 CO:['Pierwszeństwo w Wielkim Pucharze Południa mają mistrzowie obu turniejów, a w Pucharze Dwóch Oceanów zdobywca pucharu kraju. Potem decyduje tabela roku.',holders96],
 CL:['W Wielkim Pucharze Południa grają mistrz, wicemistrz i zdobywca pucharu ligi, a zdobywca pucharu kraju ma pierwszeństwo w Pucharze Dwóch Oceanów.',holders96],
 US:[first96,'Najlepszy klub z Kanady ma osobne miejsce.',more96],
 MX:['Pierwszeństwo mają mistrzowie obu turniejów, potem decyduje tabela całego sezonu.',more96]
}
// The headings of the zones of a table (AR 1, US 2, CL 3 before its groups), the divisions of US 1, the table of averages.
// (Audit A1: Argentina 1 has one table now. Its two headings stay for a year of an older save that still runs in zones.)
const zones={AR:{1:['Strefa A','Strefa B']},US:{2:['Konferencja Wschodnia','Konferencja Zachodnia']},CL:{3:['Północ','Południe']}}
export const zone95=(d,at)=>of(zones,d)?.[at]||'Grupa '+String.fromCharCode(65+at)
export const more95={divs:'Dywizje',div:['Dywizja 1','Dywizja 2','Dywizja 3','Dywizja 4','Dywizja 5'],avg:'Tabela średniej z trzech lat',avgText:'Średnia to punkty na mecz z trzech ostatnich lat w tej lidze.',year:'Tabela całego roku',season:'Tabela całego sezonu',title:'Gra o tytuł'}
// Places in Europe go by the ranking, not by the country (europe.table), so these belong to
// places of the ranking. 'Ten kraj ma co sezon tyle samo miejsc w europejskich pucharach.' stops being true.
export const europe95={
 forecast:'Prognoza według bieżącego rankingu.',
 cup:'Zdobywca pucharu kraju ma pierwszeństwo w Pucharze Kontynentu, jeśli nie gra w Lidze Elity.',
 // Place 18, today IE: there is no place in the Continental Cup.
 last:'Zdobywca pucharu kraju ma pierwszeństwo w Pucharze Odkrywców, jeśli nie gra w Lidze Elity.',
 // Places 10-18: the champion. Places 5-9: the first club without a sure place. Then the third sentence.
 champion:'Mistrz kraju walczy latem o miejsce w Lidze Elity.',
 next:'Najlepszy klub bez pewnego miejsca walczy latem o Ligę Elity.',
 lost:'Jeśli przegra, zagra w niższym pucharze.',
 // v96: the countries with two clubs in the summer.
 second:'Wicemistrz też walczy latem o Ligę Elity.',
 // The match in August, from the second season: the name of the event and the line on its page.
 super:['Superpuchar Elity','Zwycięzca Ligi Elity gra jeden mecz ze zdobywcą Pucharu Kontynentu.'],
 // v96: the super cup of a country, with two clubs and with four.
 own:['Mistrz kraju gra jeden mecz ze zdobywcą pucharu kraju. Gdy jeden klub zdobył oba trofea, jego rywalem jest wicemistrz.','W superpucharze grają cztery kluby: mistrz, wicemistrz, zdobywca pucharu kraju i jego finalista. Półfinały i finał to pojedyncze mecze.'],
 news:['Twój klub wszedł do Ligi Elity','Zagracie w Pucharze Kontynentu','Zagracie w Pucharze Odkrywców']
}

// v96: the real rules in words. They take the place of the lines above where the rule itself changed.
const three='Trzy ostatnie kluby spadają.',upDown='Dwa pierwsze kluby awansują, trzy ostatnie spadają.',upOnly='Dwa pierwsze kluby awansują. Z tej ligi nikt nie spada.',winner='Zwycięzca grupy awansuje. Z tej ligi nikt nie spada.'
const four='Miejsca 3–6 grają baraże po jednym meczu u wyżej sklasyfikowanego klubu, a ich zwycięzca też awansuje.'
const six='W barażach gra sześć klubów. Piąty klub gra jeden mecz z ósmym, a szósty z siódmym. W półfinałach czekają trzeci i czwarty klub.'
const stay='Trzeci klub od końca gra o utrzymanie dwumecz z trzecim klubem niższej ligi.',stayBar='Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży niższej ligi.'
if(real96){
 Object.assign(rules,{
  PL:{1:[three],2:[upDown,four],3:[upOnly,four]},
  EN:{1:[three],2:[upDown,six+' Półfinały to mecz i rewanż, a finał to jeden mecz na neutralnym stadionie. Zwycięzca finału też awansuje.'],
   3:[upOnly,'Miejsca 3–6 grają baraże, a ich zwycięzca też awansuje. Półfinały to mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.']},
  ES:{1:[three],2:['Dwa pierwsze kluby awansują, cztery ostatnie spadają.','Miejsca 3–6 grają baraże, a ich zwycięzca też awansuje. Każda para gra mecz i rewanż, a przy remisie w dwumeczu dalej przechodzi wyżej sklasyfikowany klub.'],
   3:[winner,'Miejsca 2–5 obu grup grają baraże na krzyż, mecz i rewanż. Dwóch zwycięzców też awansuje.']},
  IT:{1:[three],2:[upDown,six+' Półfinały i finał to mecz i rewanż, a przy remisie w dwumeczu dalej przechodzi wyżej sklasyfikowany klub.','Kluby z miejsc 16 i 17 grają dwumecz o utrzymanie, a przegrany też spada.'],
   3:[winner,'O czwarte miejsce w wyższej lidze gra w barażach 28 klubów z trzech grup. Zwycięzca baraży też awansuje.']},
  DE:{1:['Dwa ostatnie kluby spadają.',stay],2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Trzeci klub gra o awans dwumecz z 16. drużyną najwyższej ligi.',stay],3:[upOnly,'Trzeci klub gra o awans dwumecz z 16. drużyną drugiej ligi.']},
  FR:{1:['Dwa ostatnie kluby spadają.',stayBar],2:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Czwarty klub gra jeden mecz z piątym, a zwycięzca jeden mecz z trzecim. Najlepszy z nich gra dwumecz z 16. drużyną najwyższej ligi.',stayBar],
   3:[upOnly,'Miejsca 3–6 grają baraże po jednym meczu, a ich zwycięzca gra dwumecz z 16. drużyną drugiej ligi.']}
 })
 const euro=['Cztery najlepsze kluby bez miejsca w Europie grają baraże po jednym meczu u wyżej sklasyfikowanego klubu. Zwycięzca zagra w Pucharze Odkrywców.',
  'Zwycięzca grupy spadkowej gra jeden mecz z klubem grupy mistrzowskiej. Zwycięzca walczy w dwumeczu z najlepszym klubem bez miejsca w Europie o Puchar Odkrywców.',
  'Najlepszy klub grupy mistrzowskiej bez miejsca w Europie gra u siebie jeden mecz ze zwycięzcą grupy spadkowej o Puchar Odkrywców.']
 rules.AT={...rules.AT,1:[rules.AT[1][0],'',euro[1]]};rules.DK={...rules.DK,1:[rules.DK[1][0],'',euro[2]]}
 Object.assign(cups95,{SE:{'Puchar kraju':['W pierwszej rundzie kluby z niższej ligi grają u siebie z klubami z dwóch najwyższych lig.','Potem 32 kluby grają w ośmiu grupach po cztery, a zwycięzcy grup grają w ćwierćfinałach.','Finał jest na stadionie jednego z finalistów.']},
  RO:{'Puchar kraju':['Kluby z niższych lig grają trzy rundy wstępne. Kluby z najwyższej ligi wchodzą do pucharu kraju od fazy grupowej.','W fazie grupowej są cztery grupy po sześć klubów, a każdy klub gra trzy mecze. Dwa najlepsze kluby każdej grupy grają w ćwierćfinałach.']},
  SC:{'Puchar kraju':['Półfinały i finał pucharu kraju są na tym samym stadionie w Glasgow.']}})
 rules.NL={...rules.NL,1:[rules.NL[1][0],'Trzeci klub od końca gra o utrzymanie w barażach z klubami drugiej ligi. Wchodzi do nich w półfinale.',euro[0]],3:[closed],2:['Dwa pierwsze kluby awansują. Z tej ligi nikt nie spada.','Miejsca 3–8 grają baraże, a w półfinałach dołącza do nich 16. drużyna najwyższej ligi.']}
 rules.NO={...rules.NO,2:[rules.NO[2][0],'Piąty klub gra jeden mecz z szóstym, zwycięzca z czwartym, a potem z trzecim. Najlepszy z nich gra dwumecz z 14. drużyną najwyższej ligi.',rules.NO[2][2]]}
 Object.assign(legs,{NO:{3:legs.NO[3]},TR:{...legs.TR,2:'W pierwszej rundzie baraży decyduje jeden mecz, potem pary grają mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.'},
  IE:{2:'W półfinałach baraży pary grają mecz i rewanż. Finał i mecz z drużyną najwyższej ligi to pojedyncze mecze na neutralnym stadionie.'}})
}
const ties={h2h:'Przy równej liczbie punktów o miejscu decydują najpierw mecze bezpośrednie, a dopiero potem bilans bramek.',wins:'Przy równej liczbie punktów o miejscu decyduje najpierw liczba zwycięstw, a dopiero potem bilans bramek.'}
export const ruleText90=(d,e)=>e&&!e.rule90&&!code90(leagues[d]?.[1])?undefined:of(rules,d)
export const legText95=d=>of(legs,d)||''
export const split95=d=>of(split,d)
export const notes95=d=>[...(of(notes,d)||[]),...(ties[rules90[d]?.tie]?[ties[rules90[d].tie]]:[])]
// The heading of a part of the table, and what a club of that part hears on the day of the split.
const words=(e,d,at)=>{const list=split95(d),k=e.lower90?2:at;return [list?.heads[k],list?.news[k]]}
export const head95=(e,d,at)=>words(e,d,at)[0]
export const parted90=(e,d,at)=>words(e,d,at)[1]
// The sentences of a cup, and what the club that waits for the last tie of the play-offs reads.
export const cupText95=(land,name,season=2)=>{
 const cup=name.split(' · ')[0]
 if(cont95[cup])return cont95[cup]
 const code=code90(land)
 return code==='PT'&&cup==='Puchar ligi'&&season===1?early95:[...(cups95[code]?.[cup]||[]),...(cup==='Puchar kraju'&&two95[code]?[two95[code]]:[])]
}
export const wait95=d=>of(waits95,d)||''
// Player of the year: the leagues do not weigh the same.
export const weaker95='W słabszych ligach te liczby ważą mniej.'
