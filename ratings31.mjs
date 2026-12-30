import {teams} from './season26.mjs'
import {leagues,newClubs90,firstClub90} from './lands90.mjs'
import {guests83} from './nations83.mjs'
// One strength scale for clubs and national teams, 1 to 99. A gap of ten points is a clear favourite.
const clubs=`
North London Crown 94|Manchester Skyline 92|Merseyside Anchors 90|London Regents 88|Birmingham Forge 86|Newcastle Bridges 85|Manchester Foundry 84|Lea Valley Knights 84|Brighton Breakers 84|Bournemouth Pier 83|Nottingham Archers 82|Putney Ferrymen 82|London Locks 82|Liverpool Harbour 82|South London Towers 81|Leeds Weavers 79|Sunderland Shipwrights 79|Coventry Spires 77|Ipswich Harvest 76|Hull Trawlers 74
East London Docks 74|Wolverhampton Keys 73|Burnley Chimneys 72|Southampton Liners 70|Middlesbrough Steel 70|London Stevedores 68|Norwich Broads 68|Sheffield Crucible 68|Wrexham Miners 67|Birmingham Canals 67|Watford Junction 66|Black Country Springs 66|Swansea Copper 66|Bristol Harbourside 66|Derby Engines 66|Stoke Kilns 66|Preston Guild 65|Blackburn Looms 65|West London Arrows 65|Portsmouth Admirals 64|Cardiff Dockers 64|Greenwich Riverside 63|Bolton Spinners 63|Lincoln Minster 62
Leicester Hosiers 54|Luton Airmen 50|Huddersfield Tweed 49|Stockport Viaduct 49|Oxford Quills 48|Sheffield Anvils 48|Bradford Woolmen 47|Plymouth Lighthouse 47|Wycombe Chilterns 47|Peterborough Fens 46|Wigan Wharf 46|Barnsley Colliers 46|Reading Kennet 46|Stevenage Comets 46|Blackpool Lights 45|London Marshes 45|Mansfield Quarry 45|Doncaster Express 43|London Commons 43|Milton Keynes Grid 43|Nottingham Lace 43|Burton Coopers 42|Cambridge Scholars 41|Bromley Oaks 41
Barcelona Mosaico 94|Madrid Monarcas 93|Madrid Sol 88|Villarreal Hornos 84|Sevilla Azahar 84|Bilbao Astilleros 83|San Sebastián Concha 82|Vigo Rías 81|Sevilla Giralda 80|Barcelona Rambla 80|Madrid Vías 80|Valencia Naranjos 79|Pamplona Encierro 79|Getafe Aviadores 78|Vitoria Murallas 77|Valencia Azulejos 76|Coruña Faro 75|Elche Palmeral 75|Santander Bahía 74|Málaga Alcazaba 72
Girona Ponts 70|Mallorca Molinos 69|Almería Desierto 67|Las Palmas Volcán 67|Oviedo Mineros 64|Leganés Huertas 64|Castellón Costa 64|Valladolid Pisuerga 63|Granada Sierra 63|Gijón Sidreros 63|Burgos Catedral 63|Eibar Engranajes 62|Cádiz Carnaval 61|Albacete Navajas 61|Córdoba Patios 61|Tenerife Teide 60|Andorra Pirineos 60|Ceuta Estrecho 58|San Sebastián Concha B 58|Elda Zapateros 58|Sabadell Telers 57|Vigo Rías B 56
Ponferrada Templarios 45|León Vidrieras 45|Ferrol Almirantes 44|Lugo Muralla 43|Miranda Ferroviarios 46|Pontevedra Lérez 43|Bilbao Astilleros B 42|Barakaldo Hierro 41|Irún Frontera 41|Mérida Acueducto 41|Avilés Acero 41|Zamora Duero 41|Salamanca Dorada 40|Ourense Miño 40|Getxo Puente 39|Almendralejo Viñas 40|Cáceres Cigüeñas 39|Logroño Bodegas 38|Coruña Faro B 39|Coria Barqueros 36
Zaragoza Cierzo 50|Huesca Cumbres 48|Murcia Huerta 45|Cartagena Fragatas 45|Madrid Monarcas B 45|Madrid Sol B 44|Alcorcón Castillos 42|Villarreal Hornos B 43|Algeciras Muelle 42|Antequera Dólmenes 42|Alicante Postiguet 43|Ibiza Salinas 42|Teruel Torres 40|Tarragona Castells 43|Gràcia Vila 40|Sant Andreu Fàbrica 39|Majadahonda Pinos 38|Torremolinos Playa 38|Jaén Almazara 38|Águilas Cala 37
Milano Navigli 92|Milano Duomo 87|Torino Mole 87|Napoli Vesuvio 87|Roma Colosseo 86|Roma Tevere 85|Como Seta 85|Bergamo Mura 84|Bologna Portici 83|Firenze Ponti 79|Torino Officine 78|Udine Castello 77|Genova Caravelle 77|Sassuolo Piastrelle 77|Cagliari Bastione 76|Frosinone Colli 76|Parma Violetta 75|Lecce Barocca 75|Monza Circuito 75|Venezia Gondolieri 73
Cremona Liutai 68|Palermo Mercati 68|Verona Arena 67|Pisa Arno 66|Empoli Vetro 64|Genova Lanterna 63|Catanzaro Viadotto 63|Modena Motori 63|Cesena Malatesta 62|Stabia Terme 61|Bolzano Vette 61|Avellino Nocciole 60|Carrara Cave 60|Mantova Laghi 60|Vicenza Palladio 60|Padova Prato 59|Benevento Arco 59|Chiavari Ardesia 58|Arezzo Orafi 57|Ascoli Travertino 57
Brescia Mille 45|Cittadella Torrioni 45|Novara Risaie 40|Lecco Manzoni 42|Torino Mole U23 42|Renate Brughiera 41|Trento Adige 41|Milano Bovisa 40|Vercelli Mondine 39|Lumezzane Ottone 39|Carpi Maglia 42|Arzignano Concia 39|Crema Tortelli 39|Gorgonzola Martesana 39|Treviso Canali 39|Belluno Cime 38|Albino Valle 38|Ospitaletto Cascine 38|Carate Telai 36|Desenzano Lido 37
La Spezia Velieri 48|Pescara Trabocchi 47|Reggio Emilia Tricolore 46|Ravenna Mosaici 43|Perugia Cioccolato 42|Bergamo Mura U23 41|Pineto Dune 40|Amiata Castagni 40|Campobasso Monforte 41|Gubbio Ceri 40|San Benedetto Palme 40|Livorno Porto 41|Latina Palme 39|Guidonia Aviatori 39|Forlì Romagna 38|Sassari Candelieri 39|Pesaro Vele 39|Ostia Pineta 37|Vado Scoglio 37|Grosseto Butteri 38
Bari Levante 48|Catania Lava 47|Salerno Luci 47|Cosenza Busento 44|Crotone Colonna 43|Potenza Scale 42|Caserta Reggia 42|Casarano Ulivi 41|Cerignola Olive 42|Monopoli Gozzi 41|Foggia Grano 41|Milano Navigli U23 41|Giugliano Mele 39|Cava Borgo 39|Altamura Pane 39|Sorrento Limoni 39|Barletta Colosso 38|Picerno Rocca 38|Torre Annunziata Pasta 38|Scafati Sarno 36
München Isar 94|Dortmund Hochofen 88|Leverkusen Rheinufer 87|Leipzig Messe 86|Stuttgart Kessel 84|Freiburg Bächle 84|Frankfurt Türme 83|Kraichgau Reben 83|Mainz Gutenberg 79|Augsburg Weber 78|Berlin Spree 78|Gladbach Webstuhl 78|Bremen Roland 78|Köln Rheinbrücke 77|Hamburg Speicher 77|Gelsenkirchen Zeche 75|Elversberg Stollen 73|Paderborn Quellen 73
Wolfsburg Kanal 71|Heidenheim Schloss 68|Hamburg Kutter 68|Berlin Havel 67|Hannover Leine 66|Darmstadt Raketen 65|Kaiserslautern Pfalz 65|Nürnberg Burg 65|Bochum Stahl 65|Kiel Förde 63|Karlsruhe Fächer 62|Bielefeld Leinen 62|Magdeburg Halbkugel 62|Dresden Barock 61|Fürth Spiegel 60|Braunschweig Welfen 59|Osnabrück Frieden 58|Cottbus Kohle 58
Düsseldorf Altstadt 50|Münster Speichen 48|Essen Grubengold 48|Duisburg Binnenhafen 47|Rostock Leuchtturm 47|Regensburg Brücke 45|Saarbrücken Hütte 45|Ingolstadt Festung 44|Mannheim Quadrate 44|Verl Heide 45|Aachen Printen 43|Wiesbaden Kurhaus 44|Köln Veedel 44|Kraichgau Reben II 43|Stuttgart Kessel II 42|Würzburg Residenz 41|Köln Severin 40|Meppen Emsufer 40|Garbsen Moor 38|Großaspach Mühle 37
Paris Lumière 94|Marseille Calanques 85|Monaco Riviera 84|Lille Beffroi 83|Lyon Traboules 83|Lens Terrils 83|Strasbourg Cigognes 82|Rennes Granit 82|Paris Montmartre 80|Toulouse Briques 79|Nice Promenade 78|Brest Rade 78|Lorient Goélands 76|Auxerre Vignes 75|Angers Ardoise 74|Le Havre Falaises 72|Troyes Bonnetiers 72|Le Mans Vitesse 70
Saint-Étienne Rubans 67|Nantes Machines 67|Reims Bulles 66|Metz Mirabelles 65|Montpellier Garrigue 64|Saint-Ouen Puces 61|Guingamp Hortensias 60|Dunkerque Géants 60|Annecy Lac 60|Pau Gaves 59|Rodez Causses 59|Grenoble Sommets 58|Clermont Volcans 58|Laval Bocage 57|Nancy Stanislas 57|Dijon Moutarde 56|Sochaux Ateliers 56|Boulogne Harengs 56
Bastia Maquis 47|Amiens Hortillons 47|Caen Pommiers 45|Rouen Clochers 42|Versailles Jardins 41|Orléans Loire 41|Fleury Forêt 41|Valenciennes Forges 41|Concarneau Remparts 40|Le Puy Dentelle 39|Aubagne Santons 38|Bourg-en-Bresse Plumes 39|Villefranche Coteaux 38|Quevilly Quais 38|Cannes Mimosas 38|Paris Belleville 37|Thionville Acier 36|La Roche Moulins 36
Koziołki Poznań 77|Jura Częstochowa 76|Syrena Warszawa 75|Żubr Białystok 75|Szyb Zabrze 74|Fabryka Łódź 72|Latarnia Szczecin 71|Hejnał Kraków 70|Kopalnia Lubin 69|Łysogóry Kielce 69|Spodek Katowice 69|Lajkonik Kraków 69|Zamek Lublin 68|Radiostacja Gliwice 68|Skarpa Płock 68|Kuźnia Radom 66|Krasnal Wrocław 65|Planty Kraków 64
Neptun Gdańsk 60|Żagiel Gdynia 59|Kłos Nieciecza 59|Tramwaj Łódź 58|Kolumna Warszawa 58|Kometa Chorzów 56|Karolinka Bytom 56|Huta Legnica 55|Skrzydła Mielec 54|Zorza Grodzisk Maz. 53|Twierdza Głogów 53|Dąb Niepołomice 52|Podkowa Rzeszów 51|Szczyt Bielsko-Biała 51|Wieża Opole 50|Jutrzenka Siedlce 49|Ratusz Poznań 49|Parowóz Skierniewice 47
Żyrafa Tychy 43|Węgiel Łęczna 43|Brama Chojnice 40|Lach Nowy Sącz 40|Galicja Rzeszów 39|Ołówek Pruszków 39|Hartownia Stalowa Wola 38|Flisak Bydgoszcz 38|Spichlerz Grudziądz 38|Kombinat Kraków 37|Gondola Bielsko-Biała 37|Bryza Szczecin 37|Krasnal II Wrocław 36|Syrena II Warszawa 36|Śmigło Świdnik 36|Gorce Nowy Targ 35|Kruk Kleczew 35|Winnica Zielona Góra 34
Lisboa Azulejo 88|Porto Ribeira 87|Lisboa Colinas 86|Eindhoven Gloeilamp 85|İstanbul Kule 85|İstanbul Boğaz 84|Rotterdam Maas 83|Brugge Kant 82|Pireas Limani 82|Braga Escadaria 82|Bodø Nordlys 81|Saint-Gilles Tram 81|Praha Vltava 80|Amsterdam Grachten 80|Praha Orloj 79|İstanbul Martı 79|Herning Hede 79|Trabzon Fındık 79|Donieck Terykon 78|Athina Plaka 78|Alkmaar Kaas 78|København Nyhavn 78|Beograd Kalemegdan 78|Budapest Duna 77|Plzeň Sladovna 77|Glasgow Cranes 77|Athina Akropoli 77|Enschede Textiel 77|Zagreb Tramvaj 76|Salzburg Festspiel 76|Bruxelles Écluse 76|Gent Gravensteen 76|Nijmegen Waalbrug 75|Sint-Truiden Bloesem 75|Stavanger Fjord 73|Graz Uhrturm 73|Paphos Mosaics 73|Bergen Brygge 73|Edinburgh Castle 73|Aarhus Havn 73|Thun Aare 73|Linz Donauhafen 72|Lugano Riva 72|Craiova Olteni 72|Split Marjan 72|Farum Sø 72|Mjällby Fyr 72|Bratislava Dunaj 71|Celje Grad 71|Jablonec Sklárna 71|Nikosia Agora 70|Heraklion Labyrinth 70|Sofia Vitosha 70|Sofia Serdika 70|Beer Sheva Oasis 69|Lillestrøm Sag 68|Baku Alov 67|Almaty Alatau 66|Torres Vedras Moinhos 64|Kuopio Järvi 64|Banja Luka Vrbas 64|Riga Daugava 64|Jerewan Kaskad 62|Kaunas Santaka 62|Tbilisi Narikala 62|Rrogozhina Via 60|Gibraltar Strait 55|Escaldes Termal 50`
const national=`
Hiszpania 94|Francja 93|Anglia 92|Portugalia 89|Niemcy 88|Holandia 88|Belgia 87|Chorwacja 85|Włochy 85|Norwegia 85|Szwajcaria 84|Dania 83|Turcja 83|Austria 82|Ukraina 79|Szwecja 79|Grecja 79|Polska 78|Szkocja 78|Serbia 78|Czechy 78|Walia 77|Węgry 77|Słowacja 75|Rumunia 75|Irlandia 75|Bośnia i Hercegowina 75|Słowenia 74|Gruzja 74|Albania 74|Kosowo 73|Irlandia Północna 72|Islandia 72|Izrael 72|Macedonia Północna 71|Finlandia 71|Bułgaria 67|Czarnogóra 67|Armenia 65|Luksemburg 65|Białoruś 64|Kazachstan 63|Wyspy Owcze 62|Cypr 61|Łotwa 59|Estonia 59|Azerbejdżan 58|Litwa 56|Mołdawia 55|Malta 52|Andora 46|Gibraltar 42|Liechtenstein 40|San Marino 34`
const table=new Map((clubs+national).trim().split(/[|\n]/).map(text=>{
  const cut=text.lastIndexOf(' ')
  return [text.slice(0,cut),Number(text.slice(cut+1))]
}))
for(const [name,,,,power] of newClubs90)table.set(name,power)
const guests=new Map(guests83.map(g=>[g.name,g.power]))
export function rating31(name){return table.get(name)??guests.get(name)}
export const base31=teams.map(([name])=>rating31(name))
// v90: the clubs that came later. The numbers between are countries, they have no place here.
newClubs90.forEach(([,,,,power],i)=>base31[firstClub90+i]=power)
const bound=(x,a,b)=>Math.min(b,Math.max(a,x))
// Lowest, average and highest starting strength of one country's division level.
export function band31(country,tier){
  const values=leagues.filter(l=>l[1]===country&&l[2]===tier).flatMap(l=>l[3]).map(id=>base31[id])
  return {low:Math.min(...values),mean:values.reduce((a,b)=>a+b,0)/values.length,high:Math.max(...values)}
}
const homeTier=new Map(leagues.flatMap(([,n,tier,ids])=>ids.map(id=>[id,[n,tier]])))
// A club that changed level is rebuilt over time. Its history keeps pulling it
// home, the money of the new division pulls it towards that division's average.
export function anchor31(id,tier){
  const base=base31[id],home=homeTier.get(id)
  if(!home||home[1]===tier)return base
  const {mean}=band31(home[0],tier)
  return Math.round(.45*base+.55*mean)
}
// Strength for a save created before the shared scale existed.
export function calibrate31(power,divisions){
  base31.forEach((base,id)=>power[id]=base)
  divisions.forEach((ids,d)=>{for(const id of ids)power[id]=settle31(id,leagues[d][1],leagues[d][2],anchor31(id,leagues[d][2]))})
  return power
}
// Promoted sides strengthen the squad at once, relegated sides sell players.
export function settle31(id,country,tier,value){
  const home=homeTier.get(id)
  if(home&&home[1]===tier)return value
  const {low,high}=band31(country,tier)
  return Math.round(bound(value,low-4,high+2))
}
// One summer. Form moves a little, the anchor keeps giants big and minnows small.
export function season31(id,power,country,tier,roll,push=0){
  const next=power+.3*(anchor31(id,tier)+push-power)+(roll-.5)*5
  return bound(settle31(id,country,tier,Math.round(next)),20,97)
}
export function nation31(id,power,roll,push=0,anchor=base31[id]){
  return bound(Math.round(power+.35*(anchor+push-power)+(roll-.5)*3),20,97)
}
// Expected goals of a side against an opponent. Venue: 1 home, 0 neutral, -1 away.
export function goals31(own,rival,venue=0){
  return bound((1.31+venue*.17)*Math.exp((own-rival)*.036),.12,5.2)
}
export function penalties31(a,b){return .5+bound((a-b)*.006,-.14,.14)}
