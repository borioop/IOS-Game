// v90: the countries that have leagues, and the rules of those leagues.
//
// The first six countries, their 21 leagues and the clubs 0 to 413 stand in season26.mjs
// and never change. Everything after them comes from clubs90.mjs. A career knows how many
// leagues it plays by w.divisions.length: a new one starts with all of them, an older one
// takes the missing ones at the start of its next season (join90 in world.mjs).
//
// Numbers that never change:
//  leagues  0-20 season26, then those of every new country, level 3 (group 1, group 2), 2, 1
//  clubs    0-413 in the first leagues, 414-481 guests from abroad, 482-535 the countries of
//           Europe, 536-691 the countries of the world, from 692 clubs90 in its order.
//           A guest that got a league keeps its number, so ask with isClub90, never with <.
//  players  1-1000000 of teams, from 1000001 the countries of the world, from 2000001 the
//           clubs from 692 up, eleven each, with a generation of their own
import {teams,countries,leagues as first} from './season26.mjs'
import {clubs90,plan90,fix90,ground90} from './clubs90.mjs'
// The switch: LANDS90 = 0 before the game loads gives the world as it was before v90,
// 1 the one with the Netherlands and Scotland, 2 all eighteen countries of Europe (package 95),
// 3 the Americas as well.
const stage90=globalThis.LANDS90??3
// v96: the real rules of Europe and the line-ups of 2027. REAL96 = 0 before the game loads gives the default world
// as it was before them: the tests make their old careers with it.
const real0=stage90>2&&globalThis.REAL96!==0
export const on90=stage90>0
const plan=on90?plan90.slice(0,stage90>2?plan90.length:stage90>1?12:2):[]
export const firstClub90=692
// Stage 3: a club with the name of a country instead of its number is a guest of the cups of the Americas.
// v96: the state championships of Brazil (10 January – 7 March 2027, federation calendar of 9 October 2026) in the seven
// states whose form, clubs and towns of 2027 are confirmed. The small clubs beside the game's own are made here from the
// towns of the real 2027 top division of their state: a made-up name, the real town, a ground of 2 000–12 000 and a
// strength 8–15 below the weakest game club of the state. They stand after every other club (zone 'B') and the save
// carries nothing of them but their squads, which come from their numbers.
const nicks96='Jacarandás,Sabiás,Tucanos,Seriemas,Jatobás,Aroeiras,Bem-te-vis,Carnaúbas,Graúnas,Pitangas,Mangabas,Juritis,Cambuís,Angicos,Quaresmeiras,Paineiras,Araras,Tangarás,Saracuras,Corujas,Tamanduás,Jabuticabas,Cajás,Umbus,Bromélias,Orquídeas,Cascatas,Ventanias,Cachoeiras,Neblinas,Brisas,Vaga-lumes,Cigarras,Gralhas,Perdizes,Colibris,Maritacas,Sanhaços,Canelas,Ingás,Embaúbas,Taquaras,Mandacarus,Juazeiros,Xique-xiques,Carcarás,Galos-de-campina,Marimbondos'.split(',')
const paints96='1B5E20FFFFFF B71C1CFFFFFF 0D47A1FFD600 212121FFFFFF F9A8251B1B1B 4A148CFFFFFF 00695CFFFFFF E65100FFFFFF 1565C0FFFFFF 880E4FF5F5F5 2E7D32FFEB3B 37474FFF7043'.split(' ').map(x=>['#'+x.slice(0,6),'#'+x.slice(6)])
// [state, game clubs that play it, towns of the others, form, clubs in a group, the days]. Form: pots = one table, three
// rivals of the own pot and five of the others (São Paulo); cross = two groups of six, each club plays the six of the
// other group; three = three groups of four, each plays the eight of the other two, one table (Goiás); one = everybody once.
const states96a=[
 ['São Paulo',[1300,1304,1305,1309,1310,1312,1315,1330,1333,1337,1342],'São Paulo/São Paulo/Capivari/Indaiatuba/Bauru','pots',16,[266,270,274,279,283,287,293,298,316,326,338,346],[8,4,2],[1,1,2]],
 ['Rio de Janeiro',[1299,1302,1311,1319,1349],'Rio de Janeiro/Rio de Janeiro/Rio de Janeiro/Nova Iguaçu/Saquarema/Saquarema/Campos dos Goytacazes','cross',6,[270,274,279,283,287,293,316,326,338,346],[8,4,2],[1,2,1]],
 ['Minas Gerais',[1301,1306,1340,1352],'Pouso Alegre/Montes Claros/Tombos/Betim/Nova Lima/Patos de Minas/Itabirito/Sete Lagoas','cross',6,[258,262,266,270,274,279,298,306,316,326,338,346],[8,4,2],[2,2,2]],
 ['Paraná',[1308,1313,1329,1335,1341],'Curitiba/Cascavel/Cianorte/Foz do Iguaçu/Pato Branco/Paranavaí/São José dos Pinhais','cross',6,[262,266,270,274,279,283,298,306,316,326,338,346],[8,4,2],[2,2,2]],
 ['Santa Catarina',[1322,1324,1339,1345,1360],'Balneário Camboriú/Camboriú/Concórdia/Tubarão/Rio do Sul','one',10,[266,270,274,279,283,287,293,298,306,326,342,346],[4,2,2],[1,1,1]],
 ['Goiás',[1318,1325,1326,1357,1362],'Ouvidor/Rio Verde/Aparecida de Goiânia/Anápolis/Catalão/Goianésia/Jataí','three',12,[258,262,266,270,274,279,283,287,306,316,326,338,346],[8,4,2],[1,2,2]],
 ['Paraíba',[1343],'Campina Grande/Campina Grande/Sousa/Patos/Patos/Serra Branca/Cajazeiras/Itaporanga/Santa Rita','one',10,[274,279,283,287,293,298,306,316,326,334,342,346],[4,2],[2,1]]]
const baseClubs96=clubs90.filter(club=>typeof club[3]==='string'||club[6]===0?stage90>2:club[3]<countries.length+plan.length)
let nick96=0
const stateRows96=stage90>2&&real0?states96a.flatMap(([,ids,list])=>{const towns=list.split('/')
 const low=Math.min(...ids.map(id=>baseClubs96[id-firstClub90][4]))
 return towns.map(town=>{const k=nick96++;return [town+' '+nicks96[k],...paints96[k%12],'Brazylia',Math.max(30,low-8-(k*7)%8),2000+(k*37%11)*1000,'B']})
}):[]
export const newClubs90=baseClubs96.concat(stateRows96)
const firstGuest96=firstClub90+baseClubs96.length
// The first of them: from here on the save keeps no squads.
export const stateFrom96=stateRows96.length?firstGuest96:Infinity
export const stateOf96=states96a.map(([state,clubs,list,form,size,days,play,legs],i)=>{const from=firstGuest96+states96a.slice(0,i).reduce((n,s)=>n+s[2].split('/').length,0);return {state,clubs,guests:list.split('/').map((_,k)=>from+k),form,size,days,play,legs,rounds:{pots:8,cross:6,three:8,one:size-1}[form]}})
export const lands=countries.concat(plan.map(p=>p.name))
// v96: the line-ups of 2027 in the three countries that play by the calendar year: [out, in] in each league.
// A club that left the three levels keeps its number and its old league as its home, for the careers that know it.
const lineup96=real0?{
 'Liga Irlandzka 1':[[1272,1274],[1273,1275]],'Liga Irlandzka 2':[[1274,1272],[1275,1273]],
 'Liga Norweska 1':[[1149,1151],[1150,1152]],'Liga Norweska 2':[[1151,1149],[1152,1150],[1164,1181],[1165,1167]],
 'Liga Norweska 3 · 1':[[1167,1184],[1170,1165],[1180,1753]],'Liga Norweska 3 · 2':[[1181,1170],[1184,1164],[1192,1754],[1193,1755],[1194,1756]],
 'Liga Szwedzka 1':[[1088,1091],[1090,1092]],'Liga Szwedzka 2':[[1091,1088],[1092,1090],[1105,1107],[1106,1123]],
 'Liga Szwedzka 3 · 1':[[1107,1105],[1114,1106]],'Liga Szwedzka 3 · 2':[[1123,1114]],
 // The Americas of 2027 (WERYFIKACJA and the pages of 2026 and 2027): [out, null] leaves the league without a successor,
 // [null, in] joins it. Argentina's metropolitan group gets the club of Zárate from the provincial one.
 'Liga Argentyńska 3 · 1':[[1443,1757],[1449,1758],[null,1460]],'Liga Argentyńska 3 · 2':[[1468,1759],[1469,1760],[1461,1761],[1460,1762]],
 'Liga Amerykańska 3':[[1530,1763],[1537,1764],[1539,1765],[1540,null],[1544,null]],
 'Liga Chilijska 3':[[1697,1766],[1706,1767]]
}:{}
const ids96=l=>{const swap=lineup96[l.name];if(!swap)return l.ids
 return l.ids.map(id=>{const x=swap.find(x=>x[0]===id);return x?x[1]:id}).filter(id=>id!=null).concat(swap.filter(x=>x[0]==null).map(x=>x[1]))}
export const leagues=first.concat(plan.flatMap((p,i)=>p.leagues.map(l=>[l.name,countries.length+i,l.level,ids96(l)])))
// The same rows as in the list of teams: name, two colours, country.
// v96: shirts that two sources show in another colour than the plan had.
const shirts96=real0?{'Osøyro Oselvar':['#FFD200','#111111'],'Eskilstuna Saxar':['#F58220','#111111'],'Brabrand Rørskov':['#0888C8','#FFFFFF'],
 'La Paz Perlas':['#111111','#C9A227']}:{}
export const teams90=newClubs90.map(([name,a,b,n,,,zone])=>zone?[name,a,b,n,,,zone]:[name,...(shirts96[name]||[a,b]),lands[n]])
// The guests of a continent as {id, land}, in the order of the list: country by country, the strongest first.
export const guests96=zone=>newClubs90.flatMap((club,i)=>club[6]===zone?[{id:firstClub90+i,land:club[3]}]:[])
export const seatsOf90=id=>newClubs90[id-firstClub90]?.[5]
// ---- The rules of one league -------------------------------------------------
// The first 21 leagues play twice with everybody. Two go up from every level, or the
// winners of the groups, and one place is played for.
const four=['Polska','Anglia','Hiszpania','Włochy']
const old=([,n,level],d)=>{
 const groups=first.map((l,j)=>[l,j]).filter(([l])=>l[1]===n&&l[2]===level).map(([,j])=>j),below=first.filter(l=>l[1]===n&&l[2]===level+1).length
 return {up:level===1?0:groups.length>1?1:2,down:below?below>1?below:2:0,...(level>1?{four:groups.length===1&&four.includes(countries[n]),offset:groups.indexOf(d),count:groups.length}:{})}
}
// What a rule may say:
//  up, down     how many go straight up and down
//  rounds       the rounds before a split, when it is not everybody twice
//  split        {after, parts: [[clubs, rounds], ...]}: after so many rounds the table is cut
//               into parts that only play among themselves and never pass each other.
//               zip: the lower parts take every second place, halve: points are halved,
//               merge: the best of both groups go on together, zero: from nothing.
//               A season begun before package 95 has parts of plain numbers, and there
//               rounds counts everything.
//  weeks        the days of the league, for weeks90 in tour83.mjs
//               bonus: the lower groups begin with points for the place and the points before.
//  year         from spring to autumn: the season that ends is closed before the winter window
//               (turn95 in world.mjs), and the next one begins in the spring
//  four, offset, count   the play-offs of the first 21 leagues
// v96: Europe by its real rules, for the world of package 96 (LANDS90 = 3). The worlds before it keep the rules
// they were played with. Every entry is keyed by country and level; a league of the first six that has an entry
// carries its rule in the season (rule90) and its play-offs as bars, like the later countries.
export const real96=real0
// Days between the last Saturday before Christmas (230) and the first of January (250): 236 is 26 December,
// 240 the 29th, 244 the 2nd of January. must: days that are always played.
const festive96=[236,240,244],efl96={autumn:22,extra:[25,45,125,145,325,405],must:festive96,until:440}
const polish96={autumn:18,extra:[35],to:220,from:300,until:480},french96={autumn:17,to:220,must:[244],until:460},scots96={must:[236,244],until:470}
const europe96r=real96?{
 Polska:{1:{down:3,weeks:{...polish96,from:290,until:470}},2:{up:2,down:3,weeks:polish96},3:{up:2,weeks:polish96}},
 Anglia:{1:{down:3,weeks:{autumn:17,must:festive96,until:490}},2:{up:2,down:3,weeks:efl96},3:{up:2,weeks:efl96}},
 Hiszpania:{1:{down:3,weeks:{autumn:18,must:[245],until:490}},2:{up:2,down:4,weeks:{autumn:21,extra:[25,45,125],must:[245]}},3:{up:1,weeks:{autumn:18,must:[245],until:470}}},
 Włochy:{1:{down:3,weeks:{autumn:16,must:[244],until:490}},2:{up:2,down:3,weeks:{autumn:17,must:[244],until:450}},3:{up:1,weeks:{autumn:19,extra:[45],must:[244],until:430}}},
 Niemcy:{1:{down:2},2:{up:2,down:2,weeks:{autumn:17,from:260,until:470}},3:{up:2,weeks:{autumn:19,extra:[45],from:260,until:470}}},
 Francja:{1:{down:2,weeks:{autumn:16,to:220,must:[244],until:490}},2:{up:2,down:2,weeks:french96},3:{up:2,weeks:french96}},
 Holandia:{2:{down:0,weeks:{autumn:19,extra:[45],until:450}},3:{up:0}},
 Szkocja:{1:{weeks:{autumn:19,extra:[45],...scots96}},2:{weeks:scots96},3:{weeks:scots96}},
 Portugalia:{1:{weeks:{must:[238,246],until:470}},2:{weeks:{must:[238,246],until:470}}},
 Austria:{2:{weeks:{from:330,extra:[345]}}}
}:{}
// Clubs level on points: the matches between them first (Poland, Spain, Italy, Turkey, Portugal), the wins first (Belgium).
for(const [land,tie] of real96?[['Polska','h2h'],['Hiszpania','h2h'],['Włochy','h2h'],['Turcja','h2h'],['Portugalia','h2h'],['Belgia','wins']]:[])
 for(const level of [1,2,3,4])(europe96r[land]??={})[level]={...europe96r[land][level],tie}
const real=(rule,[,n,level])=>{const more=europe96r[lands[n]]?.[level];return more?{...(n<countries.length?{}:rule),...more,...(rule.weeks&&more.weeks?{weeks:{...rule.weeks,...more.weeks}}:{}),...(n<countries.length?{real96:1}:{})}:rule}
// v96, the Americas of 2027: a league of 23 clubs plays 46 rounds, four more of them in midweek in the spring.
const named96=real0?{'Liga Argentyńska 3 · 1':{extra:[25,45,315,355,395,435]}}:{}
export const rules90=first.map(old).concat(plan.flatMap(p=>p.leagues.map(l=>l.rule))).map((rule,d)=>real(rule,leagues[d])).map((rule,d)=>named96[leagues[d][0]]?{...rule,weeks:{...rule.weeks,...named96[leagues[d][0]]}}:rule)
// The play-offs of the countries after the sixth: {name, d, upper, seats, play, legs, prize}.
// seats: [league, place] in the order in which clubs come in, play: how many clubs play in
// every step, legs: over how many matches. prize: tie - the winner plays in the upper league
// and the loser below it, up - the winner takes a free place, down - the loser goes down.
// v96: the play-offs of the real rules. They take the place of the ones of the same league in the plan.
const at96=(land,level,g=0)=>leagues.findIndex(l=>lands[l[1]]===land&&l[2]===level)+g
const bar96=(land,level,bar,g=0)=>{const d=at96(land,level,g),tie=bar.prize==='tie',upper=bar.prize==='down'?at96(land,level+1):bar.prize==='euro'?d:at96(land,level-1)
 return {name:'Baraż · '+leagues[d][0],...bar,d,upper,seats:bar.seats.map(([v,p,g=0,...more])=>[at96(land,v,g),p,...more])}}
const four96=(v,more)=>({seats:[[v,3],[v,6],[v,4],[v,5]],play:[4,2],legs:[1,1],prize:'up',...more})
// Six clubs: the fifth with the eighth and the sixth with the seventh in one match, then the third and the fourth come in.
const six96=(v,more)=>({seats:[[v,5],[v,8],[v,6],[v,7],[v,3],[v,4]],play:[4,4,2],prize:'up',...more})
const serie96=[2,3,4,5,6,7,8,9,10].flatMap(p=>[0,1,2].map(g=>[3,p,g])).concat([[3,11,0]])
const own96=real96?[
 ...[2,3].map(v=>bar96('Polska',v,four96(v,{days:[[490],[502]]}))),
 bar96('Anglia',2,six96(2,{legs:[1,2,1],seed:1,neutral:1,days:[[446],[452,458],[468]]})),
 bar96('Anglia',3,four96(3,{legs:[2,1],neutral:1,days:[[448,454],[464]]})),
 bar96('Niemcy',2,{seats:[[1,16],[2,3]],play:[2],legs:[2],prize:'tie',days:[[484,490]]}),
 bar96('Niemcy',3,{seats:[[2,16],[3,3]],play:[2],legs:[2],prize:'tie',days:[[476,482]]}),
 bar96('Hiszpania',2,four96(2,{legs:[2,2],edge:[1,1],days:[[486,490],[496,502]]})),
 ...[0,1].map(g=>bar96('Hiszpania',3,{seats:[[3,2,g],[3,5,1-g],[3,3,1-g],[3,4,g]],play:[4,2],legs:[2,2],edge:[1,1],prize:'up',days:[[474,480],[488,494]],name:'Baraż '+(g+1)+' · Liga Hiszpańska 3'},g)),
 bar96('Włochy',2,six96(2,{legs:[1,2,2],order:[null,[1,2,0,3]],edge:[1,1,1],days:[[456],[462,468],[476,482]]})),
 bar96('Włochy',2,{seats:[[2,16],[2,17]],play:[2],legs:[2],edge:[1],prize:'down',days:[[458,466]],name:'Baraż o utrzymanie · Liga Włoska 2'}),
 // Italy, level 3: 28 clubs. One match in the groups (the club of the better place goes on after a draw), then two legs.
 // The fourth of the first group stands in for the winner of the cup of the third level, which the game does not have.
 bar96('Włochy',3,{seats:serie96,play:[18,12,10,8,4,2],legs:[1,1,2,2,2,2],edge:[1,1,1,1],seed:[0,4,10,8,4,0],prize:'up',name:'Baraż · Liga Włoska 3',
  order:[[12,27,15,24,18,21,10,25,13,22,16,19,11,26,14,23,17,20],[0,1,2,18,3,4,5,16,6,7,8,17],[0,1,2,3,4,5,9,10,11,12]],
  days:[[436],[440],[446,452],[458,464],[472,478],[488,496]]}),
 bar96('Francja',2,{seats:[[2,4],[2,5],[2,3],[1,16]],play:[2,2,2],legs:[1,1,2],prize:'tie',days:[[492],[496],[500,506]]}),
 // France, level 3: the third with the sixth and the fourth with the fifth in one match, a match of the winners, then two legs with the 16th of level 2.
 bar96('Francja',3,{seats:[[3,3],[3,6],[3,4],[3,5],[2,16]],play:[4,2,2],legs:[1,1,2],prize:'tie',days:[[480],[484],[490,496]]}),
 // Norway, level 2: a ladder of single matches (5 v 6, then the fourth, then the third), then two legs with the 14th of the top.
 bar96('Norwegia',2,{seats:[[2,5],[2,6],[2,4],[2,3],[1,14]],play:[2,2,2,2],legs:[1,1,1,2],prize:'tie',days:[[196],[200],[206],[214,220]]}),
 // Turkey, level 2: the first round is one match at the better club.
 bar96('Turcja',2,{seats:[[2,4],[2,7],[2,5],[2,6],[2,3]],play:[4,2,2],legs:[1,2,1],prize:'up',neutral:1}),
 // Ireland, level 2: semi-finals over two legs, the final and the match with the ninth of the top on neutral ground.
 bar96('Irlandia',2,{seats:[[2,2],[2,5],[2,3],[2,4],[1,9]],play:[4,2,2],legs:[2,1,1],prize:'tie',neutral:[1,2],days:[[134,138],[144],[154]]}),
 bar96('Holandia',2,{seats:[[2,3],[2,8],[2,4],[2,7],[2,5],[2,6],[1,16]],play:[6,4,2],legs:[2,2,2],prize:'tie',days:[[474,478],[484,488],[496,502]]}),
 // The play-offs for the last place in Europe. past: so many of the table have a ticket, and the cup winner has one; a seat
 // marked p is a place among the clubs without a ticket. The Netherlands: four clubs, single matches at the better one.
 bar96('Holandia',1,{name:'Baraż o puchary · Liga Holenderska 1',past:3,seats:[[1,1,0,'p'],[1,4,0,'p'],[1,2,0,'p'],[1,3,0,'p']],play:[4,2],legs:[1,1],prize:'euro',days:[[474],[480]]}),
 // Austria: the winner of the lower group at the fourth, the winner of that with the third over two legs.
 bar96('Austria',1,{name:'Baraż o puchary · Liga Austriacka 1',past:2,seats:[[1,2,0,'p'],[1,7],[1,1,0,'p']],play:[2,2],legs:[1,2],prize:'euro',days:[[474],[480,486]]}),
 // Denmark: one match, the fourth at home to the winner of the lower group.
 bar96('Dania',1,{name:'Baraż o puchary · Liga Duńska 1',past:3,seats:[[1,1,0,'p'],[1,7]],play:[2],legs:[1],prize:'euro',days:[[478]]})
]:[]
// v96: the super cups of the countries. days: when; four: the champion, the cup winner and both runners-up; home: at the champion's ground;
// year: a league of the calendar year, so the match opens the new year (Ireland, in February).
export const supers96=(real96?[['Polska',[2]],['Anglia',[4]],['Niemcy',[4],{home:1}],['Hiszpania',[292,296],{four:1}],['Włochy',[232]],['Francja',[4]],['Holandia',[2],{home:1}],
 ['Turcja',[252,256],{four:1}],['Portugalia',[2]],['Belgia',[2],{home:1}],['Rumunia',[2]],['Irlandia',[298],{home:1,year:1}],
 // v96, the Americas of 2027 (federations' calendars): Brazil one match in Brasília on 24 Jan; Chile four clubs in one town,
 // semi-finals 19-20 Jan and the final on 24 Jan; Colombia the two champions of the year over two legs, 20 and 27 Jan
 // (here the 21st: the game's league of Colombia opens on the 20th).
 ...(stage90>2?[['Brazylia',[276],{year:1}],['Chile',[268,277],{four:1,year:1}],['Kolumbia',[271,281],{year:1,legs:1,crowns:1,home:1}]]:[])]:[]).map(([land,days,more])=>({name:'Superpuchar · '+land,land:lands.indexOf(land),days,...more}))
// v96: the summer cup of the first leagues of the USA (with Canada) and of Mexico, by its schedule of 2027: 36 clubs,
// each plays three clubs of the other league (3-12 Aug in life, 9-12 Aug here: the season of the game opens on 8 Aug),
// two tables of 18 with 3/2/1/0 (a level match goes to penalties at once), the best four of each table cross
// (first of one against fourth of the other), single matches on 25 and 31 Aug, the third place and the final on 5 Sep.
// The first three go to the cup of the north, the winner a round later.
// v96: the first edition of a career is the one of 2027, whose eighteen U.S. clubs are known: the best nine of each
// conference of 2026 (the towns of Charlotte, Chicago, Cincinnati, Columbus, Dallas, Houston, the black-and-gold club of
// Los Angeles, Miami, Nashville, New England, Orlando, Philadelphia, Portland, Salt Lake, San Jose, Seattle, St. Louis,
// Vancouver). The league has no conferences from 2027-28 (five divisions, one table) and the way it will send its
// clubs after that is not published, so later editions take the best eighteen of that one table.
export const summerCup96=stage90>2&&real96?{name:'Letni Puchar Dwóch Lig',lands:['Meksyk','USA'],days:[1,3,5,27,37,46,47],first:[1479,1486,1482,1485,1478,1487,1476,1475,1473,1477,1488,1483,1491,1495,1484,1480,1481,1474]}:null
export const bars90=plan.flatMap(p=>p.bars).filter(b=>!own96.some(x=>x.name===b.name)).concat(own96)
//          euro - the winner gets a place in Europe. days: the dates, when they are not in June.
// The step of the play-offs or of a cup that is played now, and which of its matches. A cup with
// ties over two legs has legs95, in every other one a round is a step.
const legs95=t=>t.bar90?.legs||t.legs95
export function step90(t,round=t.round){
 const legs=legs95(t);let step=0
 // Stage 3: a cup that begins in groups has its ladder after them.
 if(t.pool96||t.summer96||t.state96)round=Math.max(0,round-t.phase)
 if(!legs)return {step:round,leg:0,legs:1}
 for(;step<legs.length-1&&round>=legs[step];step++)round-=legs[step]
 return {step,leg:round,legs:legs[step]}
}
// The round in which a step begins.
export const start90=(t,step)=>(t.pool96?t.phase:0)+(legs95(t)?.slice(0,step).reduce((a,b)=>a+b,0)??step)
// The seats of play-offs that belong to league d this season, as [event, place, danger].
export const seats90=(w,d)=>w.events.filter(e=>e.bar90&&e.bar90.prize!=='euro').flatMap(e=>e.bar90.seats.filter(([l,,kind])=>l===d&&!kind).map(([,place])=>[e,place,e.bar90.prize==='down'||e.bar90.prize==='tie'&&d===e.upper]))
export const upper90=d=>leagues.findIndex(l=>l[1]===leagues[d][1]&&l[2]===leagues[d][2]-1)
// v95: the leagues that play from spring to autumn.
export const year90=d=>!!rules90[d]?.year
// The league that has just been closed, while the next season of it is running already.
export const closed95=(w,d)=>w.events.find(e=>e.closed95===d)
// Every league with its last full season: what awards, places in Europe and the history count.
export const done95=w=>leagueEvents90(w).map((e,d)=>year90(d)&&closed95(w,d)||e)
export const top90=n=>leagues.findIndex(l=>l[1]===n&&l[2]===1)
// ---- Clubs -------------------------------------------------------------------
const home=new Map([...first.map(l=>l[3]),...plan.flatMap(p=>p.leagues.map(l=>l.ids))].flatMap((ids,d)=>ids.map(id=>[id,d])).concat(leagues.flatMap(([,,,ids],d)=>ids.map(id=>[id,d]))))
// The number of a club among the clubs of its country, in the order of the ids: 0, 1, 2.
const row90=new Map(plan.flatMap((p,n)=>{const old=p.leagues.flatMap(l=>l.ids).sort((a,b)=>a-b),now=leagues.filter(l=>l[1]===countries.length+n).flatMap(l=>l[3]).filter(id=>!old.includes(id)).sort((a,b)=>a-b);return old.concat(now).map((id,i)=>[id,i])}))
export const place90=id=>row90.get(id)
// The league a club began in, or undefined for a guest and for a country.
export const homeLeague90=id=>home.get(id)
const lists=[]
// All clubs with a league, in the order of the first season. A career begun with fewer
// leagues has fewer clubs until its next season.
// v96: a career begun before the line-ups of 2027 has the four clubs that left instead of the four that came.
// v96, the Americas: the same for the eleven clubs of 2027, told by a club that left (Spokane, 1530). A career can be
// old in Europe and new in the Americas: it met the Americas when they had the line-ups of 2027 (join90).
const gone96=[1180,1192,1193,1194],before96={},plain96=first.concat(plan.flatMap(p=>p.leagues.map(l=>[l.name,0,l.level,l.ids])))
const west96=/^Liga (Argentyńska|Amerykańska|Chilijska) 3/
export const clubsOf90=w=>{
 const n=w?.divisions?.length??leagues.length,list=lists[n]??=leagues.slice(0,n).flatMap(l=>l[3])
 if(stage90<=2||!w?.divisions)return list
 const east=w.divisions.some(ids=>ids.includes(gone96[0])),west=w.divisions.some(ids=>ids.includes(1530))
 return east||west?before96[n+(east?'e':'')+(west?'w':'')]??=leagues.slice(0,n).flatMap((l,d)=>(west96.test(l[0])?west:east)?plain96[d][3]:l[3]):list
}
export const isClub90=(id,w)=>{const d=home.get(id);return d!=null&&d<(w?.divisions?.length??leagues.length)}
export const leagueEvents90=w=>w.events.slice(0,w.divisions.length)
const reserves=new Set(plan.flatMap(p=>p.reserves)),apart=new Set(plan.flatMap(p=>p.apart||[]))
// The first team of a second team.
const parents=new Map([...reserves].map(id=>{
 const name=(teams[id]||teams90[id-firstClub90])[0].replace(/ (U\d+|II|III|B)$/,''),at=teams.findIndex(t=>t[0]===name)
 return [id,at>=0?at:firstClub90+teams90.findIndex(t=>t[0]===name)]
}))
export const parent90=id=>parents.get(id)
// A club from abroad that plays in the league, but not in the cup and not for a place in Europe.
export const apart90=id=>apart.has(id)
// Two groups of the third level follow the map: the number says where on it a club stands.
const axis=new Map(plan.flatMap(p=>p.axis||[]).concat([[1753,13],[1754,30],[1755,46],[1756,38]]))
export const axis90=id=>axis.get(id)
// The leagues of one level of a country.
export const level90=(n,level)=>leagues.flatMap((l,d)=>l[1]===n&&l[2]===level?[d]:[])
// A career that has every country of Europe: its 64 leagues, with or without the ones overseas.
const europe96=first.length+plan.slice(0,12).reduce((n,p)=>n+p.leagues.length,0)
export const wide90=w=>stage90>1&&w.divisions.length>=europe96
// Stage 3: a career that has every league of the game.
export const all96=w=>stage90>2&&w.divisions.length===leagues.length
// The continent of a country overseas: 'S' or 'N'. Europe has none.
export const zone96=n=>plan[n-countries.length]?.zone
// The countries of Europe, the only ones with a place in its ranking and its cups.
export const europe90=lands.flatMap((_,n)=>zone96(n)?[]:[n])
// The leagues a career has at every step of the game's history: 21, 27, 64, all.
export const steps96=[first.length,...[2,12,plan90.length].filter(n=>n<=plan.length).map(n=>first.length+plan.slice(0,n).reduce((a,p)=>a+p.leagues.length,0))]
// Old guests that begin in their league with another strength or other seats.
export const fixes90=stage90>1?fix90:{}
// v96: the seats that two sources give otherwise than the plan had (twenty grounds).
// The Americas: 23 grounds where two sources agree with each other and both differ by more than a tenth.
const seats96={1309:20360,1345:6000,1358:12000,1361:44500,1362:15000,1374:49592,1394:21500,1401:21500,1405:19000,1406:22000,1417:26530,1422:4000,
 1423:6000,1433:7000,1447:11000,1503:15304,1511:25000,1551:72000,1609:10000,1610:10000,1612:42000,1632:5500,1669:20298,971:17500,894:21000,919:4572,1024:3500,266:10000,282:15034,1055:6000,1071:4100,334:32900,172:26000,179:39211,183:32420,195:9000,203:9000,736:8500,741:4500,739:6500,1173:7000,1196:55634,790:77563}
export const newSeats90=stage90>1?real0?{...ground90,...seats96}:ground90:{}
// The two letters of a country after the sixth.
export const code90=n=>plan[n-countries.length]?.code
// A second team: it never goes up, plays no play-offs and no cup. The B sides of the
// first six countries keep the rules they have always had.
export const reserve90=id=>reserves.has(id)
// v95: the clubs of league d that may go up, in the order of the table. In some countries a
// second team can climb from the third level to the second, when its first team plays at the
// top. Austria and Portugal let three of them play there.
export const climbs90=d=>leagues[d][2]===3&&plan[leagues[d][1]-countries.length]?.climb||0
export function able95(w,d,table){
 const most=climbs90(d)
 if(!most)return table.filter(id=>!reserve90(id))
 const n=leagues[d][1],groups=level90(n,3).filter(i=>rules90[i].up),at=groups.indexOf(d),top=w.divisions[top90(n)]
 const room=most-w.divisions[upper90(d)].filter(reserve90).length
 let left=at<0?0:Math.floor((room+groups.length-1-at)/groups.length)
 return table.filter(id=>!reserve90(id)||left>0&&top.includes(parent90(id))&&left-->0)
}
// ---- Languages -----------------------------------------------------------------
// The language of a country, under the name of the country it comes from. England and
// Scotland share one, so a move between them needs no course and nobody feels a stranger.
const tongues90={Szkocja:'Anglia',Irlandia:'Anglia',Austria:'Niemcy',Argentyna:'Hiszpania',Meksyk:'Hiszpania',Kolumbia:'Hiszpania',Chile:'Hiszpania',Brazylia:'Portugalia',USA:'Anglia'}
export const tongue90=land=>tongues90[land]||land
// ---- Cups --------------------------------------------------------------------
// {name, land, dates, play, legs, late, final}: play is how many clubs play in every round,
// legs over how many matches, early the form a cup had in the first season,
// late {clubs, from} are the ones that come in later, final [city, country, seats, club]:
// the club is there when the stadium of the final is its own ground.
// main is the cup whose winner plays in Europe.
// Stage 3: the cups of a continent are cups as well: groups or a ladder, a year or a season. zone is the
// continent, tier 1 the main cup, 2 the second, 3 the match of their winners. need: the last country the
// career needs for it (not land: no country owns these cups). places: clubs of a country by its code, guests: of the other countries. cross: the
// cup whose thirds meet the seconds of these groups. finals: the towns of the final, one a year.
// v96: short: a level two-legged tie goes straight to penalties, only the final has extra time (both continents). away:
// in the north the goals away decide first (the rules of the cup of 2026).
const south96=[403,413,423,433,453,473],knock96=[13,23,53,63,123,133]
// v96: the qualifying of the south, two legs a round (2027): the main cup 2–11 Feb, 16–25 Feb, 2–11 Mar, the first stage of
// the second cup in the weeks of 3 and 10 March. qual: play, clubs in each round; two, the clubs of a country in round 2;
// guests, the seats of each guest country (straight to the groups, round 2, round 1); more, who has the seats of the holders
// while nobody holds a cup (2027: Brazil and Argentina); first, the clubs of a country in the first stage of the second cup,
// where a country plays only itself; from, the beaten of the last round of the main cup, who join its groups.
const qual96=[303,313,323,333,343,353]
const conts96=stage90>2&&plan.some(p=>p.zone)?[
 {name:'Wielki Puchar Południa · Ameryka Południowa',zone:'S',tier:1,year:1,pool:{groups:8,size:4,rounds:6,take:2},play:[16,8,4,2],legs:[2,2,2,1],short:1,
  qual:{play:[6,16,8],two:{BR:2,AR:1,CO:2,CL:2},guests:[2,1,1],more:['BR','AR']},
  dates:[...qual96,...south96,...knock96,193],places:{BR:5,AR:5,CO:2,CL:2},guests:12,
  finals:[['Montevideo','Urugwaj',60235],['Rio de Janeiro','Brazylia',78838],['Lima','Peru',80093],['Buenos Aires','Argentyna',85018],['Guayaquil','Ekwador',59283],['Santiago','Chile',48665]]},
 {name:'Puchar Dwóch Oceanów · Ameryka Południowa',zone:'S',tier:2,year:1,pool:{groups:8,size:4,rounds:6,take:1},play:[16,16,8,4,2],legs:[2,2,2,2,1],short:1,
  qual:{play:[32],first:{CO:4,CL:4},guests:4,from:4},
  dates:[343,353,...south96,3,7,...knock96,183],places:{BR:6,AR:6},guests:0,cross:'Wielki Puchar Południa · Ameryka Południowa',
  finals:[['Barranquilla','Kolumbia',46788],['Santa Cruz de la Sierra','Boliwia',38000],['Asunción','Paragwaj',42354],['Córdoba','Argentyna',57000],['Brasília','Brazylia',72788],['Quito','Ekwador',41575]]},
 {name:'Superpuchar Południa · Ameryka Południowa',zone:'S',tier:3,year:1,play:[2],legs:[2],dates:[323,333],home:1},
 {name:'Wielki Puchar Północy · Ameryka Północna',zone:'N',tier:1,play:[22,16,8,4,2],legs:[2,2,2,2,1],short:1,away:1,dates:[293,303,353,363,393,403,433,443,493],
  places:{MX:6,US:6},canada:3,centre:6,isles:3,summer:3,guests:11,byes:5,home:1}
].map(c=>({...c,need:plan.findLastIndex(p=>p.zone===c.zone)+countries.length,final:c.finals?.[0]})):[]
// v96: the cups of Europe by their real calendar and form. last: the day of the final. Sweden: one round, eight groups of
// four, and the final at the ground of a finalist. Romania: three rounds, four groups of six with three matches each.
const last96=(c,day)=>({dates:[...c.dates.slice(0,-1),day]})
const euro96=real96?{'Puchar kraju · Szkocja':c=>({...last96(c,473),neutral:4}),'Puchar kraju · Turcja':c=>last96(c,487),'Puchar kraju · Portugalia':c=>last96(c,489),
 'Puchar kraju · USA':()=>({fit96:1}), 'Puchar kraju · Dania':c=>last96(c,447),'Puchar kraju · Norwegia':c=>last96(c,487),
 'Puchar kraju · Szwecja':()=>({dates:[25,325,335,345,355,365,465],play:[8,4,2],pre:{play:[62],split:1},pool:{groups:8,size:4,rounds:3,take:1},home:1}),
 'Puchar kraju · Rumunia':()=>({dates:[15,35,55,135,205,285,345,425,457],play:[8,4,2],late:null,pre:{play:[40,32,16],direct:16},pool:{groups:4,size:6,rounds:3,take:2}})}:{}
// The finals of the first six countries, and the cups whose semi-finals are played at the ground of the final.
// The weeks of the three cups of Europe in 2026/27: the league phase, then four rounds over two legs and the final.
const ko96=[322,332,352,362,402,412,432,446]
export const europe96d=[[52,112,122,152,182,212,272,282,...ko96,500],[62,112,122,152,182,212,272,282,...ko96,482],[112,122,152,182,212,222,...ko96,494]]
export const finals96=real96?{Polska:442,Anglia:474,Niemcy:487,Hiszpania:426,Włochy:469,Francja:462}:{}
// v96: Chile's super cup of 2027 plays both semi-finals and the final in one town the federation picks (Coquimbo,
// 19, 20 and 24 January), so its semi-finals have no home side either.
export const semis96=real96?['Puchar kraju · Anglia','Superpuchar · Chile']:[]
// v96: Canada's own cup, in its form of 2026 (that of 2027 is not out yet): the three Canadian clubs of the league of the
// USA, the eight of Canada's own league and four regional champions. The holder waits: seven single matches in May,
// the quarter-finals in July and the semi-finals in September over two legs, one final in October at a finalist's ground.
// Its winner goes to the big cup of the north.
const usa96=plan.findIndex(p=>p.code==='US')
const canada96=stage90>2&&real96&&usa96>=0?[{name:'Puchar Kanady',land:countries.length+usa96,need:countries.length+usa96,canada96:1,dates:[416,16,26,56,66,126],play:[14,8,4,2],legs:[1,2,2,1],late:{clubs:1,from:1},year:1,home:1,final:['Toronto','Kanada',45000]}]:[]
// v96: the state championships as cups of the calendar year of Brazil (world.mjs, state96).
const brazil96=plan.findIndex(p=>p.code==='BR')
const states96=stateRows96.length&&brazil96>=0?stateOf96.map(s=>({name:'Mistrzostwa stanowe · '+s.state,land:countries.length+brazil96,year:1,fixed:1,state96:s,dates:s.days,play:s.play,legs:s.legs,home:1})):[]
export const cups90=plan.flatMap((p,i)=>p.cups.map(c=>({...c,name:c.name+' · '+p.name,land:countries.length+i,main:c===p.cups[0]}))).map(c=>euro96[c.name]?{...c,...euro96[c.name](c)}:c).concat(states96,conts96,canada96)
// The countries of a continent that have leagues, by their code.
// v96: the seats of a country in a cup of its continent, with those of the qualifying.
export const seatsIn96=(cup,code)=>(cup.places?.[code]||0)+(cup.qual?.two?.[code]||0)+(cup.qual?.first?.[code]||0)
export const codes96=zone=>Object.fromEntries(plan.flatMap((p,i)=>p.zone===zone?[[p.code,countries.length+i]]:[]))
// ---- Europe ------------------------------------------------------------------
// Places in the three European cups of the countries after the sixth. They are the ones
// their clubs had as guests, so the first season is the same with leagues and without.
export const places90=n=>plan[n-countries.length]?.europe
// Two of them were a little higher before the other ten countries came.
export const coeff90=n=>stage90>1?plan[n-countries.length].coeff:[12,8][n-countries.length]
// How the wages of a country compare with the first six, and the word on the board of an academy.
export const pay90=n=>plan[n-countries.length]?.pay??1
export const board90=n=>plan[n-countries.length]?.board
// How strong a league is for the Golden Boot and for the scouts: 1 the strongest, 5 the weakest.
const ranks=[2,1,1,1,1,1]
export const rank90=n=>ranks[n]??plan[n-countries.length]?.goal??3
// ---- Money and rivals --------------------------------------------------------
export const money90=plan.map(p=>p.money)
export const derbies90=plan.flatMap(p=>p.derbies)
// ---- Players -----------------------------------------------------------------
// Room for two thousand clubs, so later countries move nobody.
export const player90=2000001
export const generation90=22000
// Who stands on place j of a club in this season. The first man retires at 36.
export const person90=(id,j,season)=>{
 const index=(id-firstClub90)*11+j
 return player90+index+generation90*Math.floor((index*13%20+season-1)/20)
}
// ---- Rounds ------------------------------------------------------------------
const longest=split=>Math.max(...split.parts.map(p=>p[1]??0))
// Two groups that meet change their size, so the first part counts by the rule.
const all90=(rule,size)=>rule?.split?rule.split.after+longest(rule.split):rule?.rounds??2*(size+size%2-1)
export const rounds90=t=>all90(t.rule90,t.ids.length)
// The same before a season is drawn, for league d with so many clubs.
export const yearRounds90=(d,size)=>all90(rules90[d],size)
// The matches of round k. After a split a round may have fewer of them.
export function slice90(t,k){
 const n=Math.floor(t.ids.length/2),list=t.count90
 if(!list)return t.games.slice(k*n,k*n+n)
 const from=list.slice(0,k).reduce((a,b)=>a+b,0)
 return t.games.slice(from,from+(list[k]||0))
}
// The club of an odd list that rests in round k: the one the rounds of world.mjs (pairs) leave alone.
function rests96(ids,k){
 const a=[...ids,-1],half=a.length-1
 for(let i=0;i<k%half;i++)a.splice(1,0,a.pop())
 return a[half-a.indexOf(-1)]
}
// How many matches a club still has in its league.
export function left90(t,id){
 const {split}=t.rule90||{},all=rounds90(t)
 if(t.late90)return t.late90.slice(Math.max(0,t.round-split.after)).filter(list=>list.some(p=>p.includes(id))).length+Math.max(0,split.after-t.round)
 // Stage 3: zones that never meet, each of them with a club at rest when it is odd.
 const zone=!t.rule90?.mix&&t.zones96?.find(ids=>ids.includes(id))
 if(zone){
  const m=zone.length,until=split?.after??all
  if(m%2===0)return Math.max(0,until-t.round)+(split?all-until:0)
  let left=0
  for(let k=t.round;k<until;k++)left+=rests96(zone,k)!==id
  return left+(split?Math.round((all-until)*(m-1)/m):0)
 }
 const n=t.ids.length,free=n%2?n-1-t.ids.indexOf(id):-1
 let left=0
 for(let k=t.round;k<all;k++)left+=k%n!==free
 return left
}
// The parts of a table that stand side by side: each counts its places from one. The first of
// them is the part above, if there is one.
export const own95=(t,at)=>t.parts90?t.rule90.split.groups?at<t.rule90.split.groups.length:!!t.rule90.split.zip&&at>0||!!t.rule90.split.merge:!!t.zones96
// The next round in which a club of a cup or of play-offs is on the pitch. The clubs of
// round k stand first in t.alive, the ones that rest or join later stand behind them.
export function enter90(t,id){
 const play=t.play90||t.bar90?.play
 let at=t.alive.indexOf(id),{step}=step90(t)
 if(!play||at<play[step]||(t.pool96||t.summer96||t.state96)&&t.round<t.phase)return t.round
 for(;at>=play[step];step++)at-=play[step]/2
 return start90(t,step)
}
// The version of the world inside a save: 2 up to package 90, 4 with these countries and the
// texts of save90.mjs, 5 with all the countries of Europe, 6 with the Americas. (3 had the countries in plain text and never left the workshop.)
// A save with a higher number comes from a newer game and stays closed.
export const world90=6
export const version90=p=>p?.world?.version||0
export const newer90=p=>version90(p)>world90

// v96: the fixtures of the first phase of a state championship, from its form and the order of its clubs (the save
// keeps none of them). pots: São Paulo, three rivals of the own pot and five of the others; three: Goiás, the eight of
// the other two groups; cross: each club the six of the other group; one: everybody once.
const fix96=s=>s.split(' ').map(r=>r.match(/../g).map(p=>[parseInt(p[0],16),parseInt(p[1],16)]))
const state16=fix96('0123456789abcdef 20136457a89becdf 30127456b89afcde 045126738cd9aefb 901ab2384de56fc7 0ef1c23d4ab58679 60172453e89facdb 0b81923a4fc5d67e')
const state12=fix96('041528396a7b 50419283b6a7 06172a3b8495 7061b2a34958 08192637a4b5 908172634b5a 0a1b24358697 b0a152436978')
// Everybody once: the circle; then the home side goes to whoever has been at home less, or was away last time.
const once96=n=>{const range=n=>[...Array(n).keys()]
 
  const home=range(n).map(()=>0),last=range(n).map(()=>0)
  return range(n-1).map(r=>{const a=[0,...range(n-1).map(i=>1+(i+r)%(n-1))];return range(n/2).map(i=>{const x=a[i],y=a[n-1-i],flip=home[x]>home[y]||home[x]===home[y]&&last[x]>0,[h,v]=flip?[y,x]:[x,y];home[h]++;last[h]=1;last[v]=-1;return [h,v]})})
}
const drawn96=new Map()
export function stateDraw96(form,ids){
 const key=form+ids.length
 if(!drawn96.has(key)){const range=n=>[...Array(n).keys()];drawn96.set(key,form==='pots'?state16:form==='three'?state12:form==='cross'?range(6).map(r=>range(6).map(i=>(i+r)%2?[6+(i+r)%6,i]:[i,6+(i+r)%6])):once96(ids.length))}
 return drawn96.get(key).map(r=>r.map(([a,b])=>[ids[a],ids[b]]))
}
