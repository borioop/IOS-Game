// v90: the words of the Netherlands and Scotland. node --test names90.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {names90} from './names90.mjs'
import {known2,closed2} from './names95-known.mjs'
import {words44} from './words44.mjs'
import {pairs78,tongues78} from './lang78.mjs'
import {set44,say44} from './lang44.mjs'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8'),plain=t=>t.normalize('NFD').replace(/\p{M}/gu,'').replace(/ł/g,'l').replace(/\u00a0/g,' ').toLowerCase()
const pools=Object.entries(names90).map(([country,p])=>[country,...p.map(t=>t.split(' '))])
const all=pools.flatMap(([,first,last])=>first.flatMap(a=>last.map(b=>a+' '+b)))
test('v90: two pools in the format of localNames, long enough and typical',()=>{
 assert.deepEqual(Object.keys(names90),['Holandia','Szkocja','Turcja','Portugalia','Belgia','Austria','Szwajcaria','Dania','Szwecja','Norwegia','Rumunia','Irlandia','Brazylia','Argentyna','USA','Meksyk','Kolumbia','Chile'])
 for(const [country,first,last] of pools){
  assert.equal(names90[country].length,2)
  assert.ok(first.length>=16&&last.length>=24,country)
  assert.equal(new Set(first).size,first.length);assert.equal(new Set(last).size,last.length)
  // One word for split(' '): „van Laar” holds a space that never breaks.
  for(const n of first)assert.match(n,/^\p{Lu}\p{Ll}{2,7}$/u)
  for(const n of last){assert.match(n,/^(?:(?:van|de|ter|Van|De|von|Da|Mc)\u00a0)?(?:Mac|Mc|O[’'])?\p{Lu}\p{Ll}+$/u);assert.ok(n.length<=12,n)}
 }
 assert.ok(pools[0][2].filter(n=>n.includes('\u00a0')).length>=5)
 assert.ok(pools[1][2].filter(n=>/^Ma?c/.test(n)).length>=8)
})
test('v90: no two players of one team share a surname',()=>{
 // The sum of rosterName in world.mjs. Any 25 numbers in a row, any club.
 for(const [country,first,last] of pools)for(let base=0;base<900;base+=7){
  const team=Array.from({length:25},(_,id)=>{const n=id*37+base*61;return [first[Math.floor(n/last.length)%first.length],last[n%last.length]]})
  assert.equal(new Set(team.map(t=>t[1])).size,25,country+' '+base)
 }
})
test('v96: the six pools of the Americas keep the rules of the twelve and sound different',()=>{
 const six=pools.slice(12)
 assert.deepEqual(six.map(p=>p[0]),['Brazylia','Argentyna','USA','Meksyk','Kolumbia','Chile'])
 for(const [country,first,last] of six){
  assert.ok(first.length>=18&&first.length<=24,country)
  assert.ok(last.length>=31&&last.length<=37&&last.length%61&&last.length%37,country)
  // No particle in these pools: one word, no hyphen, no space of any kind.
  for(const n of last)assert.match(n,/^\p{Lu}\p{Ll}+$/u,n)
  // The people of the country are written down, and the surnames left out stay out.
  assert.ok(known2[country].split(/[|\n]/).length>200,country)
  for(const a of first)assert.ok(known2[country].split(/[|\n]/).some(r=>r.startsWith(a+' ')),country+' '+a)
  const shut=new Set(closed2[country].split(' ').map(plain))
  assert.ok(shut.size>60,country)
  for(const n of last)assert.ok(!shut.has(plain(n)),country+' '+n)
 }
 // A surname is in one pool only, also next to the twelve older pools.
 const every=pools.flatMap(p=>p[2].map(plain)),mine=six.flatMap(p=>p[2].map(plain))
 for(const n of mine)assert.equal(every.filter(x=>x===n).length,1,n)
})
// Real people the pools were checked against, next to the footballers of release42.test.mjs.
const known=[...read('release42.test.mjs').match(/const known=`([^`]+)`/)[1].split(/[|\n]/),...`Daan Schuurmans|Daan Roosegaarde|Daan Rots|Daan Heymans|Daan de Groot|Daan Klinkenberg|Daan Huiskamp|Daan Rienstra|Daan Hoole|Daan van Golden|Daan Brandenburg|Daan Theeuwes
Sem Steijn|Sem Scheperman|Sem Dresden|Sem Schilt|Bram van Polen|Bram Nuytinck|Bram Moszkowicz|Bram Tankink|Bram de Groot|Bram Appel|Bram Stoker|Bram van der Vlugt|Bram Som|Bram Peper|Bram Castro|Bram Vermeulen|Bram van Velde|Bram Krikke|Bram Welten|Bram Lomans
Thijs Zonneveld|Thijs Dallinga|Thijs Houwing|Thijs Sluijter|Thijs Römer|Thijs Oosting|Thijs van Leer|Thijs Timmermans|Thijs Jansen|Thijs Slegers|Joost Luiten|Joost Klein|Joost Volmer|Joost Broerse|Joost Prinsen|Joost Zwagerman|Joost van den Vondel|Joost Posthuma|Joost Swarte|Joost Eerdmans|Joost Lagendijk|Joost van Aken|Joost Terol|Joost van der Westhuizen
Niels Oude Kamphuis|Niels Kamphuis|Niels Bohr|Niels Feijen|Niels Vorthoren|Niels Leemhuis|Niels Martijn|Niels Geusebroek|Niels Zonneveld|Niels Kerstholt|Niels Wellenberg|Niels Fleuren|Niels Nkounkou|Niels Henrik Abel|Stijn Schaars|Stijn Wuytens|Stijn Spierings|Stijn Vreven|Stijn Stijnen|Stijn Streuvels|Stijn Devolder|Stijn Derksen|Stijn Fens|Stijn Desmet|Stijn Coninx|Stijn van Gassel
Jelle ten Rouwelaar|Jelle Van Damme|Jelle Vossen|Jelle Klaasen|Jelle Brandt Corstius|Jelle Zijlstra|Jelle Taminiau|Jelle Duin|Jelle Geens|Jelle Bataille|Jelle van Gorkom|Jelle Goes|Jelle Wallays|Jelle Nijdam|Jelle Sels|Jelle van Buuren|Wout Weghorst|Wout van Aert|Wout Brama|Wout Faes|Wout Poels|Wout Holverda|Wout Wagtmans|Wout Bergers
Floris Jan Bovelander|Floris van der Linden|Floris Evers|Floris Kaayk|Floris Gerts|Floris Cohen|Floris Goesinnen|Floris van Bommel|Gijs Luirink|Gijs ter Haar|Gijs Scholten van Aschat|Gijs Smal|Gijs Van Hoecke|Gijs de Lange|Gijs van Lennep|Gijs IJlander|Gijs Naber|Gijs Blom|Gijs Leemreize|Gijs Groenteman|Gijs Rademaker|Gijs Besselink|Gijs van Hall|Gijs van Aardenne
Pim Fortuyn|Pim Verbeek|Pim Doesburg|Pim Mulier|Pim Ligthart|Pim Jacobs|Pim van de Meent|Pim Balkestein|Pim van Lommel|Pim van Hees|Pim Overbeek|Teun Koopmeiners|Teun de Nooijer|Teun van Vliet|Teun Mulder|Teun Luijkx|Teun Bijleveld|Teun Wilke|Hidde ter Avest|Hidde Jurjus|Hidde van Boven|Hidde Maas|Hidde Boersma
Wessel Dammers|Wessel van Diepen|Wessel Gansfort|Wessel Speel|Sjoerd Marijne|Sjoerd Ars|Sjoerd Overgoor|Sjoerd Winkens|Sjoerd Pleijsier|Sjoerd Bax|Sjoerd Hamburger|Sjoerd Hofstra|Sjoerd Huisman|Sjoerd Soeters|Jurre Vreman|Koen Verweij|Koen Casteels|Koen Everink|Koen Wauters|Koen Vanmechelen|Koen de Kort|Koen Bouwman|Koen van de Laak|Koen Metsu|Koen Olthuis|Koen Bucker|Koen Stam|Koen Kostons
Titus Brandsma|Falko Zandstra|Menno ter Braak|Matwé Middelkoop|Huub Oosterhuis|Tjeerd Oosterhuis|Peter Oosterhuis|Tom-Jelte Slagter|Henri Winkelman|Robert Jasper Grootveld|Paul de Kruif|Virgil van Dijk|Frenkie de Jong|Johan Cruijff|Dirk Kuyt|Robin van Persie|Jaap Stam|Wim Jonk
Callum McGregor|Callum Rennie|Callum Keith Rennie|Callum Paterson|Callum Hudson-Odoi|Callum Wilson|Callum Chambers|Callum Styles|Callum Smith|Callum Hawkins|Callum Ilott|Callum Skinner|Callum McManaman|Callum Elder|Callum Davidson|Callum Booth|Callum Morris|Callum Turner|Callum Woods|Callum Blue|Callum Tapping
Euan Murray|Euan Aitken|Euan Burton|Euan Byers|Euan Blair|Euan Henderson|Euan Norris|Ewen MacAskill|Euan Morton|Fraser Wishart|Fraser Forster|Fraser Aird|Fraser Fyvie|Fraser Hornby|Fraser Murray|Fraser Brown|Fraser Nelson|Fraser Digby|Fraser Kerr
Ross McCormack|Ross Wallace|Ross Barkley|Ross McCrorie|Ross Turnbull|Ross Stewart|Ross Jack|Ross Draper|Ross Forbes|Ross Brawn|Ross Perry|Ross Kemp|Ross Noble|Ross Bagley|Ross McWhirter|Ross Ford|Ross Taylor|Ross Millen|Ross Campbell|Ross Docherty|Ross Caldwell|Ross Jenkins|Ross Tokely|Ross Laidlaw|Ross Cunningham|Ross Graham|Ross Sykes|Ross Munro|Ross Davidson|Ross Doohan|Ross Murdoch|Ross Glendinning|Ross MacDougall|Ross Chisholm|Ross Forsyth|Ross MacIver|Ross Kinnaird
Cameron Norrie|Cameron Carter-Vickers|Cameron Jerome|Cameron Smith|Cameron Bell|Cameron Howieson|Cameron Menzies|Cameron Crowe|Cameron Archer|Cameron Diaz|Cameron Burgess|Cameron Harper|Cameron Monaghan|Cameron Mackintosh|Cameron Ballantyne|Cameron Brannagan|Cameron Winklevoss|Cameron Mather|Cameron Humphreys|Cameron Redpath
Finlay Currie|Finlay Christie|Finlay Calder|Finlay Macdonald|Finlay Robertson|Finlay Pollock|Finlay Bealham|Rory McIlroy|Rory Kinnear|Rory Stewart|Rory Delap|Rory Loy|Rory Fallon|Rory McArdle|Rory Donnelly|Rory McKenzie|Rory Lawson|Rory Sutherland|Rory Gallagher|Rory Best|Rory Storm|Rory Burns|Rory Bremner|Rory Darge|Rory Underwood|Rory Lamont|Rory Loudon|Rory Jennings|Rory McCann
Blair Kinghorn|Blair Alston|Blair Spittal|Blair Henderson|Blair Walsh|Blair Underwood|Blair Wallace|Blair Munn|Blair Dunlop|Blair Imrie|Struan Stevenson|Struan Sutherland|Struan Rodger|Gregor Townsend|Gregor Fisher|Gregor Mendel|Gregor Buchanan|Gregor Mackenzie|Gregor Samsa|Gregor Robertson|Gregor Brown|Gregor Stevenson|Gregor Schlierenzauer|Murdo MacLeod|Murdo Mackenzie|Murdo Fraser|Murdo MacQuarrie|Murdo Macdonald|Murdo MacFarlane
Keir Starmer|Keir Hardie|Keir Dullea|Keir Gilchrist|Keir Simmons|Duncan Ferguson|Duncan Edwards|Duncan Shearer|Duncan Fletcher|Duncan James|Duncan Bannatyne|Duncan Norvelle|Duncan Haldane|Duncan Goodhew|Duncan Watmore|Duncan Hames|Duncan McRae|Duncan Fearnley|Duncan Wallace|Duncan Taylor|Duncan Fegredo|Duncan Jones|Duncan MacDougall|Duncan Weir|Duncan Hodge|Duncan Grant|Duncan Scott|Duncan Jupp|Greig Laidlaw|Greig Spence|Greig Young
Kyle Lafferty|Kyle Walker|Kyle McFadzean|Kyle Busch|Kyle Larson|Kyle Edmund|Kyle MacLachlan|Kyle Reese|Kyle Bartley|Kyle Naughton|Kyle Gourlay|Kyle Coetzer|Kyle Falconer|Kyle Snyder|Kyle Chalmers|Kyle Steyn|Kyle Magennis|Kyle Hutton|Kyle Benedictus|Kyle Turner
Craig Levein|Craig Brown|Craig Gordon|Craig Bellamy|Craig Burley|Craig Brewster|Craig Cathcart|Craig David|Craig Dawson|Craig Bryson|Craig Beattie|Craig Johnston|Craig Moore|Craig Conway|Craig Halkett|Craig Thomson|Craig Samson|Craig Urquhart|Craig Mackail-Smith|Craig Whyte|Craig Ferguson|Craig Chalmers|Craig Joubert|Craig Breslin|Craig McEwan|Craig MacGillivray|Craig Forsyth|Craig Ramage|Craig Baird|Craig Reid|Craig Curran|Craig Easton|Craig Sibbald|Craig Wighton
Connor McDavid|Connor Goldson|Connor Roberts|Connor Wickham|Connor Ripley|Connor Shields|Connor Barron|Connor Ogilvie|Connor Ronan|Connor Randall|Connor MacLeod|Connor Murray|Connor Smith|Connor McLennan|Connor Bedard|Connor Hellebuyck|Ryan Christie|Ryan Gauld|Ryan Porteous|Ryan Jack|Ryan Kent|Ryan Fraser|Ryan Giggs|Ryan Fulton|Ryan Stevenson|Ryan Drummond|Ryan Semple|Ryan Farquhar|Ryan Guthrie|Ryan Gosling|Ryan Reynolds|Ryan Flynn|Ryan Dow|Ryan Bowman|Ryan McGowan|Ryan Strain|Ryan Hardie|Ryan Mania|Ryan Grant|Ryan Lochte|Ryan Shawcross|Ryan Wilson|Ryan Sidebottom|Ryan Babel|Ryan Day|Ryan Mitchell|Ryan Leonard
Colin McGlashan|Alan McInally|Jackie McInally|Liz Lochhead|Gareth Wardlaw|Iain Wardlaw|Henry Raeburn|John Rattray|Bob Smeaton|John Smeaton|Thomas Pitcairn|Fatty Arbuckle|Helen Bannerman|John Struthers|Sally Struthers|Jill Tweedie|Kenny Dalglish|Denis Law|Alex McLeish|Ally McCoist|Andy Robertson|Scott McTominay|John McGinn`.split(/[|\n]/)].map(plain)
const near=(a,b)=>{ // one letter more, less or different
 if(Math.abs(a.length-b.length)>1)return false
 let i=0,x=a.length-1,y=b.length-1
 while(i<=x&&i<=y&&a[i]===b[i])i++
 while(x>=i&&y>=i&&a[x]===b[y]){x--;y--}
 return x-i<1&&y-i<1
}
test('v90: no first name with any surname makes a known person, not even with one letter changed',()=>{
 const real=[...new Set([...known,...Object.values(known2).flatMap(t=>t.split(/[|\n]/)).filter(Boolean)].map(plain))]
 assert.ok(near('ross kemp','ross kemps')&&near('ross kemp','ross kamp')&&!near('ross kemp','rory kemp'))
 assert.ok(all.length>1100&&real.length>800)
 for(const k of Object.keys(names90).slice(2))assert.ok(known2[k],k)
 for(const n of all){const p=plain(n);assert.equal(real.find(r=>near(r,p)),undefined,n)}
})
test('v90: a name stays as it is in every language, also in capitals',()=>{
 for(const k of ['en',...tongues78]){
  set44(k,'EUR')
  for(const n of [...all,...pools.flatMap(p=>[...p[1],...p[2]])])for(const t of [n,n.toUpperCase()])assert.equal(say44(t),t,k)
 }
})
const texts=`Liga Holenderska
Liga Szkocka
Utrecht
Edynburg
Pierwsza runda baraży
Ćwierćfinał baraży
Półfinał baraży
Finał baraży
Od tego dwumeczu zależy, w której lidze zagracie za rok
Górna szóstka
Dolna szóstka
Podział tabeli
po podziale tabeli
Po 33 kolejkach tabela dzieli się na dwie szóstki.
Punkty zostają, a każdy klub gra jeszcze pięć meczów z rywalami ze swojej szóstki.
Klub z dolnej szóstki nie wyprzedzi już górnej, nawet gdy zdobędzie więcej punktów.
Gracie w górnej szóstce. Zostało pięć kolejek.
Gracie w dolnej szóstce. Zostało pięć kolejek.
Dwa ostatnie kluby spadają.
Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.
Dwa pierwsze kluby awansują, dwa ostatnie spadają.
Miejsca 3–6 grają baraże, a ich zwycięzca mierzy się z 16. drużyną najwyższej ligi.
Każda para gra mecz i rewanż.
Dwa pierwsze kluby awansują.
Z tej ligi nikt nie spada.
Drużyny rezerw nie awansują i nie grają w barażach. Ich miejsce zajmuje następny klub.
Ostatni klub spada, a przedostatni gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.
Pierwszy klub awansuje, ostatni spada.
Miejsca 2–4 grają baraże, a ich zwycięzca mierzy się z przedostatnią drużyną najwyższej ligi.
Przedostatni klub broni się przed spadkiem w barażach z miejscami 2–4 trzeciej ligi.
Pierwszy klub awansuje.
Miejsca 2–4 grają baraże razem z przedostatnią drużyną drugiej ligi.
Stadion finału
Zdobywca pucharu kraju ma pierwszeństwo w Pucharze Kontynentu, jeśli nie gra w Lidze Elity.
Ten kraj ma co sezon tyle samo miejsc w europejskich pucharach.
Cztery kluby wchodzą do pucharu kraju od 1/8 finału, a do pucharu ligi od ćwierćfinału: te, które grają w Europie, i najlepsze z poprzedniego sezonu.
Zaczynacie od 1/8 finału
Zaczynacie od ćwierćfinału
Wolny los
Wolny los. Gracie od następnej rundy.
Drużyny rezerw nie grają w pucharze kraju.
Ten zapis pochodzi z nowszej wersji gry. Zaktualizuj grę.
Zaktualizuj grę
Zapis z nowszej wersji gry
Najlepszy zawodnik lig tego samego poziomu ze wszystkich krajów. Liczą się gole, asysty, oceny i poziom gwiazdy, a u bramkarzy czyste konta.`.split('\n')
const books=[['en',new Map(words44.trim().split('\n').map(l=>l.split('|')))],...tongues78.map(k=>[k,new Map(pairs78(k))])]
test('v90: every new text has its words in the nine languages',()=>{
 for(const [k,book] of books){
  set44(k,'EUR')
  for(const t of texts){
   assert.ok(book.get(t),k+': '+t)
   const x=say44(t);assert.equal(x.replace(/[\u00a0\u202f]/g,' '),book.get(t),k+': '+t)
   if(t!=='Utrecht')assert.notEqual(x,t)
   assert.doesNotMatch(x,/[ąćęłńśźż]/,k+': '+t)
  }
 }
})
test('v90: leagues, cups and play-offs read like those of the six countries',()=>{
 const want={
  en:['Dutch League 1','Scottish League 3','National cup · Netherlands','League cup · Scotland','Play-off · Dutch League 2','Play-off final · second leg','Round 34 · after the split'],
  es:['Liga Neerlandesa 1','Liga Escocesa 3','Copa nacional · Países Bajos','Copa de la liga · Escocia','Playoff · Liga Neerlandesa 2','Final del playoff · vuelta','Jornada 34 · tras la división'],
  pt:['Liga Holandesa 1','Liga Escocesa 3','Copa nacional · Holanda','Copa da liga · Escócia','Repescagem · Liga Holandesa 2','Final da repescagem · volta','Rodada 34 · após a divisão'],
  de:['Niederländische Liga 1','Schottische Liga 3','Landespokal · Niederlande','Ligapokal · Schottland','Play-off · Niederländische Liga 2','Play-off-Finale · Rückspiel','Spieltag 34 · nach der Teilung'],
  fr:['Ligue néerlandaise 1','Ligue écossaise 3','Coupe nationale · Pays-Bas','Coupe de la ligue · Écosse','Barrage · Ligue néerlandaise 2','Finale des barrages · match retour','Journée 34 · après la scission'],
  it:['Lega Olandese 1','Lega Scozzese 3','Coppa nazionale · Olanda','Coppa di lega · Scozia','Spareggio · Lega Olandese 2','Finale degli spareggi · ritorno','Giornata 34 · dopo la divisione'],
  nl:['Nederlandse Liga 1','Schotse Liga 3','Nationale beker · Nederland','Ligabeker · Schotland','Play-offs · Nederlandse Liga 2','Finale play-offs · return','Speelronde 34 · na de splitsing'],
  tr:['Hollanda Ligi 1','İskoçya Ligi 3','Ulusal kupa · Hollanda','Lig kupası · İskoçya','Play-off · Hollanda Ligi 2','Play-off finali · rövanş','34. hafta · lig bölündükten sonra'],
  id:['Liga Belanda 1','Liga Skotlandia 3','Piala nasional · Belanda','Piala liga · Skotlandia','Play-off · Liga Belanda 2','Final play-off · leg kedua','Pekan 34 · setelah klasemen dibagi']}
 for(const [k,list] of Object.entries(want)){
  set44(k,'EUR')
  assert.deepEqual(['Liga Holenderska 1','Liga Szkocka 3','Puchar kraju · Holandia','Puchar ligi · Szkocja','Baraż · Liga Holenderska 2','Finał baraży · rewanż','Kolejka 34 · po podziale tabeli'].map(t=>say44(t).replace(/[\u00a0\u202f]/g,' ')),list,k)
  assert.equal(say44('LIGA SZKOCKA 1'),say44('Liga Szkocka 1').toLocaleUpperCase(k==='tr'?'tr':k))
 }
})
test('v90: no protected name in the new words, and the old lines of saved careers stay',()=>{
 const own=/Eredivisie|Divisie\b|KNVB|SPFL|\bSFA\b|Premiership|Championship|League (?:One|Two)|Premier (?:League|Division)|Keuken|Johan Cruijff|Hampden|\bKuip|\bAjax|\bPSV|Feyenoord|Celtic|Rangers|Ekstrakl/i
 for(const [k,book] of books)for(const t of texts){assert.doesNotMatch(t,own);if(k!=='nl')assert.doesNotMatch(book.get(t),own,k)}
 assert.doesNotMatch(JSON.stringify(names90),own)
 for(const [k,book] of books)for(const t of ['Najlepszy zawodnik wszystkich lig tego samego poziomu w sześciu krajach. Liczą się gole, asysty, oceny i poziom gwiazdy, a u bramkarzy czyste konta.','Dwa miejsca dają bezpośredni awans, trzecie oznacza baraż. W grupach trzeciej ligi Hiszpanii i Włoch awansuje zwycięzca, a wicelider gra baraż. Współczynnik kraju decyduje o liczbie miejsc w Lidze Elity.'])assert.ok(book.get(t),k)
 // The new versions name no number of countries, so they stay true with every new country.
 for(const t of texts)assert.doesNotMatch(t,/sześciu krajach|21 lig|ośmiu krajach/)
})
