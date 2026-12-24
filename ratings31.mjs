import {teams,leagues} from './season26.mjs'
// One strength scale for clubs and national teams, 1 to 99. Anchors: results
// of the 2025/26 season, the first half of 2026/27, the 2026 World Cup and the
// autumn 2026 world ranking. A gap of ten points is a clear favourite.
const clubs=`
North London Gunners 94|Manchester Sky Blues 92|Merseyside Reds 90|Chelsey London 88|Aston Villans 86|Newcastle Magpies 85|Manchester Reds 84|Tottenham Spurs 84|Brighton Seagulls 84|Bournemouth Cherries 83|Nottingham Foresters 82|Fullham Cottagers 82|Brentford Bees 82|Evertonia Liverpool 82|Crystal Eagles 81|Leeds Whites 79|Sunderland Wearside 79|Coventry Sky Blues 77|Ipswich Tractors 76|Hull Tigers 74
East London Hammers 74|Wolverhampton Wolves 73|Burnley Clarets 72|Southampton Saints 70|Middlesboro Teesside 70|Millwall Lions 68|Norwich Canaries 68|Sheffield Blades 68|Wrexham Dragons 67|Birmingham Blues 67|Watford Hornets 66|West Bromwich Baggies 66|Swansea Swans 66|Bristol Robins 66|Derby Rams 66|Stoke Potters 66|Preston Northenders 65|Blackburn Rowers 65|West London Hoops 65|Portsmouth Pompey 64|Cardiff Bluebirds 64|Charlton Addicks 63|Bolton Wanderes 63|Lincoln Imps 62
Leicester Foxes 54|Luton Hatters 50|Huddersfield Terriers 49|Stockport Hatmakers 49|Oxford Yellows 48|Sheffield Owls 48|Bradford Bantams 47|Plymouth Pilgrims 47|Wycombe Chairboys 47|Peterborough Posh 46|Wigan Latics 46|Barnsley Tykes 46|Reading Royals 46|Stevenage Boro 46|Blackpool Tangerines 45|Leyton Orientals 45|Mansfield Stags 45|Doncaster Rowers 43|Wimbledon Wombles 43|Milton Keynes Dones 43|Nottingham County Magpies 43|Burton Brewers 42|Cambridge Ambers 41|Bromley Ravens 41
Barcelona Blaugrana 94|Royal Madrid 93|Madrid Rojiblancos 88|Villarreal Submarino 84|Betis Verdiblancos 84|Bilbao Leones 83|Sociedad San Sebastian 82|Vigo Celtas 81|Sevilla Nervion 80|Espanol Barcelona 80|Vallecas Rayos 80|Valencia Che 79|Pamplona Rojillos 79|Getafe Azulones 78|Vitoria Babazorros 77|Levante Granotas 76|Coruna Blanquiazul 75|Elche Franjiverdes 75|Santander Racing 74|Malaga Boquerones 72
Girona Blanc-i-Vermells 70|Mallorca Bermellones 69|Almeria Indalicos 67|Las Palmas Canarios 67|Oviedo Carbayones 64|Leganes Pepineros 64|Castellon Albinegros 64|Valladolid Pucela 63|Granada Nazaries 63|Gijon Sporting 63|Burgos Blanquinegros 63|Eibar Armeros 62|Cadiz Amarillos 61|Albacete Manchego 61|Cordoba Califas 61|Tenerife Chicharreros 60|Andorra Tricolor 60|Ceuta Caballas 58|Sociedad San Sebastian B 58|Elda Azulgrana 58|Sabadell Arlequins 57|Vigo Celtas B 56
Ponferrada Bercianos 45|Leon Cultural 45|Ferrol Racing 44|Lugo Albivermellos 43|Miranda Jabatos 46|Pontevedra Granates 43|Bilbao Leones B 42|Barakaldo Gualdinegros 41|Irun Union 41|Merida Romanos 41|Aviles Blanquiazules 41|Zamora Rojiblancos 41|Salamanca Unidos 40|Ourense Termal 40|Getxo Arenas 39|Almendralejo Extremadura 40|Caceres Verdes 39|Logrono Riojanos 38|Coruna Blanquiazul B 39|Coria Celestes 36
Zaragoza Leones Blanquillos 50|Huesca Oscenses 48|Murcia Pimentoneros 45|Cartagena Albinegros 45|Royal Madrid B 45|Madrid Rojiblancos B 44|Alcorcon Alfareros 42|Villarreal Submarino B 43|Algeciras Albirrojos 42|Antequera Verdiblancos 42|Alicante Hercules 43|Ibiza Celestes 42|Teruel Mudejar 40|Tarragona Grana 43|Gracia Europa 40|Sant Andreu Quadribarrats 39|Majadahonda Rayos 38|Torremolinos Juventud 38|Jaen Olivareros 38|Aguilas Costa Calida 37
Milano Nerazzurri 92|Milano Rossoneri 87|Torino Bianconeri 87|Napoli Partenopei 87|Roma Giallorossi 86|Roma Biancocelesti 85|Como Lario 85|Bergamo Dea 84|Bolonia Rossoblu 83|Firenze Viola 79|Torino Granata 78|Udine Friuli 77|Genova Grifone 77|Sassuolo Neroverdi 77|Cagliari Sardegna 76|Frosinone Ciociaria 76|Parma Crociati 75|Lecce Salento 75|Monza Brianza 75|Venezia Laguna 73
Cremona Grigiorossi 68|Palermo Rosanero 68|Verona Scaligeri 67|Pisa Torre 66|Empoli Azzurri 64|Genova Blucerchiati 63|Catanzaro Aquile 63|Modena Canarini 63|Cesena Cavallucci 62|Stabia Vespe 61|Bolzano Alto Adige 61|Avellino Irpinia 60|Carrara Marmo 60|Mantova Virgiliani 60|Vicenza Berici 60|Padova Biancoscudati 59|Benevento Stregoni 59|Chiavari Entela 58|Arezzo Cavallino 57|Ascoli Picchio 57
Brescia Leonessa 45|Cittadella Mura 45|Novara Piemonte 40|Lecco Lago 42|Torino Bianconeri U23 42|Renate Pantere 41|Trento Tridentum 41|Alcion Milano 40|Vercelli Bianchi 39|Lumezzane Valgobbia 39|Carpi Biancorossi 42|Arzignano Chiampo 39|Crema Pergolese 39|Gorgonzola Giana 39|Treviso Marca 39|Belluno Dolomiti 38|Albino Seriana 38|Ospitaletto Orange 38|Carate Folgore 36|Desenzano Garda 37
La Spezia Golfo 48|Pescara Delfini 47|Reggio Emilia Granata 46|Ravenna Bizantini 43|Perugia Grifo 42|Bergamo Dea U23 41|Pineto Adriatico 40|Pianesa Amiata 40|Campobasso Molise 41|Gubbio Eugubini 40|San Benedetto Riviera 40|Livorno Amaranto 41|Latina Pontina 39|Guidonia Monti 39|Forli Galletti 38|Sassari Torri 39|Pesaro Rossini 39|Ostia Lido 37|Vado Liguria 37|Grosseto Maremma 38
Bari Biancorossi 48|Catania Etna 47|Salerno Granata 47|Cosenza Sila 44|Crotone Pitagorici 43|Potenza Lucania 42|Caserta Falchetti 42|Casarano Serpi 41|Cerignola Audaci 42|Monopoli Gabbiani 41|Foggia Satanelli 41|Milano Nerazzurri U23 41|Giugliano Tigri 39|Cava Aquilotti 39|Altamura Murgia 39|Sorrento Costiera 39|Barletta Disfida 38|Picerno Melandro 38|Torre Annunziata Bianchi 38|Scafati Gialloblu 36
Bavaria München 94|Dortmund Schwarzgelb 88|Werkself Leverkusen 87|Leipzig Bullen 86|Stuttgart Schwaben 84|Breisgau Freiburg 84|Adler Frankfurt 83|Kraichgau Hoffenheim 83|Mainz Nullfünf 79|Fuggerstadt Augsburg 78|Eisern Berlin 78|Fohlen Mönchengladbach 78|Weser Bremen 78|Domstadt Köln 77|Hamburg Rothosen 77|Königsblau Gelsenkirchen 75|Kaiserlinde Elversberg 73|Ostwestfalen Paderborn 73
Wolfsburg Wölfe 71|Brenz Heidenheim 68|Sankt Pauli Kiez 68|Herta Berlin 67|Hannover 1896 66|Lilien Darmstadt 65|Kaiserslautern Rote Teufel 65|Club Nürnberg 65|Bochum 1848 65|Störche Kiel 63|Wildpark Karlsruhe 62|Teutoburg Bielefeld 62|Börde Magdeburg 62|Elbe Dresden 61|Kleeblatt Fürth 60|Löwen Braunschweig 59|Lila-Weiß Osnabrück 58|Lausitz Cottbus 58
Düsseldorf 95 50|Adlerträger Münster 48|Hafenstraße Essen 48|Zebras Duisburg 47|Kogge Rostock 47|Donau Regensburg 45|Saarland Saarbrücken 45|Schanzer Ingolstadt 44|Kurpfalz Mannheim 44|SpVg Verl 45|Kaiserstadt Aachen 43|Taunus Wiesbaden 44|Höhenberg Köln 44|Kraichgau Hoffenheim II 43|Stuttgart Schwaben II 42|Mainfranken Würzburg 41|Südstadt Köln 40|Emsland Meppen 40|Garbsen-Havelse 38|Dorfklub Großaspach 37
Paris Rouge-Bleu 94|Olympic Marseille 85|Monaco Principauté 84|Lille Métropole 83|Olympic Lyon 83|Racing Lens Artois 83|Racing Strasburg 82|Rennes Bretagne 82|Paris Football Cité 80|Toulouse Violets 79|Nice Côte d'Azur 78|Brest Armorique 78|Lorient Merlus 76|Auxerre Jeunesse 75|Angers Anjou 74|Le Havre Océane 72|Troyes Champagne 72|Le Mans Sarthe 70
Saint-Étienne Verts 67|Nantes Canaris 67|Reims Champagne 66|Metz Lorraine 65|Montpellier Hérault 64|Étoile Rouge Saint-Ouen 61|Guingamp Armor 60|Dunkerque Littoral 60|Annecy Haute-Savoie 60|Pau Béarn 59|Rodez Aveyron 59|Grenoble Alpes 58|Clermont Auvergne 58|Laval Mayenne 57|Nancy Ducale 57|Dijon Bourgogne 56|Sochaux Lionceaux 56|Boulogne Côte d'Opale 56
Bastia Corsica 47|Amiens Picardie 47|Caen Normandie 45|Rouen Diables 42|Versailles Royal 41|Orléans Loiret 41|Fleury Essonne 41|Valenciennes Hainaut 41|Concarneau Thoniers 40|Le Puy Velay 39|Aubagne Provence 38|Bourg-en-Bresse Ain 39|Villefranche Calade 38|Quevilly Seine 38|Cannes Croisette 38|Paris Treize 37|Thionville Moselle 36|La Roche Vendée 36
Lechici Poznań 77|Rakovia Częstochowa 76|Legion Warszawa 75|Jagiellonka Białystok 75|Górnicy Zabrze 74|Widzewiacy Łódź 72|Portowcy Szczecin 71|Krakovia Kraków 70|Miedziowi Lubin 69|Koroniarze Kielce 69|Gieksa Katowice 69|Wiślacy Kraków 69|Motorowcy Lublin 68|Piastowie Gliwice 68|Nafciarze Płock 68|Radomianie Radom 66|Ślązacy Wrocław 65|Wieczyści Kraków 64
Lechiści Gdańsk 60|Arkadia Gdynia 59|Słoniki Nieciecza 59|Ełkaesiacy Łódź 58|Czarne Koszule Warszawa 58|Niebiescy Chorzów 56|Polonika Bytom 56|Miedzianka Legnica 55|Stalowcy Mielec 54|Pogoniarze Grodzisk Mazowiecki 53|Chrobrzy Głogów 53|Żubry Niepołomice 52|Stalówka Rzeszów 51|Beskidy Bielsko-Biała 51|Odrzanie Opole 50|Pogonia Siedlce 49|Warciarze Poznań 49|Unici Skierniewice 47
Tyszanie Tychy 43|Górnicy Łęczna 43|Chojniczanie Chojnice 40|Sandecjusz Nowy Sącz 40|Resoviacy Rzeszów 39|Zniczowcy Pruszków 39|Stalowcy Stalowa Wola 38|Zawiszacy Bydgoszcz 38|Olimpijczycy Grudziądz 38|Hutnicy Kraków 37|Rekordziści Bielsko-Biała 37|Świtowcy Szczecin 37|Ślązacy II Wrocław 36|Legion II Warszawa 36|Aviator Świdnik 36|Podhalanie Nowy Targ 35|Sokoły Kleczew 35|Lechiści Zielona Góra 34
Sportivo Lisboa 88|Dragões Porto 87|Águias Lisboa 86|Eindhoven PSW 85|Galata Istanbul 85|Fener Kadıköy 84|Feijenoord Rotterdam 83|Brugge Blauw-Zwart 82|Olimpos Pireus 82|Bracara Minho 82|Glimt Bodo 81|Unie Saint-Gilles 81|Slavoj Praha 80|Ajaks Amsterdam 80|Spartan Praha 79|Beşik Istanbul 79|Midtjylland Ulvene 79|Trabzon Karadeniz 79|Szachtar Donbas 78|AEK Ateny Dikefalos 78|Alkmaar Zaan 78|København Løverne 78|Zvezda Beograd 78|Ferenc Budapeszt 77|Victoria Pilzno 77|Glasgow Celts 77|Panathenaikos Ateny 77|Twenthe Enschede 77|Dynamo Zagrzeb 76|Salzburg Bullen 76|Anderlecht Mauves 76|Gent Buffalo's 76|Nijmegen NEK 75|Sint-Truiden Kanaries 75|Vikingene Stavanger 73|Sturmwind Graz 73|Paphos United 73|Bergen Brann 73|Edinburgh Hearts 73|Aarhus GF Hvide 73|Thun Oberland 73|Linzer ASK 72|Lugano Bianconeri 72|Universitar Craiova 72|Hajduci Split 72|Nordsjælland Farum 72|Mjällby Listerlandet 72|Slovania Bratislava 71|Celjski Grofje 71|Jablonec Nisa 71|Omonoia Nikozja 70|OFH Heraklion 70|Lewski Sofia Sini 70|CSK Sofia Armejci 70|Hapoel Beer Szewa Negev 69|Lillestrom Kanari 68|Sabah Baku FK 67|Kajrat Ałmaty 66|Torres Vedras SC 64|Kuopio PS 64|Borci Banja Luka 64|Ryga City 64|Ararat Erywań AA 62|Żalgiris Kowno 62|Iberia Tbilisi 62|Egnatia Rrogozhina 60|Gibraltar Red Imps 55|Inter Escaldes Andorra 50`
const national=`
Hiszpania 94|Argentyna 93|Francja 93|Anglia 92|Brazylia 90|Maroko 89|Portugalia 89|Niemcy 88|Holandia 88|Belgia 87|Kolumbia 86|Chorwacja 85|Włochy 85|Norwegia 85|Szwajcaria 84|Meksyk 84|Japonia 84|Senegal 84|Urugwaj 84|USA 83|Dania 83|Ekwador 83|Turcja 83|Austria 82|Wybrzeże Kości Słoniowej 81|Korea Południowa 80|Algieria 80|Kanada 80|Nigeria 80|Australia 79|Iran 79|Egipt 79|Paragwaj 79|Ukraina 79|Szwecja 79|Grecja 79|Polska 78|Szkocja 78|Serbia 78|Czechy 78|Walia 77|Węgry 77|Kamerun 77|Ghana 76|Tunezja 75|Słowacja 75|Rumunia 75|Irlandia 75|Bośnia i Hercegowina 75|Uzbekistan 75|Panama 74|Peru 74|Słowenia 74|Gruzja 74|Albania 74|Chile 73|Arabia Saudyjska 73|Kosowo 73|Katar 72|Irlandia Północna 72|Islandia 72|Izrael 72|Kostaryka 71|Macedonia Północna 71|Finlandia 71|Jamajka 69|Bułgaria 67|Czarnogóra 67|Armenia 65|Luksemburg 65|Białoruś 64|Kazachstan 63|Wyspy Owcze 62|Cypr 61|Łotwa 59|Estonia 59|Azerbejdżan 58|Litwa 56|Mołdawia 55|Malta 52|Andora 46|Gibraltar 42|Liechtenstein 40|San Marino 34`
const table=new Map((clubs+national).trim().split(/[|\n]/).map(text=>{
  const cut=text.lastIndexOf(' ')
  return [text.slice(0,cut),Number(text.slice(cut+1))]
}))
export function rating31(name){return table.get(name)}
export const base31=teams.map(([name])=>rating31(name))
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
  for(let id=0;id<base31.length;id++)power[id]=base31[id]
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
export function nation31(id,power,roll,push=0){
  return bound(Math.round(power+.35*(base31[id]+push-power)+(roll-.5)*3),20,97)
}
// Expected goals of a side against an opponent. Venue: 1 home, 0 neutral, -1 away.
export function goals31(own,rival,venue=0){
  return bound((1.31+venue*.17)*Math.exp((own-rival)*.036),.12,5.2)
}
export function penalties31(a,b){return .5+bound((a-b)*.006,-.14,.14)}
