// Writes clubs90.mjs from the approved plan of the new leagues.
//   node clubs90-build.mjs <folder of the plan with kraje/ and puchary.json>
// The order below never changes and later countries are only added at its end: a club
// gets its number from its place, so nothing may ever move. Countries come as listed,
// their clubs level by level in the order of the plan. A club that was already in the
// game as a foreign guest keeps its old number and takes none here.
import {readFileSync,writeFileSync} from 'node:fs'
import {teams,countries,leagues} from './season26.mjs'
import {base31} from './ratings31.mjs'
import {seats42} from './venues.mjs'
const plan=process.argv[2],json=f=>JSON.parse(readFileSync(plan+'/'+f,'utf8')),cups=json('puchary.json')
// What the plan says in words only, or leaves to us.
//  coeff: strength of the country in Europe, on the scale of world.coeff (England 19, Poland 7)
//  money: how rich the clubs are, how keen to buy, how firm to sell, share of the lower levels,
//         record fee of every level in millions of euros, smallest record of a club of every level
//  steps: how many clubs play in every round of the play-offs, seed: the order in which they
//         come in. 0 is the club from above, 1 the first of the places that play.
//  dates: the days of a cup. Not on a day of a league, of Europe or of the national teams.
// The names of the footballers are in names90.mjs.
const own=[
 {code:'NL',coeff:12,money:{rich:.3,keen:.92,firm:.95,share:[1,.4,.15],book:[31,2.5,.1],least:[.8,.1,.01]},
  steps:{2:{play:[4,2,2],seed:[1,4,2,3,0]}},
  dates:[[136,216,266,296,346,416]]},
 {code:'SC',coeff:8,money:{rich:.28,keen:.85,firm:.85,share:[1,.4,.15],book:[13,1,.1],least:[.3,.05,.01]},
  // 2: the third meets the fourth, the winner the second, then the club from above.
  // 3: the club from above plays from the first round, against the fourth.
  steps:{2:{play:[2,2,2],seed:[2,3,1,0]},3:{play:[4,2],seed:[0,3,1,2]}},
  dates:[[46,186,266,346,416,464],[16,36,56,126,156,216]]}
]
const first=692,clubs=[],lands=[]
const fail=text=>{throw Error(text)}
for(const x of own){
 const k=json('kraje/'+x.code+'.json'),land=countries.length+lands.length,ids=new Map(),d0=leagues.length+3*lands.length
 for(const c of k.clubs){
  const at=teams.findIndex(t=>t[0]===c.n)
  if(!!c.old!==at>=0)fail('Old club? '+c.n)
  if(at>=0){
   if(teams[at][3]!==k.country||base31[at]!==c.p||Math.abs(seats42[at])!==c.s||teams[at][1]!==c.a||teams[at][2]!==c.b)fail('Differs from the game: '+c.n)
   ids.set(c.n,at)
  }else{ids.set(c.n,first+clubs.length);clubs.push([c.n,c.a,c.b,land,c.p,c.s])}
 }
 if(ids.size!==k.clubs.length)fail('A name twice in '+x.code)
 const id=n=>ids.get(n)??fail('No club '+n),reserves=[...new Set([...k.cup.out,...k.noEurope])].map(id)
 // Level 3 first and level 1 last, as in the leagues the game has had from the start.
 const rows=[3,2,1].map((level,i)=>{
  const l=k.levels.find(l=>l.level===level),list=k.clubs.filter(c=>c.l===level).map(c=>id(c.n)),n=list.length
  if(l.teams!==n||l.groups!==1)fail(x.code+' '+level)
  const total=l.rounds+(l.split?.rounds||0),step=x.steps[level],bar=l.barrage
  if(l.rounds%(n-1))fail('Rounds '+l.name)
  if(!!step!==!!bar?.up.length||step&&(bar.up.some((p,j)=>p!==l.up+1+j)||step.seed.length!==bar.up.length+bar.challenge))fail('Play-offs '+l.name)
  const above=k.levels.find(l=>l.level===level-1)
  if(above&&(above.down!==l.up||(above.barrage?.down.length||0)!==(bar?.challenge||0)))fail('Up and down '+l.name)
  // The engine knows none of these yet: other challenges, halved points, parts of more than six.
  if(step&&bar.challenge!==1||l.split&&(l.split.halve||l.split.parts.some(n=>n>6)))fail('Not built yet: '+l.name)
  return {name:l.name,level,ids:list,rule:{...(total===2*(n-1)&&!l.split?{}:{rounds:total}),...(l.split?{split:{after:l.split.after,parts:l.split.parts}}:{}),
   up:l.up,down:l.down,...(step?{bar:{places:bar.up,rival:above.barrage.down[0],legs:bar.legs,...step}}:{})}}
 })
 // final.neutral false: the stadium of the final belongs to a club, which is at home in it.
 const ground=c=>c.final.neutral===false&&k.clubs.find(q=>q.n.startsWith(c.final.city)&&q.s===c.final.seats)
 const c=cups.domestic.find(c=>c.code===x.code),list=[['Puchar kraju',c],...(c.secondGame?[[c.secondGame.name,c.secondGame]]:[])]
 const cupRows=list.map(([name,c],i)=>{
  const n=c.clubs,all=k.clubs.length-k.cup.out.length,late=c.entry?.[0]
  if(n!==all)fail('Clubs in the cup '+x.code)
  // Without a ladder in the plan: byes in the first round, then a power of two.
  const whole=2**(c.rounds-1),play=c.play||[2*(n-whole),...Array.from({length:c.rounds-1},(_,j)=>whole>>j)],dates=x.dates[i]
  if(play.length!==c.rounds||dates.length!==c.rounds)fail('Rounds of the cup '+x.code)
  const enter=late?play.length-({'Ćwierćfinał':3,'1/8 finału':4}[late.from]??fail(late.from)):0
  // The ladder has to close: who is left after a round, the byes and the late ones.
  let left=n-play[0]
  play.forEach((m,j)=>{if(m%2)fail('Odd');left+=m/2;if(j<play.length-1)left-=play[j+1]})
  if(left!==1)fail('The ladder does not close '+x.code)
  return {name,dates,play,...(late?{late:{clubs:late.clubs,from:enter}}:{}),final:[c.final.city,k.country,c.final.seats,...(ground(c)?[id(ground(c).n)]:[])]}
 })
 const e=cups.europe.etap1.miejsca[x.code]
 lands.push({name:k.country,code:x.code,coeff:x.coeff,europe:[e.liga,e.kontynent,e.odkrywcy],reserves,leagues:rows,cups:cupRows,money:x.money,
  derbies:k.derby.map(([a,b,kind])=>[id(a),id(b),...(kind==='klasyk'?[1]:[])])})
}
const line=x=>JSON.stringify(x).replace(/"([A-Za-z_]\w*)":/g,'$1:').replace(/'/g,"\\'").replace(/"/g,"'")
writeFileSync(new URL('clubs90.mjs',import.meta.url),`// Written by clubs90-build.mjs from the plan of the new leagues. Do not edit by hand.
// Clubs from number ${first} up: name, colour, second colour, number of the country, strength, seats.
// A place in this list is the number of a club for ever: new clubs only at the end.
export const clubs90=[
${clubs.map(c=>' '+line(c)).join(',\n')}
]
// The countries after the first six. Leagues from the third level to the first.
export const plan90=[
${lands.map(l=>' {'+Object.entries(l).filter(([k])=>!['leagues','cups'].includes(k)).map(([k,v])=>k+':'+line(v)).join(',\n  ')+',\n  leagues:[\n'+l.leagues.map(r=>'   '+line(r)).join(',\n')+'\n  ],\n  cups:[\n'+l.cups.map(r=>'   '+line(r)).join(',\n')+'\n  ]}').join(',\n')}
]
`)
console.log(clubs.length+' new clubs, '+lands.length+' countries')
