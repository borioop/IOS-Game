// v95: the rules of the leagues of the countries after the sixth in words, by the code of the
// country and the level. No sentence starts with a number: lang44.mjs finds a line by its first
// word. The rules themselves stand in clubs90.mjs.
import {leagues,code90} from './lands90.mjs'
const of=(list,d)=>list[code90(leagues[d]?.[1])]?.[leagues[d]?.[2]]
// rules: who goes up and down straight, then the play-offs of the clubs of this league, then
// who of them has to defend itself in the play-offs of the league below.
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
 }
}
// The sentence after the play-offs, where the rule itself does not say "dwumecz".
const both='Każda para gra mecz i rewanż.',neutral='Pary grają mecz i rewanż, a finał to jeden mecz na neutralnym stadionie.'
const legs={
 NL:{2:both},
 SC:{2:both,3:both},
 TR:{2:neutral,3:neutral},
 BE:{2:both},
 SE:{2:both},
 NO:{2:both,3:both},
 IE:{2:'Pary grają mecz i rewanż, a na końcu decyduje jeden mecz.'}
}
// Leagues that split. before and after: the text of the league page before and after the split.
// heads: one heading for every part of the table. news: "Podział tabeli · ..." for a club of that part.
const sixes=[['Po 22 kolejkach tabela dzieli się na dwie szóstki.','Punkty zostają, a każdy klub gra jeszcze dziesięć meczów z rywalami ze swojej szóstki.'],
 ['Klub z dolnej szóstki nie wyprzedzi już górnej, nawet gdy zdobędzie więcej punktów.'],['Górna szóstka','Dolna szóstka'],
 ['Gracie w górnej szóstce. Zostało dziesięć kolejek.','Gracie w dolnej szóstce. Zostało dziesięć kolejek.']]
const part=([before,after,heads,news])=>({before,after,heads,news})
const late=part([['Po 33 kolejkach tabela dzieli się na dwie szóstki.','Punkty zostają, a każdy klub gra jeszcze pięć meczów z rywalami ze swojej szóstki.'],sixes[1],sixes[2],
 ['Gracie w górnej szóstce. Zostało pięć kolejek.','Gracie w dolnej szóstce. Zostało pięć kolejek.']])
const split={
 AT:{1:part(sixes)},
 DK:{1:part(sixes),2:part(sixes),3:part(sixes)},
 CH:{1:late},SC:{1:late},
 // The parts are the eight, then the rest of group 1 and of group 2 ("Grupa 1" needs no new word).
 PT:{3:part([['Po 18 kolejkach cztery najlepsze kluby z każdej grupy tworzą grupę o awans i grają jeszcze 14 kolejek.','Pozostałe kluby grają w swojej grupie jeszcze 10 kolejek.','W grupie o awans każdy klub zaczyna od zera.','W pozostałych grupach kluby zaczynają z premią za miejsce i za zdobyte punkty.'],[],
  ['Grupa o awans','Grupa 1','Grupa 2'],
  ['Gracie w grupie o awans. Zostało czternaście kolejek.','Gracie dalej w swojej grupie. Zostało dziesięć kolejek.','Gracie dalej w swojej grupie. Zostało dziesięć kolejek.']])},
 // Stage 3: the two groups of the best eight and the clubs that have finished; north and south become two groups of seven.
 BR:{3:part([[],[],['Grupa A','Grupa B','Miejsca 9–24'],['Gracie w grupie o awans. Zostało sześć kolejek.','Gracie w grupie o awans. Zostało sześć kolejek.','Sezon ligowy dobiegł końca. O awans gra najlepsza ósemka.']])},
 CL:{3:part([[],[],['Grupa o awans','Dolna grupa'],['Gracie w grupie o awans. Każdy klub zagra jeszcze dwanaście meczów.','Gracie w dolnej grupie. Każdy klub zagra jeszcze dwanaście meczów.']])},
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
const notes={
 SE:{1:[year],2:[year],3:[year]},NO:{1:[year],2:[year],3:[year]},IE:{1:[year],2:[year],3:['W lidze gra 15 drużyn, więc w każdej kolejce jedna ma wolne.',year]},
 PT:{2:[under]},
 AT:{2:[under]},
 BE:{2:['W lidze gra 15 drużyn, więc w każdej kolejce jedna ma wolne.',under],3:['Pierwsza grupa to głównie kluby z Flandrii, druga z Walonii i Brukseli.']},
 // On every level: only where the club of Liechtenstein plays (e.ids).
 CH:{1:['Klub z Liechtensteinu nie zajmuje miejsca w europejskich pucharach. Dostaje je następny klub.']}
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
export const cups95={
 PT:{'Puchar ligi':['W pucharze ligi grają tylko kluby z dwóch najwyższych lig.','Sześć klubów wchodzi do pucharu ligi od ćwierćfinału. Pierwszeństwo mają te, które grają w Europie.','Półfinały i finał pucharu ligi są w styczniu w Leirii.']},
 CH:{'Puchar kraju':['Klub z Liechtensteinu nie gra w pucharze kraju.']},
 RO:{'Puchar kraju':['Kluby grające w Europie wchodzą do pucharu kraju od 1/8 finału.']}
}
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
 // The match in August, from the second season: the name of the event and the line on its page.
 super:['Superpuchar Elity','Zwycięzca Ligi Elity gra jeden mecz ze zdobywcą Pucharu Kontynentu.'],
 news:['Twój klub wszedł do Ligi Elity','Zagracie w Pucharze Kontynentu','Zagracie w Pucharze Odkrywców']
}

export const ruleText90=d=>of(rules,d)
export const legText95=d=>of(legs,d)||''
export const split95=d=>of(split,d)
export const notes95=d=>of(notes,d)||[]
// The heading of a part of the table, and what a club of that part hears on the day of the split.
const words=(e,d,at)=>{const list=split95(d),k=e.lower90?2:at;return [list?.heads[k],list?.news[k]]}
export const head95=(e,d,at)=>words(e,d,at)[0]
export const parted90=(e,d,at)=>words(e,d,at)[1]
// The sentences of a cup, and what the club that waits for the last tie of the play-offs reads.
export const cupText95=(land,name,season=2)=>{
 const code=code90(land),cup=name.split(' · ')[0]
 return code==='PT'&&cup==='Puchar ligi'&&season===1?early95:[...(cups95[code]?.[cup]||[]),...(cup==='Puchar kraju'&&two95[code]?[two95[code]]:[])]
}
export const wait95=d=>of(waits95,d)||''
// Player of the year: the leagues do not weigh the same.
export const weaker95='W słabszych ligach te liczby ważą mniej.'
