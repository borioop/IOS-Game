// v88: a final is played on neutral ground. The cup of a country has one stadium for
// ever, a European final another city every spring, the way the federations plan it.
// No venue has a name here: a city and its seats say enough.
import {leagues,cups90} from './lands90.mjs'
// The domestic cups, in the order of the six countries: city, country, seats. The cups of
// v90 have their final in the plan of the country, under the full name of the cup.
const home88={
 Polska:['Warszawa','Polska',58580],Anglia:['Londyn','Anglia',90000],Hiszpania:['Sewilla','Hiszpania',70000],
 Włochy:['Rzym','Włochy',70634],Niemcy:['Berlin','Niemcy',74475],Francja:['Paryż','Francja',81338],
 ...Object.fromEntries(cups90.map(c=>[c.name,c.final]))
}
// The three European finals. The first three springs are the ones already awarded for 2027 to 2029.
const europe88=[
 [['Madryt','Hiszpania',70692],['Monachium','Niemcy',75024],['Barcelona','Hiszpania',105000],['Londyn','Anglia',90000],['Rzym','Włochy',70634],['Lizbona','Portugalia',68100],['Paryż','Francja',81338],['Stambuł','Turcja',74753],['Mediolan','Włochy',75817],['Berlin','Niemcy',74475],['Cardiff','Walia',73930],['Budapeszt','Węgry',67215]],
 [['Frankfurt','Niemcy',60100],['Bukareszt','Rumunia',55634],['Belgrad','Serbia',52000],['Dublin','Irlandia',51711],['Bilbao','Hiszpania',53331],['Warszawa','Polska',58580],['Glasgow','Szkocja',51866],['Lyon','Francja',59186],['Ateny','Grecja',69618],['Sztokholm','Szwecja',50653],['Baku','Azerbejdżan',69870],['Rotterdam','Holandia',47500],['Gelsenkirchen','Niemcy',62271]],
 [['Stambuł','Turcja',42590],['Turyn','Włochy',41507],['Budapeszt','Węgry',67215],['Wrocław','Polska',42771],['Kopenhaga','Dania',38065],['Wiedeń','Austria',50865],['Praga','Czechy',19370],['Oslo','Norwegia',27182],['Porto','Portugalia',50033],['Helsinki','Finlandia',36251],['Zagrzeb','Chorwacja',24851],['Lipsk','Niemcy',47800],['Bratysława','Słowacja',22500],['Tbilisi','Gruzja',54202]]
]
// Which clubs live in a city that hosts a European final.
const local88={
 Madryt:/^Madrid/,Monachium:/^München/,Barcelona:/^Barcelona/,Londyn:/^(North |South |West )?London|^(Putney|Lea Valley|Greenwich|Bromley)/,Rzym:/^Roma/,Lizbona:/^Lisboa/,
 Paryż:/^Paris/,Stambuł:/^İstanbul/,Mediolan:/^Milano/,Berlin:/^Berlin/,Cardiff:/^Cardiff/,Budapeszt:/^Budapest/,Frankfurt:/^Frankfurt/,Belgrad:/^Beograd/,Bilbao:/^Bilbao/,
 Warszawa:/Warszawa/,Glasgow:/^Glasgow/,Lyon:/^Lyon/,Ateny:/^(Athina|Pireas)/,Baku:/^Baku/,Rotterdam:/^Rotterdam/,Gelsenkirchen:/^Gelsenkirchen/,Turyn:/^Torino/,Wrocław:/Wrocław/,
 Kopenhaga:/^(København|Farum)/,Praga:/^Praha/,Porto:/^Porto/,Zagrzeb:/^Zagreb/,Lipsk:/^Leipzig/,Bratysława:/^Bratislava/,Tbilisi:/^Tbilisi/
}
export const cities88=[...new Set([...Object.values(home88),...europe88.flat()].map(v=>v[0]))]
// The biggest ground of the countries that host a tournament outside Europe.
export const seats88={'Arabia Saudyjska':92000,USA:82500,Argentyna:85018,Australia:83500,Ekwador:59283,Kolumbia:46788,Chile:48665,Brazylia:78838,Peru:80093,Meksyk:87523,Kanada:54500,Kostaryka:35062,
 Kenia:60000,RPA:94736,Egipt:75000,Nigeria:60491,Algieria:75000,Senegal:50000,Ghana:40000,Kamerun:60000,Tunezja:60000,Maroko:75600,Angola:48500,'Zjednoczone Emiraty Arabskie':43206,Japonia:72327,Chiny:72000,Katar:88966,
 'Nowa Zelandia':50000,Fidżi:15000,'Papua-Nowa Gwinea':14800,'Wyspy Salomona':10000,'Nowa Kaledonia':16000,Samoa:12000}
const cups88=['Liga Elity','Puchar Kontynentu','Puchar Odkrywców']
// One tie left, and it settles the trophy. English play-offs end in the capital as well.
export function final88(t){
 if(!t||t.pairs?.length!==1)return false
 if(t.kind==='playoff')return !!t.four&&t.round>0&&leagues[t.d]?.[1]===1
 return (t.kind==='cup'||t.kind==='world')&&t.alive?.length===2&&t.round>=(t.phase||0)
}
// v90: the stadium of a final can be the ground of a club. When that club plays in it,
// it is at home, and only the other side is a guest.
export const hosted90=t=>final88(t)&&t.kind==='cup'&&cups90.some(c=>c.name===t.name&&t.pairs[0].includes(c.final[3]))
export const nobody90=t=>final88(t)&&!hosted90(t)
const place=([city,country,capacity])=>({city,country,capacity})
// The city of a club final. The European one is never the city of a finalist.
export function arena88(t,season,names=[]){
 const cup=cups88.indexOf(t.name)
 if(t.kind!=='world'||cup<0)return place(home88[t.name]||home88[t.kind==='playoff'?'Anglia':String(t.name).split(' · ')[1]]||home88.Anglia)
 const list=europe88[cup],free=v=>!names.some(n=>local88[v[0]]?.test(n))
 const from=season<=3?season-1:3+(season-4)%(list.length-3)
 // The substitute comes from the other half of the list, so no city has two finals in a row.
 for(let i=0;i<list.length;i++){const v=list[(from+(i?(list.length>>1)+i-1:0))%list.length];if(free(v))return place(v)}
}
