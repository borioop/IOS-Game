// v83: the seasons of the national teams on six continents. Every continent has its own
// qualifiers and its own championship, on the days the real ones are played: the windows
// of September and October, of November and of March, the summer, and the winter for Asia.
// Europe is always played out in full, the player's own continent as well. The rest of
// the world is decided by strength and a bit of luck.
// v84: the formats and the groups that the federations have announced: the twelve groups on the way
// to Europe 2028, three leagues of eighteen from 2028, North America in two groups of eight,
// twenty-eight teams in Africa from 2028, matches for the third place.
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
// v95: the weeks of a league with a rule of its own: so many matches before the winter, the last
// day of autumn, the first of spring, days in midweek that help and days that stay free.
const even90=(list,n)=>Array.from({length:n},(_,i)=>list[Math.round(i*(list.length-1)/Math.max(1,n-1))])
export function weeks90(total,{autumn=Math.ceil(total/2),to=230,from=250,until=480,extra=[],skip=[],must=[]}={}){
 // Stage 3 audit: a league of the calendar year may play in June and July (until above 480).
 // v96: must are days that are always played (Christmas and New Year), after the last day of autumn.
 const half=(later,n)=>{const sure=later?must:[];return even90(Array.from({length:later&&until>480?Math.ceil(until/10)-24:23},(_,i)=>10*(i+1+24*later)).filter(d=>clear83(d)===d&&(later?d>=from&&d<=until:d<=to)&&!skip.includes(d)).concat(extra.filter(d=>d>240===!!later)).sort((a,b)=>a-b),n-sure.length).concat(sure).sort((a,b)=>a-b)}
 return [...half(0,autumn),...half(1,total-autumn)]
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
// v96: a career whose national team is not set yet (undefined id) plays in Europe's cycle, never in an empty one.
const mine83=c=>c?.world&&zone83(c.world.nation)||'EU'
// ---- v84: groups of any size ----
// Five teams, and the first of them is busy elsewhere in the first two rounds.
const five84=[[[1,2],[3,4]],[[3,1],[4,2]],[[2,0],[1,4]],[[0,3],[2,1]],[[4,0],[3,2]],[[0,1],[2,4]],[[0,2],[1,3]],[[3,0],[4,1]],[[0,4],[2,3]],[[1,0],[4,3]]]
// Twelve teams from three pots, six rounds: two rivals from every pot, one at home and one away.
const twelve84=[[[4,0],[5,1],[2,8],[3,9],[10,6],[11,7]],[[0,10],[1,11],[6,2],[7,3],[8,4],[9,5]],[[0,1],[2,3],[4,5],[6,7],[8,9],[10,11]],[[0,5],[1,4],[9,2],[8,3],[6,11],[7,10]],[[11,0],[10,1],[2,7],[3,6],[4,9],[5,8]],[[1,2],[3,0],[5,6],[7,4],[9,10],[11,8]]]
// The groups of an event: equal ones, or with sizes of their own. The first `skip84` teams wait for the knockout rounds.
export function groups84(t){
 if(!t.ids.length)return []
 if(!t.sizes84)return range(t.ids.length/t.size).map(i=>t.ids.slice(i*t.size,(i+1)*t.size))
 let at=t.skip84||0
 return t.sizes84.map(n=>t.ids.slice(at,at+=n))
}
// One round in all the groups. Groups of four can start later than groups of five.
export function fixtures84(t,k,pairs){
 return groups84(t).flatMap((ids,g)=>{
  const plan=ids.length===12?twelve84:t.rest84?.includes(g)?five84:null
  if(plan)return plan[k].map(p=>p.map(i=>ids[i]))
  const from=ids.length===4&&t.late84||0
  return k<from?[]:pairs(ids,k-from)
 })
}
// The four best wait in the quarter-finals for the first two of both groups.
export const byes84=(t,[a,b])=>{const s=t.ids.slice(0,4);return [s[0],b[1],s[3],a[0],s[1],a[1],s[2],b[0]]}
const ids84=text=>text.split('|').map(nationId83)
// The draw of 6 December 2026. In four pairs the quarter-finals of the league decide who takes which place.
const euro84=()=>ids84('Hiszpania|Czechy|Polska|Wyspy Owcze|Francja|Irlandia|Macedonia Północna|Armenia|Portugalia|Słowenia|Islandia|Bułgaria|Norwegia|Serbia|Izrael|Estonia|Anglia|Szwecja|Rumunia|Białoruś|Niemcy|Walia|Gruzja|Cypr|Holandia|Irlandia Północna|Czarnogóra|Luksemburg|Litwa|Grecja|Węgry|Ukraina|Kazachstan|Liechtenstein|Belgia|Turcja|Słowacja|San Marino|Azerbejdżan|Dania|Szwajcaria|Szkocja|Łotwa|Malta|Włochy|Bośnia i Hercegowina|Albania|Finlandia|Andora|Chorwacja|Austria|Kosowo|Mołdawia|Gibraltar')
const slots84=[[0,4],[8,24],[16,12],[20,34]]
const africa84=()=>ids84('Maroko|Gabon|Niger|Lesotho|Egipt|Angola|Malawi|Sudan Południowy|Wybrzeże Kości Słoniowej|Ghana|Gambia|Somalia|RPA|Gwinea|Kenia|Erytrea|DR Konga|Gwinea Równikowa|Sierra Leone|Zimbabwe|Burkina Faso|Benin|Mauretania|Republika Środkowoafrykańska|Kamerun|Komory|Namibia|Kongo|Tunezja|Uganda|Libia|Botswana|Algieria|Zambia|Togo|Burundi|Senegal|Mozambik|Sudan|Etiopia|Mali|Republika Zielonego Przylądka|Rwanda|Liberia|Nigeria|Madagaskar|Tanzania|Gwinea Bissau')
const asia84=()=>ids84('Arabia Saudyjska|Kuwejt|Oman|Palestyna|Uzbekistan|Bahrajn|Korea Północna|Jordania|Iran|Syria|Kirgistan|Chiny|Australia|Tadżykistan|Irak|Singapur|Korea Południowa|Zjednoczone Emiraty Arabskie|Wietnam|Liban|Japonia|Katar|Tajlandia|Indonezja')
// Martinique plays there, but it has no team in the world championship: Puerto Rico is in its place.
const north84=()=>ids84('Meksyk|USA|Kanada|Panama|Kostaryka|Haiti|Trynidad i Tobago|Curaçao|Nikaragua|Dominikana|Honduras|Jamajka|Gwatemala|Surinam|Portoryko|Salwador')
const league84=(w,letter,zone)=>w.events.find(e=>e.letter===letter&&(e.zone83||'EU')===zone)
// The way to Europe 2028: the real groups, with the quarter-finalists of this career in their eight places.
function draw28(w){
 const ids=euro84(),eight=league84(w,'A','EU')?.eight84,real=slots84.map(p=>p.map(i=>ids[i]))
 if(!eight)return ids
 const by=list=>ranked(w,list),out=by(real.flat().filter(id=>!eight.includes(id))),came=by(eight.filter(id=>!real.flat().includes(id)))
 came.forEach((id,i)=>{ids[ids.indexOf(id)]=out[i]})
 const ties=range(4).map(i=>eight.slice(2*i,2*i+2)),put=[]
 for(const shared of [2,1,0])real.forEach((r,i)=>{
  if(put[i])return
  const k=ties.findIndex(p=>p.filter(id=>r.includes(id)).length>=shared)
  if(k>=0)put[i]=ties.splice(k,1)[0]
 })
 slots84.forEach(([x,y],i)=>{[ids[x],ids[y]]=by(put[i])})
 return ids
}
// After the quarter-finals the winners take their places in the groups of four.
export function settle84(w,t){
 const four=league84(w,'A','EU')?.four84
 if(!four)return
 t.ids=t.ids.slice()
 for(const [x,y] of slots84)if(four.includes(t.ids[y])&&!four.includes(t.ids[x]))[t.ids[x],t.ids[y]]=[t.ids[y],t.ids[x]]
 t.alive=t.ids
 delete t.swap84
}
// The leagues of nations as lists, the best first. Older saves hold them as groups.
function lists84(w,zone){
 const cut=zone==='EU'?[18,18,18]:[16,16,99],old=w[zone==='EU'?'groups':'groupsNA']
 if(w.nations84?.[zone])return w.nations84[zone]
 const all=old?[...'ABCD'].flatMap(k=>ranked(w,Object.entries(old).filter(([g])=>g[0]===k).flatMap(([,a])=>a))):ranked(w,ids83[zone])
 let at=0
 return cut.map(n=>all.slice(at,at+=n))
}
// Pots follow the order of the list, every group takes one team from each pot.
function pots84(h,list,n){
 const pots=range(Math.ceil(list.length/n)).map(i=>h.shuffle(null,list.slice(i*n,(i+1)*n)))
 return range(n).map(g=>pots.map(p=>p[g]).filter(id=>id!=null))
}
// Who goes up and who goes down when a season of the leagues is over.
export function ladder84(w,h){
 for(const zone of ['EU','NA']){
  const all=w.events.filter(e=>e.letter&&(e.zone83||'EU')===zone&&e.ranks)
  if(!all.length)continue
  const rows=all.map(t=>range(Math.max(...t.ranks.map(g=>g.length))).map(k=>h.order(t,t.ranks.map(g=>g[k]).filter(id=>id!=null))))
  let next
  if(zone==='EU'&&all.length===4){
   // The bridge of 2027: four leagues become three of eighteen.
   const [A,B,C,D]=rows,down=A[3].slice(-2)
   next=[[...A.flat().filter(id=>!down.includes(id)),...B[0]],[...down,...B.slice(1).flat(),...C[0]],[...C.slice(1).flat(),...D.flat()]]
  }else{
   const [A,B,C]=rows,n=zone==='EU'?3:4,top=all[0]
   const first=[...new Set([...(top.four84||[]),...(top.eight84||[]),...A.flat()])],low=(all[0].skip84?A.slice(-2).flat():A.at(-1)).slice(-n),m=zone==='EU'?3:1,up=C.flat().slice(0,m),drop=B.at(-1).slice(-m)
   // The lowest league of North America is one group of three, so one team changes places with it.
   next=[[...first.filter(id=>!low.includes(id)),...B[0]],[...low,...B.slice(1).flat().filter(id=>!drop.includes(id)),...up],[...drop,...C.flat().slice(m)]]
  }
  (w.nations84??={})[zone]=next
  delete w[zone==='EU'?'groups':'groupsNA']
 }
}
export const title83=c=>titles83[mine83(c)][0]
export const both83=c=>titles83[mine83(c)][1]
export const home83=c=>cups83[mine83(c)]
export const champs83=Object.entries(titles83).map(([zone,t])=>[cups83[zone],t[2]])
const golden83=['Mistrzowie świata. O tym roczniku będą uczyć w szkołach','Mistrzowie Europy. O tym roczniku będą uczyć w szkołach','Mistrzowie Ameryki Południowej. O tym roczniku będą uczyć w szkołach','Mistrzowie Ameryki Północnej. O tym roczniku będą uczyć w szkołach','Mistrzowie Afryki. O tym roczniku będą uczyć w szkołach','Mistrzowie Azji. O tym roczniku będą uczyć w szkołach','Mistrzowie Oceanii. O tym roczniku będą uczyć w szkołach']
export const golden=name=>golden83.find(t=>t.startsWith('Mistrzowie'+name.slice(11)+'.'))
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
// v84: a tournament of several countries names them all. In the groups each of them plays at home.
const along={'world-4':['Hiszpania','Portugalia','Maroko'],'EU-2':['Anglia','Szkocja','Walia','Irlandia'],'EU-6':['Włochy','Turcja'],'AF-1':['Kenia','Tanzania','Uganda']}
export const hosts84=(cup,s)=>along[cup+'-'+s]?.map(nationId83)??[host83(cup,s)]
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
  return {name:cups83[cup],season:s,date:opens83[cup],hosts:t&&s===c.season&&t.host83!=null?t.hosts84??[t.host83]:hosts84(cup,s)}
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
// The qualifiers have a name of their own in every language.
export const road84={world:'Eliminacje mistrzostw świata',EU:'Eliminacje mistrzostw Europy',NA:'Eliminacje mistrzostw Ameryki Północnej',AF:'Eliminacje mistrzostw Afryki',AS:'Eliminacje mistrzostw Azji',OC:'Eliminacje mistrzostw Oceanii'}
export const nations84='Liga Reprezentacji',north83='Liga Ameryki Północnej'
export function plan83(c,h){
 const w=c.world,s=c.season,own=zone83(w.nation),me=w.nation
 w.road83??={};w.carry83??={}
 for(const key of Object.keys(w.carry83))if(key!==own&&key!=='EU28')delete w.carry83[key]
 guests83.forEach((g,i)=>{w.power[base+i]??=g.power})
 if(s%4===1)for(const zone of Object.keys(quota))delete w.road83[zone]
 const world=road84.world,abroad=own==='EU'?'':' · Europa'
 const ev=(name,kind,ids,dates,more)=>{
  const t=h.add(w,name,kind,ids||[],dates,more.phase>0)
  Object.assign(t,{real83:true,dates83:dates,size:4},more)
  if(ids)seat83(w,t,ids)
  return t
 }
 const draw={shuffle:(_,a)=>h.shuffle(w,a)}
 const cup=(zone,dates,more={})=>ev(cups83[zone],'national',null,dates,{phase:3,field83:zone,neutral83:true,host83:host83(zone,s),hosts84:hosts84(zone,s),...more})
 const medal={third84:true}
 const duel=(name,ids,dates,field)=>ev(name,'qual',ids&&duels(w,h,ids),dates,{phase:0,duel83:true,take83:field,...(ids?{}:{field83:field})})
 // Qualifiers longer than a season wait for the next one with their table and results.
 const long=(key,ids,size,phase,dates,take)=>{
  const old=w.carry83[key]
  delete w.carry83[key]
  if(!old&&!ids)return
  const t=ev(world,'qual',old?.ids||ids,dates,{size,phase,carry83:key,take83:take})
  if(old)Object.assign(t,{table:old.table,games:old.games,round:old.round,from83:old.round})
 }
 // ---- Europe: the league of nations one year, the qualifiers the next.
 if(s%2){
  // The first season has the real groups. Later ones are drawn from pots.
  const groups=s===1&&!w.nations84&&!w.groups?[...'ABCD'].map(k=>Object.entries(nationGroups).filter(([g])=>g[0]===k).map(([,a])=>a)):lists84(w,'EU').map(list=>pots84(draw,list,3))
  groups.forEach((g,i)=>{
   const letter='ABCD'[i]
   ev(nations84+' · '+letter+abroad,'national',g.flat(),[...W1,...W2,...(i?[]:[...W3,508,514,515])],
    {phase:6,size:g[0].length,letter,zone83:'EU',...(i?{}:{legs83:1,...medal,ground83:nationId83(['Anglia','Włochy','Holandia','Niemcy','Portugalia','Hiszpania'][(s-1)/2%6])})})
  })
 }
 const e28={phase:10,sizes84:[4,4,4,4,4,4,5,5,5,5,5,5],late84:4,rest84:[6,8],take83:'EU28',carry83:'EU28'}
 if(s===1)ev(road84.EU+abroad,'qual',null,[...W3,...W4],{...e28,field83:'EU28',swap84:true})
 if(s%2===0){
  const big=s%4===0,name=(big?world:road84.EU)
  if(s===2){
   // A career from before v84 did not play the four rounds of the spring: they are told, not played.
   const old=w.carry83.EU28,t=ev(name+abroad,'qual',old?.ids||null,[...W1,...W2],{...e28,from83:4,...(old?{}:{field83:'EU28',quiet84:4})})
   if(old)Object.assign(t,{table:old.table,games:old.games,round:old.round})
   delete w.carry83.EU28
  }else{
   // Thirty-six teams in three groups of twelve, the rest one level lower.
   const [A,B,C]=lists84(w,'EU'),top=A.concat(B),pots=range(3).map(i=>h.shuffle(w,top.slice(12*i,12*i+12)))
   ev(name+abroad,'qual',[...range(3).flatMap(g=>pots.flatMap(p=>p.slice(4*g,4*g+4))),...pots84(draw,C,3).flat()],[...W1,...W2],{phase:6,sizes84:[12,12,12,6,6,6],take83:big?'EUwt':'EUt'})
  }
  ev(name+' · Baraż'+abroad,'qual',null,W3,{phase:0,field83:'EUpo',take83:'EUpo',world84:big})
  if(!big)cup('EU',[508,516,524,533,541,550,558])
 }
 // ---- South America: everybody plays everybody, eighteen rounds over three seasons.
 if(own==='SA'){
  if(s%4===2){delete w.carry83.SA;long('SA',h.shuffle(w,ids83.SA),10,18,[...W1,...W2],'SAw')}
  if(s%4===3)long('SA',null,10,18,[...W1,...W2,...W3,...W4],'SAw')
  if(s%4===0)long('SA',null,10,18,[75,81],'SAw')
 }
 if(s%4===2&&(own==='SA'||own==='NA'&&w.road83.six?.includes(me)))cup('SA',[508,518,528,538,548,556,558],{...medal,short84:true})
 // ---- North America: a league and a championship in odd years, three rounds of qualifiers.
 if(own==='NA'){
  const all=ranked(w,ids83.NA)
  if(s%2){
   const [A,B,C]=lists84(w,'NA'),real=s===1&&!w.nations84&&!w.groupsNA,rest=real?all.filter(id=>!north84().includes(id)):null
   const top=real?north84():[...A.slice(0,4),...pots84(draw,A.slice(4),2).flat()]
   // The four best start in the quarter-finals.
   ev(north83+' · A','national',top,[...W1,...W2,377,384,385],{phase:4,sizes84:[6,6],skip84:4,letter:'A',zone83:'NA',legs83:1,...medal,ground83:nationId83('USA')})
   ev(north83+' · B','national',pots84(draw,real?rest.slice(0,16):B,4).flat(),[...W1,...W2],{phase:6,letter:'B',zone83:'NA'})
   ev(north83+' · C','national',real?rest.slice(16):C,[...W1,...W2],{phase:6,size:3,letter:'C',zone83:'NA'})
   duel(road84.NA,null,W3,'NApre')
   // Two groups of eight, four matches for everybody.
   cup('NA',[520,526,533,540,547,553,560],{phase:4,size:8,short84:true})
  }else if(s%4===2){
   duel(world+second(1),all.slice(13),[75,81],'na1')
   ev(world+second(2),'qual',null,[88,98,...W2,...W3],{phase:6,field83:'na2',take83:'na2'})
  }else ev(world+second(3),'qual',h.seeded(w,w.road83.na3||quick(w,h,'NA',12),4),[...W1,...W2],{phase:6,take83:'NAw'})
 }
 // ---- Africa: 24 teams every second year, nine groups on the way to the world championship.
 if(own==='AF'){
  if(plays83('AF',s)){
   // The groups of 2027 are the real ones. From 2028 on twenty-eight teams play.
   if(s===1)ev(road84.AF,'qual',africa84(),[88,98,...W2,...W3],{phase:6,take83:'AF27'})
   else{
    duel(road84.AF+' · Runda wstępna',ranked(w,ids83.AF).slice(42),[75,81],'af0')
    ev(road84.AF,'qual',null,[88,98,...W2,...W3],{phase:6,field83:'af1',take83:'AF28'})
   }
   cup('AF',[524,532,540,548,555,563,570,572],medal)
  }else if(s===3||s%4===2){delete w.carry83.AF;long('AF',h.seeded(w,ids83.AF,6),6,10,[...W1,...W2,...W3],'AFw')}
  if(s%4===0){
   long('AF',null,6,10,[75,81],'AFw')
   duel(world+' · Baraż',null,W2,'af2')
  }
 }
 // ---- Asia: the championship in the middle of winter, five rounds of qualifiers.
 if(own==='AS'){
  const all=ranked(w,ids83.AS)
  if(s%4===1&&s>1){
   duel(road84.AS+' · Runda wstępna',all.slice(34),[75,81],'as0')
   ev(road84.AS,'qual',null,[88,98,...W2,...W3],{phase:6,field83:'as0',take83:'AS'})
  }
  if(s%4===2){
   duel(world+second(1),all.slice(26),[75,81],'as1')
   ev(world+second(2),'qual',null,[88,98,...W2,...W3],{phase:6,field83:'as1',take83:'as2'})
   cup('AS',[234,239,244,249,257,265,273],{winter83:true})
  }
  if(s%4===3)ev(world+second(3),'qual',h.seeded(w,w.road83.as2||quick(w,h,'AS',18),6),[...W1,...W2,...W3,...W4],{size:6,phase:10,take83:'as3'})
  if(s%4===0){
   ev(world+second(4),'qual',h.seeded(w,w.road83.as4||quick(w,h,'AS',12).slice(6),3),[81,88,98],{size:3,phase:3,neutral83:true,host83:nationId83(s%8?'Katar':'Arabia Saudyjska'),take83:'as4'})
   duel(world+second(5),null,W2,'as5')
  }
 }
 // ---- Oceania: eleven islands, one place.
 if(own==='OC'){
  const all=ranked(w,ids83.OC)
  if(s%4===2){
   ev(road84.OC,'qual',h.shuffle(w,all.slice(7)),[...W2,W3[0]],{phase:3,take83:'oc0'})
   cup('OC',[548,554,559,564,568,570],medal)
  }
  if(s%4===3){
   ev(world+second(1),'qual',[all[7],all[10],all[8],all[9]],[75,81],{phase:0,take83:'oc1',ground83:nationId83('Nowa Zelandia')})
   ev(world+second(2),'qual',null,[98,...W2,...W3],{phase:3,field83:'oc2',take83:'OCw',ground83:nationId83('Nowa Zelandia')})
  }
 }
 if(s%4===0){
  for(const zone of ['SA','NA','AF','AS','OC'])if(zone!==own){delete w.road83[zone];road(w,h,zone,s)}
  ev('Baraże interkontynentalne','qual',null,W3,{phase:0,size:8,field83:'bar',take83:'bar',ground83:host83('world',s)})
  cup('world',[506,516,526,536,546,556,567,576,578],medal)
 }
 // Friendlies fill the windows without a match for points.
 const near=Object.values(ids83).flat().filter(id=>zone83(id)!==own).map(id=>[id,Math.abs(w.power[id]-w.power[me])+h.rand(w)*16]).sort((a,b)=>a[1]-b[1]).slice(0,6).map(x=>x[0])
 ev('Mecze towarzyskie kadry','qual',[me,...h.shuffle(w,near)],[89,99,162,169,378,386],{phase:6,size:7,friendly83:true})
}
// The opponent of a friendly, or nobody when the country plays for points in that window.
export function friendly83(w,t,k,fix){
 const me=w.nation,[from,to]=windows[k>>1]
 if(t.ids[0]!==me)return []
 const busy=w.events.some(e=>e!==t&&['national','qual'].includes(e.kind)&&e.ids.includes(me)&&e.dates83?.some((d,i)=>d>=from&&d<=to&&((e.from83||0)+i<e.phase?fix(e,(e.from83||0)+i).some(p=>p.includes(me)):e.alive.includes(me)||e.games.some(g=>g[0]===me||g[1]===me)&&e.kind==='qual'&&!e.phase)))
 return busy?[]:[k%2?[t.ids[k+1],me]:[me,t.ids[k+1]]]
}
// The teams of an event that waited for the results of another one.
const fields={
 EU:w=>w.road83.euro,EU28:w=>draw28(w),EUpo:w=>w.road83.eupo.ids,
 // The ones who play for a place: beaten quarter-finalists, the middle of league A, the best of league B.
 NApre:(w,h,s)=>{
  const [a,b,c]=[...'ABC'].map(k=>league84(w,k,'NA')),row=k=>a.ranks.map(g=>g[k])
  w.road83.nago=[...a.four84,...b.ranks.map(g=>g[0])]
  return [...a.eight84.filter(id=>!a.four84.includes(id)),...row(2),...row(3),...b.ranks.map(g=>g[1]),...row(4),...(s===1?[]:h.order(c,c.ranks.flat()).slice(0,2))]
 },
 world:(w,h,s)=>['EU','SA','NA','AF','AS','OC'].flatMap(zone=>road(w,h,zone,s).in).concat(w.road83.bar),
 bar:(w,h,s)=>['EU','AS','SA','AF','NA','OC'].flatMap(zone=>road(w,h,zone,s).po),
 SA:(w,h,s)=>ids83.SA.concat(guard(w.road83.six||quick(w,h,'NA',6),'SA',s,'NA')),
 // Saudi Arabia is a guest of the first one.
 NA:(w,h,s)=>w.road83.nago?guard(w.road83.nago.concat(w.road83.napre),'NA',s,'NA').concat(s===1?nationId83('Arabia Saudyjska'):[]):['A','B'].flatMap((letter,i)=>w.events.find(e=>e.letter===letter&&e.zone83==='NA').ranks.flatMap(g=>g.slice(0,i?1:3))),
 na2:w=>ranked(w,ids83.NA).slice(0,13).concat(w.road83.na1),
 af1:w=>ranked(w,ids83.AF).slice(0,42).concat(w.road83.af0),
 AF:w=>w.road83.af,af2:w=>w.road83.af2,
 as0:w=>ranked(w,ids83.AS).slice(0,34).concat(w.road83.as0),
 as1:w=>ranked(w,ids83.AS).slice(0,26).concat(w.road83.as1),
 // The groups of the first winter were drawn before the career began.
 AS:(w,h,s)=>w.road83.as||(s===2?asia84():guard(quick(w,h,'AS',24),'AS',s,'AS')),
 as5:w=>w.road83.as5,
 OC:w=>ranked(w,ids83.OC).slice(0,7).concat(w.road83.oc0),oc2:w=>ranked(w,ids83.OC).slice(0,7).concat(w.road83.oc1)
}
export function field83(c,t,h){
 const w=c.world,ids=fields[t.field83](w,h,c.season)
 if(t.field83==='EUpo'){
  // As many ties as places: two legs. Fewer places: paths with a semi-final and a final.
  const n=ids.length/4
  if(2*w.road83.eupo.spots===ids.length){t.duel83=true;seat83(w,t,duels(w,h,ids))}
  else{t.paths84=t.homes84=true;seat83(w,t,range(n).flatMap(i=>[ids[i],ids[4*n-1-i],ids[2*n-1-i],ids[2*n+i]]))}
 }else if(t.field83==='EU28'||t.field83==='AS'&&c.season===2&&!w.road83.as)seat83(w,t,ids)
 else if(t.duel83)seat83(w,t,duels(w,h,ids))
 else if(t.phase)seat83(w,t,h.seeded(w,ids,t.size,t.hosts84))
 else{
  // Two paths of the intercontinental play-off: the favourites meet the outsiders.
  const a=ranked(w,ids)
  seat83(w,t,[a[0],a[7],a[3],a[4],a[1],a[6],a[2],a[5]])
 }
}
const tables=(t,h)=>groups84(t).map(ids=>h.order(t,ids))
// The first `top` of every group and the `best` of the next places.
function best(t,h,top,more=0){
 const groups=tables(t,h),next=h.order(t,groups.map(g=>g[top]))
 return {groups,go:groups.flatMap(g=>g.slice(0,top)).concat(next.slice(0,more)),next:next.slice(more)}
}
// Second places from groups of four and of five: matches with the last of five do not count.
function runners84(t,groups){
 return groups.map(g=>{
  const id=g[1],last=g[4]
  let [p,x,y]=t.table[id]
  if(last!=null)for(const [a,b,m,n] of t.games)if(a===id&&b===last||a===last&&b===id){const [u,v]=a===id?[m,n]:[n,m];p-=u>v?3:u===v?1:0;x-=u;y-=v}
  return [id,p,x-y,x]
 }).sort((a,b)=>b[1]-a[1]||b[2]-a[2]||b[3]-a[3]).map(x=>x[0])
}
// Hosts who did not make it on the pitch take the places kept for them.
function invite84(t,h,go,cup,s,zone){
 const [own,n]=hosts(cup,s,zone)
 go.push(...h.order(t,own.filter(id=>!go.includes(id)&&t.ids.includes(id))).slice(0,n))
}
// Qualifiers in two levels: `each` places in every group of twelve, the rest in play-offs together
// with the winners of the lower groups.
function tier84(w,t,h,s,cup,total,each){
 const g=tables(t,h),rows=range(12).flatMap(k=>h.order(t,g.slice(0,3).map(x=>x[k]))),go=rows.slice(0,3*each)
 invite84(t,h,go,cup,s,'EU')
 const spots=total-go.length,rest=rows.filter(id=>!go.includes(id)),low=h.order(t,g.slice(3).map(x=>x[0])).filter(id=>!go.includes(id)),n=2*spots-low.length
 const po=rest.slice(0,n).concat(low)
 w.road83.eupo={ids:po,spots}
 return {go,po,next:rest[n]}
}
// What the last whistle decides: the ones who go on, and the ones who get a play-off.
const ends={
 EU:(w,t,h,s)=>[w.road83.euro=guard(best(t,h,2,6).go,'EU',s,'EU')],
 EUw:(w,t,h,s)=>{const {go,next}=best(t,h,1,7),into=guard(go,'world',s,'EU'),po=[...go,...next].filter(id=>!into.includes(id)).slice(0,1);w.road83.EU={in:into,po};return [into,po]},
 EU28:(w,t,h,s)=>{
  const g=tables(t,h),next=runners84(t,g),go=[...g.map(x=>x[0]),...next.slice(0,8)]
  invite84(t,h,go,'EU',s,'EU')
  // Two free places: two paths. Three: three paths. Four: ties over two legs.
  const spots=24-go.length,po=[...new Set(next.slice(8).concat(w.road83.nl28||ranked(w,ids83.EU)))].filter(id=>!go.includes(id)).slice(0,spots===3?12:8)
  w.road83.euro=go;w.road83.eupo={ids:po,spots}
  return [go,po]
 },
 EUt:(w,t,h,s)=>{const {go,po}=tier84(w,t,h,s,'EU',24,6);w.road83.euro=go;return [go,po]},
 EUwt:(w,t,h,s)=>{const {go,po,next}=tier84(w,t,h,s,'world',quota.EU[0],4);w.road83.EU={in:go,po:[next]};return [go,po.concat(next)]},
 EUpo:(w,t,h,s)=>{const list=s%4?w.road83.euro:w.road83.EU.in;list.push(...t.alive);return [t.alive]},
 NApre:(w,t)=>[w.road83.napre=t.alive],
 // The groups of the three hosts send only one more team.
 AF27:(w,t,h,s)=>{const own=hosts('AF',s,'AF')[0];return [w.road83.af=tables(t,h).flatMap(g=>{const host=g.filter(id=>own.includes(id));return host.concat(g.filter(id=>!own.includes(id)).slice(0,2-host.length))})]},
 AF28:(w,t,h,s)=>[w.road83.af=guard(best(t,h,2,4).go,'AF',s,'AF')],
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
 EU28:['Na turniej jadą zwycięzcy grup i osiem najlepszych kadr z drugich miejsc. O ostatnie miejsca grają w marcu baraże.',1,1],
 EUt:['W grupach A–C każda kadra gra sześć meczów z sześcioma różnymi rywalami. Na turniej jedzie sześć najlepszych z każdej z tych grup. Miejsca 7–9 i zwycięzcy grup D–F grają w barażach.',g=>g<3?[6,3]:[0,1]],
 EUwt:['W grupach A–C każda kadra gra sześć meczów z sześcioma różnymi rywalami. Na mistrzostwa jadą cztery najlepsze z każdej z tych grup. Miejsca 5–6 i zwycięzcy grup D–F grają w barażach.',g=>g<3?[4,2]:[0,1]],
 EUpo2:['Mecz i rewanż. Zwycięzca dwumeczu jedzie na turniej.'],
 EUpo:['Półfinał i finał, bez rewanżów. Na turniej jedzie zwycięzca finału.'],
 EUw:['Na mistrzostwa jadą zwycięzcy grup i siedem najlepszych kadr z drugich miejsc. Ósma z nich gra w barażach interkontynentalnych.',1,1],
 SAw:['Sześć pierwszych kadr jedzie na mistrzostwa. Siódma i ósma grają w barażach interkontynentalnych. Eliminacje trwają trzy sezony.',6,2],
 SAw4:['Argentyna, Paragwaj i Urugwaj jadą na mistrzostwa jako gospodarze. Z pozostałych kadr awansują trzy najlepsze, a dwie następne grają w barażach interkontynentalnych.',6,2],
 na1:['Mecz i rewanż. Zwycięzca dwumeczu gra dalej.'],
 na2:['Dalej grają po dwie najlepsze kadry z każdej grupy.',2,0],
 NAw:['Na mistrzostwa jadą po dwie najlepsze kadry z każdej grupy. Najlepsza z trzecich miejsc gra w barażach interkontynentalnych.',2,1],
 AF:['Na turniej jadą po dwie najlepsze kadry z każdej grupy.',2,0],
 AF27:['Na turniej jadą po dwie najlepsze kadry z każdej grupy. Kenia, Tanzania i Uganda mają pewne miejsca jako gospodarze, więc z ich grup awansuje jeszcze tylko jedna kadra.',2,0],
 AFw:['Na mistrzostwa jadą zwycięzcy grup. Cztery najlepsze kadry z drugich miejsc grają baraż. Eliminacje trwają dwa sezony.',1,1],
 AS:['Na turniej jadą po dwie najlepsze kadry z każdej grupy i cztery najlepsze z trzecich miejsc.',2,1],
 as3:['Na mistrzostwa jadą po dwie najlepsze kadry z każdej grupy. Trzecia i czwarta grają dalej w następnej rundzie.',2,2],
 as4:['Na mistrzostwa jadą zwycięzcy grup. Kadry z drugich miejsc grają baraż.',1,1],
 oc0:['Na turniej jedzie tylko zwycięzca grupy.',1,0],
 oc1:['Jeden mecz bez rewanżu. Zwycięzca finału gra dalej.'],
 OCw:['Dwie najlepsze kadry z grupy grają w półfinale. Zwycięzca finału jedzie na mistrzostwa, przegrany gra w barażach interkontynentalnych.',2,0],
 bar:['Osiem kadr z sześciu kontynentów gra o dwa ostatnie miejsca na mistrzostwach.'],
 cup:['Z grupy wychodzą dwie najlepsze kadry.',2,0],
 cup2:['Z grupy wychodzą dwie najlepsze kadry i dwie najlepsze z trzecich miejsc.',2,1],
 cup3:['Z grupy wychodzą dwie najlepsze kadry i osiem najlepszych z trzecich miejsc.',2,1],
 cup4:['Z grupy wychodzą dwie najlepsze kadry i cztery najlepsze z trzecich miejsc.',2,1],
 cup8:['Każda kadra gra w grupie cztery mecze, a cztery najlepsze wchodzą do ćwierćfinału.',4,0],
 lgA:['Do ćwierćfinału wchodzą po dwie najlepsze kadry z każdej grupy.',2,0],
 lgA3:['Do ćwierćfinału wchodzą po dwie najlepsze kadry z każdej grupy i dwie najlepsze z trzecich miejsc.',2,1],
 lgNA:['Cztery najwyżej notowane kadry czekają w ćwierćfinale. Dołączają do nich po dwie najlepsze z każdej grupy.',2,0],
 lgB:['Zwycięzcy grup awansują do wyższej ligi.',1,0],
 friendly:['Mecze towarzyskie nie dają punktów, ale selekcjoner patrzy na każdy występ.']
}
for(const [key,twin] of Object.entries({af0:'na1',af2:'na1',as0:'na1',as1:'na1',as5:'na1',as2:'na2',NApre:'EUpo2',AF28:'AS'}))rules[key]=rules[twin]
// The marks of one group in the order of its table: 'promote', 'playoff' or nothing.
export function rule83(t,s=1){
 if(!t?.real83)return
 const n=t.ids.length||t.name===cups83.world&&48||[cups83.SA,cups83.NA].includes(t.name)&&16||t.name===cups83.OC&&8||24
 const home=t.take83==='AF27'?hosts('AF',1,'AF')[0]:t.take83==='SAw'&&[2,3,4].includes(s)?hosts('world',4,'SA')[0]:[]
 const key=t.friendly83?'friendly':t.letter?t.letter!=='A'?'lgB':t.skip84?'lgNA':t.size===6?'lgA3':'lgA':
  t.take83==='EUpo'?t.duel83?'EUpo2':t.paths84?'EUpo':'':t.take83==='SAw'&&home.length?'SAw4':t.take83||(t.size===8?'cup8':n===48?'cup3':n===28?'cup2':n===24?'cup4':'cup')
 if(!rules[key])return
 const [text,go=0,maybe=0]=rules[key]
 return {text,marks:(ids,g)=>{
  let [a,b]=typeof go==='function'?go(g):[go,maybe]
  // A host has a sure place, so the others count without him.
  a-=ids.filter(id=>home.includes(id)).length
  let j=0
  return ids.map(id=>home.includes(id)?'promote':++j<=a?'promote':j<=a+b?'playoff':'')
 }}
}
// What the last round of the qualifiers means for the country of the player.
export function news83(t,me){
 const go=t.through83.includes(me),world=t.world84||/^(..w|EUwt|as3|as4|bar)$/.test(t.take83)
 if(go)return world?'Kadra jedzie na mistrzostwa świata':/^(EU|EU28|EUt|EUpo|NApre|AF|AF27|AF28|AS|oc0)$/.test(t.take83)?'Kadra jedzie na mistrzostwa kontynentu':'Kadra gra dalej w eliminacjach'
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
  if(t.real83&&t.name===cups83.NA&&t.ids.length)w.road83.six=h.order(t,t.ids.filter(id=>zone83(id)==='NA')).sort((a,b)=>went(t,b)-went(t,a)).slice(0,6)
  else if(t.name===cups83.SA)delete w.road83.six
 }
 if(c.season===1){
  // Play-offs for Europe 2028: winners of the groups of leagues A, B and C first, then the whole table.
  const all=[...'ABCD'].map(k=>league84(w,k,'EU')).filter(t=>t?.ranks),row=(t,k)=>h.order(t,t.ranks.map(g=>g[k]).filter(id=>id!=null))
  if(all.length===4)w.road83.nl28=[...new Set([...all.slice(0,3).flatMap(t=>row(t,0)),...all.flatMap(t=>range(4).flatMap(k=>row(t,k)))])]
 }
 for(const key of ['nago','napre','eupo',...(c.season>1?['nl28']:[]),'as0','as1','af','af0','af2','na1','oc0','oc1','euro','bar',...(c.season%4===2?['as']:c.season%4===0?['na3','as2','as4','as5']:[])])delete w.road83[key]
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
