// Writes clubs90.mjs from the approved plan of the new leagues.
//   node clubs90-build.mjs <folder of the plan with kraje/ and puchary.json>
// The order below never changes and later countries are only added at its end: a club
// gets its number from its place, so nothing may ever move. Countries come as listed,
// their clubs level by level in the order of the plan. A club that was already in the
// game as a foreign guest keeps its old number and takes none here.
import {readFileSync,writeFileSync} from 'node:fs'
import {teams,countries,leagues} from './season26.mjs'
import {base31} from './ratings31.mjs'
import {seats42} from './venues.mjs'
const plan=process.argv[2],json=f=>JSON.parse(readFileSync(plan+'/'+f,'utf8')),cups=json('puchary.json')
// What the plan says in words only, or leaves to us.
//  coeff: strength of the country in Europe, on the scale of world.coeff (England 19, Poland 7)
//  money: how rich the clubs are, how keen to buy, how firm to sell, share of the lower levels,
//         record fee of every level in millions of euros, smallest record of a club of every level
//  board: the word on the board of an academy, pay: how wages compare with the first six countries
//  rules: up and down of every level, rounds before a split, the parts [clubs, rounds] of a split.
//         zip: the lower parts take every second place. halve: points are halved. merge: the best of
//         both groups play on together, zero: from nothing.
//  bars:  the play-offs. A seat is [level, group, place], in the order in which clubs come in.
//         play: how many clubs play in every step, legs: over how many matches.
//         prize: tie - the winner plays above and the loser below, up - the winner takes a free
//         place, down - the loser goes down, euro - the winner plays in Europe.
//         days: when they are played, if not in June. turn: the clubs from above change places every second year.
//  weeks: matches before the winter, the last day of autumn, the first of spring, days in midweek.
//  year:  the league plays from spring to autumn: its season ends before the winter window.
//  climb: second teams may go up to the second level, at most so many of them (99: no limit).
//         In Portugal the league cup has 33 seats for the first teams, so three second teams fit in.
//  legs:  matches of every round of the cup, where a round has two of them; dates has a day for each.
//  early: the form of the second cup in the season 2026/27, before its reform.
//  axis:  towns in the order in which the third level is cut into two groups.
//  dates: the days of a cup. Not on a day of a league, of Europe or of the national teams.
// The names of the footballers are in names90.mjs.
// Nine of the old guests: the game has had another number so far. p and s are the new ones.
const changes={'Salzburg Festspiel':{p:75},'Linz Donauhafen':{p:74},'Graz Uhrturm':{p:72},'Lugano Riva':{p:74},'Craiova Olteni':{p:74},
 'Bodø Nordlys':{more:1},'Stavanger Fjord':{more:1},'Bergen Brygge':{more:1},'Lillestrøm Sag':{more:1},'Mjällby Fyr':{s:6000},'Saint-Gilles Tram':{s:9400}}
const cities={Berno:'Bern'}
const tie=(above,below,more)=>({seats:[above,below],play:[2],legs:[2],prize:'tie',...more})
const sixes={rounds:22,split:{after:22,parts:[[6,10],[6,10]]}}
const winter=[[196,200],[206,210],[218,224]],north={year:1,autumn:15,to:190,from:360,extra:[145,405,425,445,455]},danish={autumn:17,to:205,from:320,extra:[45,145]},alpine={autumn:16,to:220,from:280,skip:[440]},jan={from:260},irish={year:1,autumn:14,to:130,from:310,extra:[35,55,115,125,325,345,365,395,425,445]}
// Stage 3: a league by calendar year with everybody twice, and the days of the cups there.
// Stage 3: the eight of a table in the order of the ladder, the days of play-offs over two legs, and Mexico's.
const eight=[1,8,4,5,2,7,3,6],four=[1,3,5,7,2,4,6,8],autumn8=[[186,190],[196,200],[208,214]],spring8=[[456,460],[466,472],[480,486]]
const liguilla=v=>({seats:eight.map(p=>[v,0,p]),play:[8,4,2],legs:[2,2,2],edge:[1,1,0],seed:1,prize:'title'})
// Stage 3 audit (B8): the leagues of the calendar year play in June and July as the real ones do.
const tens=(a,b)=>Array.from({length:(b-a)/10+1},(_,i)=>a+10*i)
const south={year:1,autumn:17,to:200,from:290,until:570,extra:[25,45,125,145]},cup7=[26,66,136,216,276,346,436],cup6=cup7.slice(1)
const own=[
 {code:'NL',coeff:11,money:{rich:.3,keen:.92,firm:.95,share:[1,.4,.15],book:[31,2.5,.1],least:[.8,.1,.01]},
  rules:{1:{down:2},2:{up:2,down:2},3:{up:2}},
  bars:[{seats:[[2,0,3],[2,0,6],[2,0,4],[2,0,5],[1,0,16]],play:[4,2,2],legs:[2,2,2],prize:'tie'}],
  dates:[[136,216,266,296,346,416]]},
 {code:'SC',coeff:6,money:{rich:.28,keen:.85,firm:.85,share:[1,.4,.15],book:[13,1,.1],least:[.3,.05,.01]},
  // 2: the third meets the fourth, the winner the second, then the club from above.
  // 3: the club from above plays from the first round, against the fourth.
  rules:{1:{down:1,rounds:33,split:{after:33,parts:[[6,5],[6,5]]}},2:{up:1,down:1,rounds:36},3:{up:1,rounds:36}},
  bars:[{seats:[[2,0,9],[3,0,4],[3,0,2],[3,0,3]],play:[4,2],legs:[2,2],prize:'tie'},{seats:[[2,0,3],[2,0,4],[2,0,2],[1,0,11]],play:[2,2,2],legs:[2,2,2],prize:'tie'}],
  dates:[[46,186,266,346,416,464],[16,36,56,126,156,216]]},
 {code:'TR',coeff:9,board:'AKADEMİ',money:{rich:.7,keen:1.05,firm:.8,share:[1,.4,.15],book:[75,4,.4],least:[1.2,.15,.02]},
  rules:{1:{down:3,weeks:jan},2:{up:2,down:4,weeks:{...jan,autumn:18}},3:{up:1,weeks:jan}},
  bars:[...[0,1].map(g=>({seats:[[3,g,2],[3,g,5],[3,g,3],[3,g,4]],play:[4,2],legs:[2,1],neutral:1,prize:'up'})),
   {seats:[[2,0,4],[2,0,7],[2,0,5],[2,0,6],[2,0,3]],play:[4,2,2],legs:[2,2,1],neutral:1,prize:'up'}],
  dates:[[15,45,135,195,285,365,425,465]],legs:[1,1,1,1,1,2,1]},
 {code:'PT',coeff:12,pay:.7,board:'ACADEMIA',money:{rich:.22,keen:.9,firm:1.02,share:[1,.4,.15],book:[32,1.5,.1],least:[.5,.08,.01]},
  climb:3,rules:{1:{down:2},2:{up:2,down:2},3:{up:[2,0],rounds:18,split:{after:18,merge:4,zero:1,bonus:1,parts:[[8,14],[6,10]]},weeks:{autumn:18,from:300}}},
  bars:[tie([2,0,16],[3,0,3]),tie([1,0,16],[2,0,3])],
  dates:[[25,145,225,305,405,465],[15,45,55,135,205,265,285]],early:{dates:[135,245,255],play:[8,4,2],best:[[1,6],[2,2]]},
  axis:'Viana,Chaves,Braga,Barcelos,Fafe,Guimarães,Famalicão,Póvoa,Vizela,Moreira,Vila das Aves,Felgueiras,Vila do Conde,Trofa,Paços,Amarante,Penafiel,Paredes,Leça,Matosinhos,Marco,Porto,Lourosa,São João,Feira,Arouca,Azeméis,Viseu,Tondela,Covilhã,Coimbra,Cernache,Leiria,Caldas,Santarém,Torres,Mafra,Alverca,Amadora,Lisboa,Estoril,Évora,Loulé,Portimão,Faro,Ponta,Funchal'},
 {code:'BE',coeff:10,board:'ACADEMY',money:{rich:.24,keen:.92,firm:.95,share:[1,.4,.12],book:[17,1.2,.05],least:[.5,.08,.01]},
  climb:99,rules:{1:{down:2,weeks:jan},2:{up:1,down:2,rounds:30,weeks:jan},3:{up:1,weeks:jan}},
  bars:[{seats:[[2,0,2],[2,0,5],[2,0,3],[2,0,4]],play:[4,2],legs:[2,2],prize:'up'}],
  dates:[[45,145,205,265,305,345,465]],legs:[1,1,1,1,2,1],
  axis:'Roeselare,Izegem,Harelbeke,Kortrijk,Waregem,Knokke,Brugge,Zelzate,Gent,Merelbeke,Lokeren,Beveren,Antwerpen,Hoogstraten,Houtvenne,Westerlo,Heist,Lier,Mechelen,Dessel,Lommel,Tessenderlo,Genk,Hasselt,Bilzen,Maasmechelen,Sint-Truiden,Tienen,Leuven,Denderleeuw,Bruxelles,Molenbeek,Saint-Gilles,Tubize,Eupen,Liège,Seraing,Meux,Charleroi,La Louvière,Boussu,Mons,Flénu,Onhaye,Rochefort,Habay,Virton'},
 {code:'AT',coeff:6,board:'AKADEMIE',money:{rich:.42,keen:.88,firm:.92,share:[1,.3,.08],book:[15,.6,.03],least:[.3,.05,.005]},
  climb:3,rules:{1:{down:1,...sixes,weeks:alpine},2:{up:1,down:2,weeks:alpine},3:{up:1,weeks:alpine}},bars:[],
  dates:[[25,55,135,285,405,438]],
  axis:'Floridsdorf,Wien,Favoriten,Marchfeld,Leobendorf,Mödling,Traiskirchen,Parndorf,Mattersburg,Gloggnitz,Oberwart,Krems,Horn,St. Pölten,Hartberg,Lafnitz,Gleisdorf,Graz,Kapfenberg,Voitsberg,Deutschlandsberg,Wolfsberg,Klagenfurt,Amstetten,Steyr,Linz,Bad Leonfelden,Wels,Bad Schallerbach,Gurten,Ried,Seekirchen,Salzburg,Hallein,Saalfelden,Velden,Kitzbühel,Kufstein,Zillertal,Schwaz,Wattens,Innsbruck,Imst,Dornbirn,Hohenems,Lustenau,Altach,Wolfurt,Bregenz'},
 {code:'CH',coeff:6,board:'ACADEMY',money:{rich:.27,keen:.85,firm:.88,share:[1,.35,.1],book:[10.2,.5,.03],least:[.3,.05,.005]},
  rules:{1:{down:1,rounds:33,split:{after:33,parts:[[6,5],[6,5]]},weeks:{autumn:18,from:270}},2:{up:1,down:1,rounds:36,weeks:{autumn:18,from:290}},3:{up:1,weeks:{autumn:18,from:310}}},
  bars:[tie([1,0,11],[2,0,2])],
  dates:[[25,55,145,305,405,465]]},
 {code:'DK',coeff:7,board:'AKADEMI',money:{rich:.2,keen:.88,firm:.92,share:[1,.35,.1],book:[7.3,.5,.03],least:[.25,.05,.005]},
  rules:{1:{down:2,...sixes,weeks:danish},2:{up:2,down:2,...sixes,weeks:danish},3:{up:2,...sixes,weeks:danish}},bars:[],
  dates:[[25,55,135,195,215,365,405,445]],legs:[1,1,1,2,2,1]},
 {code:'SE',coeff:6,board:'AKADEMI',money:{rich:.14,keen:.82,firm:.8,share:[1,.4,.12],book:[3.4,.4,.02],least:[.15,.03,.005]},
  rules:{1:{down:2,weeks:north},2:{up:2,down:2,weeks:north},3:{up:1,weeks:north}},
  bars:[tie([2,0,13],[3,0,2],{turn:1}),tie([2,0,14],[3,1,2],{turn:1}),{seats:[[2,0,3],[2,0,4],[1,0,14]],play:[2,2],legs:[2,2],prize:'tie'}].map(b=>({...b,days:winter})),
  dates:[[25,45,135,345,355,465]],
  axis:'Piteå,Umeå,Östersund,Sundsvall,Gävle,Sandviken,Borlänge,Uppsala,Enköping,Märsta,Västerås,Järfälla,Sollentuna,Stocksund,Bromma,Solna,Stockholm,Karlstad,Eskilstuna,Örebro,Degerfors,Södertälje,Norrköping,Skövde,Uddevalla,Trollhättan,Ljungskile,Åtvidaberg,Jönköping,Borås,Göteborg,Värnamo,Varberg,Tvååker,Falkenberg,Växjö,Halmstad,Kalmar,Laholm,Ängelholm,Hässleholm,Helsingborg,Kristianstad,Mjällby,Landskrona,Lund,Malmö,Trelleborg'},
 {code:'NO',coeff:7,board:'AKADEMI',money:{rich:.08,keen:.84,firm:.85,share:[1,.4,.12],book:[4.7,.3,.02],least:[.1,.02,.005]},
  rules:{1:{down:2,weeks:north},2:{up:2,down:2,weeks:north},3:{up:1,weeks:{...north,autumn:13,extra:[405,445]}}},
  bars:[{seats:[[3,0,2],[3,1,2],[2,0,14]],play:[2,2],legs:[2,2],prize:'tie',name:'Baraż · Liga Norweska 3'},
   {seats:[[2,0,3],[2,0,6],[2,0,4],[2,0,5],[1,0,14]],play:[4,2,2],legs:[2,2,2],prize:'tie'}].map(b=>({...b,days:winter})),
  dates:[[25,45,135,345,355,465]],
  axis:'Grimstad,Arendal,Kristiansand,Egersund,Bryne,Sandnes,Stavanger,Haugesund,Straume,Bergen,Osøyro,Sogndal,Ulsteinvik,Brattvåg,Ålesund,Molde,Kristiansund,Porsgrunn,Skien,Notodden,Sandefjord,Tønsberg,Halden,Fredrikstad,Sarpsborg,Mjøndalen,Drammen,Moss,Hønefoss,Ski ,Bærum,Oslo,Lørenskog,Strømmen,Lillestrøm,Jessheim,Eidsvoll,Kongsvinger,Hamar,Raufoss,Trondheim,Ranheim,Stjørdal,Levanger,Mo i Rana,Bodø,Tromsø'},
 {code:'RO',coeff:5,board:'ACADEMIE',money:{rich:.15,keen:.78,firm:.68,share:[1,.3,.08],book:[2.5,.3,.02],least:[.1,.02,.005]},
  rules:{1:{down:2,rounds:30,split:{after:30,parts:[[6,10],[10,9]],halve:1},weeks:{autumn:20,extra:[45,145],from:270}},
   2:{up:2,down:4,rounds:21,split:{after:21,parts:[[6,10],[8,7],[8,7]],zip:1},weeks:{autumn:18,from:340}},3:{up:2,weeks:{from:300}}},
  bars:[{seats:[[3,0,3],[3,1,3]],play:[2],legs:[2],prize:'up',name:'Baraż · Liga Rumuńska 3'},
   tie([1,0,14],[2,0,3]),tie([1,0,13],[2,0,4],{name:'Baraż 2 · Liga Rumuńska 2'}),{seats:[[2,0,17],[2,0,18]],play:[2],legs:[2],prize:'down',name:'Baraż o utrzymanie · Liga Rumuńska 2'},
   // The two best clubs of the lower part, then the third of the league: the last place in Europe.
   {seats:[[1,0,7],[1,0,8],[1,0,3]],play:[2,2],legs:[1,1],prize:'euro',name:'Baraż o puchary · Liga Rumuńska 1'}],
  dates:[[15,55,135,205,345,425,455]],
  axis:'Suceava,Botoșani,Iași,Piatra,Vaslui,Bacău,Onești,Adjud,Galați,Constanța,Cernavodă,Călărași,Slobozia,Buzău,București,Voluntari,Afumați,Ștefănești,Popești,Chiajna,Mogoșoaia,Clinceni,Giurgiu,Alexandria,Ploiești,Breaza,Moreni,Târgoviște,Pitești,Slatina,Craiova,Râmnicu,Târgu Jiu,Severin,Zărnești,Brașov,Covasna,Harghita,Gheorgheni,Sibiu,Șelimbăr,Mediaș,Blaj,Alba,Târgu Mureș,Petroșani,Hunedoara,Reșița,Timișoara,Dumbrăvița,Arad,Pecica,Cluj,Dej,Bistrița,Zalău,Baia,Satu,Oradea,Beiuș'},
 {code:'IE',coeff:2,pay:.8,board:'ACADEMY',money:{rich:.06,keen:.7,firm:.6,share:[1,.4,.15],book:[.1,.03,.01],least:[.03,.01,.005]},
  rules:{1:{down:1,rounds:36,weeks:irish},2:{up:1,down:0,rounds:36,weeks:irish},3:{up:0,rounds:30,weeks:{...irish,autumn:12}}},
  // The last match is played in Dublin, or in Cork when a club from Dublin is in it.
  bars:[tie([2,0,10],[3,0,1]),{seats:[[2,0,2],[2,0,5],[2,0,3],[2,0,4],[1,0,9]],play:[4,2,2],legs:[2,2,1],neutral:1,prize:'tie',arena:[['Dublin','Irlandia',9400],{when:'^(Dublin|Inchicore)',at:['Cork','Irlandia',7485]}]}].map(b=>({...b,days:[[134,138],[144,148],[154]]})),
  dates:[[5,25,45,68,106,157]]},
 // ---- Stage 3: both Americas. free: the rounds are ours, not the plan's (real formats come in
 // phases B and C). one: the groups of that level are one league with zones. zone: the continent.
 // closed leagues have up 0 and down 0. Cups here still follow the plan: one match a round.
 {code:'BR',zone:'S',free:1,coeff:10,board:'ACADEMIA',money:{rich:.35,keen:.9,firm:.9,share:[1,.4,.15],book:[35,3,.3],least:[1,.1,.01]},
  rules:{1:{down:4,weeks:south},2:{up:2,down:4,weeks:{year:1,autumn:18,to:190,from:370,until:570,extra:[25,45,55,125,145]}},
   // Once against everybody, then the best eight in two groups of four (1, 4, 5, 8 and 2, 3, 6, 7) from nothing:
   // two of each go up, and the winners of the groups play for the title.
   3:{up:4,rounds:23,split:{after:23,groups:[[0,3,4,7],[1,2,5,6]],parts:[[4,6],[4,6],[16,0]],zero:1},weeks:{year:1,autumn:12,to:130,from:390,until:570,extra:[25,45]}}},
  bars:[{seats:[[3,0,1],[3,0,2]],play:[2],legs:[2],prize:'title',days:[[138,146]],name:'Finał · Liga Brazylijska 3'},{seats:[[2,0,3],[2,0,6]],play:[2],legs:[2],edge:[1],prize:'up',days:[[206,210]]},{seats:[[2,0,4],[2,0,5]],play:[2],legs:[2],edge:[1],prize:'up',days:[[206,210]],name:'Baraż 2 · Liga Brazylijska 2'}],
  // The cup of the calendar year: the lower clubs play down to twelve, the first level comes in at the round of 32,
  // two legs from there to the semi-finals, and one final in the capital in December.
  cup:[{play:[40,24,32,16,8,4,2],legs:[1,1,2,2,2,2,1],late:{clubs:20,from:2},year:1}],
  dates:[[296,336,426,446,16,36,66,116,136,186,202]]},
 {code:'AR',zone:'S',free:1,coeff:9,board:'ACADEMIA',money:{rich:.15,keen:.8,firm:.8,share:[1,.4,.15],book:[22,2,.2],least:[.5,.05,.01]},
  rules:{1:{down:2,avg:1,rounds:30,halves:15,derby:{first:7,extra:22},weeks:{year:1,autumn:12,to:180,from:275,until:570,skip:tens(460,540)}},2:{up:0,down:2,weeks:{year:1,autumn:10,to:110,from:300,until:570,extra:[25,45]}},
   3:{up:1,weeks:{year:1,autumn:16,to:190,from:290,until:570,extra:[25,45]}}},
  // Two tournaments: eight of each zone, crossed, one match at the better side, the final on neutral ground.
  bars:[...[['Apertura',[[462],[470],[482],[494]],['Córdoba',57000],['La Plata',53000]],['Clausura',[[186],[192],[200],[210]],['La Plata',53000],['Córdoba',57000]]].map(([name,days,[city,seats],[other,fewer]],half)=>
    ({seats:[1,16,8,9,4,13,5,12,2,15,7,10,3,14,6,11].map(p=>[1,0,p]),play:[16,8,4,2],legs:[1,1,1,1],neutral:1,prize:'title',half,days,name:name+' · Liga Argentyńska 1',
     arena:[[city,'Argentyna',seats],{when:'^'+city,at:[other,'Argentyna',fewer]}]})),
   // The winners of the zones play for the first place above. The loser joins the seven winners of the first round.
   {seats:[[2,0,1],[2,1,1]],play:[2],legs:[1],neutral:1,prize:'up',name:'Finał o awans · Liga Argentyńska 2',days:[[116]]},
   {seats:[...[[2,8],[3,7],[4,6]].flatMap(([a,b])=>[[2,0,a],[2,1,b],[2,1,a],[2,0,b]]),[2,0,5],[2,1,5],[2,0,0,'l','Finał o awans · Liga Argentyńska 2']],play:[14,8,4,2],legs:[1,2,2,2],edge:[1,0,0,0],seed:1,prize:'up',name:'Baraż · Liga Argentyńska 2',days:[[124],[132,138],[144,150],[178,184]]},
   ...[0,1].map(g=>({seats:[[2,9],[5,6],[3,8],[4,7]].flatMap(([a,b])=>[[3,g,a],[3,g,b]]),play:[8,4,2],legs:[1,1,1],prize:'up',days:winter}))],
  // One match a round from January to December. v96: 64 clubs as in 2027: 30 of the first level, 15 of the second
  // (eight of one zone, seven of the other), 5 of the metropolitan third level and 4 more for its fourth level, which the
  // game has not (the next of the same group), 10 of the provincial third level.
  cup:[{clubs:64,pick:[30,8,7,9,10],play:[64,32,16,8,4,2],late:null,fixed:1,neutral:64,year:1,
   grounds:[['San Nicolás',25000],['Santa Fe',40000],['San Luis',15000],['Salta',20408],['Mendoza',42500],['San Juan',25286],['Resistencia',25000],['La Rioja',15000],['Catamarca',30000],['Rosario',42000]]}],
  dates:[[276,346,426,36,136,216]]},
 {code:'US',zone:'N',free:1,one:[2],coeff:6,board:'ACADEMY',money:{rich:.45,keen:1,firm:.85,share:[1,.3,.1],book:[30,1.5,.1],least:[1,.1,.01]},
  rules:{1:{rounds:34,divs:1,weeks:{autumn:20,to:215,from:310,until:430,extra:[25,45,55,125,145,335,355,405]}},2:{rounds:30,zones:[12,12],mix:{rounds:[2,6,9,13,17,20,24,27]},weeks:{year:1,autumn:10,to:130,from:340,until:570}},3:{weeks:{year:1,autumn:12,to:130,from:340,until:570,extra:[25,45]}}},
  // The title at every level is played for: sixteen at the top (the winners of the divisions and the best eleven),
  // eight of each conference below it, eight at the third level.
  bars:[{seats:[1,16,8,9,4,13,5,12,2,15,7,10,3,14,6,11].map(p=>[1,0,p,'q']),play:[16,8,4,2],legs:[2,2,1,1],prize:'title',days:[[438,442],[448,452],[462],[474]],name:'Faza finałowa · Liga Amerykańska 1'},
   {seats:[0,1].flatMap(z=>eight.map(p=>[2,0,p,'z',z])),play:[16,8,4,2],legs:[1,1,1,1],prize:'title',days:[[140],[146],[152],[178]],name:'Faza finałowa · Liga Amerykańska 2'},
   {seats:eight.map(p=>[3,0,p]),play:[8,4,2],legs:[1,1,1],prize:'title',days:[[146],[152],[178]],name:'Faza finałowa · Liga Amerykańska 3'}],
  // The open cup of the calendar year, without the clubs from Canada: the lower levels begin, the first level comes
  // in later (its six weakest clubs a round before the others), and the final is at the ground of a finalist.
  cup:[{clubs:69,out:['Vancouver Seawall','Toronto Streetcars','Montréal Escaliers'],play:[10,64,32,16,8,4,2],late:{clubs:32,from:1},year:1,home:1}],
  dates:[[416,16,66,136,186,196,216]]},
 {code:'MX',zone:'N',free:1,coeff:7,board:'ACADEMIA',money:{rich:.5,keen:1,firm:.9,share:[1,.3,.1],book:[20,1.5,.1],least:[1,.1,.01]},
  rules:{1:{halves:17,weeks:{autumn:17,to:180,from:255,until:450,extra:[25,45,55,125]}},2:{halves:15,weeks:{autumn:15,to:180,from:255,until:450,extra:[45,125]}},3:{weeks:{until:450}}},
  // Eight play on, over two legs. A level tie goes to the better side of the table, except in the final.
  bars:[...[1,2].flatMap(v=>[['Apertura',autumn8],['Clausura',spring8]].map(([name,days],half)=>({...liguilla(v),half,days,name:name+' · Liga Meksykańska '+v}))),
   {...liguilla(3),days:spring8,name:'Faza finałowa · Liga Meksykańska 3'}],
  // No cup of the country: the real one has not been played since 2020.
  cup:[],dates:[]},
 {code:'CO',zone:'S',free:1,coeff:5,board:'ACADEMIA',money:{rich:.08,keen:.75,firm:.7,share:[1,.4,.15],book:[5,.5,.05],least:[.2,.03,.005]},
  rules:{1:{down:2,avg:2,rounds:40,halves:20,derby:{first:19,extra:9},weeks:{year:1,autumn:18,to:150,from:270,until:570,skip:tens(470,550),extra:[15,25,45,55,65,115,125,145,335]}},2:{up:0,down:2,halves:15,weeks:{year:1,autumn:13,to:150,from:300,until:570,skip:tens(440,550),extra:[45,55,125,335,405]}},3:{up:1,weeks:{year:1,autumn:11,to:190,from:300,until:570,skip:tens(480,550)}}},
  // Two tournaments a year, eight play on over two legs. Below, the two champions meet for the first place above
  // (one club with both titles has it), and the loser meets the best of the year for the second.
  bars:[...[['Apertura',[464,468,474,478,484,488],[[494,502]]],['Finalización',[180,184,190,194,200,206],[[212,220]]]].map(([name,pool,days],half)=>({seats:four.map(p=>[1,0,p]),pool:{groups:2,size:4,rounds:6,take:1,draw:1,days:pool},play:[2],legs:[2],prize:'title',half,days,name:name+' · Liga Kolumbijska 1'})),
   ...[['Apertura',[436,442,448,454,460,466],[[472,480]]],['Finalización',[152,156,176,180,184,188],[[192,196]]]].map(([name,pool,days],half)=>({seats:four.map(p=>[2,0,p]),pool:{groups:2,size:4,rounds:6,take:1,draw:1,days:pool},play:[2],legs:[2],prize:'title',half,days,name:name+' · Liga Kolumbijska 2'})),
   {seats:[[2,0,0,'c'],[2,0,1,'c']],play:[2],legs:[2],prize:'up',name:'Finał o awans · Liga Kolumbijska 2',days:[[200,204]]},
   {seats:[[2,0,2,'l','Finał o awans · Liga Kolumbijska 2'],[2,0,1,'y','Finał o awans · Liga Kolumbijska 2']],play:[2],legs:[2],prize:'up',name:'Baraż · Liga Kolumbijska 2',days:[[210,216]]}],
  // The 36 clubs of the two professional leagues. The semi-finals and the final over two legs.
  cup:[{clubs:36,levels:[1,2],play:[8,32,16,8,4,2],legs:[1,1,1,1,2,2],late:null,year:1,home:1}],
  dates:[[256,296,346,396,36,66,135,155]]},
 {code:'CL',zone:'S',free:1,coeff:4,board:'ACADEMIA',money:{rich:.08,keen:.75,firm:.7,share:[1,.4,.15],book:[5,.5,.05],least:[.2,.03,.005]},
  rules:{1:{down:2,weeks:{year:1,autumn:15,to:200,from:280}},2:{up:1,down:1,weeks:{year:1,autumn:12,to:190,from:300,until:570,extra:[55,125]}},
   // North and south, twice inside the zone; then the best three of each and the better fourth play for the
   // one place above, the other seven among themselves, all from nothing.
   3:{up:1,rounds:14,zones:[7,7],north:['Ovalle','Salamanca','Concón','Colina','Lo Barnechea','Santiago','San Joaquín'],split:{after:14,parts:[[7,14],[7,14]],zero:1},weeks:{year:1,autumn:12,to:200,from:330,until:570}}},
  bars:[{seats:[[2,0,3],[2,0,8],[2,0,4],[2,0,7],[2,0,5],[2,0,6],[2,0,2]],play:[6,4,2],legs:[2,2,2],prize:'up',days:[[194,198],[204,208],[218,224]]}],
  // Both cups of the calendar year begin in groups of four: the cup of the country with two clubs of each level in
  // a group (once against everybody, two go on, two legs up to the semi-finals), the league cup of the first level
  // twice against everybody (the winner goes on, the semi-finals over two legs). One final each, on neutral ground.
  cup:[{pool:{groups:8,size:4,rounds:3,take:2},play:[16,8,4,2],legs:[2,2,2,1],year:1},{pool:{groups:4,size:4,rounds:6,take:1},play:[4,2],legs:[2,1],year:1,neutral:0}],
  dates:[[256,276,296,326,346,396,416,36,66,156],[476,484,492,502,512,522,536,546,566]]}
]
const first=692,clubs=[],lands=[]
const fail=text=>{throw Error(text)}
// A club that was a guest before its country had leagues, and is a little different in the plan.
const now={},ground90={}
let next=leagues.length
const side=n=>/ (U\d+|II|III|B)$/.test(n)
// Audit A1, A2: the pairs of the round of derbies: the plan's own list, or the rivals of the country: those of one
// town first, then of a region, then the great match, every club once.
const rivals=(k,l,list)=>{
 if(l.derbyRound)return l.derbyRound.pairs
 const on=new Set(list.map(c=>c.n)),used=new Set(),rank={miasto:0,region:1,klasyk:2}
 const pairs=k.derby.slice().sort((a,b)=>rank[a[2]]-rank[b[2]]).filter(([a,b])=>on.has(a)&&on.has(b)&&!used.has(a)&&!used.has(b)&&used.add(a)&&used.add(b)).map(p=>p.slice(0,2))
 // The clubs without a rival of their own meet each other in that round, in the order of the list.
 const rest=list.map(c=>c.n).filter(n=>!used.has(n))
 return pairs.concat(rest.flatMap((n,i)=>i%2?[]:[[n,rest[i+1]]]).filter(p=>p[1]))
}
for(const x of own){
 const k=json('kraje/'+x.code+'.json'),land=countries.length+lands.length,ids=new Map()
 for(const c of k.clubs){
  const at=teams.findIndex(t=>t[0]===c.n)
  if(!!c.old!==at>=0)fail('Old club? '+c.n)
  if(at>=0){
   if(teams[at][3]!==k.country||teams[at][1]!==c.a||teams[at][2]!==c.b)fail('Differs from the game: '+c.n)
   const s=changes[c.n]
   if(base31[at]!==c.p||Math.abs(seats42[at])!==c.s)fail('Strength or seats: '+c.n+' '+base31[at]+' '+c.p+' '+seats42[at]+' '+c.s)
   if(s?.p||s?.more)now[at]=s.p||c.p+s.more
   if(s?.s)ground90[at]=s.s
   ids.set(c.n,at)
  }else ids.set(c.n,null)
 }
 // New numbers by level, the order in which the plan lists them.
 for(const c of k.clubs)if(ids.get(c.n)==null){ids.set(c.n,first+clubs.length);clubs.push([c.n,c.a,c.b,land,c.p,c.s])}
 if(ids.size!==k.clubs.length)fail('A name twice in '+x.code)
 const id=n=>ids.get(n)??fail('No club '+n),reserves=k.clubs.map(c=>c.n).filter(side).map(id)
 for(const n of k.noEurope)if(!side(n)&&!k.cup.out.includes(n))fail('Out of Europe only: '+n)
 for(const n of k.cup.out)if(!side(n)&&!k.noEurope.includes(n))fail('Out of the cup only: '+n)
 if(reserves.some(r=>!k.cup.out.map(id).includes(r)))fail('A second team in the cup '+x.code)
 // Clubs that may go up, but play neither in the cup nor in Europe.
 const apart=k.noEurope.filter(n=>!side(n)).map(id)
 const axis=x.axis?.split(','),along=n=>{const i=axis.findIndex(a=>n.startsWith(a));return i<0?fail('No place on the map: '+n):i}
 // Level 3 first and level 1 last, as in the leagues the game has had from the start.
 const at={},rows=[3,2,1].flatMap(level=>{
  const l=k.levels.find(l=>l.level===level),r=x.rules[level],groups=groupsOf(x,l)
  return Array.from({length:groups},(_,g)=>{
   // One league of several groups keeps the clubs group by group: the zones follow that order.
   const list=k.clubs.filter(c=>c.l===level&&(groups===1||c.g===g+1)).sort((a,b)=>groups===1&&l.groups>1?a.g-b.g:0),n=list.length,want=l.perGroup?.[g]||l,up=[r.up].flat()
   if(want.teams*(groups===1?l.groups:1)!==n)fail(x.code+' '+level+' has '+n)
   const all=r.rounds??2*(n-1);if(!x.free&&all!==want.rounds)fail('Rounds '+l.name+' '+all+' '+want.rounds)
   if(r.zones&&r.zones.reduce((a,b)=>a+b,0)!==n)fail('Zones '+l.name)
   at[level+'.'+g]=next+rowsOf(x,k,level)+g
   return {name:l.name+(groups>1?' · '+(g+1):''),level,ids:list.map(c=>id(c.n)),rule:{...(all===2*(n-1)?{}:{rounds:all}),...(r.split?{split:r.split}:{}),...(r.zones?{zones:r.zones}:{}),...(r.halves?{halves:r.halves}:{}),...(r.mix?{mix:r.mix}:{}),...(r.pairs?{zoneIds:[0,1].map(z=>l.derbyRound.pairs.map(p=>id(p[z])))}:{}),...(r.derby?{derby:{...r.derby,pairs:rivals(k,l,list).map(p=>p.map(id))}}:{}),...(r.north?{zoneIds:[list.filter(c=>r.north.some(town=>c.n.startsWith(town))),list.filter(c=>!r.north.some(town=>c.n.startsWith(town)))].map(zone=>zone.map(c=>id(c.n)))}:{}),...(r.avg?{avg:r.avg}:{}),...(r.divs?{divs:l.divisions.map(v=>v.clubs.map(id))}:{}),up:up[g]??up[0]??0,down:r.down||0,...(r.weeks?{weeks:(({year,...w})=>w)(r.weeks)}:{}),...(r.weeks?.year?{year:1}:{})}}
  })
 })
 if(axis){
  const low=k.clubs.filter(c=>c.l===3).slice().sort((a,b)=>along(a.n)-along(b.n)),n=low.filter(c=>c.g===1).length
  k.clubs.forEach(c=>along(c.n))
  if(low.some((c,i)=>c.g!==(i<n?1:2)))fail('Groups '+x.code+' '+low.filter((c,i)=>c.g!==(i<n?1:2)).map(c=>c.n))
 }
 const bars=x.bars.map(b=>{
  const lows=b.seats.map(s=>s[0]),low=Math.max(...lows),high=b.prize==='tie'?low-1:low,g=b.seats.find(s=>s[0]===low)[1]
  const d=at[low+'.'+g],upper=b.prize==='euro'||b.prize==='title'?d:b.prize==='down'?at[low+1+'.0']:at[low-1+'.0'],{seats,name,arena,...rest}=b
  if(new Set(lows).size>2||lows.some(v=>v!==low&&v!==high))fail('Seats '+x.code)
  // The ladder has to close with one club.
  let left=b.pool?b.pool.groups*b.pool.take:seats.length;b.play.forEach((n,i)=>{left-=n/2;if(b.play[i+1]>left)fail('Ladder '+x.code)});if(left!==1)fail('Ladder '+x.code)
  // Stage 3: a league whose title is played for has no champion by its table.
  if(b.prize==='title')rows[d-next].rule.crown=1
  return {name:name||'Baraż · '+rows[d-next].name,d,upper,seats:seats.map(([v,g,p,...more])=>[at[v+'.'+g],p,...more]),...rest,...(arena?{arena}:{})}
 })
 // What goes up has to come down, at every border.
 for(const level of [1,2]){
  const down=rows.filter(r=>r.level===level).reduce((n,r)=>n+r.rule.down,0)+bars.filter(b=>b.prize==='down'&&rows[b.d-next].level===level).length
  const up=rows.filter(r=>r.level===level+1).reduce((n,r)=>n+r.rule.up,0)+bars.filter(b=>b.prize==='up'&&rows[b.d-next].level===level+1).length
  if(up!==down)fail('Up '+up+' and down '+down+' '+x.code+' '+level)
 }
 const cups90=[],c=cups.domestic.find(c=>c.code===x.code),list=x.cup&&!x.cup.length?[]:[['Puchar kraju',c,k.cup.out.length],...(c.secondGame?[[c.secondGame.name,c.secondGame,0]]:[])]
 list.forEach(([name,q0],i)=>{
  // Stage 3: the real form of a cup stands in our own list (x.cup) and goes before the plan.
  const o=x.cup?.[i]||{},pool=o.pool
  // A second cup without a ground of its own ends where the first one does.
  const q=q0.final?q0:{...q0,final:c.final,reserve:c.reserve}
  const given=o.levels||q.levels||(!i&&k.cup.levels)||null,levels=given||[1,2,3],n=o.clubs??q.clubs,all=o.pick?o.pick.reduce((a,b)=>a+b,0):k.clubs.filter(c=>levels.includes(c.l)&&!k.cup.out.includes(c.n)&&!o.out?.includes(c.n)).length,late=o.late===undefined?q.entry?.[0]:o.late
  if(n!==all)fail('Clubs in the cup '+x.code+' '+n+' '+all)
  if(pool&&(pool.groups*pool.size!==n||pool.groups*pool.take!==o.play[0]))fail('Groups of the cup '+x.code)
  // Without a ladder in the plan: byes in the first round, then a power of two.
  const count=o.play?o.play.length:q.rounds,whole=2**(count-1),play=o.play||q.play||[2*(n-whole),...Array.from({length:count-1},(_,j)=>whole>>j)],dates=x.dates[i],legs=o.legs||!i&&x.legs
  if(play.length!==count||dates.length!==(pool?pool.rounds:0)+(legs||play).reduce((a,b)=>a+(legs?b:1),0))fail('Rounds of the cup '+x.code)
  // A cup of the calendar year: the spring first, the final before the winter turn.
  // (Stage 3 audit: a cup of the middle of the year, like Chile's league cup, ends before the summer.)
  if(o.year&&dates.some(d=>d<=230)&&(dates.some((d,j)=>j&&(d>230)!==(dates[j-1]>230)&&d>230)||dates[0]<=230||dates.at(-1)>230||dates.some((d,j)=>j&&d<=dates[j-1]&&!(d<=230&&dates[j-1]>230))))fail('Days of the cup '+x.code)
  const enter=late?late.clubs&&Number.isInteger(late.from)?late.from:play.length-({'Ćwierćfinał':3,'1/8 finału':4}[late.from]??fail(late.from)):0
  // The ladder has to close: who is left after a round, the byes and the late ones.
  let left=(pool?play[0]:n)-play[0]
  play.forEach((m,j)=>{if(m%2)fail('Odd');left+=m/2;if(j<play.length-1)left-=play[j+1]})
  if(left!==1)fail('The ladder does not close '+x.code)
  // final.neutral false: the stadium of the final belongs to a club, which is at home in it.
  const host=q.final.neutral===false&&(k.clubs.find(z=>z.s===q.final.seats&&(z.n.startsWith(q.final.city)||z.n.startsWith(cities[q.final.city]||'?')))||fail('Host '+x.code))
  // Another city when the owner of the ground plays, unless its rival lives there.
  const r=q.reserve,spare=r?.for?.length?[{for:r.for.map(id),local:(r.local||[]).map(id),at:[r.city,k.country,r.seats]},...(q.reserve2?[{for:r.for.map(id),local:[],at:[q.reserve2.city,k.country,q.reserve2.seats]}]:[])]:null
  cups90.push({name,dates,play,...(q.fromSeason>1?{from:q.fromSeason}:{}),...(legs?{legs}:{}),...(i&&x.early?{early:x.early}:{}),...(given?{levels}:{}),...(late?{late:{clubs:late.clubs,from:enter,...(late.weak?{weak:1}:{})}}:{}),...(o.year?{year:1}:{}),...(pool?{pool}:{}),...(o.home?{home:1}:{}),...(o.pick?{pick:o.pick}:{}),...(o.fixed?{fixed:1}:{}),...(o.grounds?{grounds:o.grounds.map(([city,seats])=>[city,k.country,seats])}:{}),...(o.out?{out:o.out.map(id)}:{}),final:[q.final.city,k.country,q.final.seats,...(host?[id(host.n)]:[])],...(spare?{spare}:{}),...(o.neutral>4?{neutral:o.neutral}:q.secondGame===undefined&&q.levels&&o.neutral!==0?{neutral:4}:{})})
 })
 const e=cups.europe.etap1.miejsca[x.code]
 lands.push({name:k.country,code:x.code,...(x.zone?{zone:x.zone}:{}),coeff:x.coeff,...(e?{europe:[e.liga,e.kontynent,e.odkrywcy]}:{}),reserves,...(x.climb?{climb:x.climb}:{}),...(apart.length?{apart}:{}),...(x.pay||x.zone&&k.pay!==1?{pay:x.pay||k.pay}:{}),...(x.board?{board:x.board}:{}),goal:k.rank??2,...(axis?{axis:rows.flatMap(r=>r.ids).map(i=>[i,along([...ids].find(([,v])=>v===i)[0])])}:{}),leagues:rows,bars,cups:cups90,money:x.money,
  derbies:k.derby.map(([a,b,kind])=>[id(a),id(b),...(kind==='klasyk'?[1]:[])])})
 next+=rows.length
}
function groupsOf(x,l){return x.one?.includes(l.level)?1:l.groups}
function rowsOf(x,k,level){return [3,2,1].filter(v=>v>level).reduce((n,v)=>n+groupsOf(x,k.levels.find(l=>l.level===v)),0)}
// Stage 3: the guests of the cups of both Americas stand after every club with a league: name, colours,
// the name of the country, strength, seats, 'S' or 'N'. They have no league, only a number.
const guests=json('etap3/goscie.json')
for(const zone of ['south','north'])for(const g of guests[zone])clubs.push([g.n,g.a,g.b,g.c,g.p,g.s,zone[0].toUpperCase()])
// v96: clubs that came later take the numbers after everybody (the line-ups of 2027: Norway, the third level).
// The 0 at the end marks them: they stand in the default world only. lands90.mjs puts them into their leagues.
for(const c of [['Volda Rotsethornet','#111111','#FFFFFF','NO',32,2000],['Asker Vardåsen','#083070','#FFFFFF','NO',33,2000],
 ['Tromsø Ishavet','#FFFFFF','#111111','NO',31,600],['Lillehammer Maihaugen','#0C1B88','#FFFFFF','NO',32,2000]])clubs.push([c[0],c[1],c[2],countries.length+own.findIndex(x=>x.code===c[3]),c[4],c[5],0])
// v96: a club whose ground is in another town than the plan had (two sources): the club of Floridablanca plays in Piedecuesta.
for(const c of clubs)if(c[0]==='Floridablanca Obleas')c[0]='Piedecuesta Obleas'
// v96: the Americas of 2027 (numbers 1757–1767): Argentina's third level, USA's third, Chile's third.
// Strength as the club each one replaces; seats and colours from the club's ground and page.
for(const c of [['Berazategui Vidrieros','#F47B20','#FFFFFF','AR',1443,10000],['Luján Peregrinos','#FFFFFF','#C8102E','AR',1449,2000],
 ['Ingeniero White Estibadores','#FFFFFF','#C8102E','AR',1468,4200],['Palpalá Fundidores','#0B6B3A','#FFFFFF','AR',1469,3000],
 ['General Alvear Viñateros','#111111','#FFFFFF','AR',1461,6000],['Gualeguaychú Comparsas','#0B3D91','#FFFFFF','AR',1460,10000],
 ['Eugene Timberline','#1B5E20','#0A1F44','US',1530,3500],['Fort Lauderdale Canals','#00843D','#0033A0','US',1537,7000],['Thousand Oaks Chaparral','#7A4A1E','#F2E2C4','US',1539,2000],
 ['Buin Viñedos','#FFD100','#111111','CL',1697,2600],['Quintero Bahía','#6CACE4','#0033A0','CL',1706,2500]])
 clubs.push([c[0],c[1],c[2],countries.length+own.findIndex(x=>x.code===c[3]),clubs[c[4]-first][4],c[5],0])
// v96: the rest of Canada's cup (numbers 1768–1777), guests of the north: the other six clubs of Canada's own league
// and four regional champions (Alberta, British Columbia, Ontario, Québec), as the cup of 2026 had them.
for(const c of [['Langford Arbutus','#2E8B8B','#F2F2F2',53,6000],['Langley Sockeye','#1C1C1C','#D4AF37',50,6500],['Calgary Chinook','#C8102E','#0B6E4F',56,6000],
 ['Toronto Ravines','#5A2D82','#F5F5F5',50,7000],['Halifax Lighthouse','#1B365D','#8FB8DE',51,7000],['Montréal Mont-Royal','#6C1D45','#E8E8E8',49,5000],
 ['Edmonton Aurora','#0F4C81','#F2C75C',39,2500],['Langley Orchards','#2F6B2F','#F0E6C8',37,2000],['Milton Harvest','#B5651D','#1E1E1E',38,2000],['Laval Rivière','#00529B','#FFFFFF',38,2500]])
 clubs.push([c[0],c[1],c[2],'Kanada',c[3],c[4],'N'])
// v96: the second cup of the south takes four clubs of each guest country after the four of the main cup (numbers
// 1778–1801): four more clubs of each, from towns of their first levels, one of them for the year a guest holds a cup.
for(const c of [['Montevideo Tamboriles','#8B1A1A','#F2F2F2','Urugwaj',63,18000],['Melo Cuchillas','#0B5D3B','#FFFFFF','Urugwaj',61,9000],['Montevideo Rambla','#1C3F94','#F5C400','Urugwaj',60,10000],['Encarnación Carnaval','#E03C31','#1B1B1B','Paragwaj',62,12000],['Itauguá Encajes','#F7F7F7','#0F6B3A','Paragwaj',60,6000],['Asunción Samuhú','#F2A900','#14408C','Paragwaj',61,10000],['Manta Ceibos','#2B6CB0','#F2F2F2','Ekwador',64,21000],['Ambato Flores','#C8102E','#FFFFFF','Ekwador',63,18000],['Portoviejo Tamarindos','#F4C300','#1B1B1B','Ekwador',62,13000],['Huancayo Nevados','#5B2A86','#F2F2F2','Peru',60,20000],['Cajamarca Baños','#1D6F42','#FFFFFF','Peru',59,18000],['Chiclayo Algarrobos','#0C2340','#E8B11A','Peru',58,25000],['Sucre Campanas','#FFFFFF','#C8102E','Boliwia',57,32000],['Oruro Diablada','#D71920','#F5C400','Boliwia',56,33000],['Tarija Churquis','#8A1538','#FFFFFF','Boliwia',55,25000],['Barquisimeto Crepúsculos','#6F2DA8','#FFFFFF','Wenezuela',55,40000],['Puerto La Cruz Salinas','#00843D','#F2F2F2','Wenezuela',54,37000],['Mérida Frailejones','#F2C500','#1F3F8F','Wenezuela',53,42000],['Rivera Fronteras','#F2F2F2','#0B5D3B','Urugwaj',58,25000],['Villarrica Yerbales','#2E7D32','#F5C400','Paragwaj',59,8000],['Machala Manglares','#004D40','#FFFFFF','Ekwador',61,16000],['Piura Tondero','#E65100','#FFFFFF','Peru',57,25000],['Potosí Socavones','#B71C1C','#212121','Boliwia',54,32000],['Maracaibo Relámpagos','#283593','#FFEB3B','Wenezuela',52,40000]])
 clubs.push([c[0],c[1],c[2],c[3],c[4],c[5],'S'])
const line=x=>JSON.stringify(x).replace(/"([A-Za-z_]\w*)":/g,'$1:').replace(/'/g,"\\'").replace(/"/g,"'")
writeFileSync(new URL('clubs90.mjs',import.meta.url),`// Written by clubs90-build.mjs from the plan of the new leagues. Do not edit by hand.
// Clubs from number ${first} up: name, colour, second colour, number of the country, strength, seats.
// A place in this list is the number of a club for ever: new clubs only at the end.
export const clubs90=[
${clubs.map(c=>' '+line(c)).join(',\n')}
]
// Old guests that begin in their own league with another strength or other seats.
export const fix90=${JSON.stringify(now)}
export const ground90=${JSON.stringify(ground90)}
// The countries after the first six. Leagues from the third level to the first.
export const plan90=[
${lands.map(l=>' {'+Object.entries(l).filter(([k])=>!['leagues','cups','bars'].includes(k)).map(([k,v])=>k+':'+line(v)).join(',\n  ')+',\n  leagues:[\n'+l.leagues.map(r=>'   '+line(r)).join(',\n')+'\n  ],\n  bars:[\n'+l.bars.map(r=>'   '+line(r)).join(',\n')+'\n  ],\n  cups:[\n'+l.cups.map(r=>'   '+line(r)).join(',\n')+'\n  ]}').join(',\n')}
]
`)
console.log(clubs.length+' new clubs, '+lands.length+' countries, '+(next-leagues.length)+' leagues, '+lands.reduce((n,l)=>n+l.bars.length,0)+' play-offs')
