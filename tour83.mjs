// v83: the seasons of the national teams on six continents. Every continent has its own
// qualifiers and its own championship, on the days the real ones are played: the windows
// of September and October, of November and of March, the summer, and the winter for Asia.
// Europe is always played out in full, the player's own continent as well. The rest of
// the world is decided by strength and a bit of luck.
import {teams,nationGroups} from './season26.mjs'
import {guests83} from './nations83.mjs'
const base=teams.length
const range=n=>Array.from({length:n},(_,i)=>i)
const ids83={EU:[],SA:[],NA:[],AF:[],AS:[],OC:[]}
guests83.forEach((g,i)=>ids83[g.zone].push(base+i))
const europe=teams.map((t,i)=>[t,i]).filter(([t,i])=>i>=base-Object.values(nationGroups).flat().length)
ids83.EU=europe.map(([,i])=>i)
const byName=new Map([...europe.map(([t,i])=>[t[0],i]),...guests83.map((g,i)=>[g.name,base+i])])
export const nationId83=name=>byName.get(name)
export const zone83=id=>id<base?'EU':guests83[id-base]?.zone
export const sides83=zone=>ids83[zone]
// The windows of a season: autumn, November, March and June.
const W1=[75,81,88,98],W2=[161,168],W3=[377,385],W4=[508,518]
const windows=[[72,104],[158,174],[374,388]]
// Clubs rest while the countries play: a date inside a window moves to the first week after it.
export const clear83=date=>{const hit=windows.find(([a,b])=>date>a&&date<b);return hit?Math.ceil(hit[1]/10)*10+date%10:date}
// The weeks of a league: before and after Christmas, without the windows of the countries.
export function weeks83(n,later){
 const all=Array.from({length:23},(_,i)=>10*(i+1+24*later)).filter(d=>clear83(d)===d),more=(later?[405,305,355]:[115,185,35,145,205]).slice(0,Math.max(0,n-all.length))
 const free=all.concat(more).sort((a,b)=>a-b)
 return Array.from({length:n},(_,i)=>free[Math.round(i*(free.length-1)/(n-1))])
}
export const cups83={world:'Mistrzostwa świata',EU:'Mistrzostwa Europy',SA:'Mistrzostwa Ameryki Południowej',NA:'Mistrzostwa Ameryki Północnej',AF:'Mistrzostwa Afryki',AS:'Mistrzostwa Azji',OC:'Mistrzostwa Oceanii'}
// The first match of every championship in the calendar of a season.
export const opens83={world:506,EU:508,SA:508,NA:520,AF:524,AS:234,OC:548}
// The same titles in full, because every language has its own word for each of them:
// the medal of one title, the medal of both, the champions.
const titles83={
 EU:['Mistrzostwo Europy','Mistrz świata i Europy','Mistrzowie Europy'],SA:['Mistrzostwo Ameryki Południowej','Mistrz świata i Ameryki Południowej','Mistrzowie Ameryki Południowej'],
 NA:['Mistrzostwo Ameryki Północnej','Mistrz świata i Ameryki Północnej','Mistrzowie Ameryki Północnej'],AF:['Mistrzostwo Afryki','Mistrz świata i Afryki','Mistrzowie Afryki'],
 AS:['Mistrzostwo Azji','Mistrz świata i Azji','Mistrzowie Azji'],OC:['Mistrzostwo Oceanii','Mistrz świata i Oceanii','Mistrzowie Oceanii']
}
// The continent of the player's country, for medals and headlines.
const mine83=c=>c?.world?zone83(c.world.nation):'EU'
export const title83=c=>titles83[mine83(c)][0]
export const both83=c=>titles83[mine83(c)][1]
export const home83=c=>cups83[mine83(c)]
export const champs83=Object.entries(titles83).map(([zone,t])=>[cups83[zone],t[2]])
const golden83=['Mistrzowie świata. O tym roczniku będą uczyć w szkołach','Mistrzowie Europy. O tym roczniku będą uczyć w szkołach','Mistrzowie Ameryki Południowej. O tym roczniku będą uczyć w szkołach','Mistrzowie Ameryki Północnej. O tym roczniku będą uczyć w szkołach','Mistrzowie Afryki. O tym roczniku będą uczyć w szkołach','Mistrzowie Azji. O tym roczniku będą uczyć w szkołach','Mistrzowie Oceanii. O tym roczniku będą uczyć w szkołach']
export const golden=name=>golden83.find(t=>t.startsWith(name.replace('Mistrzostwa','Mistrzowie')+'.'))
// Is it a championship of the world or of a continent, by its name?
export const crown83=name=>/^Mistrzostwa (świata|Europy|Ameryki|Afryki|Azji|Oceanii)/i.test(name||'')
// In which seasons the title is decided. Season 1 is 2026/27.
export const plays83=(zone,s)=>({world:s%4===0,EU:s%4===2,SA:s%4===2,NA:s%2===1,AF:s===1||s===2||s>4&&s%2===1,AS:s%4===2,OC:s%4===2})[zone]
const places={
 world:s=>['Hiszpania','Arabia Saudyjska','USA','Argentyna','Niemcy','Australia'][s/4-1],
 EU:s=>['Anglia','Włochy','Niemcy','Francja','Hiszpania','Polska'][(s-2)/4],
 SA:s=>['USA','Ekwador','Kolumbia','Chile','Brazylia','Peru'][(s-2)/4],
 NA:s=>['USA','Meksyk','USA','Kanada','USA','Kostaryka'][(s-1)/2%6],
 AF:s=>s<3?['Kenia','RPA'][s-1]:['Egipt','Nigeria','Algieria','Senegal','Ghana','Kamerun','Tunezja','Maroko','Angola','Kenia'][(s-5)/2%10],
 AS:s=>['Arabia Saudyjska','Zjednoczone Emiraty Arabskie','Australia','Japonia','Chiny','Katar'][(s-2)/4],
 OC:s=>['Nowa Zelandia','Fidżi','Papua-Nowa Gwinea','Wyspy Salomona','Nowa Kaledonia','Samoa'][(s-2)/4]
}
export const host83=(cup,s)=>nationId83(places[cup](s))??nationId83('Hiszpania')
// Hosts that cannot miss their own tournament, and how many of them have a place kept.
const kept={
 'world-4':[['Hiszpania','Portugalia','Maroko','Argentyna','Urugwaj','Paragwaj'],6],'world-8':[['Arabia Saudyjska'],1],
 'EU-2':[['Anglia','Szkocja','Walia','Irlandia'],2],'EU-6':[['Włochy','Turcja'],2],
 'SA-2':[['USA'],1],'AF-1':[['Kenia','Tanzania','Uganda'],3]
}
function hosts(cup,s,zone){
 const [names,n]=kept[cup+'-'+s]||[[],1],list=names.map(nationId83)
 if(!names.length)list.push(host83(cup,s))
 return [list.filter(id=>zone83(id)===zone),n]
}
// The next two great tournaments of a country, with the season and the host.
export function ahead83(c){
 const w=c.world,zone=zone83(w.nation)
 return ['world',zone].map(cup=>{
  let s=c.season
  const t=w.events.find(e=>e.name===cups83[cup])
  if(t?.winner!=null)s++
  while(!plays83(cup,s))s++
  return {name:cups83[cup],season:s,date:opens83[cup],host:t&&s===c.season&&t.host83!=null?t.host83:host83(cup,s)}
 }).sort((a,b)=>a.season-b.season||a.date-b.date)
}
// A host left outside takes the last place that is not a host's.
function guard(list,cup,s,zone){
 const [own,n]=hosts(cup,s,zone),out=own.filter(id=>!list.includes(id)).slice(0,n)
 list=list.slice()
 for(const id of out){
  const at=list.findLastIndex(k=>!own.includes(k))
  if(at>=0)list[at]=id
 }
 return list
}
// Strength and luck decide what is not played out.
function quick(w,h,zone,n){
 return ids83[zone].map(id=>[id,w.power[id]+h.rand(w)*14]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])
}
const ranked=(w,list)=>list.slice().sort((a,b)=>w.power[b]-w.power[a]||a-b)
const quota={AF:[9,2],AS:[8,1],NA:[6,1],SA:[6,2],OC:[1,1],EU:[16,1]}
// Who goes to the world championship from a continent: the places and the play-off.
function road(w,h,zone,s){
 const [direct,more]=quota[zone],r=w.road83[zone]??={}
 const all=quick(w,h,zone,direct+more+6),had=(r.in||[]).slice(0,direct)
 r.in=guard(had.concat(all.filter(id=>!had.includes(id)&&!r.po?.includes(id)).slice(0,direct-had.length)),'world',s,zone)
 r.po=(r.po||[]).filter(id=>!r.in.includes(id)).slice(0,more)
 r.po.push(...all.filter(id=>!r.in.includes(id)&&!r.po.includes(id)).slice(0,more-r.po.length))
 return r
}
// Teams take their seats in an event: a line in the table and eleven players.
export function seat83(w,t,ids){
 t.ids=t.alive=ids
 for(const id of ids){
  t.table[id]??=[0,0,0,'']
  if(id>=base)w.rosters[id]??=range(11).map(j=>1000001+11*(id-base)+j)
 }
}
// Two-legged ties: the stronger side meets a drawn weaker one and hosts the return leg.
function duels(w,h,ids){
 const all=ranked(w,ids),low=h.shuffle(w,all.slice(all.length/2))
 return all.slice(0,all.length/2).flatMap((id,i)=>[id,low[i]])
}
const second=n=>' · Runda '+n
export function plan83(c,h){
 const w=c.world,s=c.season,own=zone83(w.nation),me=w.nation
 w.road83??={};w.carry83??={}
 for(const key of Object.keys(w.carry83))if(key!==own)delete w.carry83[key]
 guests83.forEach((g,i)=>{w.power[base+i]??=g.power})
 if(s%4===1)for(const zone of Object.keys(quota))delete w.road83[zone]
 const Q='Eliminacje · ',world=cups83.world
 const ev=(name,kind,ids,dates,more)=>{
  const t=h.add(w,name,kind,ids||[],dates,more.phase>0)
  Object.assign(t,{real83:true,dates83:dates,size:4},more)
  if(ids)seat83(w,t,ids)
  return t
 }
 const cup=(zone,dates,more={})=>ev(cups83[zone],'national',null,dates,{phase:3,field83:zone,neutral83:true,host83:host83(zone,s),...more})
 const duel=(name,ids,dates,field)=>ev(name,'qual',ids&&duels(w,h,ids),dates,{phase:0,duel83:true,take83:field,...(ids?{}:{field83:field})})
 // Qualifiers longer than a season wait for the next one with their table and results.
 const long=(key,ids,size,phase,dates,take)=>{
  const old=w.carry83[key]
  delete w.carry83[key]
  if(!old&&!ids)return
  const t=ev(Q+world,'qual',old?.ids||ids,dates,{size,phase,carry83:key,take83:take})
  if(old)Object.assign(t,{table:old.table,games:old.games,round:old.round,from83:old.round})
 }
 // ---- Europe: the divisions of nations one year, the qualifiers the next.
 if(s%2){
  const groups=w.groups||nationGroups
  for(const letter of 'ABCD')ev('Dywizja Narodów · '+letter,'national',Object.entries(groups).filter(([g])=>g[0]===letter).flatMap(([,a])=>a),
   [...W1,...W2,...(letter==='A'?[...W3,...W4]:[])],{phase:6,size:letter==='D'?3:4,letter,zone83:'EU',...(letter==='A'?{legs83:1,ground83:nationId83(['Niemcy','Włochy','Holandia','Francja','Portugalia','Hiszpania'][(s-1)/2%6])}:{})})
 }else{
  const big=s%4===0
  ev(Q+(big?world:cups83.EU)+(own==='EU'?'':' · Europa'),'qual',h.seeded(w,ids83.EU,6),[...W1,W2[0]],{phase:5,size:6,take83:big?'EUw':'EU'})
  if(!big)cup('EU',[508,516,524,533,541,550,558])
 }
 // ---- South America: everybody plays everybody, eighteen rounds over three seasons.
 if(own==='SA'){
  if(s%4===2){delete w.carry83.SA;long('SA',h.shuffle(w,ids83.SA),10,18,[...W1,...W2],'SAw')}
  if(s%4===3)long('SA',null,10,18,[...W1,...W2,...W3,...W4],'SAw')
  if(s%4===0)long('SA',null,10,18,[75,81],'SAw')
 }
 if(s%4===2&&(own==='SA'||own==='NA'&&w.road83.six?.includes(me)))cup('SA',[508,518,528,538,548,558])
 // ---- North America: a league and a championship in odd years, three rounds of qualifiers.
 if(own==='NA'){
  const all=ranked(w,ids83.NA)
  if(s%2){
   if(!w.groupsNA){
    const parts=[['A',all.slice(0,16),4],['B',all.slice(16,32),4],['C',all.slice(32),3]]
    w.groupsNA=Object.fromEntries(parts.flatMap(([k,ids,size])=>{const flat=h.seeded(w,ids,size);return range(ids.length/size).map(i=>[k+(i+1),flat.slice(i*size,i*size+size)])}))
   }
   for(const letter of 'ABC')ev('Dywizja Ameryki Północnej · '+letter,'national',Object.entries(w.groupsNA).filter(([g])=>g[0]===letter).flatMap(([,a])=>a),
    [75,88,98,...(letter==='A'?[...W2,...W3]:[])],{phase:3,size:letter==='C'?3:4,letter,zone83:'NA',...(letter==='A'?{legs83:1,ground83:nationId83('USA')}:{})})
   cup('NA',[520,528,536,544,552,560])
  }else if(s%4===2){
   duel(Q+world+second(1),all.slice(13),[75,81],'na1')
   ev(Q+world+second(2),'qual',null,[88,98,...W2,...W3],{phase:6,field83:'na2',take83:'na2'})
  }else ev(Q+world+second(3),'qual',h.seeded(w,w.road83.na3||quick(w,h,'NA',12),4),[...W1,...W2],{phase:6,take83:'NAw'})
 }
 // ---- Africa: 24 teams every second year, nine groups on the way to the world championship.
 if(own==='AF'){
  if(plays83('AF',s)){
   duel(Q+cups83.AF+' · Runda wstępna',ranked(w,ids83.AF).slice(42),[75,81],'af0')
   ev(Q+cups83.AF,'qual',null,[88,98,...W2,...W3],{phase:6,field83:'af1',take83:'AF'})
   cup('AF',[524,532,540,548,555,563,570])
  }else if(s===3||s%4===2){delete w.carry83.AF;long('AF',h.seeded(w,ids83.AF,6),6,10,[...W1,...W2,...W3],'AFw')}
  if(s%4===0){
   long('AF',null,6,10,[75,81],'AFw')
   duel(Q+world+' · Baraż',null,W2,'af2')
  }
 }
 // ---- Asia: the championship in the middle of winter, five rounds of qualifiers.
 if(own==='AS'){
  const all=ranked(w,ids83.AS)
  if(s%4===1&&s>1){
   duel(Q+cups83.AS+' · Runda wstępna',all.slice(34),[75,81],'as0')
   ev(Q+cups83.AS,'qual',null,[88,98,...W2,...W3],{phase:6,field83:'as0',take83:'AS'})
  }
  if(s%4===2){
   duel(Q+world+second(1),all.slice(26),[75,81],'as1')
   ev(Q+world+second(2),'qual',null,[88,98,...W2,...W3],{phase:6,field83:'as1',take83:'as2'})
   cup('AS',[234,239,244,249,257,265,273],{winter83:true})
  }
  if(s%4===3)ev(Q+world+second(3),'qual',h.seeded(w,w.road83.as2||quick(w,h,'AS',18),6),[...W1,...W2,...W3,...W4],{size:6,phase:10,take83:'as3'})
  if(s%4===0){
   ev(Q+world+second(4),'qual',h.seeded(w,w.road83.as4||quick(w,h,'AS',12).slice(6),3),[81,88,98],{size:3,phase:3,take83:'as4'})
   duel(Q+world+second(5),null,W2,'as5')
  }
 }
 // ---- Oceania: eleven islands, one place.
 if(own==='OC'){
  const all=ranked(w,ids83.OC)
  if(s%4===2){
   ev(Q+cups83.OC,'qual',h.shuffle(w,all.slice(7)),[...W2,W3[0]],{phase:3,take83:'oc0'})
   cup('OC',[548,554,559,564,570])
  }
  if(s%4===3){
   ev(Q+world+second(1),'qual',[all[7],all[10],all[8],all[9]],[75,81],{phase:0,take83:'oc1',ground83:nationId83('Nowa Zelandia')})
   ev(Q+world+second(2),'qual',null,[98,...W2,...W3],{phase:3,field83:'oc2',take83:'OCw',ground83:nationId83('Nowa Zelandia')})
  }
 }
 if(s%4===0){
  for(const zone of ['SA','NA','AF','AS','OC'])if(zone!==own){delete w.road83[zone];road(w,h,zone,s)}
  ev('Baraże międzykontynentalne','qual',null,W3,{phase:0,size:8,field83:'bar',take83:'bar',ground83:host83('world',s)})
  cup('world',[506,516,526,536,546,556,567,578])
 }
 // Friendlies fill the windows without a match for points.
 if(own!=='EU'){
  const near=Object.values(ids83).flat().filter(id=>zone83(id)!==own).map(id=>[id,Math.abs(w.power[id]-w.power[me])+h.rand(w)*16]).sort((a,b)=>a[1]-b[1]).slice(0,6).map(x=>x[0])
  ev('Mecze towarzyskie kadry','qual',[me,...h.shuffle(w,near)],[89,99,162,169,378,386],{phase:6,size:7,friendly83:true})
 }
}
// The opponent of a friendly, or nobody when the country plays for points in that window.
export function friendly83(w,t,k=t.round){
 const me=w.nation,[from,to]=windows[k>>1]
 if(t.ids[0]!==me)return []
 const busy=w.events.some(e=>e!==t&&['national','qual'].includes(e.kind)&&e.ids.includes(me)&&e.dates83?.some((d,i)=>d>=from&&d<=to&&((e.from83||0)+i<e.phase||e.alive.includes(me))))
 return busy?[]:[k%2?[t.ids[k+1],me]:[me,t.ids[k+1]]]
}
// The teams of an event that waited for the results of another one.
const fields={
 EU:w=>w.road83.euro,
 world:(w,h,s)=>['EU','SA','NA','AF','AS','OC'].flatMap(zone=>road(w,h,zone,s).in).concat(w.road83.bar),
 bar:(w,h,s)=>['EU','AS','SA','AF','NA','OC'].flatMap(zone=>road(w,h,zone,s).po),
 SA:(w,h,s)=>ids83.SA.concat(guard(w.road83.six||quick(w,h,'NA',6),'SA',s,'NA')),
 NA:w=>['A','B'].flatMap((letter,i)=>w.events.find(e=>e.letter===letter&&e.zone83==='NA').ranks.flatMap(g=>g.slice(0,i?1:3))),
 na2:w=>ranked(w,ids83.NA).slice(0,13).concat(w.road83.na1),
 af1:w=>ranked(w,ids83.AF).slice(0,42).concat(w.road83.af0),
 AF:w=>w.road83.af,af2:w=>w.road83.af2,
 as0:w=>ranked(w,ids83.AS).slice(0,34).concat(w.road83.as0),
 as1:w=>ranked(w,ids83.AS).slice(0,26).concat(w.road83.as1),
 // The field of the first winter was known before the career began.
 AS:(w,h,s)=>w.road83.as||(s===2?'Arabia Saudyjska|Japonia|Iran|Uzbekistan|Korea Południowa|Jordania|Australia|Irak|Zjednoczone Emiraty Arabskie|Katar|Oman|Palestyna|Bahrajn|Kirgistan|Chiny|Indonezja|Kuwejt|Korea Północna|Syria|Tadżykistan|Tajlandia|Wietnam|Liban|Singapur'.split('|').map(nationId83):guard(quick(w,h,'AS',24),'AS',s,'AS')),
 as5:w=>w.road83.as5,
 OC:w=>ranked(w,ids83.OC).slice(0,7).concat(w.road83.oc0),oc2:w=>ranked(w,ids83.OC).slice(0,7).concat(w.road83.oc1)
}
export function field83(c,t,h){
 const w=c.world,ids=fields[t.field83](w,h,c.season)
 if(t.duel83)seat83(w,t,duels(w,h,ids))
 else if(t.phase)seat83(w,t,h.seeded(w,ids,t.size))
 else{
  // Two paths of the intercontinental play-off: the favourites meet the outsiders.
  const a=ranked(w,ids)
  seat83(w,t,[a[0],a[7],a[3],a[4],a[1],a[6],a[2],a[5]])
 }
}
const tables=(t,h)=>range(t.ids.length/t.size).map(i=>h.order(t,t.ids.slice(i*t.size,i*t.size+t.size)))
// The first `top` of every group and the `best` of the next places.
function best(t,h,top,more=0){
 const groups=tables(t,h),next=h.order(t,groups.map(g=>g[top]))
 return {groups,go:groups.flatMap(g=>g.slice(0,top)).concat(next.slice(0,more)),next:next.slice(more)}
}
// What the last whistle decides: the ones who go on, and the ones who get a play-off.
const ends={
 EU:(w,t,h,s)=>[w.road83.euro=guard(best(t,h,2,6).go,'EU',s,'EU')],
 EUw:(w,t,h,s)=>{const {go,next}=best(t,h,1,7),into=guard(go,'world',s,'EU'),po=[...go,...next].filter(id=>!into.includes(id)).slice(0,1);w.road83.EU={in:into,po};return [into,po]},
 SAw:(w,t,h,s)=>{const a=h.order(t),into=guard(a.slice(0,6),'world',s,'SA'),po=a.filter(id=>!into.includes(id)).slice(0,2);w.road83.SA={in:into,po};return [into,po]},
 na1:(w,t)=>[w.road83.na1=t.alive],
 na2:(w,t,h)=>[w.road83.na3=best(t,h,2).go],
 NAw:(w,t,h)=>{const {go,next}=best(t,h,2);w.road83.NA={in:go,po:next.slice(0,1)};return [go,next.slice(0,1)]},
 af0:(w,t)=>[w.road83.af0=t.alive],
 AF:(w,t,h,s)=>[w.road83.af=guard(best(t,h,2).go,'AF',s,'AF')],
 AFw:(w,t,h,s)=>{const {go,next}=best(t,h,1),into=guard(go,'world',s,'AF');w.road83.AF={in:into};w.road83.af2=[...go,...next].filter(id=>!into.includes(id)).slice(0,4);return [into,w.road83.af2]},
 af2:(w,t)=>[[],(w.road83.AF??={}).po=t.alive],
 as0:(w,t)=>[w.road83.as0=t.alive],
 AS:(w,t,h,s)=>[w.road83.as=guard(best(t,h,2,4).go,'AS',s+1,'AS')],
 as1:(w,t)=>[w.road83.as1=t.alive],
 as2:(w,t,h)=>[w.road83.as2=best(t,h,2).go],
 as3:(w,t,h)=>{const {groups,go}=best(t,h,2);w.road83.AS={in:go};w.road83.as4=groups.flatMap(g=>g.slice(2,4));return [go,w.road83.as4]},
 as4:(w,t,h)=>{const {go,next}=best(t,h,1);(w.road83.AS??={}).in=(w.road83.AS.in||[]).concat(go);w.road83.as5=next;return [go,next]},
 as5:(w,t)=>[[],(w.road83.AS??={}).po=t.alive],
 oc0:(w,t,h)=>[w.road83.oc0=best(t,h,1).go],
 oc1:(w,t)=>[w.road83.oc1=t.alive],
 OCw:(w,t)=>{const [a,b]=t.games.at(-1),one=t.alive[0];w.road83.OC={in:[one],po:[a===one?b:a]};return [[one],w.road83.OC.po]},
 bar:(w,t)=>[w.road83.bar=t.alive]
}
// The rule of a competition in one or two sentences, and how many places of a group are green or yellow.
const rules={
 EU:['Na turniej jadą po dwie najlepsze kadry z każdej grupy i sześć najlepszych z trzecich miejsc.',2,1],
 EUw:['Na mistrzostwa jadą zwycięzcy grup i siedem najlepszych kadr z drugich miejsc. Ósma z nich gra w barażach międzykontynentalnych.',1,1],
 SAw:['Sześć pierwszych kadr jedzie na mistrzostwa. Siódma i ósma grają w barażach międzykontynentalnych. Eliminacje trwają trzy sezony.',6,2],
 na1:['Mecz i rewanż. Zwycięzca dwumeczu gra dalej.'],
 na2:['Dalej grają po dwie najlepsze kadry z każdej grupy.',2,0],
 NAw:['Na mistrzostwa jadą po dwie najlepsze kadry z każdej grupy. Najlepsza z trzecich miejsc gra w barażach międzykontynentalnych.',2,1],
 AF:['Na turniej jadą po dwie najlepsze kadry z każdej grupy.',2,0],
 AFw:['Na mistrzostwa jadą zwycięzcy grup. Cztery najlepsze kadry z drugich miejsc grają baraż. Eliminacje trwają dwa sezony.',1,1],
 AS:['Na turniej jadą po dwie najlepsze kadry z każdej grupy i cztery najlepsze z trzecich miejsc.',2,1],
 as3:['Na mistrzostwa jadą po dwie najlepsze kadry z każdej grupy. Trzecia i czwarta grają dalej w następnej rundzie.',2,2],
 as4:['Na mistrzostwa jadą zwycięzcy grup. Kadry z drugich miejsc grają baraż.',1,1],
 oc0:['Na turniej jedzie tylko zwycięzca grupy.',1,0],
 oc1:['Jeden mecz bez rewanżu. Zwycięzca finału gra dalej.'],
 OCw:['Dwie najlepsze kadry z grupy grają w półfinale. Zwycięzca finału jedzie na mistrzostwa, przegrany gra w barażach międzykontynentalnych.',2,0],
 bar:['Osiem kadr z sześciu kontynentów gra o dwa ostatnie miejsca na mistrzostwach.'],
 cup:['Z grupy wychodzą dwie najlepsze kadry.',2,0],
 cup3:['Z grupy wychodzą dwie najlepsze kadry i osiem najlepszych z trzecich miejsc.',2,1],
 cup4:['Z grupy wychodzą dwie najlepsze kadry i cztery najlepsze z trzecich miejsc.',2,1],
 friendly:['Mecze towarzyskie nie dają punktów, ale selekcjoner patrzy na każdy występ.']
}
for(const [key,twin] of Object.entries({af0:'na1',af2:'na1',as0:'na1',as1:'na1',as5:'na1',as2:'na2'}))rules[key]=rules[twin]
export function rule83(t){
 if(!t?.real83||t.letter)return
 const n=t.ids.length||t.name===cups83.world&&48||[cups83.SA,cups83.NA].includes(t.name)&&16||t.name===cups83.OC&&8||24
 const [text,go=0,maybe=0]=rules[t.friendly83?'friendly':t.take83||(n===48?'cup3':n===24?'cup4':'cup')]
 return {text,go,maybe}
}
// What the last round of the qualifiers means for the country of the player.
export function news83(t,me){
 const go=t.through83.includes(me),world=/^(..w|as3|as4|bar)$/.test(t.take83)
 if(go)return world?'Kadra jedzie na mistrzostwa świata':/^(EU|AF|AS)$/.test(t.take83)?'Kadra jedzie na mistrzostwa kontynentu':'Kadra gra dalej w eliminacjach'
 if(t.maybe83.includes(me))return t.take83==='as3'?'Kadra gra dalej w eliminacjach':'Kadrę czeka baraż'
 return 'Kadra odpada z eliminacji'
}
// The last whistle of a round of qualifiers: who goes on.
export function end83(c,t,h){
 const [go,maybe=[]]=ends[t.take83](c.world,t,h,c.season)
 Object.assign(t,{through83:go.slice(),maybe83:maybe.slice(),alive:go.concat(maybe)})
}
// What stays for the next season: long tables and the six guests of South America.
export function close83(c,h){
 const w=c.world
 if(!w.road83)return
 for(const t of w.events){
  if(t.carry83&&t.round<t.phase)w.carry83[t.carry83]={ids:t.ids,table:t.table,games:t.games,round:t.round}
  if(t.real83&&t.name===cups83.NA&&t.ids.length)w.road83.six=h.order(t,t.ids).sort((a,b)=>went(t,b)-went(t,a)).slice(0,6)
  else if(t.name===cups83.SA)delete w.road83.six
 }
 for(const key of ['as0','as1','af','af0','af2','na1','oc0','oc1','euro','bar',...(c.season%4===2?['as']:c.season%4===0?['na3','as2','as4','as5']:[])])delete w.road83[key]
}
// How far a team went: the number of its games.
const went=(t,id)=>t.games.filter(g=>g[0]===id||g[1]===id).length
// Champions of the continents nobody watched this season.
export function others83(c,h){
 const w=c.world,out=[]
 for(const zone of ['SA','NA','AF','AS','OC'])if(plays83(zone,c.season)&&!w.events.some(e=>e.name===cups83[zone]))
  out.push([cups83[zone],zone==='SA'?[...quick(w,h,'SA',1),...quick(w,h,'NA',1)].sort((a,b)=>w.power[b]-w.power[a])[0]:quick(w,h,zone,1)[0]])
 return out
}
