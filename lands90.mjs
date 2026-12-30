// v90: the countries that have leagues, and the rules of those leagues.
//
// The first six countries, their 21 leagues and the clubs 0 to 413 stand in season26.mjs
// and never change. Everything after them comes from clubs90.mjs. A career knows how many
// leagues it plays by w.divisions.length: a new one starts with all of them, an older one
// takes the missing ones at the start of its next season (join90 in world.mjs).
//
// Numbers that never change:
//  leagues  0-20 season26, then three of every new country, level 3, 2, 1
//  clubs    0-413 in the first leagues, 414-481 guests from abroad, 482-535 the countries of
//           Europe, 536-691 the countries of the world, from 692 clubs90 in its order.
//           A guest that got a league keeps its number, so ask with isClub90, never with <.
//  players  1-1000000 of teams, from 1000001 the countries of the world, from 2000001 the
//           clubs from 692 up, eleven each, with a generation of their own
import {teams,countries,leagues as first} from './season26.mjs'
import {clubs90,plan90} from './clubs90.mjs'
// The switch: LANDS90 = 0 before the game loads gives the world as it was before v90.
export const on90=globalThis.LANDS90!==0
const plan=on90?plan90:[]
export const firstClub90=692
export const newClubs90=on90?clubs90:[]
export const lands=countries.concat(plan.map(p=>p.name))
export const leagues=first.concat(plan.flatMap((p,i)=>p.leagues.map(l=>[l.name,countries.length+i,l.level,l.ids])))
// The same rows as in the list of teams: name, two colours, country.
export const teams90=newClubs90.map(([name,a,b,n])=>[name,a,b,lands[n]])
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
//  rounds       all rounds of a season, when it is not everybody twice
//  split        {after, parts}: after so many rounds the table is cut into parts of up to
//               six clubs that only play among themselves and never pass each other
//  bar          the play-offs with one club from above: {places, rival, legs, play, seed}
//               places: which places play (reserve sides are passed over), rival: the place
//               in the league above, play: how many clubs play in every step, seed: who
//               comes in when, 0 is the rival, 1 the best of the places
//  four, offset, count   the play-offs of the first 21 leagues
export const rules90=first.map(old).concat(plan.flatMap(p=>p.leagues.map(l=>l.rule)))
export const upper90=d=>leagues.findIndex(l=>l[1]===leagues[d][1]&&l[2]===leagues[d][2]-1)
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
const reserves=new Set(plan.flatMap(p=>p.reserves))
// The same rules in words, for the page of a league: who goes straight up and down, who
// plays for a place, and what else to know. The first six countries have texts of their own.
export const ruleText90={
 21:['Dwa pierwsze kluby awansują. Z tej ligi nikt nie spada.'],
 22:['Dwa pierwsze kluby awansują, dwa ostatnie spadają.','Miejsca 3–6 grają baraże, a ich zwycięzca mierzy się z 16. drużyną najwyższej ligi.'],
 23:['Dwa ostatnie kluby spadają.','Trzeci klub od końca gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.'],
 24:['Pierwszy klub awansuje. Z tej ligi nikt nie spada.','Miejsca 2–4 grają baraże razem z przedostatnią drużyną drugiej ligi.'],
 25:['Pierwszy klub awansuje, ostatni spada.','Miejsca 2–4 grają baraże, a ich zwycięzca mierzy się z przedostatnią drużyną najwyższej ligi.','Przedostatni klub broni się przed spadkiem w barażach z miejscami 2–4 trzeciej ligi.'],
 26:['Ostatni klub spada, a przedostatni gra o utrzymanie dwumecz ze zwycięzcą baraży drugiej ligi.']
}
// A second team: it never goes up, plays no play-offs and no cup. The B sides of the
// first six countries keep the rules they have always had.
export const reserve90=id=>reserves.has(id)
// ---- Languages -----------------------------------------------------------------
// The language of a country, under the name of the country it comes from. England and
// Scotland share one, so a move between them needs no course and nobody feels a stranger.
const tongues90={Szkocja:'Anglia'}
export const tongue90=land=>tongues90[land]||land
// ---- Cups --------------------------------------------------------------------
// {name, land, dates, play, late, final}: play is how many clubs play in every round,
// late {clubs, from} are the ones that come in later, final [city, country, seats, club]:
// the club is there when the stadium of the final is its own ground.
// main is the cup whose winner plays in Europe.
export const cups90=plan.flatMap((p,i)=>p.cups.map(c=>({...c,name:c.name+' · '+p.name,land:countries.length+i,main:c===p.cups[0]})))
// ---- Europe ------------------------------------------------------------------
// Places in the three European cups of the countries after the sixth. They are the ones
// their clubs had as guests, so the first season is the same with leagues and without.
export const places90=n=>plan[n-countries.length]?.europe
export const coeff90=n=>plan[n-countries.length].coeff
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
export const rounds90=t=>t.rule90?.rounds??2*(t.ids.length-1)
// The same before a season is drawn, for league d with so many clubs.
export const yearRounds90=(d,size)=>rules90[d]?.rounds??2*size-2
// The next round in which a club of a cup or of play-offs is on the pitch. The clubs of
// round k stand first in t.alive, the ones that rest or join later stand behind them.
export function enter90(t,id){
 const play=t.play90||t.bar90?.play,legs=t.bar90?.legs||1
 let at=t.alive.indexOf(id),step=Math.floor(t.round/legs)
 if(!play||at<play[step])return t.round
 for(;at>=play[step];step++)at-=play[step]/2
 return step*legs
}
// The version of the world inside a save: 2 up to package 90, 4 with these countries and the
// texts of save90.mjs. (3 had the countries in plain text and never left the workshop.)
// A save with a higher number comes from a newer game and stays closed.
export const world90=4
export const version90=p=>p?.world?.version||0
export const newer90=p=>version90(p)>world90
