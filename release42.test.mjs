import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {teams,leagues,europe} from './season26.mjs'
import {seats42} from './venues.mjs'
import {rating31} from './ratings31.mjs'
import {name42,names42} from './names42.mjs'
import {rookie,sign} from './career.mjs'
import {athlete,teamData,info,major33} from './world.mjs'

const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/Ł/g,'L').toLowerCase()
const clubs=teams.filter(t=>t[0]!==t[3])
// Nicknames, sponsors and club words that point at one real club.
const marks=`gunners blaugrana rojiblanco nerazzurri rossoneri bianconeri giallorossi biancocelesti partenopei bavaria
 schwarzgelb werkself bullen fohlen spurs villans magpies seagulls hammers wolves toffees arsenal chelsea chelsey everton
 fulham fullham tottenham millwall celtic rangers real\\sm atletico rojillos verdiblancos sevillista juventus inter\\s milan\\s
 ajax ajaks feyenoord feijenoord psv psw benfica sporting porto\\sf galata fener besiktas olympi olimpiq rouge-bleu
 canaris legion legia lech lechi wisla wislacy gornik gornicy widzew rakow rakovia jagiell pogon cracovi krakovia zaglebie
 korona\\sk koronia gieksa piast\\s motor\\sl motorow arka arkadia ruch\\s slask slazac stal\\s stalowcy stalowka polonia polonika
 miedz odra\\so puszcza hutnik hutnicy zawisza resovia sandecja aviator\\s chojniczan znicz tychy\\sg united rovers wanderers
 city\\s hotspur albion schalke hertha borussia eintracht werder dynamo dinamo spartak sparta slavia salzburg\\sr`.trim().split(/\s+/)
test('no club carries a real name, nickname or sponsor',()=>{
 assert.equal(clubs.length,482)
 assert.equal(new Set(clubs.map(t=>t[0])).size,482)
 for(const [name] of clubs)for(const mark of marks)assert.ok(!new RegExp('(^|[ -])'+mark).test(plain(name)+' '),name+' / '+mark)
 assert.ok(clubs.every(t=>t[0].length<=26))
})
test('competitions and awards have names of their own',()=>{
 const names=[...leagues,...europe].map(l=>l[0])
 assert.deepEqual(europe.map(l=>l[0]),['Liga Elity','Puchar Kontynentu','Puchar Odkrywców'])
 assert.equal(new Set(names).size,names.length)
 for(const file of readdirSync('.').filter(f=>/\.(mjs|template|html)$/.test(f)&&!/test\.mjs$/.test(f)))
  assert.ok(!/Lig[aięo]d?z?e? Mistrzów|Liga Narodów|Puchar Europy|Puchar Konferencji|Złot[aą] Piłk|Złoty But|Ekstrakl|Ekstralig|Bundeslig|Premier League|Emirates|Spotify|Allianz|Red Bull/.test(readFileSync(file,'utf8').replaceAll('United Arab Emirates','')),file)
 assert.ok(major33('Liga Elity'))
})
test('every ground keeps its size and takes the name of the club',()=>{
 assert.equal(seats42.length,teams.length)
 assert.ok(seats42.every(Number.isInteger))
 for(const [name] of teams)assert.ok(rating31(name)>0,name)
 const w=sign(Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer'}),0)?.world
 if(w)assert.equal(info(w,0).stadium,'Stadion · '+teamData[0][0])
})
// Footballers whose names the generator must never produce, past and present.
const known=`Lionel Messi|Cristiano Ronaldo|Robert Lewandowski|Kylian Mbappé|Erling Haaland|Jude Bellingham|Harry Kane|Cole Palmer|Phil Foden|Bukayo Saka
Declan Rice|Jordan Henderson|Jordan Pickford|Harry Maguire|Kyle Walker|Jack Grealish|Jack Harrison|Jack Taylor|Jack Clarke|Lewis Hall|Lewis Dunk|Lewis Cook|James Maddison|James Milner|James Ward-Prowse|James Hill|James Garner|James Tarkowski|Harvey Barnes|Harvey White|Harvey Elliott|Nathan Collins|Nathan Aké|Nathan Redmond|Nathan Patterson|Archie Gray|Harry Gray|Joe Gomez|Joe Cole|Joe Hart|Joe Willock|Joe Allen|Joe Rodon|Ashley Cole|Cole Campbell|Kai Havertz|Ethan Nwaneri|Ethan Ampadu|Aaron Ramsey|Aaron Ramsdale|Aaron Lennon|Aaron Hickey|Aaron Wan-Bissaka|Aaron Cresswell|Theo Walcott|Theo Hernández|Finn Harps|Finn Azaz|Alfie Gilchrist|Alfie Doughty|Harry Winks|Harry Wilson|Harry Kewell|Harry Toffolo
Sergio Ramos|Sergio Busquets|Sergio Agüero|Sergio Canales|Sergio Rico|Sergio Asenjo|Sergio García|Sergio Gómez|Sergio Escudero|Sergio Arribas|Sergio Camello|Sergio Herrera|Pablo Torres|Pablo Fornals|Pablo Sarabia|Pablo Marí|Pablo Barrios|Pablo Maffeo|Pablo Aimar|Pablo Hernández|Pablo Zabaleta|Pablo Ibáñez|Diego Costa|Diego Maradona|Diego Simeone|Diego Forlán|Diego Godín|Diego López|Diego Llorente|Diego Milito|Diego Ribas|Diego Moreira|Álvaro Morata|Álvaro Negredo|Álvaro García|Álvaro Odriozola|Álvaro Valles|Álvaro Fernández|Álvaro Carreras|Álvaro Recoba|Rafa Mir|Rafa Marín|Rafa Márquez|Rafa Silva|Rafa Benítez|Iker Casillas|Iker Muniain|Iker Bravo|Iker Losada|Andrés Iniesta|Andrés Guardado|Andrés Prieto|Andrés Palop|Mario Hermoso|Mario Balotelli|Mario Gómez|Mario Götze|Mario Mandžukić|Mario Kempes|Mario Gaspar|Mario Suárez|Daniel Carvajal|Daniel Muñoz|Daniel Vivian|Daniel Parejo|Daniel Güiza|Iván Campo|Iván Helguera|Iván Rakitić|Iván Zamorano|Iván Toney|Iván Fresneda|Iván Perišić|Iván Alejo|Iván Villar|Carlos Romero|Carlos Soler|Carlos Tévez|Carlos Puyol|Carlos Vela|Carlos Valderrama|Carlos Marchena|Carlos Fernández|Carlos Bacca|Carlos Baleba|Alejandro Balde|Alejandro Garnacho|Alejandro Grimaldo|Alejandro Gómez|Alejandro Berenguer|José Gayà|José Giménez|José Mourinho|José Callejón|José Campaña|José Fonte|José Reina|Mateo Kovačić|Mateo Retegui|Hugo Sánchez|Hugo Duro|Hugo Mallo|Hugo Guillamón|Hugo Lloris|Hugo Ekitiké|Hugo Novoa|Hugo Almeida|Hugo Larsson
Paolo Rossi|Paolo Maldini|Paolo Di Canio|Paolo Zanetti|Paolo Montero|Marco Rossi|Marco van Basten|Marco Verratti|Marco Materazzi|Marco Reus|Marco Asensio|Marco Marin|Marco Ferrante|Marco Borriello|Marco Tardelli|Marco Parolo|Marco Storari|Marco Carnesecchi|Marco Silva|Andrea Pirlo|Andrea Conti|Andrea Belotti|Andrea Barzagli|Andrea Cambiaso|Andrea Colpani|Andrea Petagna|Andrea Carnevale|Andrea Consigli|Luca Toni|Luca Marchegiani|Luca Pellegrini|Luca Ranieri|Luca Modrić|Luca Marini|Luca Antonelli|Luca Koleosho|Matteo Darmian|Matteo Politano|Matteo Ricci|Matteo Salvini|Matteo Guendouzi|Matteo Ruggeri|Matteo Pessina|Lorenzo Insigne|Lorenzo Pellegrini|Lorenzo Lucca|Simone Inzaghi|Simone Barone|Simone Zaza|Simone Verdi|Simone Pafundi|Simone Perrotta|Pietro Pellegri|Pietro Vierchowod|Pietro Terracciano|Alessandro Del Piero|Alessandro Nesta|Alessandro Bastoni|Alessandro Bianco|Alessandro Buongiorno|Alessandro Florenzi|Alessandro Costacurta|Alessandro Zanardi|Alessandro Diamanti|Alessandro Matri|Enzo Fernández|Enzo Francescoli|Enzo Le Fée|Enzo Scifo|Enzo Bearzot|Enzo Pérez|Enzo Millot|Davide Frattesi|Davide Calabria|Davide Astori|Davide Zappacosta|Davide Santon|Davide Ancelotti|Fabio Cannavaro|Fabio Capello|Fabio Quagliarella|Fabio Grosso|Fabio Miretti|Fabio Gatti|Antonio Conte|Antonio Cassano|Antonio Di Natale|Antonio Rüdiger|Antonio Candreva|Antonio Donnarumma|Antonio Cabrini|Carlo Ancelotti|Carlo Pinsoglio
Thomas Müller|Leon Goretzka|Leon Bailey|Jonas Hofmann|Jonas Hector|Jonas Urbig|Jonas Wind|Jonas Omlin|Julian Brandt|Julian Draxler|Julian Weigl|Julian Nagelsmann|Julian Alvarez|Julian Ryerson|Julian Pollersbeck|Timo Werner|Timo Horn|Timo Becker|Timo Baumgartl|Timo Hildebrand|Felix Nmecha|Felix Magath|Felix Kroos|Felix Uduokhai|Felix Passlack|David Raum|David Wagner|David Beckham|David Villa|David Silva|David Alaba|David Odonkor|David de Gea|David Raya|Lars Stindl|Lars Bender|Lars Ricken|Lukas Podolski|Lukas Klostermann|Lukas Hradecky|Lukas Nmecha|Lukas Kübler|Max Meyer|Max Kruse|Max Dowman|Max Arnold|Max Eberl|Noah Atubolu|Noah Okafor|Noah Darvich|Noah Katterbach|Noah Lang|Paul Breitner|Paul Pogba|Paul Scholes|Paul Gascoigne|Paul Nebel|Paul Wanner|Paul Bernardoni|Paul Lasne|Niklas Süle|Niklas Stark|Niklas Dorsch|Karl-Heinz Rummenigge|Karl Hein|Erik Durm|Erik Lamela|Erik ten Hag|Tobias Strobl|Tobias Raschl|Elias Saad|Elias Kachunga
Théo Pellenard|Lucas Hernández|Lucas Digne|Lucas Perrin|Lucas Paquetá|Lucas Beraldo|Lucas Vázquez|Lucas Chevalier|Lucas Ocampos|Lucas Moura|Malik Tillman|Malik Thiaw|Malik Fofana|Amine Gouiri|Amine Adli|Amine Harit|Karim Benzema|Karim Adeyemi|Karim Konaté|Léo Dubois|Léo Leroy|Léo Marchand|Léo Lacroix|Tom Lacoux|Tom Louchet|Louis Saha|Louis van Gaal|Louis Mafouta|Alexandre Lacazette|Alexandre Pato|Alexandre Song|Maxime Estève|Maxime Lopez|Maxime Gonalons|Maxime Bossis|Mathis Abline|Mathis Amougou|Jules Koundé|Nathan Ngoumou|Nathan Tella
Jan Mucha|Jan Bednarek|Jan Oblak|Jan Tomaszewski|Jan Urban|Jakub Błaszczykowski|Jakub Kiwior|Jakub Moder|Jakub Kamiński|Jakub Rzeźniczak|Jakub Wawrzyniak|Michał Żewłakow|Michał Probierz|Michał Pazdan|Michał Helik|Michał Kucharczyk|Michał Karbownik|Michał Skóraś|Michał Gurgul|Kamil Glik|Kamil Grosicki|Kamil Grabara|Kamil Jóźwiak|Kamil Wilczek|Kamil Kosowski|Kamil Drygas|Piotr Zieliński|Piotr Świerczewski|Piotr Nowak|Piotr Parzyszek|Piotr Czachowski|Oskar Zawada|Oskar Pietuszewski|Krzysztof Piątek|Krzysztof Warzycha|Krzysztof Król|Krzysztof Mączyński|Marcel Desailly|Marcel Sabitzer|Szymon Żurkowski|Szymon Marciniak|Mateusz Klich|Mateusz Borek|Mateusz Bogusz|Mateusz Wieteska|Patryk Małecki|Patryk Klimala|Patryk Kun|Patryk Peda|Wojciech Szczęsny|Wojciech Kowalczyk|Wojciech Łobodziński|Filip Starzyński|Filip Marchwiński|Filip Jagiełło|Filip Kostić|Paweł Dawidowicz|Paweł Wszołek|Paweł Janas|Paweł Bochniewicz|Paweł Kryszałowicz|Gabriel Jesus|Gabriel Batistuta|Gabriel Magalhães|Gabriel Barbosa|Gabriel Slonina|Alan Shearer|Alan Czerwiński|Alan Smith|Alan Varela
Thiago Silva|Thiago Motta|Thiago Almada|Thiago Alcântara|Tiago Santos|Tiago Pinto|Tiago Djaló|Hugo Costa|Hugo Santos|Luis Suárez|Luis Figo|Luis Enrique|Luis Díaz|Luis Milla|Alex Song|Alex Ferguson|Alex Král|Alex Sandro|Alex Teixeira|Alex Grimaldo|Alex Morgan|Alex Telles|Alex Iwobi|Alex Scott|Sam Kerr|Sam Allardyce|Sam Beukema|Omar Marmoush|Omar Alderete|Adam Lallana|Adam Wharton|Adam Hložek|Adam Buksa|Adam Nawałka|Eric Cantona|Eric Dier|Eric García|Eric Abidal|Eric Ramsay|Eric Bailly|Eric Maxim Choupo-Moting|Emil Forsberg|Emil Holm|Emil Krafth|Ian Rush|Ian Wright|Ian Maatsen|Leo Messi|Leo Castro|Noa Lang|Rui Costa|Rui Patrício|Rui Silva|Kai Wagner|Marco Silva|Enzo Barrenechea`.split(/[|\n]/).map(plain)
test('the name generator never makes a known footballer',()=>{
 const source=readFileSync('world.mjs','utf8'),pools=[]
 const [,first]=source.match(/const first='([^']+)'/),[,last]=source.match(/const last='([^']+)'/)
 pools.push([first,last])
 for(const [,a,b] of source.slice(source.indexOf('const localNames=['),source.indexOf('].map(pool=>pool.map')).matchAll(/\['([^']+)','([^']+)'\]/g))pools.push([a,b])
 assert.equal(pools.length,7)
 const real=new Set(known);let made=0
 for(const [a,b] of pools)for(const x of a.split(' '))for(const y of b.split(' ')){made++;assert.ok(!real.has(plain(x+' '+y)),x+' '+y)}
 assert.ok(made>3000&&real.size>350)
 for(const [a,b] of pools){
  assert.equal(new Set(a.split(' ')).size,a.split(' ').length);assert.equal(new Set(b.split(' ')).size,b.split(' ').length)
 }
})
test('an older save takes the new names and keeps the rest',()=>{
 const p={name:'Liga Mistrzów',history:[{team:'Aviator Świdnik',against:'Barcelona Blaugrana',competition:'Druga Liga Polska'}],
  archive:[{honors:['Złota Piłka','Mistrzostwo · Ekstraliga Polska','Puchar kraju'],winners:{'Złota Piłka':'Jan Lis','Złoty But · Świat':'Jan Lis'}}],
  log:['Aviator Świdnik · dziecko miasta','Zwykły wpis bez zmian'],world:{events:[{name:'Liga Mistrzów Europy'},{name:'Liga Narodów · A'}]}}
 names42(p)
 assert.equal(p.name,'Liga Mistrzów')
 assert.deepEqual(p.history[0],{team:'Śmigło Świdnik',against:'Barcelona Mosaico',competition:'Liga Polska 3'})
 assert.deepEqual(p.archive[0],{honors:['Kryształowa Piłka','Mistrzostwo · Liga Polska 1','Puchar kraju'],winners:{'Kryształowa Piłka':'Jan Lis','Kryształowy But · Świat':'Jan Lis'}})
 assert.deepEqual(p.log,['Śmigło Świdnik · dziecko miasta','Zwykły wpis bez zmian'])
 assert.deepEqual(p.world.events.map(e=>e.name),['Liga Elity','Liga Reprezentacji · A'])
 const once=JSON.stringify(p);names42(p);assert.equal(JSON.stringify(p),once)
 for(const [name] of [...teams,...leagues,...europe])assert.equal(name42(name),name)
 assert.equal(name42('Król strzelców · Liga Włoska C · B'),'Król strzelców · Liga Włoska 3 · B')
})
