// v88: a final is played on neutral ground. The cup of a country has one stadium for
// ever, a European final another city every spring, the way the federations plan it.
// No venue has a name here: a city and its seats say enough.
import {teams} from './season26.mjs'
import {leagues,cups90,bars90,step90,teams90,firstClub90,semis96} from './lands90.mjs'
// The domestic cups, in the order of the six countries: city, country, seats. The cups of
// v90 have their final in the plan of the country, under the full name of the cup.
const home88={
 Polska:['Warszawa','Polska',58580],Anglia:['Londyn','Anglia',90000],Hiszpania:['Sewilla','Hiszpania',70000],
 Włochy:['Rzym','Włochy',70634],Niemcy:['Berlin','Niemcy',74475],Francja:['Paryż','Francja',81338],
 ...Object.fromEntries(cups90.filter(c=>c.final).map(c=>[c.name,c.final]))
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
 Kopenhaga:/^(København|Farum)/,Praga:/^Praha/,Porto:/^Porto/,Zagrzeb:/^Zagreb/,Lipsk:/^Leipzig/,Bratysława:/^Bratislava/,Tbilisi:/^Tbilisi/,Bukareszt:/^(București|Voluntari|Popești|Chiajna)/,Dublin:/^(Dublin|Inchicore|Tallaght|Dún Laoghaire)/,Sztokholm:/^(Stockholm|Solna|Bromma)/,Wiedeń:/^(Wien|Floridsdorf|Favoriten)/,Oslo:/^Oslo/
}
export const cities88=[...new Set([...Object.values(home88),...europe88.flat(),...cups90.flatMap(c=>c.finals||[]),...bars90.flatMap(b=>b.arena?[b.arena[0],b.arena[1].at]:[])].map(v=>v[0]))]
// The biggest ground of the countries that host a tournament outside Europe.
export const seats88={'Arabia Saudyjska':92000,USA:82500,Argentyna:85018,Australia:83500,Ekwador:59283,Kolumbia:46788,Chile:48665,Brazylia:78838,Peru:80093,Meksyk:87523,Kanada:54500,Kostaryka:35062,
 Kenia:60000,RPA:94736,Egipt:75000,Nigeria:60491,Algieria:75000,Senegal:50000,Ghana:40000,Kamerun:60000,Tunezja:60000,Maroko:75600,Angola:48500,'Zjednoczone Emiraty Arabskie':43206,Japonia:72327,Chiny:72000,Katar:88966,
 'Nowa Zelandia':50000,Fidżi:15000,'Papua-Nowa Gwinea':14800,'Wyspy Salomona':10000,'Nowa Kaledonia':16000,Samoa:12000}
const cups88=['Liga Elity','Puchar Kontynentu','Puchar Odkrywców']
// One tie left, and it settles the trophy. English play-offs end in the capital as well.
export function final88(t){
 if(!t?.pairs?.length)return false
 // v95: the last match of some play-offs is a single one on neutral ground.
 // v96: a list names the steps on neutral ground (Ireland: the final and the last match).
 if(t.bar90)return Array.isArray(t.bar90.neutral)?t.bar90.neutral.includes(step90(t).step):!!t.bar90.neutral&&step90(t).step===t.bar90.play.length-1
 if(t.kind==='playoff')return !!t.four&&t.pairs.length===1&&t.round>0&&leagues[t.d]?.[1]===1
 // v96: the knock-out of the summer cup of the north is played in the USA at grounds the organisers choose (2026:
 // three of the four quarter-finals away from the U.S. club's own stadium), so no side is at home.
 if(t.summer96)return t.round>=t.phase
 // v96: the semi-finals at the ground of the final.
 if(semis96.includes(t.name)&&t.alive?.length<=4&&t.pairs.length<=2)return true
 // v96: a super cup at the champion's ground has a host.
 if(t.super96===2)return false
 // The league cup of Portugal ends in one town: the semi-finals and the final.
 const own=t.kind==='cup'&&cups90.find(c=>c.name===t.name),town=own?.neutral
 // Stage 3: some cups end at the ground of a finalist (one match, or two legs).
 if(own?.home)return false
 if(town&&t.alive?.length<=town)return true
 return (t.kind==='cup'||t.kind==='world')&&t.pairs.length===1&&t.alive?.length===2&&t.round>=(t.phase||0)
}
// v90: the stadium of a final can be the ground of a club. When that club plays in it,
// it is at home, and only the other side is a guest.
export const hosted90=t=>final88(t)&&t.kind==='cup'&&cups90.some(c=>c.name===t.name&&t.pairs[0].includes(c.final?.[3]))
export const nobody90=t=>final88(t)&&!hosted90(t)
const name88=id=>(teams[id]||teams90[id-firstClub90])[0]
const place=([city,country,capacity])=>({city,country,capacity})
const spares=cup=>cup.spare?.map(x=>({...x,for:x.for.map(name88),local:x.local.map(name88)}))
// The city of a club final. The European one is never the city of a finalist.
export function arena88(t,season,names=[]){
 const cup=t.name==='Superpuchar Elity'?2:cups88.indexOf(t.name)
 // v95: another town when a finalist would be at home, unless its opponent lives in the spare one.
 const spare=(row,list)=>place(list?.find(x=>names.some(n=>x.for.includes(n))&&!names.some(n=>x.local.includes(n)))?.at||row)
 if(t.bar90){
  const {arena}=t.bar90,own=cups90.find(c=>c.land===leagues[t.d][1]&&!c.zone)
  return arena?place(names.some(n=>new RegExp(arena[1].when).test(n))?arena[1].at:arena[0]):own?spare(own.final,spares(own)):place(home88.Anglia)
 }
 const own=cups90.find(c=>c.name===t.name)
 // Stage 3: the final of a continent moves on every year, and is never the town of a finalist.
 if(own?.finals){const list=own.finals;for(let i=0;i<list.length;i++){const v=list[(season+i)%list.length];if(!names.some(n=>n.startsWith(v[0].split(' ')[0])))return place(v)}}
 // Audit A5: a cup with every tie on neutral ground: a town that is home to neither club, the final in its own.
 if(own?.grounds&&t.alive?.length>2){const list=own.grounds.filter(v=>!names.some(n=>n.startsWith(v[0])));return place(list[names.join('').length%list.length])}
 if(own)return spare(own.final,spares(own))
 if(cup<0||t.kind!=='world'&&t.name!=='Superpuchar Elity')return place(home88[t.name]||home88[t.kind==='playoff'?'Anglia':String(t.name).split(' · ')[1]]||home88.Anglia)
 const list=europe88[cup],free=v=>!names.some(n=>local88[v[0]]?.test(n))
 const from=season<=3?season-1:3+(season-4)%(list.length-3)
 // The substitute comes from the other half of the list, so no city has two finals in a row.
 for(let i=0;i<list.length;i++){const v=list[(from+(i?(list.length>>1)+i-1:0))%list.length];if(free(v))return place(v)}
}
