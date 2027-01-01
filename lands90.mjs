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
export const on90=stage90>0
const plan=on90?plan90.slice(0,stage90>2?plan90.length:stage90>1?12:2):[]
export const firstClub90=692
// Stage 3: a club with the name of a country instead of its number is a guest of the cups of the Americas.
export const newClubs90=clubs90.filter(club=>typeof club[3]==='string'?stage90>2:club[3]<countries.length+plan.length)
export const lands=countries.concat(plan.map(p=>p.name))
export const leagues=first.concat(plan.flatMap((p,i)=>p.leagues.map(l=>[l.name,countries.length+i,l.level,l.ids])))
// The same rows as in the list of teams: name, two colours, country.
export const teams90=newClubs90.map(([name,a,b,n,,,zone])=>zone?[name,a,b,n,,,zone]:[name,a,b,lands[n]])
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
export const rules90=first.map(old).concat(plan.flatMap(p=>p.leagues.map(l=>l.rule)))
// The play-offs of the countries after the sixth: {name, d, upper, seats, play, legs, prize}.
// seats: [league, place] in the order in which clubs come in, play: how many clubs play in
// every step, legs: over how many matches. prize: tie - the winner plays in the upper league
// and the loser below it, up - the winner takes a free place, down - the loser goes down.
export const bars90=plan.flatMap(p=>p.bars)
//          euro - the winner gets a place in Europe. days: the dates, when they are not in June.
// The step of the play-offs or of a cup that is played now, and which of its matches. A cup with
// ties over two legs has legs95, in every other one a round is a step.
const legs95=t=>t.bar90?.legs||t.legs95
export function step90(t,round=t.round){
 const legs=legs95(t);let step=0
 // Stage 3: a cup that begins in groups has its ladder after them.
 if(t.pool96)round=Math.max(0,round-t.phase)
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
const home=new Map(leagues.flatMap(([,,,ids],d)=>ids.map(id=>[id,d])))
// The number of a club among the clubs of its country, in the order of the ids: 0, 1, 2.
const row90=new Map(plan.flatMap(p=>p.leagues.flatMap(l=>l.ids).sort((a,b)=>a-b).map((id,i)=>[id,i])))
export const place90=id=>row90.get(id)
// The league a club began in, or undefined for a guest and for a country.
export const homeLeague90=id=>home.get(id)
const lists=[]
// All clubs with a league, in the order of the first season. A career begun with fewer
// leagues has fewer clubs until its next season.
export const clubsOf90=w=>{const n=w?.divisions?.length??leagues.length;return lists[n]??=leagues.slice(0,n).flatMap(l=>l[3])}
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
const axis=new Map(plan.flatMap(p=>p.axis||[]))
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
export const newSeats90=stage90>1?ground90:{}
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
const south96=[403,413,423,433,453,473],knock96=[13,23,53,63,123,133]
const conts96=stage90>2&&plan.some(p=>p.zone)?[
 {name:'Wielki Puchar Południa · Ameryka Południowa',zone:'S',tier:1,year:1,pool:{groups:8,size:4,rounds:6,take:2},play:[16,8,4,2],legs:[2,2,2,1],
  dates:[...south96,...knock96,193],places:{BR:7,AR:6,CO:3,CL:3},guests:13,
  finals:[['Montevideo','Urugwaj',60235],['Rio de Janeiro','Brazylia',78838],['Lima','Peru',80093],['Buenos Aires','Argentyna',85018],['Guayaquil','Ekwador',59283],['Santiago','Chile',48665]]},
 {name:'Puchar Dwóch Oceanów · Ameryka Południowa',zone:'S',tier:2,year:1,pool:{groups:8,size:4,rounds:6,take:1},play:[16,16,8,4,2],legs:[2,2,2,2,1],
  dates:[...south96,3,7,...knock96,183],places:{BR:6,AR:6,CO:3,CL:3},guests:14,cross:'Wielki Puchar Południa · Ameryka Południowa',
  finals:[['Barranquilla','Kolumbia',46788],['Santa Cruz de la Sierra','Boliwia',38000],['Asunción','Paragwaj',42354],['Córdoba','Argentyna',57000],['Brasília','Brazylia',72788],['Quito','Ekwador',41575]]},
 {name:'Superpuchar Południa · Ameryka Południowa',zone:'S',tier:3,year:1,play:[2],legs:[2],dates:[323,333],home:1},
 {name:'Wielki Puchar Północy · Ameryka Północna',zone:'N',tier:1,play:[22,16,8,4,2],legs:[2,2,2,2,1],dates:[293,303,353,363,393,403,433,443,493],
  places:{MX:6,US:6},canada:3,centre:6,isles:3,summer:3,guests:11,byes:5,home:1}
].map(c=>({...c,need:plan.findLastIndex(p=>p.zone===c.zone)+countries.length,final:c.finals?.[0]})):[]
export const cups90=plan.flatMap((p,i)=>p.cups.map(c=>({...c,name:c.name+' · '+p.name,land:countries.length+i,main:c===p.cups[0]}))).concat(conts96)
// The countries of a continent that have leagues, by their code.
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
 if(!play||at<play[step]||t.pool96&&t.round<t.phase)return t.round
 for(;at>=play[step];step++)at-=play[step]/2
 return start90(t,step)
}
// The version of the world inside a save: 2 up to package 90, 4 with these countries and the
// texts of save90.mjs, 5 with all the countries of Europe, 6 with the Americas. (3 had the countries in plain text and never left the workshop.)
// A save with a higher number comes from a newer game and stays closed.
export const world90=6
export const version90=p=>p?.world?.version||0
export const newer90=p=>version90(p)>world90
