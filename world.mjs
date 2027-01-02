import {call54,worth54,cut54,release54,silence54,fee54,years54} from './risk54.mjs'
import {seats42} from './venues.mjs'
import {countries,teams,europe,nationGroups} from './season26.mjs'
import {stateDraw96,summerCup96,all96,supers96,finals96,europe96d,real96,own95,europe90,zone96,guests96,codes96,code90,lands,leagues,rules90,bars90,seats90,step90,start90,upper90,top90,firstClub90,teams90,seatsOf90,newSeats90,fixes90,clubsOf90,isClub90,homeLeague90,place90,leagueEvents90,reserve90,parent90,apart90,axis90,wide90,pay90,rank90,cups90,places90,coeff90,player90,generation90,person90,rounds90,yearRounds90,slice90,enter90,world90,on90,year90,closed95,done95,able95} from './lands90.mjs'
import {names90} from './names90.mjs'
import {parted90,wait95} from './rules95.mjs'
import {guests83,names83} from './nations83.mjs'
import {crown83,plan83,seat83,field83,friendly83,end83,close83,others83,news83,clear83,weeks83,weeks90,groups84,fixtures84,byes84,settle84,ladder84} from './tour83.mjs'
import {base31,rating31,calibrate31,season31,nation31,goals31,penalties31} from './ratings31.mjs'
import {activeStyle30} from './character.mjs'
import {turn50,neutral83,atHome84} from './side50.mjs'
import {hosted90,nobody90,arena88,seats88} from './finals88.mjs'
import {deal88,worth88,level88Of,fame88,book88Deal,open88,money88} from './fees88.mjs'
import {potential35,review35} from './growth35.mjs'
import {derby88} from './rivals88.mjs'
import {wage35,homePower35,yearEnd35,places50,prize50} from './money35.mjs'
import {form40,push40,saga40,sagas40,window40,legends40,trim40,coach40,verdict40} from './world40.mjs'
import {push52,gala52,votes52,awards52,minor52} from './gala52.mjs'
import {hash31,output31,reach31,roles31,shortlist31,role31,fame31,famed31,reason31,haggle31,chance31} from './transfers31.mjs'
export const nationalStart=teams.length-Object.values(nationGroups).flat().length
const europe83=[...countries,...teams.slice(nationalStart).map(a=>a[0]).filter(n=>!countries.includes(n)).sort((a,b)=>a.localeCompare(b,'pl'))]
// A career keeps the number of its country, so the rest of the world follows Europe.
export const nations=[...europe83,...guests83.map(g=>g.name)]
const nationalIds=nations.map((name,i)=>i<europe83.length?teams.findIndex((a,j)=>j>=nationalStart&&a[0]===name):teams.length+i-europe83.length)
// Guest sides occupy their own player range so older career IDs stay stable.
const guests=guests83.map(g=>[g.name,g.a,g.b])
export const teamData=teams.concat(guests.map(([name,a,b])=>[name,'#'+a,'#'+b,name]),teams90)
// v90: a guest from abroad may belong to a country that has got its leagues, so a career
// asks for the country only as far as it has one: w.coeff holds a number for each of them.
const country=id=>lands.indexOf(teamData[id][3])
const generation=teams.length*11
export function academy(c,i){
  const groups=leagues.filter(([,n,t])=>n===(c.origin??0)&&t===3)
  // v63: the first club stays the childhood club for life, so it is never a reserve side.
  const group=groups[i%groups.length][3].filter(id=>!/ (U\d+|II|III|B)( |$)/.test(teamData[id][0]))
  const from=(c.report?.seed??0)%group.length,pick=k=>group[(from+k)%group.length]
  // v54: an excellent trial brings scouts of better academies.
  const more=(c.trial||0)>=14?6:(c.trial||0)>=8?3:0
  if(!more)return pick(Math.floor(i/groups.length))
  // v65: three offers are three clubs. The strongest one has a place on the bench only.
  const rank=[1,2,0].filter(j=>j%groups.length===i%groups.length).indexOf(i)
  return range(more).map(pick).sort((a,b)=>base31[b]-base31[a])[rank]
}
export function team(id){return teamData[id][0]}
// A country, not a club. Clubs stand on both sides of the countries.
export const country90=id=>id>=nationalStart&&id<firstClub90
export function seasonLabel(n){return (2025+n)+'/'+String(2026+n).slice(-2)}
const range=n=>Array.from({length:n},(_,i)=>i)
const clamp=(x,a=0,b=100)=>Math.min(b,Math.max(a,x))
const rand=w=>(w.seed=(Math.imul(w.seed,1664525)+1013904223)>>>0)/4294967296
function shuffle(w,a){
  a=a.slice()
  for(let i=a.length-1;i;i--){const j=Math.floor(rand(w)*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
}
export function overall(c){return c.ability.reduce((a,b)=>a+b,0)/c.ability.length}
const strength=(w,id)=>w.power[id]
const sponsors=c=>Object.keys(c.shop?.deals||{}).length
// Appearances, OVR, highest permitted division number, recent average
const milestones=[[5,15,3,5],[18,21,3,5.5],[40,30,3,6],[65,40,2,6.1],[100,49,2,6.3],
  [150,60,1,6.5],[210,70,1,6.8],[280,80,1,7.2],[360,89,1,7.5]]
export function starProgress(c){
  const tier=c.world?.divisions?leagues[division(c.world)]?.[2]??3:3
  const recent=(c.history||[]).slice(-20).filter(m=>Number.isFinite(m.rating))
  const avg=recent.length?recent.reduce((a,m)=>a+m.rating,0)/recent.length:0
  const ovr=overall(c)
  let level=c.highStar||1
  while(level<10){
    const [games,ability,divisionLimit,form]=milestones[level-1]
    if(c.played<games||ovr<ability||tier>divisionLimit||avg<form)break
    level++
  }
  return {level,tier,avg,ovr,next:milestones[level-1]}
}
export function starRating(c){return starProgress(c).level}
export function form27(c){
 const recent=(c.history||[]).filter(h=>h.kind==='league'&&Number.isFinite(h.rating)).slice(-5)
 const mean=recent.reduce((n,h)=>n+h.rating,0)/(recent.length||1)
 return {count:recent.length,mean,excellent:recent.length===5&&mean>=8}
}
// v62: the player sees one number of his level everywhere, so the letter asks for the same one.
export const call62=40
export function selection(c){
  if(c.world.quit49)return 'Koniec gry w kadrze'
  if(leagues[division(c.world)][2]>2)return 'Wymagany awans na drugi poziom rozgrywkowy'
  if(overall(c)<call62&&!form27(c).excellent)return 'Brakuje '+Math.ceil(call62-overall(c))+' OVR'
  // v54: a name is not enough. The last matches decide who gets the letter.
  return call54(c)
}
// How loud the name is: an inner number of offers, wages and the market value. The pages never show it.
export function reputation(c){return clamp(Math.round(overall(c)*.58+starRating(c)*1.5+c.form*1.6+c.ties[2]*.14+Math.min(18,c.goals*.6)+sponsors(c)*3))}
export function value(c){return Math.round(worth54(c.age)*0.9*(1+reputation(c)+c.world.stars*2+c.world.medals*4)**2/5)}
export function startWorld(c,nation=0){
  if(c.world||c.club==null)return
  const w=c.world={version:2,localNames:true,starVersion:2,signedSR:starRating(c),seed:(c.report?.seed||71357),me:academy(c,c.club),nation:nationalIds[nation],caps:0,trust:45,stars:0,medals:0,
    divisions:leagues.slice(0,first90).map(l=>l[3].slice()),power:base31.slice(),strength31:1,
    coeff:[7,19,17,16,15,12],records:{},history:[],loyalty:[],tenure:0,rosters:teams.map((_,i)=>range(11).map(j=>i*11+j+1))}
  c.home35={id:w.me,level:0,spent:0}
  season(c)
}
// v90: the leagues a career does not have yet come at the start of a season, never in the
// middle of one. A new career starts with all of them the same way. The new clubs come
// with the strength of the plan, the guests that got a league keep what they have become.
const first90=21
function join90(c){
  const w=c.world
  for(const [,,,ids] of leagues.slice(w.divisions.length)){
    w.divisions.push(ids.slice())
    for(const id of ids)if(id>=firstClub90){
      w.power[id]=base31[id]
      w.rosters[id]=range(11).map(j=>person90(id,j,c.season))
    }
  }
  // A guest that gets a league begins in it with the strength of the plan, plus what it has gained.
  if(wide90(w))for(const [id,p] of Object.entries(fixes90))if(!w.fixed95)w.power[id]+=p-base31[id]
  if(wide90(w))w.fixed95=1
  // The two countries that were there before the others get their place in the full ranking.
  if(wide90(w)&&w.coeff.length===countries.length+2){w.coeff[countries.length]--;w.coeff[countries.length+1]-=2}
  // A running career notes the season, so nobody who already played gets another name.
  for(let n=w.coeff.length;n<lands.length;n++){w.coeff[n]=coeff90(n);if(c.season>1)(w.since90??={})[n]=c.season}
  if(on90)w.version=world90
}
// Saves from before v31 carried placeholder strengths for national teams and
// foreign clubs. Tables, results and the calendar stay as they were.
// The strength of a club before the first season starts.
export const firstPower48=id=>base31[id]
export function strength31(c){
  const w=c.world
  if(!w||w.strength31)return false
  calibrate31(w.power,w.divisions)
  for(let i=0;i<guests.length;i++)if(w.power[teams.length+i]!=null)w.power[teams.length+i]=rating31(guests[i][0])
  w.strength31=1
  return true
}
export function division(w){return w.divisions.findIndex(a=>a.includes(w.me))}
export function title(d){return leagues[d][0]}
export function info(w,i){
  const level=w.power[i]
  const seats=newSeats90[i]??seats42[i]??seatsOf90(i),capacity=seats?Math.abs(seats):null,provisional=!(seats>0)
  return {level,capacity,stadium:'Stadion · '+team(i),provisional,budget:level*level*8,color:teamData[i][1],accent:teamData[i][2]}
}
// Circle method. Mirror fixtures in the second half, including home advantage. Clubs that
// meet three or four times go round once more, the second and the fourth time mirrored.
export function pairs(ids,k){
  const a=ids.slice()
  if(a.length%2)a.push(-1)
  const half=a.length-1
  for(let i=0;i<k%half;i++)a.splice(1,0,a.pop())
  return range(a.length/2).map(i=>{
    const p=[a[i],a[half-i]]
    return ((i?i:k%half)%2===1)!==(Math.floor(k/half)%2===1)?p.reverse():p
  }).filter(p=>!p.includes(-1))
}
function tie27(t){
 const metrics=new Map(t.ids.map(id=>[id,[0,t.table[id][4]||0,0,0,0,0]]))
 for(const [a,b,x,y] of t.games.slice(0,t.phase*18)){
   const away=metrics.get(b)
   away[0]+=y
   away[2]+=Number(y>x)
   for(const [id,opp] of [[a,b],[b,a]]){
     const m=metrics.get(id),[pts,gf,ga]=t.table[opp]
     m[3]+=pts;m[4]+=gf-ga;m[5]+=gf
   }
 }
 return metrics
}
function order(t,ids=t.ids){
  const criteria=t.kind==='world'?tie27(t):null
  // v90: after the split nobody passes a club of the part above.
  if(t.parts90&&ids===t.ids){
    const parts=t.parts90.map(part=>order(t,part))
    // Two lower parts of equal rank are read row by row: the better of the two winners first.
    // Stage 3: groups of the best stand side by side and are read row by row, the rest below them.
    const seeded=t.rule90?.split?.groups
    if(seeded){const top=parts.slice(0,seeded.length);return range(top[0].length).flatMap(i=>order(t,top.map(part=>part[i]))).concat(parts.slice(seeded.length).flat())}
    if(!t.rule90?.split?.zip)return parts.flat()
    const [top,...low]=parts
    return top.concat(low[0].flatMap((_,i)=>order(t,low.map(part=>part[i]))))
  }
  // Stage 3: zones stand side by side, so one list reads them row by row.
  if(t.zones96&&ids===t.ids){
    const zones=t.zones96.map(zone=>order(t,zone))
    return range(Math.max(...zones.map(z=>z.length))).flatMap(i=>order(t,zones.flatMap(z=>i<z.length?[z[i]]:[])))
  }
  // v96: clubs level on points are split the way their country does it: by the matches between them
  // (once all of those are played) or by the number of wins, and only then by the goals of the whole season.
  const way=t.rule90?.tie,own=way?new Map:null
  if(way){
    const level=new Map
    for(const id of ids){const k=(t.table[id]?.[0]||0)+'.'+(t.half90?.[id]||0);(level.get(k)||level.set(k,[]).get(k)).push(id)}
    for(const set of level.values()){
      if(set.length<2)continue
      const rows=new Map(set.map(id=>[id,[0,0,0]]))
      for(const [a,b,x,y] of t.games){
        const home=rows.get(a),away=rows.get(b)
        if(way==='wins'){if(home&&x>y)home[0]++;if(away&&y>x)away[0]++;continue}
        if(!home||!away)continue
        home[0]+=x>y?3:x===y?1:0;away[0]+=y>x?3:x===y?1:0;home[1]+=x-y;away[1]+=y-x;home[2]++;away[2]++
      }
      const full=way==='wins'||set.every(id=>rows.get(id)[2]>=2*(set.length-1))
      if(full)for(const id of set)own.set(id,rows.get(id))
    }
  }
  return ids.slice().sort((i,j)=>{
    // v88: a play-off is drawn before it is played, so nobody has a row yet.
    const a=t.table[i]||[0,0,0],b=t.table[j]||[0,0,0]
    // After halving a club that got no half point extra stands first, then the one that had more.
    const cut=t.half90,mine=own?.get(i),yours=own?.get(j),between=mine&&yours?yours[0]-mine[0]||yours[1]-mine[1]:0
    const base=b[0]-a[0]||cut&&(cut[i]%2-cut[j]%2||cut[j]-cut[i])||between||b[1]-b[2]-a[1]+a[2]||b[1]-a[1]
    if(base||!criteria)return base
    const x=criteria.get(i),y=criteria.get(j)
    for(let n=0;n<x.length;n++)if(y[n]!==x[n])return y[n]-x[n]
    return 0
  })
}
// ---- Stage 3, phase B1: two tournaments a season, zones, divisions, titles by play-off ----
// A league with two tournaments (rule.halves rounds each) keeps the table of the first one in
// t.first96 when the second begins from nothing. half96 is tournament h as an event to read,
// year96 both added up in one table without zones: the year decides who goes up and down.
const sum96=t=>Object.fromEntries(t.ids.map(id=>{
  const a=t.first96.table[id]||[0,0,0,''],b=t.table[id]||[0,0,0,'']
  return [id,[a[0]+b[0],a[1]+b[1],a[2]+b[2],b[3]||a[3],...[4,5,6].map(k=>(a[k]||0)+(b[k]||0))]]
}))
export const half96=(t,h)=>h===0&&t.first96?{...t,table:t.first96.table}:t
export const year96=t=>t.first96?{...t,table:sum96(t),zones96:null}:t.rule90?.halves&&t.zones96?{...t,zones96:null}:t
export const final96=t=>order(year96(t))
// Stage 3, phase B2: relegation by the average of three years (rule.avg clubs go down that way).
// w.avg96[d][id] keeps points and matches of the last two finished years of a club on this level;
// the running year comes from the table. A club that came up counts only what it played here.
export function avg96(w,d){
  const e=w.events[d],year=year96(e),place=final96(e),past=w.avg96?.[d]||{}
  return e.ids.map(id=>{
    const row=year.table[id]||[0],old=past[id]||[]
    const points=row[0]+old.reduce((n,x)=>n+x[0],0),games=(row[4]||0)+(row[5]||0)+(row[6]||0)+old.reduce((n,x)=>n+x[1],0)
    return [id,games?points/games:0,points,games]
  }).sort((a,b)=>b[1]-a[1]||place.indexOf(a[0])-place.indexOf(b[0]))
}
// Who goes down from league d, the last of the table first.
export function down96(w,d){
  const e=w.events[d],rule=e.rule90,year=final96(e).reverse()
  if(!rule.avg)return year.slice(0,rule.down)
  const low=avg96(w,d).slice(-rule.avg).map(x=>x[0]).reverse()
  return low.concat(year.filter(id=>!low.includes(id)).slice(0,Math.max(0,rule.down-low.length)))
}
// The tournament that is being played: 0 or 1. A league with one table has 0.
export const now96=t=>t.first96?1:0
// The champions of a league whose title is played for: one of every tournament.
export const crowns96=t=>(t.crown96||[]).filter(id=>id!=null)
// The zones of a league for one season (rule.zones): a club that stays keeps its place, a new
// one takes a free place. The first season has them from the rule.
function zones96(t,old){
  const rule=t.rule90
  if(!rule?.zones)return t
  const ids=t.ids,base=old?.zones96||rule.zoneIds
  let zones=base?.map(zone=>zone.map(id=>ids.includes(id)?id:null))
  if(zones){const fresh=ids.filter(id=>!zones.some(zone=>zone.includes(id)));zones=zones.map(zone=>zone.map(id=>id??fresh.shift()??null))}
  if(!zones||zones.flat().includes(null)||new Set(zones.flat()).size!==ids.length||zones.some((zone,i)=>zone.length!==rule.zones[i])){let at=0;zones=rule.zones.map(n=>ids.slice(at,at+=n))}
  t.zones96=zones
  // A zone of seven rests one club a round: the rounds are shorter than half the league.
  if(!rule.mix&&zones.some(zone=>zone.length%2)&&!t.count90)t.count90=Array(rule.split?.after??rounds90(t)).fill(zones.reduce((n,zone)=>n+Math.floor(zone.length/2),0))
  return t
}
// The rounds of a league with zones. derby: every zone plays once, the two clubs that rest meet,
// and one round has every club against its rival of the other zone; the second tournament
// is the first with the hosts changed. rounds: in these rounds zone meets zone, one step on each time.
const memo96=new WeakMap()
function mixed96(t,k){
  const {mix,halves}=t.rule90,[a,b]=t.zones96,n=a.length
  if(mix.derby!=null){
    const turn=Math.floor(k/halves)%2,r=k%halves,flip=list=>turn?list.map(([x,y])=>[y,x]):list
    const turned=b.map((_,i)=>b[(i+mix.shift)%n]),rest=(zone,j)=>{const list=pairs(zone,j),on=new Set(list.flat());return [list,zone.find(id=>!on.has(id))]}
    // Who is at home when zone meets zone: the club with fewer home matches so far.
    let plan=memo96.get(a)
    if(!plan||plan.b!==b){
      const home=new Map(),free=[],host=(x,y,odd)=>{const d=(home.get(x)||0)-(home.get(y)||0),p=d<0||!d&&!odd?[x,y]:[y,x];home.set(p[0],(home.get(p[0])||0)+1);return p}
      for(let j=0;j<n;j++){
        const [la,xa]=rest(a,j),[lb,xb]=rest(turned,j)
        for(const [x] of [...la,...lb])home.set(x,(home.get(x)||0)+1)
        free.push([xa,xb])
      }
      plan={b,free:free.map(([x,y],j)=>host(x,y,j%2)),derby:a.map((id,i)=>host(id,b[i],i%2))}
      memo96.set(a,plan)
    }
    if(r===mix.derby)return flip(plan.derby)
    const j=r>mix.derby?r-1:r
    return flip([...rest(a,j)[0],...rest(turned,j)[0],plan.free[j]])
  }
  const at=mix.rounds.indexOf(k)
  if(at>=0)return a.map((id,i)=>at%2?[b[(i+at)%n],id]:[id,b[(i+at)%n]])
  const m=k-mix.rounds.filter(r=>r<k).length
  return [...pairs(a,m),...pairs(b,m)]
}
// A league with divisions (rule.divs, five of six): everybody once, then the own division
// again with the hosts changed. The clubs stand on a circle so that the home matches
// against the division come out two or three of five, and seventeen of the season, one more or less.
function circle96(t){
  const {divs}=t.rule90,rank=id=>t.ids.indexOf(id),order=divs.map(div=>div.slice().sort((x,y)=>rank(x)-rank(y))).sort((x,y)=>rank(x[0])-rank(y[0]))
  const n=t.ids.length,step=divs.length,seat=Array(n)
  order.forEach((div,d)=>div.forEach((id,s)=>seat[d+step*s]=id))
  return seat
}
function divided96(t,k){
  const seat=circle96(t),n=seat.length,m=n-1,at=new Map(seat.map((id,i)=>[id,i]))
  // On the circle the club with the nearer way round is at home; the last club stands in the middle.
  const host=(x,y)=>{const i=at.get(x),j=at.get(y);return i===m?j%2===0:j===m?i%2===1:(j-i+m)%m<=(m-1)/2}
  if(k<m)return [[seat[m],seat[k]],...range((m-1)/2).map(i=>[seat[(k+i+1)%m],seat[(k-i-1+m)%m]])].map(([x,y])=>host(x,y)?[x,y]:[y,x])
  return t.rule90.divs.flatMap(div=>pairs(div,k-m).map(([x,y])=>host(x,y)?[y,x]:[x,y]))
}
// Audit A1, A2: a league where everybody meets once and the rivals twice (rule.derby). The clubs
// stand in a ring so that all the derbies fall in one round of the circle: round `first` of a cycle
// has it, round `extra` has the return and nothing else. A club whose rival is not in the league
// takes the next club that is free. Every second cycle has the hosts changed.
const ring96=new WeakMap()
function derby96(t,k){
  const {first,extra,pairs:list}=t.rule90.derby,ids=t.ids,n=ids.length,key=ids.join()
  let ring=ring96.get(ids)
  if(ring?.key!==key){
    const on=new Set(ids),own=list.filter(p=>p.every(id=>on.has(id))),used=new Set(own.flat()),free=ids.filter(id=>!used.has(id))
    const all=own.concat(range(free.length/2).map(i=>[free[2*i],free[2*i+1]]))
    ring={key,ids:all.map(p=>p[0]).concat(all.map(p=>p[1]).reverse())};ring96.set(ids,ring)
  }
  const turn=Math.floor(k/n)%2,r=k%n,round=pairs(ring.ids,r===first||r===extra?0:1+r-(r>first)-(r>extra))
  return (r===extra)!==!!turn?round.map(([x,y])=>[y,x]):round
}
function add(w,name,kind,ids,dates,group=false){
  const t={name,kind,ids,alive:ids,table:{},stats:{},round:0,group,games:[]}
  for(const id of ids)t.table[id]=[0,0,0,'']
  const index=w.events.push(t)-1
  for(const date of dates)w.calendar.push([date,index])
  return t
}
const labels22={Napastnik:'Gole',Skrzydłowy:'Gole i asysty',Pomocnik:'Asysty',Obrońca:'Czyste konta'}
export function target22(c){
  const ratio=c.role==='Obrońca'?.6:c.role==='Pomocnik'?.75:c.role==='Skrzydłowy'?1.15:1
  const baseline=Math.ceil((8+Math.floor(overall(c)/6))*ratio)
  const prior=c.archive?.at(-1)?.objective
  // After a change of position last year's numbers say nothing about the new job.
  if(!prior||prior.label&&prior.label!==labels22[c.role])return Math.ceil(baseline*(c.ties[0]<42?.6:c.age===16?.75:1))
  // Blend last year's output with an OVR floor. A short or substitute season
  // lowers the next target without rewarding deliberately skipping every game.
  const exposure=clamp(prior.minutes/(90*25),.55,1)
  return Math.max(3,Math.min(prior.progress+2,Math.round(.8*prior.progress+.2*baseline*exposure)))
}
function squads96(c){
  const w=c.world
  if(w.divisions.length>=leagues.length)for(const zone of 'SN')for(const {id} of guests96(zone)){
    w.power[id]??=base31[id]
    w.rosters[id]=range(11).map(j=>person90(id,j,c.season))
  }
}
function season(c){
  if(c.world)c.world.streak=0
  if(c.health)c.health={bans:c.health.bans,yellow:0}
  const w=c.world,before=w.events||[]
  Object.assign(w,{events:[],calendar:[],end:false,market:null,target22:target22(c),goal:8+Math.floor(overall(c)/6),next:null})
  if(w.divisions.length<leagues.length)join90(c)
  // Stage 3: the guests of the cups of the Americas have an eleven as well, and no league.
  squads96(c)
  // The squads of the countries that have leagues, from everybody who was born there.
  const pools=new Map(lands.map(name=>[nations.indexOf(name),range(11).map(()=>[])]))
  for(const id of clubsOf90(w))w.rosters[id].forEach((pid,j)=>{
    const p=athlete(c,pid)
    pools.get(p.country)[j].push({id:pid,level:p.level})
  })
  for(const [n,pool] of pools)w.rosters[nationalIds[n]]=pool.map(group=>group.sort((a,b)=>b.level-a.level)[0].id)
  // All first legs end on the same calendar day. No country plays during the transfer break.
  w.divisions.forEach((ids,d)=>{
    const rule=rules90[d],total=yearRounds90(d,ids.length),half=Math.ceil(total/2)
    if(rule.year)return spring95(c,d,before[d])
    const t=add(w,title(d),'league',ids,rule.weeks?weeks90(total,rule.weeks):[...weeks83(half,0),...weeks83(total-half,1)])
    // The rules of this season stay with it, whatever a later version of the game changes.
    if(d>=first90||rule.real96){t.rule90=rule;zones96(t,before[d])}
  })
  for(let n=0;n<countries.length;n++){
    const ids=w.divisions.flatMap((a,d)=>leagues[d][1]===n?a:[])
    const rounds=Math.ceil(Math.log2(ids.length))
    for(let i=0;i<(countries[n]==='Anglia'?2:1);i++)add(w,['Puchar kraju · ','Puchar ligi · '][i]+countries[n],'cup',shuffle(w,ids),range(rounds).map(j=>!i&&j===rounds-1&&finals96[countries[n]]||clear83(14+i*2+Math.floor((i?35:43)*j/(rounds-1))*10)))
    // v95: the semi-finals over two legs, where they are played that way.
    if(wide90(w))for(const i of two95[countries[n]]||[])double95(w,w.events.at(i),rounds)
  }
  // Stage 3: a cup that comes back later has no edition before that season.
  for(const cup of cups90)if(!(cup.from>c.season)&&w.divisions.length>top90(cup.need??cup.land)){
    if(cup.year)summer96(c,cup,before)
    else cup90(w,c.season===1&&cup.early?{...cup,late:null,...cup.early}:cup,null,before)
  }
  europe.forEach(([name,original],i)=>{
    const phase=i===2?6:8
    const ids=w.entries?.[i]||original
    // v96: the real weeks of each cup and its own day for the final.
    const dates=real96&&wide90(w)?europe96d[i]:[32,62,92,122,152,182,212,252].slice(0,phase).concat([272,292,312,332,362,382,412,432,482]).map(clear83)
    const t=add(w,name,'world',shuffle(w,ids),dates,true)
    t.phase=phase;t.size=36
    if(i===0||real96&&wide90(w)){
      const pots=w.entries?ids.slice().sort((a,b)=>w.power[b]-w.power[a]):ids.slice()
      t.draw27=i===2?six96(pots,w.seed+2,t):draw27(pots,w.seed+i,t)
    }
  })
  // v95: the winners of the two best cups of Europe open the season. Nobody plays in both.
  // v96: in the first season the strongest clubs of the two cups stand in for last year's winners.
  const first96=real96&&wide90(w)&&!w.super95?w.events.filter(t=>t.kind==='world').slice(0,2).map(t=>t.ids.slice().sort((a,b)=>w.power[b]-w.power[a])[0]):null
  if(wide90(w)&&(w.super95||first96))add(w,'Superpuchar Elity','cup',(w.super95||first96).slice(),[6]).play90=[2]
  // v96: the super cups of the countries: last season's champion and cup winner. In the first season the strongest clubs stand in.
  if(summerCup96&&all96(w)&&before)summer97(w,before)
  if(wide90(w))for(const s of supers96)if(!s.year&&w.divisions.length>top90(s.land))super96(w,s,w.super96?.[s.land]||w.divisions[top90(s.land)].filter(id=>!reserve90(id)).sort((a,b)=>w.power[b]-w.power[a]))
  plan83(c,tools83)
  // One play-off per feeder group. Never draw the same upper-division team twice.
  leagues.slice(0,first90).forEach(([,,level],d)=>{
    if(level===1||rules90[d].real96)return
    const {four,offset,count,up}=rules90[d]
    Object.assign(add(w,'Baraż · '+title(d),'playoff',[],four?[474,486]:[478]),{four,d,upper:upper90(d),offset,count,direct:up})
  })
  for(const {name,d,upper,seats,turn,days=[[474,480],[486,490],[496,502]],...bar} of bars90){
    // A match every few days, and all of them are over before the countries meet.
    const dates=(bar.pool?.days||[]).concat(bar.legs.flatMap((n,i)=>days[i].slice(0,n)))
    // Stage 3: a year that began by older rules ends by them: its table alone decides, without these play-offs.
    if(dates[0]<230&&[d,...seats.map(x=>x[0])].some(l=>stale96(w,l)))continue
    // A first tournament that closed before its play-offs were known has its champion now.
    if(bar.prize==='title'&&bar.half===0&&year90(d)&&w.events[d]?.first96&&w.events[d].crown96?.[0]==null&&!stale96(w,d))quiet96(c,{name,d,upper,seats,...bar})
    // Two clubs from above in two ties: they change opponents every second year.
    const own=turn&&c.season%2===0?seats.map(([l,place])=>l===upper?[l,bars90.flatMap(b=>b.turn&&b.upper===upper?b.seats:[]).find(([m,p])=>m===l&&p!==place)[1]]:[l,place]):seats
    bar96(w,{name,d,upper,...bar},own,dates)
  }
  w.calendar.sort((a,b)=>a[0]-b[0])
  sync(c)
  seek(c)
}
// v96: who plays a super cup: the champion, the cup winner, then the next of the table and the beaten finalist.
// v96: the summer cup of both leagues of the north (summer96). Six sets of three Mexican and three U.S. clubs, drawn
// from pots by last season's order: a club plays the three of the other league in its set, at the U.S. club, except
// five matches at the best Mexican clubs (the best of them twice), as in 2027.
function summer97(w,before){
  // Before the first table of the U.S. league there is the real list of 2027, in the order of strength.
  const [mx,us]=summerCup96.lands.map(n=>{const all=merit96(w,lands.indexOf(n),before),d=top90(lands.indexOf(n)),fresh=all.length===w.divisions[d].length&&!hasTable96(w,d,before)
   return (fresh&&n==='USA'?all.filter(id=>summerCup96.first.includes(id)):all).slice(0,18)})
  if(mx.length<18||us.length<18)return null
  const sets=range(6).map(g=>[mx[g],mx[g+6],mx[g+12],us[g],us[g+6],us[g+12]])
  return Object.assign(add(w,summerCup96.name,"cup",sets.flat(),summerCup96.days),{play90:[8,4,2,2],legs95:[1,1,1,1],phase:3,group:true,size:6,summer96:1,third84:true,sides96:[mx,us]})
}
export const summerPairs97=(t,k)=>groups84(t).flatMap((ids,g)=>range(3).map(i=>{const m=ids[i],u=ids[3+(i+k)%3];return i===0&&(g===0&&k<2||g>0&&g<4&&k===0)?[m,u]:[u,m]}))
// v96: Colombia's super cup: the champions of the two tournaments of the year (the cup winner when one club took both).
function champs96(w,n){
  const d=top90(n),e=w.events.find(e=>e?.closed95===d)||(w.events[d]?.kind==='league'?w.events[d]:null),two=e?[...new Set(crowns96(e))]:[]
  return two.length>=2?two.slice(0,2):clubs96(w,n,w.events)
}
function clubs96(w,n,src){
  const d=top90(n),e=src.find(e=>e?.closed95===d)||(src[d]?.kind==='league'?src[d]:null)
  if(!e)return null
  const table=final96(e).filter(id=>!reserve90(id)),champ=e.rule90?.crown&&crowns96(e).length?crowns96(e)[0]:table[0]
  const cup=src.findLast(x=>x?.name==='Puchar kraju · '+lands[n]&&x.winner!=null),last=cup?.games.at(-1),lost=last?last[0]===cup.winner?last[1]:last[0]:null
  return [...new Set([champ,cup?.winner,table[1],lost,table[2],table[3]])].filter(id=>id!=null)
}
function super96(w,s,list){
  if(!list||list.length<(s.four?4:2)||w.events.some(e=>e.name===s.name&&e.winner==null))return null
  // Four clubs: the champion meets the beaten finalist, the cup winner the second of the league.
  return Object.assign(add(w,s.name,'cup',s.four?[list[0],list[3],list[1],list[2]]:list.slice(0,2),s.days.map(clear83)),{play90:s.four?[4,2]:[2],super96:s.home?2:1},s.legs?{legs95:[2],phase:0}:{})
}
// Stage 3: a league of the calendar year that began by rules older than today's.
const stale96=(w,d)=>year90(d)&&!!w.events[d]?.rule90&&JSON.stringify(w.events[d].rule90)!==JSON.stringify(rules90[d])
// The play-offs of a league as an event of the season.
function bar96(w,{name,d,upper,seats:all,days,turn,...bar},seats,dates){
  const two=bar.legs.filter(n=>n>1).length
  // Audit A2: play-offs that begin in groups (bar.pool): the winners of the groups go on to the ladder.
  const pool=bar.pool
  return Object.assign(add(w,name,'playoff',[],dates),{d,upper,direct:rules90[d].up,phase:pool?pool.rounds:0,bar90:{seats,...bar},...(two?{legs83:two}:{}),...(pool?{pool96:pool.take,group:true,size:pool.size}:{})})
}
// Stage 3: play-offs nobody could watch, played to the end in one go. They leave a champion and no event.
function quiet96(c,bar){
  const w=c.world,calendar=w.calendar,t=bar96(w,bar,bar.seats,[]),i=w.events.length-1
  t.quiet96=1
  for(let n=0;t.winner==null&&n<20;n++){w.calendar=[[0,i]];t.pairs=schedule(c,t);resolve(c)}
  w.events.pop();w.calendar=calendar
}
// v90: the clubs of a cup in the order they come in: those who play the first round, those
// who rest, those who join late. Clubs that play in Europe rest first, then the strongest.
function cup90(w,cup,now,before){
  if(cup.zone)return cont96(w,cup,now,before)
  if(cup.state96)return state96(w,cup,now)
  let {name,land,dates,play,legs,late,levels,best,out,pool,year,pick,pre}=cup
  // v96: Canada's cup: the Canadian clubs of the league of the USA and the clubs of Canada itself; the holder waits a round.
  if(cup.canada96){
    const away=cups90.find(c=>c.land===land&&c.out)?.out||[],home=guests96('N').filter(g=>g.land==='Kanada').map(g=>g.id)
    for(const id of home)w.power[id]??=base31[id]
    const all=[...away,...home],won=(before||w.events).findLast(e=>e?.name===name&&e.winner!=null)?.winner
    const holder=all.includes(won)?won:all.slice().sort((a,b)=>w.power[b]-w.power[a])[0],days=dates.map(clear83)
    return Object.assign(add(w,name,'cup',shuffle(w,all.filter(id=>id!==holder)).concat(holder),now?days.filter(now):days),{play90:play,legs95:legs,phase:0,days96:days})
  }
  const abroad=new Set((w.entries||europe.map(e=>e[1])).flat())
  const clubs=w.divisions.map((ids,d)=>({ids,d})).filter(({d})=>leagues[d][1]===land&&(!levels||levels.includes(leagues[d][2]))).sort((a,b)=>leagues[a.d][2]-leagues[b.d][2]).flatMap(({ids})=>ids).filter(id=>!reserve90(id)&&!apart90(id)&&!out?.includes(id))
  // Audit A5: so many clubs of every league, the best of last year's tables (pick, in the order of the levels).
  if(pick){
    const lists=w.divisions.map((ids,d)=>({ids,d})).filter(({d})=>leagues[d][1]===land).sort((a,b)=>leagues[a.d][2]-leagues[b.d][2])
    clubs.splice(0,clubs.length,...lists.flatMap(({ids},i)=>ids.filter(id=>clubs.includes(id)).slice(0,pick[i])))
  }
  // v95: the league cup of Portugal had eight clubs before its reform.
  else if(best){
    const some=best.flatMap(([level,n])=>clubs.filter(id=>w.divisions.some((ids,d)=>leagues[d][2]===level&&ids.includes(id))).sort((a,b)=>w.power[b]-w.power[a]).slice(0,n))
    clubs.splice(0,clubs.length,...some)
  }
  // A cup without the third level has a fixed number of seats. When a second team goes down,
  // one more club stands on these levels, and the weakest of them stays outside.
  else if(levels){
    const seats=pool?pool.groups*pool.size:play.reduce((sum,n,i)=>sum+(i?n-play[i-1]/2:n),0),out=clubs.slice().sort((a,b)=>w.power[a]-w.power[b]).slice(0,Math.max(0,clubs.length-seats))
    clubs.splice(0,clubs.length,...clubs.filter(id=>!out.includes(id)))
  }
  // v96: a cup whose first round takes the clubs that are too many for the next one (USA). When a league of the
  // country has fewer clubs than the plan (2027), fewer play it; none, and the cup begins with the next round.
  if(cup.fit96&&late){
    const first=Math.max(0,2*(clubs.length-play[1]))
    if(first!==play[0]){play=first?[first,...play.slice(1)]:play.slice(1);if(!first)dates=dates.slice(1)}
  }
  // Stage 3: where the late ones come in one round apart, the weakest of them play first.
  const last=late?late.weak?clubs.slice(0,late.clubs).sort((a,b)=>w.power[a]-w.power[b]):clubs.filter(id=>abroad.has(id)).concat(clubs.filter(id=>!abroad.has(id))).slice(0,late.clubs):[]
  const rest=clubs.filter(id=>!last.includes(id)).sort((a,b)=>abroad.has(a)-abroad.has(b)||w.power[a]-w.power[b])
  // Stage 3: groups of a cup are drawn from pots: the clubs in the order of their level and of last year's table.
  const pots=pool&&!pre?range(pool.size).map(p=>shuffle(w,clubs.slice(p*pool.groups,(p+1)*pool.groups))):null
  // v96: rounds before the groups. split: every club of the lower half is at home to one of the upper half, and the best
  // club rests. Else the weakest play first, and the clubs of the first level (direct) wait for the groups.
  const low=pre&&(pre.split?shuffle(w,clubs.slice(clubs.length-pre.play[0]/2)):clubs.slice(pre.direct).sort((a,b)=>w.power[a]-w.power[b]))
  const high=pre&&(pre.split?shuffle(w,clubs.slice(1,clubs.length-low.length)):clubs.slice(0,pre.direct))
  const ids=pre?pre.split?low.flatMap((id,i)=>[id,high[i]]).concat(clubs[0]):low.concat(high):pool?range(pool.groups).flatMap(g=>pots.map(pot=>pot[g])):rest.concat(last),days=dates.map(clear83)
  // A cup of the calendar year keeps its days: only a part of them lies in this season (now).
  return Object.assign(add(w,name,'cup',ids,now?days.filter(now):days),{play90:play,...(legs||pool?{legs95:legs||play.map(()=>1),phase:pool?pool.rounds:0}:{}),...(pool?{pool96:pool.take,group:true,size:pool.size}:{}),...(pre?{pre96:pre.play,phase:pre.play.length+pool.rounds,...(pre.split?{split96:1}:{})}:{}),...(year?{days96:days}:{})})
}
// Stage 3: a cup of the calendar year in the summer. The one that runs goes on with its days of the autumn.
// A career that meets the cup for the first time finds the rounds of the spring played.
// ---- Stage 3: the cups of a continent ---------------------------------------------------
// The clubs of a country in the order of their right to a place, from the league year that ended last:
// the champions, the winner of the cup, then the table of the year. Nothing known yet: the strongest.
// second: the list for the second cup, where the cup of Colombia and of Chile comes first.
const hasTable96=(w,d,src)=>!!(src===w.events?w.events.find(e=>e.closed95===d):src?.[d]?.kind==='league'&&src[d].round)
function merit96(w,n,src,second){
  const d=top90(n),e=src===w.events?w.events.find(e=>e.closed95===d):src?.[d]?.kind==='league'&&src[d].round?src[d]:null
  const strong=w.divisions[d].slice().sort((a,b)=>w.power[b]-w.power[a])
  if(!e)return strong
  const table=final96(e),champs=e.rule90?.crown&&crowns96(e).length?crowns96(e):[table[0]],code=code90(n)
  // A cup that ended before the summer (Chile's league cup) is in the book of the last season by now.
  const won=cups90.filter(c=>c.land===n&&!c.zone).map(c=>src.findLast(x=>x?.name===c.name&&x.winner!=null)?.winner??w.history.at(-1)?.history.find(r=>r[0]===c.name)?.[1])
  const first=second?['CO','CL'].includes(code)?[won[0]]:[]:code==='CL'?[...champs,table[1],won[1]]:code==='CO'?champs:[...champs,won[0]]
  return [...new Set([...first,...table])].filter(id=>id!=null&&!reserve90(id))
}
// The guests: every country has its share, the rest goes to the best of the others. Strength and a little luck.
function visitors96(w,zone,n,taken,sure=[]){
  const all=guests96(zone).filter(g=>!taken.has(g.id)).map(g=>({...g,mark:(sure.includes(g.id)?99:0)+(w.power[g.id]??=base31[g.id])+rand(w)*8})).sort((a,b)=>b.mark-a.mark)
  const lands=[...new Set(all.map(g=>g.land))],share=Math.floor(n/lands.length),count={},list=[]
  for(const g of all)if((count[g.land]||0)<share){count[g.land]=(count[g.land]||0)+1;list.push(g.id)}
  for(const g of all)if(list.length<n&&!list.includes(g.id)&&(count[g.land]||0)<share+2){count[g.land]=(count[g.land]||0)+1;list.push(g.id)}
  return list.slice(0,n)
}
// Who plays in a cup of a continent: the clubs of the countries with leagues by their places, the holders
// of last year's cups, and guests for the rest. The second cup takes the next ones of each country.
// Audit B2: the cup of the north by its rules of 2027. Six clubs of Mexico (the champions first), five of the
// league of the USA and the winner of its cup, three of Canada (the best of the three that play in the league of
// the USA, in place of the winner of the cup of Canada, and the two of Canada's own league), six of Central
// America, three of the Caribbean (the game knows two: a club of Central America has the third seat) and three
// more of the two big leagues, where life has the summer cup of both leagues: here the strongest that are left.
// The last five of the list wait a round: the champion of Mexico, the play-off winner of the USA, the best of
// Central America, the best of the Caribbean and the first of the three (the winner of the summer cup in life).
function north96(w,cup,src){
  const codes=codes96('N'),away=cups90.find(c=>c.land===codes.US&&c.out)?.out||[],all=[codes.MX,codes.US].map(n=>merit96(w,n,src))
  // v96: the winner of Canada's cup has Canada's first seat (in life all three go through Canada: the cup and its own league).
  const won96=(src||w.events).findLast(e=>e?.name==='Puchar Kanady'&&e.winner!=null)?.winner
  const mx=all[0].slice(0,cup.places.MX),us=all[1].filter(id=>!away.includes(id)).slice(0,cup.places.US),best=all[1].find(id=>away.includes(id))
  const guests=guests96('N').map(g=>({...g,mark:(w.power[g.id]??=base31[g.id])+rand(w)*8})).sort((a,b)=>b.mark-a.mark)
  const of=name=>guests.filter(g=>g.land===name).map(g=>g.id),isles=of('Jamajka').slice(0,cup.isles),canada=[...new Set([...(won96!=null?[won96]:best!=null?[best]:[]),...of('Kanada')])].slice(0,cup.canada)
  const count={},centre=[]
  for(const g of guests)if(!['Kanada','Jamajka'].includes(g.land)&&centre.length<cup.centre+cup.isles-isles.length&&(count[g.land]||0)<3){count[g.land]=(count[g.land]||0)+1;centre.push(g.id)}
  // v96: the summer cup that counts is last season's when the cup is drawn at the start of a season (src).
  // v96: the three seats of the summer cup go to its first three (winner, beaten finalist, third), the winner waits a round.
  // A club already in by its league leaves its seat to the strongest club left, as before the summer cup was built.
  const sc=(src||w.events).findLast(e=>e?.summer96&&e.winner!=null),last=sc?.games.at(-1),podium=sc?[sc.winner,last[0]===sc.winner?last[1]:last[0],sc.bronze84]:[]
  const taken=new Set([...mx,...us,...canada]),won=podium.filter(id=>id!=null&&!taken.has(id)),rest=all.flat().filter(id=>!taken.has(id)&&!won.includes(id)).map(id=>[id,w.power[id]+rand(w)*8]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
  const summer=[...won,...rest].slice(0,cup.summer)
  // The winner of the summer cup waits a round also when its league put it in already (2027: "the champion earns a
  // bye to the round of 16"); its seat of the summer cup still goes to the next club.
  const four=[mx[0],us[0],centre[0],isles[0]??centre[1]],first=podium[0]
  const byes=[...four,first!=null&&taken.has(first)&&!four.includes(first)?first:summer[0]]
  return [...mx,...us,...canada,...centre,...isles,...summer].filter(id=>!byes.includes(id)).concat(byes)
}
function seats96(w,cup,src){
  if(cup.summer)return north96(w,cup,src)
  const codes=codes96(cup.zone),main=cups90.find(c=>c.zone===cup.zone&&c.tier===1)
  // The second cup takes the next clubs of every country: whoever plays in the main cup of that year is out.
  const taken=new Set(cup.tier===2?w.events.findLast(e=>e.name===main.name)?.ids:[])
  const sure=cup.tier===1&&cup.zone==='S'?cups90.filter(c=>c.zone==='S'&&c.tier<3).map(c=>w.events.findLast(e=>e.name===c.name&&e.winner!=null)?.winner).filter(id=>id!=null):[]
  const clubs=[]
  for(const [code,n] of Object.entries(codes)){
    let list=merit96(w,n,src,cup.tier===2).filter(id=>!taken.has(id)).slice(0,cup.places[code]||0)
    // One of the places of the league of the USA belongs to the best club of Canada.
    const canada=code==='US'&&cups90.find(c=>c.land===n&&c.out)?.out
    if(canada&&!cups90.some(c=>c.canada96)&&!list.some(id=>canada.includes(id))){const best=merit96(w,n,src).find(id=>canada.includes(id));if(best!=null)list=[...list.slice(0,-1),best]}
    clubs.push(...list)
  }
  // A holder without a place of its own comes in for a guest.
  for(const id of sure)if(isClub90(id,w)&&!clubs.includes(id))clubs.push(id)
  const size=cup.pool?cup.pool.groups*cup.pool.size:cup.play[0]+(cup.byes||0)
  return clubs.slice(0,size).concat(visitors96(w,cup.zone,Math.max(0,size-clubs.length),taken,sure))
}
const landOf96=id=>teamData[id][3]
function group96(w,clubs,pool){
  // Pots by strength, and two clubs of one country do not share a group while another group is free.
  const groups=range(pool.groups).map(()=>[])
  for(let p=0;p<pool.size;p++)for(const id of shuffle(w,clubs.slice(p*pool.groups,(p+1)*pool.groups))){
    const free=groups.filter(g=>g.length===p),g=free.find(g=>!g.some(x=>landOf96(x)===landOf96(id)))||free[0]
    g.push(id)
  }
  // Audit: the last clubs of a pot found only groups with a countryman, and three clubs of one country could share
  // a group. Two groups now change their clubs of this pot while that leaves fewer pairs of countrymen.
  const pairs=g=>g.reduce((n,a,i)=>n+g.slice(i+1).filter(b=>landOf96(a)===landOf96(b)).length,0)
  for(let p=1;p<pool.size;p++)for(let again=true,turn=0;again&&turn<20;turn++){
    again=false
    for(const a of groups)for(const b of groups){
      if(a===b||!pairs(a))continue
      const before=pairs(a)+pairs(b);[a[p],b[p]]=[b[p],a[p]]
      if(pairs(a)+pairs(b)<before)again=true;else [a[p],b[p]]=[b[p],a[p]]
    }
  }
  return groups.flat()
}
// v96: the cups of the south with their qualifying (2027). The main cup: the clubs of round 1 (the fourth seats of the
// guest countries), those of round 2 and the ones that go straight to the groups, the holders of both cups among them; while
// nobody holds a cup (a new career) Brazil and Argentina have those seats, as in 2027. The second cup: its first stage,
// where two clubs of one country meet, drawn at once (in December), then the clubs of Brazil and Argentina. The four beaten
// of the last round of the main cup join it before its groups are drawn.
function qual96(w,cup,now,src){
  const {name,dates,play,legs,pool,tier,zone,qual:q}=cup,days=dates.map(clear83),codes=codes96(zone)
  const main=tier===2?w.events.findLast(e=>e.zone96===zone&&e.cont96===1):null,taken=new Set([...(main?.all96||[]),...(main?.ids||[])])
  const sure=tier===1?cups90.filter(c=>c.zone===zone&&c.tier<3).map(c=>w.events.findLast(e=>e.name===c.name&&e.winner!=null)?.winner).filter((id,i,all)=>id!=null&&all.indexOf(id)===i):[]
  const direct=[...sure],two=[],one=[],first=[],rest={}
  for(const [code,n] of Object.entries(codes)){
    const list=merit96(w,n,src,tier===2).filter(id=>!taken.has(id)&&!sure.includes(id)),d=cup.places[code]||0,k=q.two?.[code]||0,f=q.first?.[code]||0
    direct.push(...list.slice(0,d));two.push(...list.slice(d,d+k));if(f)first.push(list.slice(d,d+f));rest[code]=list.slice(d+k+f)
  }
  // The seats of the holders nobody has yet.
  for(let i=sure.length;i<(q.more?.length||0);i++){const code=q.more[i],id=rest[code]?.shift();if(id!=null)direct.push(id)}
  const guests=guests96(zone).filter(g=>!taken.has(g.id)&&!sure.includes(g.id)).map(g=>({...g,mark:(w.power[g.id]??=base31[g.id])+rand(w)*8})).sort((a,b)=>b.mark-a.mark)
  for(const land of [...new Set(guests.map(g=>g.land))]){
    const list=guests.filter(g=>g.land===land).map(g=>g.id)
    if(tier===1){const [d,k,r]=q.guests;direct.push(...list.slice(0,d));two.push(...list.slice(d,d+k));one.push(...list.slice(d+k,d+k+r))}
    else first.push(list.slice(0,q.guests))
  }
  let ids,pre
  if(tier===1){pre=q.play;ids=[...one,...two,...direct]}
  else{
    // Two ties of one country: a country with an odd club left gives it up.
    const pairs=first.flatMap(block=>{const b=shuffle(w,block.slice(0,block.length-block.length%2));return range(b.length/2).map(i=>b.slice(2*i,2*i+2))})
    // Should a country still be short (two guests of one country hold both cups), the guests left meet each other.
    const used=new Set(pairs.flat()),spare=guests.filter(g=>!used.has(g.id)).map(g=>g.id)
    while(pairs.length*2<pool.groups*pool.size-direct.length-(main?.pre96?q.from:0)&&spare.length>1)pairs.push(spare.splice(0,2))
    pre=[pairs.length*2];ids=[...pairs.flat(),...direct]
  }
  const t=add(w,name,'cup',ids,now?days.filter(now):days),from=tier===2&&main?.pre96?q.from:0
  return Object.assign(t,{play90:play,legs95:legs,phase:2*pre.length+pool.rounds,cont96:tier,zone96:zone,pool96:pool.take,group:true,size:pool.size,
    pre96:pre.flatMap(n=>[n,n]),legs96:1,...(tier===2?{split96:1}:{}),...(from?{wait96:from}:{}),...(cup.cross?{cross96:cup.cross}:{}),...(cup.short?{short84:1}:{}),days96:days})
}
// v96: the draw of a round of the qualifying of the south. The clubs that come in with the round are split by strength: the
// stronger half is at home in the return, against a weaker club or a winner of the round before. The last round keeps its
// ladder: the winners of two neighbouring ties meet, the stronger at home in the return.
function seed96(w,t,n){
  const list=t.alive.slice(0,n),k=t.round/2,won=k?t.pre96[2*k-2]/2:0
  if(t.split96)return list
  if(won>=n)return range(n/2).flatMap(i=>list.slice(2*i,2*i+2).sort((a,b)=>w.power[a]-w.power[b]))
  const high=list.slice(won).sort((a,b)=>w.power[b]-w.power[a]).slice(0,n/2),low=shuffle(w,list.filter(id=>!high.includes(id))),top=shuffle(w,high)
  return low.flatMap((id,i)=>[id,top[i]])
}
// v96: after the qualifying of the south the groups are drawn: the holders and the strongest first, the clubs that came
// through in the last pot (the main cup); the second cup waits for the four beaten of the main cup.
function drawn96(w,t){
  if(t.pre96.length>t.round||t.all96)return
  if(t.wait96){
    const main=w.events.find(e=>e.zone96===t.zone96&&e.cont96===1&&e.year96===t.year96&&e.out96)
    if(!main)return
    t.alive=t.alive.concat(main.out96.filter(id=>!t.alive.includes(id)));delete t.wait96
  }
  const through=t.cont96===1?t.alive.slice(0,t.pre96.at(-1)/2):[],sure=t.cont96===1?cups90.filter(c=>c.zone===t.zone96&&c.tier<3).map(c=>w.events.findLast(e=>e.name===c.name&&e.winner!=null)?.winner):[]
  const rest=t.alive.filter(id=>!through.includes(id)).sort((a,b)=>sure.includes(b)-sure.includes(a)||w.power[b]-w.power[a])
  t.all96=[...new Set([...t.ids,...t.alive])];t.ids=t.alive=group96(w,[...rest,...through],{groups:t.alive.length/t.size,size:t.size})
}
// v96: a state championship of Brazil (lands90.mjs, states96a). The game clubs of the state that play its first level
// and its small clubs; the first phase by the real form of 2027, then the knock-out rounds from the table.
function state96(w,cup,now){
  const s=cup.state96,by=(a,b)=>w.power[b]-w.power[a]
  for(const id of s.guests)w.power[id]??=base31[id]
  const mine=s.clubs.filter(id=>w.divisions.some(ids=>ids.includes(id))).sort(by),guests=s.guests.slice().sort(by)
  let ids
  if(s.form==='pots')ids=mine.concat(guests).sort(by)
  // Goiás 2027: A Vila Nova, Agro, Anápolis, Rio Verde; B Atlético, Aparecidense, Anapolina, Goiatuba; C Goiás, Crac, Goianésia, Jataiense.
  else if(s.form==='three'){const [g1,g2,g3]=mine.filter(id=>!s.clubs.slice(3).includes(id)),[a,b,c,d,e,f,h]=s.guests;ids=[g1,a,s.clubs[3],b,g2,c,d,s.clubs[4],g3,e,f,h]}
  else if(s.form==='cross'){
    // Minas Gerais 2027 by name: the strongest club of the capital with five clubs of the interior, the other two with
    // Uberlândia and three more. Rio: the four big clubs two and two. Paraná: by strength, one each way.
    const line=s.state==='Minas Gerais'?[mine[0],...s.guests.slice(0,5),...mine.slice(1),...s.guests.slice(5)]:mine.concat(guests),two=[[],[]]
    if(s.state==='Minas Gerais')two.splice(0,2,line.slice(0,6),line.slice(6))
    else line.forEach((id,i)=>two[[0,1,1,0][i%4]].push(id))
    ids=two.flat()
  }else ids=mine.concat(guests)
  const days=cup.dates,t=add(w,cup.name,'cup',ids,now?days.filter(now):days)
  return Object.assign(t,{play90:cup.play,legs95:cup.legs,phase:s.rounds,group:true,size:s.size,state96:s.form,days96:days,...(cup.play.length===3&&cup.play[2]===2&&cup.play[1]===2?{third84:true}:{})})
}
// The knock-out rounds from the table: the best at home in one match, at home in the return over two.
function ladder96(t,groups){
  const [a,b]=groups
  if(t.state96==='cross')return [a[0],a[3],b[1],b[2],b[0],b[3],a[1],a[2]]
  const o=a
  return t.play90[0]===8?[o[0],o[7],o[3],o[4],o[1],o[6],o[2],o[5]]:[o[0],o[3],o[1],o[2]]
}
// The order of the first phase, made again from the table when it is needed (the save does not carry it).
function rank96(t){
  const [a,b]=groups84(t).map(ids=>order(t,ids))
  return t.state96==='cross'?range(6).flatMap(i=>[a[i],b[i]]):a
}
function home96(t,n,legs){
  const rank=rank96(t),at=id=>{const i=rank.indexOf(id);return i<0?99:i}
  t.alive=range(n/2).flatMap(i=>t.alive.slice(2*i,2*i+2).sort((x,y)=>legs===1?at(x)-at(y):at(y)-at(x))).concat(t.alive.slice(n))
}
function cont96(w,cup,now,before){
  const {name,dates,play,legs,pool,year,tier,zone}=cup,days=dates.map(clear83),src=now?w.events:before
  let ids
  if(tier===3){
    // The winner of the second cup is at home first, the winner of the main cup in the return.
    ids=[2,1].map(k=>w.events.findLast(e=>e.zone96===zone&&e.cont96===k&&e.winner!=null)?.winner)
    if(ids.some(id=>id==null)||ids[0]===ids[1])return null
  }else{
    if(cup.qual)return qual96(w,cup,now,src)
    const list=seats96(w,cup,src),clubs=list.slice().sort((a,b)=>w.power[b]-w.power[a])
    if(pool)ids=group96(w,clubs,pool)
    else if(cup.byes){
      // The best of each country with leagues and the best guest wait a round.
      const lands=Object.values(codes96(zone)),heads=lands.flatMap(n=>merit96(w,n,src).filter(id=>clubs.includes(id)).slice(0,2))
      const byes=cup.summer?list.slice(-cup.byes):[...heads,...clubs.filter(id=>!isClub90(id,w))].slice(0,cup.byes)
      ids=clubs.filter(id=>!byes.includes(id)).concat(byes)
    }else ids=clubs
  }
  const t=add(w,name,'cup',ids,now?days.filter(now):days)
  return Object.assign(t,{play90:play,legs95:legs,phase:pool?pool.rounds:0,cont96:tier,zone96:zone,...(cup.byes?{byes96:cup.byes}:{}),...(pool?{pool96:pool.take,group:true,size:pool.size}:{}),...(cup.cross?{cross96:cup.cross}:{}),...(cup.short?{short84:1}:{}),...(cup.away?{away96:1}:{}),...(year?{days96:days}:{})})
}
// The seconds of the groups of the second cup meet the thirds of the main cup of the same year, who are at
// home first. As soon as both cups have ended their groups; sure: now, whatever the main cup says.
function cross96(w,t,sure){
  const main=w.events.find(e=>e.name===t.cross96&&e.year96===t.year96),n=t.play90[0]
  if(!t.need96||!main?.games96&&!sure)return
  const from=main?.games96?main:t,thirds=shuffle(w,groups84(from).map(ids=>order(from,ids)[2])),seconds=shuffle(w,t.alive.slice(0,n/2))
  t.more96=thirds;t.alive=thirds.flatMap((id,i)=>[id,seconds[i]]).concat(t.alive.slice(n/2));t.drawn90=0;delete t.need96
}
function summer96(c,cup,before){
  const w=c.world,old=before.find(e=>e.year96&&e.name===cup.name&&e.winner==null)
  // The match of two winners has nobody to play it before a year of the cups has ended.
  if(!old&&cup.tier===3)return
  // v96: of the state championships that ended in the spring only the player's own stays to be looked at (the save).
  if(!old&&cup.state96&&!cup.state96.clubs.includes(w.me))return
  // Audit B13: a cup that is over before the summer (all its days in the spring) is not begun in the summer. The one
  // that ended in July stays to be looked at until the next one ends; a new career finds the last one played.
  const spring=cup.dates.every(d=>d>230),done=!old&&spring&&before.findLast(e=>e.year96&&e.name===cup.name&&e.winner!=null)
  if(done){done.kept96=1;w.events.push(done);return}
  const t=old||Object.assign(cup90(w,cup,()=>false),{year96:2025+c.season}),i=old?w.events.push(old)-1:w.events.length-1
  if(!old){
    const calendar=w.calendar,said=c.log.length
    for(let k=0;k<t.days96.length&&t.days96[k]>230;k++){w.calendar=[[0,i]];t.pairs=schedule(c,t);resolve(c)}
    w.calendar=calendar;c.log.length=Math.min(c.log.length,said)
    if(spring)t.kept96=1
  }
  for(let k=t.round;k<t.days96.length;k++)w.calendar.push([t.days96[k],i])
}
// The groups of a cup: everybody in a group once, or twice with the grounds changed.
// v96: rounds before the groups come first; until they are over nobody knows the groups.
export const pool96=(t,k)=>{const p=t.pre96?.length||0;return t.round<p?[]:groups84(t).flatMap(ids=>pairs(ids,k-p))}
// The clubs that came through stand in pots by their level and strength, and the groups are drawn.
function pots96(w,t){
  const level=id=>leagues[w.divisions.findIndex(ids=>ids.includes(id))]?.[2]??9,n=t.alive.length/t.size
  const line=t.alive.slice().sort((a,b)=>level(a)-level(b)||w.power[b]-w.power[a]),pots=range(t.size).map(p=>shuffle(w,line.slice(p*n,(p+1)*n)))
  t.all96=t.ids;t.ids=t.alive=range(n).flatMap(g=>pots.map(pot=>pot[g]))
}
// v95: a league from spring to autumn. In August it is in the middle of its season: the rounds of
// the autumn end it, the ones of the spring belong to the next season (turn95). A career that
// meets the league for the first time finds the spring played.
function spring95(c,d,running){
  const w=c.world,ids=w.divisions[d],rule=rules90[d],total=yearRounds90(d,ids.length),days=weeks90(total,rule.weeks)
  let t=running?.rule90?.year?running:null
  if(t){
    w.events.push(t)
    t.mark95=Object.fromEntries(Object.entries(t.stats).filter(([key])=>key.endsWith('.0')).map(([key,line])=>[key,line.slice()]))
  }else{
    const calendar=w.calendar
    t=begin95(add(w,title(d),'league',ids,[]),d,c.season)
    // What happened before the career came (a table that split) is not news.
    const said=c.log.length
    for(let k=rule.weeks.autumn;k<total;k++){w.calendar=[[0,d]];t.pairs=schedule(c,t);resolve(c)}
    w.calendar=calendar;c.log.length=Math.min(c.log.length,said)
    // Stage 3: the first tournament of the year had its champion before the career came.
    for(const bar of bars90)if(bar.d===d&&bar.prize==='title'&&bar.half===0&&t.first96)quiet96(c,bar)
  }
  t.from95=t.round
  // An autumn drawn by older rules has as many days as it has rounds left.
  // Audit: a year that runs by an older form (more rounds in its autumn than today's rule has) keeps its own days.
  const left=rounds90(t)-t.round,now=days.filter(date=>date<=230),own=t.rule90?.weeks?weeks90(rounds90(t),t.rule90.weeks).filter(date=>date<=230):now,autumn=now.length<left&&own.length>=left?own:now
  for(const date of [...autumn.slice(0,left),...days.filter(date=>date>230)])w.calendar.push([date,d])
}
const begin95=(t,d,season,old)=>zones96(Object.assign(t,{rule90:rules90[d],year95:2025+season}),old)
// The end of these leagues, right before the winter window: who goes up and down, and an empty
// table for the spring. The closed season stays among the events until the summer.
function turn95(c){
  const w=c.world,list=w.divisions.flatMap((_,d)=>year90(d)?[d]:[])
  if(!list.length||w.turn95?.season===c.season)return
  const next=leagueEvents90(w).map(e=>final96(e)),at=division(w),mine=list.includes(at),place=next[at].indexOf(w.me)+1
  climb90(w,next,year90)
  for(const d of list){
    const old=w.events[d],ids=next[d]
    old.closed95=d;w.events.push(old);w.divisions[d]=ids
    if(old.rule90?.avg){
      const past=w.avg96?.[d]||{},year=year96(old).table
      ;(w.avg96??={})[d]=Object.fromEntries(ids.filter(id=>old.ids.includes(id)).map(id=>{const row=year[id]||[0];return [id,[...(past[id]||[]),[row[0],(row[4]||0)+(row[5]||0)+(row[6]||0)]].slice(-2)]}))
    }
    w.events[d]=begin95({name:title(d),kind:'league',ids,alive:ids,table:Object.fromEntries(ids.map(id=>[id,[0,0,0,'']])),stats:{},round:0,group:false,games:[]},d,c.season+1,old)
    // Stage 3: a spring planned by older rules gets the days of today's rules.
    const days=weeks90(yearRounds90(d,ids.length),rules90[d].weeks).filter(day=>day>230),later=([day,i])=>i===d&&day>230
    if(w.calendar.filter(later).length!==days.length)w.calendar=[...w.calendar.filter(x=>!later(x)),...days.map(day=>[day,d])].sort((a,b)=>a[0]-b[0])
  }
  // Stage 3: the cups of the calendar year begin. A cup that still runs by older rules ends first.
  let cups=0
  // A career saved before the cups of the continents came meets them here.
  if(guests96('S').some(({id})=>!w.rosters[id]))squads96(c)
  for(const cup of cups90)if(cup.year&&w.divisions.length>top90(cup.need??cup.land)&&!w.events.some(e=>e.name===cup.name&&(e.winner==null||!e.year96))){const t=cup90(w,cup,day=>day>230);if(t){t.year96=2026+c.season;cups++}}
  // v96: the super cup of a country of the calendar year opens its new year.
  if(wide90(w))for(const s of supers96)if(s.year&&w.divisions.length>top90(s.land)&&super96(w,s,s.crowns?champs96(w,s.land):clubs96(w,s.land,w.events)))cups++
  if(cups)w.calendar.sort((a,b)=>a[0]-b[0])
  w.turn95={season:c.season,...(mine?{me:w.me}:{})}
  if(mine){
    const change=leagues[at][2]-leagues[division(w)][2]
    if(change>0&&place!==1)push52(c,{kind:'up',name:'Awans',season:c.season,team:team(w.me),place})
    c.log.push('Koniec sezonu ligi · '+place+'. miejsce'+(change?change>0?' · Awans':' · Spadek':''))
  }
  sync(c)
}
// What the player did in the leagues of this season of the career, as [league, line]. A league
// from spring to autumn brings its spring numbers along, so they are taken off.
export function lines95(w){
  return w.events.flatMap((t,i)=>{
    const d=t.closed95??(i<w.divisions.length?i:-1)
    return d<0?[]:t.ids.map(id=>[t.stats[id+'.0'],t.mark95?.[id+'.0']]).filter(([line,mark])=>line&&(!mark||line[2]>mark[2])).map(([line,mark])=>({d,line:mark?line.map((v,k)=>v-(mark[k]||0)):line}))
  })
}
// The countries of the first six with two legs in the semi-finals: which of their cups, counted
// from the last one drawn. In England it is the league cup.
const two95={Anglia:[-1],Hiszpania:[-1],Włochy:[-1]}
function double95(w,t,rounds){
  const i=w.events.indexOf(t),days=w.calendar.filter(x=>x[1]===i).map(x=>x[0])
  w.calendar.push([clear83(days[rounds-2]+(days[rounds-1]-days[rounds-2]>60?40:30)),i])
  t.legs95=range(rounds).map(k=>k===rounds-2?2:1);t.phase=0
}
// v90: a part of the table after the split plays on with everybody in it, once or twice. A part
// with fewer rounds than the longest one rests in between, never on the last day.
function split90(t){
  const {split}=t.rule90,{after}=split,table=order(t)
  const sizes=split.parts.map(p=>p[0]??p),more=split.parts.map(p=>p[1]??t.rule90.rounds-after)
  if(split.groups){
    // Stage 3: the best in groups by their places (1, 4, 5, 8 and 2, 3, 6, 7), the others have finished.
    const taken=split.groups.flat().length
    t.parts90=[...split.groups.map(group=>group.map(i=>table[i])),...(taken<table.length?[table.slice(taken)]:[])]
  }else if(split.zip){
    const low=table.slice(sizes[0]),n=sizes.length-1
    t.parts90=[table.slice(0,sizes[0]),...range(n).map(k=>low.filter((_,i)=>i%n===k))]
  }else{
    let at=0
    t.parts90=sizes.map(n=>table.slice(at,at+=n))
  }
  late90(t,more,Math.max(...more))
  // Stage 3: the second phase begins from nothing. The table of the first is kept for the page.
  if(split.zero){
    t.phase96={}
    t.parts90.forEach((part,i)=>{if(more[i])for(const id of part){t.phase96[id]=t.table[id];t.table[id]=[0,0,0,t.table[id][3]]}})
  }
  if(split.halve){
    t.half90={}
    for(const id of t.ids){t.half90[id]=t.table[id][0];t.table[id][0]=Math.ceil(t.table[id][0]/2)}
  }
}
// The rounds after the split. more: how many of them every part plays, out of so many weeks.
function late90(t,more,weeks,games=t.games){
  const {after}=t.rule90.split,before=Math.floor(t.ids.length/2)
  const hosts=new Map(),met=new Map(),venue=new Map()
  for(const [a,b] of games){
    hosts.set(a,(hosts.get(a)||0)+1)
    met.set(a+'.'+b,(met.get(a+'.'+b)||0)+1)
    venue.set(a,Math.max(1,(venue.get(a)||0)+1));venue.set(b,Math.min(-1,(venue.get(b)||0)-1))
  }
  t.late90=range(weeks).map(()=>[])
  t.parts90.forEach((part,i)=>{
    const rest=weeks-more[i],free=range(rest).map(j=>Math.floor((j+1)*weeks/(rest+1))),days=range(weeks).filter(k=>!free.includes(k))
    // Stage 3: a part that has finished plays nothing; seven clubs meet twice with one of them resting.
    const list=!more[i]?[]:more[i]===2*(part.length-1)||part.length%2&&more[i]===2*part.length?days.map((_,k)=>pairs(part,k)):once90(part,(after+more[i])/2,hosts,met,venue)
    days.forEach((k,j)=>t.late90[k].push(...list[j]))
  })
  if(t.late90.some(list=>list.length!==before)||t.games.length!==after*before)t.count90=[...Array(after).fill(t.games.length/after),...t.late90.map(list=>list.length)]
}
// Everybody once more with everybody in the part. First every club gets as many matches at
// home as away, then nobody hosts the same club three times, then the venues alternate.
function once90(part,half,hosts,met,venue){
  const list=range(part.length-1).map(()=>[])
  const edges=range(part.length-1).flatMap(k=>pairs(part,k).map(([a,b])=>({k,a:part.indexOf(a),b:part.indexOf(b),tilt:(met.get(a+'.'+b)||0)-(met.get(b+'.'+a)||0)})))
  const hosted=part.map(id=>hosts.get(id)||0),before=part.map(id=>venue.get(id)||0),home=[],run=[],turns=edges.map(()=>0)
  if(part.length<=6){
    // All ways are tried.
    let best=0,low=Infinity
    for(let mask=0;mask<1<<edges.length;mask++){
      // The matches at home weigh most. A way that costs too much is left at once.
      let cost=0
      for(let j=0;j<part.length;j++)home[j]=hosted[j]
      for(let i=0;i<edges.length;i++)home[mask>>i&1?edges[i].b:edges[i].a]++
      for(let j=0;j<part.length;j++)cost+=1000*(home[j]-half)**2
      if(cost>=low)continue
      for(let j=0;j<part.length;j++)run[j]=before[j]
      for(let i=0;i<edges.length&&cost<low;i++){
        const e=edges[i],turn=mask>>i&1,x=turn?e.b:e.a,y=turn?e.a:e.b,tilt=turn?-e.tilt:e.tilt
        if(tilt>0)cost+=20*tilt
        run[x]=run[x]>0?run[x]+1:1;run[y]=run[y]<0?run[y]-1:-1
        if(run[x]>2)cost++
        if(run[y]<-2)cost++
      }
      if(cost<low){low=cost;best=mask}
    }
    edges.forEach((_,i)=>turns[i]=best>>i&1)
  }else{
    // Too many ways: one match, two of one club or three in a ring are turned while it helps.
    edges.forEach((e,i)=>turns[i]=e.tilt>0?1:0)
    const cost=()=>{
      let sum=0
      for(let j=0;j<part.length;j++){home[j]=hosted[j];run[j]=before[j]}
      for(let i=0;i<edges.length;i++){
        const e=edges[i],x=turns[i]?e.b:e.a,y=turns[i]?e.a:e.b,tilt=turns[i]?-e.tilt:e.tilt
        home[x]++
        if(tilt>0)sum+=20*tilt
        run[x]=run[x]>0?run[x]+1:1;run[y]=run[y]<0?run[y]-1:-1
        if(run[x]>2)sum+=8*(run[x]-2)
        if(run[y]<-2)sum-=8*(run[y]+2)
      }
      for(let j=0;j<part.length;j++)sum+=1000*(home[j]-half)**2
      return sum
    }
    const ends=i=>[edges[i].a,edges[i].b]
    let low=cost(),better=true
    const go=(...list)=>{
      for(const i of list)turns[i]^=1
      const now=cost()
      if(now<low){low=now;better=true}else for(const i of list)turns[i]^=1
    }
    while(better){
      better=false
      for(let i=0;i<edges.length;i++){
        go(i)
        for(let j=i+1;j<edges.length;j++){
          const left=ends(i).filter(x=>!ends(j).includes(x)).concat(ends(j).filter(x=>!ends(i).includes(x)))
          if(left.length!==2)continue
          go(i,j)
          const k=edges.findIndex((_,k)=>k>j&&ends(k).every(x=>left.includes(x)))
          if(k>=0)go(i,j,k)
        }
      }
    }
  }
  edges.forEach(({k,a,b},i)=>list[k].push(turns[i]?[part[b],part[a]]:[part[a],part[b]]))
  return list
}
// The two groups of Portugal: the best of both play for promotion together, from nothing.
// They stand in the first group from now on, the second one keeps the rest of its clubs.
function merge90(c,a,b){
  const w=c.world,{merge,zero,bonus,parts}=a.rule90.split,[north,south]=[a,b].map(t=>order(t)),games=a.games.concat(b.games)
  const move=south.slice(0,merge),weeks=Math.max(...parts.map(p=>p[1])),da=w.events.indexOf(a),db=w.events.indexOf(b)
  a.parts90=[north.slice(0,merge).concat(move),north.slice(merge)];b.parts90=[south.slice(merge)]
  late90(a,[parts[0][1],parts[1][1]],weeks,games);late90(b,[parts[1][1]],weeks,games)
  a.ids=a.parts90.flat();b.ids=b.parts90[0].slice()
  for(const id of move){a.table[id]=b.table[id];delete b.table[id]}
  for(const key of Object.keys(b.stats))if(move.includes(Number(key.split('.')[0]))){a.stats[key]=b.stats[key];delete b.stats[key]}
  if(zero)for(const id of a.parts90[0])a.table[id]=[0,0,0,a.table[id][3]]
  // v95: the others begin again too, with points for their place and for what they had won.
  if(bonus)for(const [t,ids,table] of [[a,a.parts90[1],north],[b,b.parts90[0],south]])for(const id of ids){
    const won=t.table[id][0],more=[10,15,20,25,30].filter(n=>won>=n).length
    t.table[id]=[more?10-table.indexOf(id)+more-1:0,0,0,t.table[id][3]]
  }
  a.alive=a.ids;b.alive=b.ids;b.lower90=true
  w.divisions[da]=a.ids.slice();w.divisions[db]=b.ids.slice()
  sync(c)
}
// The matches of one round of a league, undefined for those after a split that has not come.
export function leaguePairs90(t,k){
  const after=t.rule90?.split?.after
  if(t.rule90?.derby)return derby96(t,k)
  if(t.zones96&&t.rule90.mix)return mixed96(t,k)
  if(t.rule90?.divs)return divided96(t,k)
  // Stage 3: zones that never meet (until a split): everybody twice inside the zone.
  if(t.zones96&&!(after&&k>=after))return t.zones96.flatMap(zone=>pairs(zone,k))
  return after&&k>=after?t.late90?.[k-after].map(p=>p.slice()):pairs(t.ids.length%2?[-1,...t.ids]:t.ids,k)
}
// Pots by strength, one team from each pot in every group.
// The hosts of a tournament are always seeded, so they never meet in the groups.
function seeded31(w,ids,size,hosts=[]){
  const count=ids.length/size
  const ranked=ids.map(id=>[id,w.power[id]+rand(w)*2]).sort((a,b)=>hosts.includes(b[0])-hosts.includes(a[0])||b[1]-a[1]).map(a=>a[0])
  const pots=range(size).map(i=>shuffle(w,ranked.slice(i*count,(i+1)*count)))
  return range(count).flatMap(g=>pots.map(pot=>pot[g]))
}
// Knockout tree: group winners avoid each other and their own group for as
// long as possible. Consecutive entries meet.
function tree31(t,groups){
  // v84: the first four of two groups of eight meet crosswise.
  if(groups.length===2&&t.size===8){
    const [a,b]=groups
    return [a[0],b[3],b[1],a[2],b[0],a[3],a[1],b[2]]
  }
  const own=new Map(groups.flatMap((g,i)=>g.map(id=>[id,i])))
  const rank=ids=>order(t,ids)
  const seeds=[...rank(groups.map(g=>g[0])),...rank(groups.map(g=>g[1]))]
  // The best third teams fill the tree up to 8, 16 or 32 places.
  const free=2**Math.ceil(Math.log2(seeds.length))-seeds.length
  if(free)seeds.push(...rank(groups.map(g=>g[2])).slice(0,free))
  let path=[0]
  while(path.length<seeds.length)path=path.flatMap(i=>[i,2*path.length-1-i])
  const slots=path.map(i=>seeds[i])
  for(let i=0;i<slots.length;i+=2){
    if(own.get(slots[i])!==own.get(slots[i+1]))continue
    for(let j=1;j<slots.length;j+=2){
      if(own.get(slots[j])===own.get(slots[i])||own.get(slots[i+1])===own.get(slots[j-1]))continue
      ;[slots[i+1],slots[j]]=[slots[j],slots[i+1]]
      break
    }
  }
  return slots
}
const tools83={add,order,rand,shuffle,seeded:seeded31}
function sync(c){
  const w=c.world,t=w.events[division(w)]
  c.club=t.ids.indexOf(w.me)
  c.table=t.ids.map(i=>{const [pts,gf,ga]=t.table[i];return {pts,gf,ga}})
  // The rounds of this season of the career, also where a league began in the spring.
  const last=t.year95&&closed95(w,division(w))
  c.week=t.round-(t.from95||0)+(last?last.round-last.from95:0)
}
// Two consecutive sets of pairings form cycles. Orient each cycle so that
// every team hosts once and travels once in each two-match block.
function europeanPairs(ids,k){
  const first=k-k%2
  const days=[pairs(ids,first),pairs(ids,first+1)]
  const edges=days.flat()
  const pending=new Set(edges)
  for(const start of edges){
    if(!pending.has(start))continue
    let node=start[0]
    while(true){
      const edge=edges.find(pair=>pending.has(pair)&&pair.includes(node))
      if(!edge)break
      pending.delete(edge)
      if(edge[0]!==node)edge.reverse()
      node=edge[1]
    }
  }
  return days[k%2]
}
// Each pair of 9-team pots forms two cycles and two perfect cross-matchings.
// Split one cross-matching and both cycles into three matchdays (odd prism).
function fixtureSlots27(){
 const days=range(8).map(()=>[])
 for(const a of [0,18]){
  const b=a+9
  days[0].push([a,b])
  for(const start of [a,b]){
   for(let i=0;i<9;i++){
    const day=i%2?0:i===8?2:1
    days[day].push([start+i,start+(i+1)%9])
   }
  }
  for(let i=0;i<9;i++){
   if(i)days[i===8?1:2].push([a+i,b+i])
   days[3].push([b+i,a+(i+1)%9])
  }
 }
 for(const [a,b,k] of [[0,18,4],[9,27,4],[0,27,6],[9,18,6]]){
  for(let i=0;i<9;i++){
   days[k].push([a+i,b+(i+3)%9])
   days[k+1].push([b+i,a+(i+2)%9])
  }
 }
 return [4,5,0,1,6,7,2,3].map(i=>days[i])
}
const slots27=fixtureSlots27()
export function draw27(ids,seed,t={}){
 const rng={seed}
 const near=range(36).map(()=>[])
 for(const [a,b] of slots27.flat()){near[a].push(b);near[b].push(a)}
 const group=ids.map(id=>teamData[id][3])
 // Place large associations first. A third opponent from one country is forbidden.
 const priority=shuffle(rng,range(36)).sort((a,b)=>group.filter(g=>g===group[b]).length-group.filter(g=>g===group[a]).length)
 const used=Array(36).fill(-1)
 const counts=near.map(()=>new Map())
 let remaining=0,flex=false,limit=2
 function place(k){
  if(k===36)return true
  if(--remaining<0)return false
  const idx=priority[k],g=group[idx]
  const origin=Math.floor(idx/9)
  const pots=flex?range(4).sort((a,b)=>Math.abs(a-origin)-Math.abs(b-origin)):[origin]
  for(const pot of pots)for(const j of shuffle(rng,range(9))){
   const pos=pot*9+j
   if(used[pos]!==-1||(counts[pos].get(g)&&limit<9)||near[pos].some(p=>counts[p].get(g)>=limit))continue
   used[pos]=idx
   for(const p of near[pos])counts[p].set(g,(counts[p].get(g)||0)+1)
   if(place(k+1))return true
   for(const p of near[pos])counts[p].set(g,counts[p].get(g)-1)
   used[pos]=-1
  }
  return false
 }
 for(let retry=0;retry<400;retry++){
   // When simulated power puts too many clubs from one association in a
   // pot, re-seed toward adjacent pots before publishing the draw.
   flex=retry>=60
   // Title holders can bring a seventh or eighth club from one country. Then a
   // third opponent from it is allowed, so a new season can always start.
   limit=retry<120?2:retry<300?3:9
   remaining=500
   if(place(0)){
     t.pots27=range(4).map(n=>used.slice(n*9,n*9+9).map(i=>ids[i]))
     return slots27.map(day=>day.map(pair=>pair.map(p=>ids[used[p]])))
   }
 }
 throw new Error('Nie udało się rozlosować koszyków')
}
// v96: the third cup: six pots of six, one opponent from each pot, three matches at home. The clubs with
// the same number in their pots meet each other, and each meets one club of its own pot.
export function six96(ids,seed,t={}){
 const rng={seed},land=id=>teamData[id][3]
 let best,least=Infinity
 for(let retry=0;retry<400&&least;retry++){
  const pots=range(6).map(p=>shuffle(rng,ids.slice(6*p,6*p+6)))
  let same=0
  for(let j=0;j<6;j++)for(let p=0;p<6;p++){
   for(let q=p+1;q<6;q++)if(land(pots[p][j])===land(pots[q][j]))same++
   if(j<3&&land(pots[p][j])===land(pots[p][j+3]))same++
  }
  if(same<least){least=same;best=pots}
 }
 // Five rounds of pot against pot, as a league of six, and one inside the pots. Half of the numbers have the grounds turned round.
 const days=range(5).map(r=>[[5,r],[(r+1)%5,(r+4)%5],[(r+2)%5,(r+3)%5]].flatMap(([a,b])=>{
  const host=a===5?b>1:(b-a+5)%5<3
  return range(6).map(j=>(host===j<3?[a,b]:[b,a]).map(p=>best[p][j]))
 }))
 days.push(range(6).flatMap(p=>range(3).map(j=>([1,1,0,0,0,1][p]?[j+3,j]:[j,j+3]).map(k=>best[p][k]))))
 t.pots27=best.map(p=>p.slice())
 return shuffle(rng,days)
}
function bracket27(w,t,sorted){
 // Pair 1/2 faces 15/16 or 17/18, 3/4 faces 13/14 or 19/20, etc.
 const seeds=range(12).flatMap(i=>shuffle(w,sorted.slice(2*i,2*i+2)))
 const path=[0,7,4,3,2,5,6,1]
 t.byes=path.map(i=>seeds[i])
 t.alive=path.flatMap(i=>[seeds[16+i],seeds[8+(i^6)]])
 t.bracket27=true
}
const home83=(t,group=false)=>p=>atHome84(t,p[1],group)&&!atHome84(t,p[0],group)?p.reverse():p
// The fixtures of the groups are known on the day of the draw.
export function groupPairs83(t,k){
  const all=fixtures84(t,k,pairs)
  return t.host83!=null?all.map(home83(t,true)):all
}
// v83: is the next tie played over two legs?
const pre96leg=t=>!!t.legs96&&t.pre96?.length>t.round
const two83=t=>pre96leg(t)||t.kind==='world'?t.pairs?.length>1:t.bar90?step90(t).legs>1:!!(t.duel83||t.legs83>0||t.legs95&&step90(t).legs>1)
// The first leg settles nothing yet.
export const firstLeg83=t=>t.kind!=='league'&&(t.round>=t.phase||pre96leg(t))&&!t.first&&two83(t)
// Audit A2: the clubs of play-offs with groups take their seats when the first round is drawn. The seats
// stand group by group, the best of the table at the head of each; pool.draw: the other pairs of
// neighbours in the table (3 and 4, 5 and 6, 7 and 8) are drawn, one to each group.
function seat96(w,t){
  const {pool}=t.bar90,seats=t.bar90.seats.slice(),n=pool.size
  if(pool.draw&&pool.groups===2)for(let j=1;j<n;j++)if(rand(w)<.5)[seats[j],seats[n+j]]=[seats[n+j],seats[j]]
  t.bar90={...t.bar90,seats}
  t.alive=t.ids=seats.map(seat=>seat90(w,t,seat))
  if(t.ids.length>1&&new Set(t.ids).size===1){t.winner=t.ids[0];t.walk96=1}
  for(const id of t.ids)t.table[id]=[0,0,0,'']
}
function schedule(c,t){
  const w=c.world
  // v96: the small clubs of a state championship get their squads when they play, and lose them at its end.
  if(t.state96)for(const id of t.ids)w.rosters[id]??=range(11).map(j=>person90(id,j,c.season))
  if(t.draw27&&t.round<t.phase)return t.draw27[t.round]
  if(t.state96&&t.round<t.phase)return stateDraw96(t.state96,t.ids)[t.round]
  if(t.kind==='world'&&t.round<t.phase)return europeanPairs(t.ids,t.round)
  if(t.kind==='league')return leaguePairs90(t,t.round)
  if(t.bar90?.pool&&!t.ids.length)seat96(w,t)
  if(t.walk96)return []
  if(t.summer96&&t.round<t.phase)return summerPairs97(t,t.round)
  if(t.summer96&&t.losers84)return [t.losers84.slice()]
  if(t.state96&&t.losers84)return [t.losers84.slice()]
  if(t.pre96?.length>t.round){
    if(t.legs96&&t.first)return t.first.map(([a,b])=>[b,a])
    const n=t.pre96[t.round]
    if(t.legs96){if(t.drawn96!==t.round){t.alive=seed96(w,t,n).concat(t.alive.slice(n));t.drawn96=t.round}}
    else if(!t.split96&&t.drawn96!==t.round){t.alive=shuffle(w,t.alive.slice(0,n)).concat(t.alive.slice(n));t.drawn96=t.round}
    return range(n/2).map(i=>t.alive.slice(2*i,2*i+2))
  }
  if(t.pool96&&t.round<t.phase)return pool96(t,t.round)
  // v95: the return of a tie in a cup.
  if(t.legs95&&t.first)return t.first.map(([a,b])=>[b,a])
  if(t.play90){
    // One draw a round, also for who is at home.
    const {step}=step90(t),n=t.play90[step]
    if(t.need96)cross96(w,t,true)
    // The winners of the groups meet those who came through, and are at home in the return.
    if(t.cross96&&step===1&&t.drawn90!==step){
      const through=shuffle(w,t.alive.slice(0,n/2)),heads=shuffle(w,t.alive.slice(n/2,n))
      t.alive=through.flatMap((id,i)=>[id,heads[i]]).concat(t.alive.slice(n));t.drawn90=step
    }
    // (The match of the two winners has no draw: the winner of the main cup is at home in the return.)
    // Audit B1, A5: the cups of the continents and a cup with one ladder (fixed) are drawn once: after that
    // the winners of neighbours meet. In the north the clubs that rested are set against winners of the first round.
    if(t.drawn90!==step){
      const once=t.cont96||t.super96||cups90.find(x=>x.name===t.name)?.fixed
      if(t.state96)home96(t,n,t.legs95[step])
      else if(t.cont96===3||t.super96||t.summer96){}
      else if(!once||!step)t.alive=shuffle(w,t.alive.slice(0,n)).concat(t.alive.slice(n))
      else if(t.byes96&&step===1){
        const m=t.play90[0]/2,won=t.alive.slice(0,m),rest=t.alive.slice(m,n),ties=rest.map((id,i)=>[won[i],id]).concat(range((m-rest.length)/2).map(i=>won.slice(rest.length+2*i,rest.length+2*i+2)))
        const k=rest.length,seq=range(n/2).sort((a,b)=>(a<k?a*2:(a-k)*2+1)-(b<k?b*2:(b-k)*2+1))
        t.alive=seq.flatMap(i=>ties[i]).concat(t.alive.slice(n))
      }
      // The club with the better record in its group is at home in the return.
      if(once&&step&&t.pool96&&n>2){
        const heads=new Set(groups84(t).map(ids=>order(t,ids)[0])),rank=id=>{const l=t.games96&&t.ids.includes(id)&&t.table[id];return l?[heads.has(id)?0:1,-l[0],l[2]-l[1],-l[1]]:[2,0,0,0]}
        const worse=(a,b)=>{const x=rank(a),y=rank(b),i=x.findIndex((v,i)=>v!==y[i]);return i<0?0:y[i]-x[i]}
        t.alive=range(n/2).flatMap(i=>t.alive.slice(2*i,2*i+2).sort(worse)).concat(t.alive.slice(n))
      }
      // Audit B16: the final of the north is one match at the finalist with the better record after round one
      // (points, then goal difference, then goals in the cup's own matches from the round of 16 on).
      if(t.byes96&&n===2){
        const from=t.play90[0]/2*(t.legs95?.[0]||1),record=id=>t.games.slice(from).reduce((r,[a,b,x,y])=>a===id?[r[0]+(x>y?3:x===y?1:0),r[1]+x-y,r[2]+x]:b===id?[r[0]+(y>x?3:y===x?1:0),r[1]+y-x,r[2]+y]:r,[0,0,0])
        const [p,q]=t.alive.slice(0,2).map(record),i=[0,1,2].find(i=>p[i]!==q[i])
        if(i!=null&&q[i]>p[i])t.alive=[t.alive[1],t.alive[0],...t.alive.slice(2)]
      }
      t.drawn90=step
    }
    const pairs=range(n/2).map(i=>t.alive.slice(2*i,2*i+2)),host=n===2&&cups90.find(x=>x.name===t.name)?.final?.[3]
    // The owner of the stadium is the host of the final.
    return host===pairs[0][1]?[pairs[0].reverse()]:pairs
  }
  if(t.bar90){
    const {seats,play}=t.bar90,{step,leg,legs}=step90(t)
    if(!t.ids.length){
      t.alive=t.ids=seats.map(seat=>seat90(w,t,seat))
      // Stage 3: one club on both seats has nobody to play, and the prize is his.
      if(t.ids.length>1&&new Set(t.ids).size===1){t.winner=t.ids[0];t.walk96=1}
    }
    if(t.walk96)return []
    if(leg)return t.first.map(([a,b])=>[b,a])
    // The better side of a tie is at home in the return, or in the only match: the club from the
    // league above, then the better place, then the one with more points.
    const rank=id=>{const [l,place,kind]=seats[t.ids.indexOf(id)],e=w.events[l];return [kind==='l'?0:1,l===t.upper?0:1,kind==='c'?final96(e).indexOf(id):place,-(year96(e).table[id]?.[0]??0)]}
    const line=(a,b)=>{const x=rank(a),y=rank(b),i=x.findIndex((v,i)=>v!==y[i]);return i<0?0:x[i]-y[i]}
    const better=(a,b)=>line(a,b)*(legs>1?-1:1)
    // seed: from the second step on the best club left meets the weakest one.
    // v96: order puts the clubs of a step in their places of the bracket (winners first, then who comes in);
    // a number in seed is the size of the groups in which the best meets the weakest.
    const {seed,order:places}=t.bar90,size=Array.isArray(seed)?seed[step]:seed&&step?play[step]:0
    if((size||places?.[step])&&t.seeded96!==step){
      const n=play[step],now=places?.[step]?places[step].map(i=>t.alive[i]):t.alive.slice(0,n)
      const set=size?range(n/size).flatMap(g=>{const best=now.slice(g*size,g*size+size).sort(line);return range(size/2).flatMap(i=>[best[i],best[size-1-i]])}):now
      t.alive=set.concat(places?.[step]?t.alive.filter((_,i)=>!places[step].includes(i)):t.alive.slice(n));t.seeded96=step
    }
    return range(play[step]/2).map(i=>t.alive.slice(2*i,2*i+2).sort(better))
  }
  if(t.kind==='playoff'){
    if(t.four){
      // The better place of the season is at home in the final. The English one is in the capital.
      if(t.round){const table=order(w.events[t.d]);return [t.alive.slice().sort((a,b)=>table.indexOf(a)-table.indexOf(b))]}
      t.ids=order(w.events[t.d]).slice(t.direct,t.direct+4)
      t.alive=t.ids.slice()
      return [[t.ids[0],t.ids[3]],[t.ids[1],t.ids[2]]]
    }
    const high=order(w.events[t.upper])
    t.ids=[order(w.events[t.d])[t.direct],high.at(-1-t.direct*t.count-t.offset)]
    return [t.ids]
  }
  if(t.friendly83)return friendly83(w,t,t.round,groupPairs83)
  if(!t.ids.length&&t.field83)field83(c,t,tools83)
  if(!t.ids.length){
    // A season begun before v83 ends the way it was drawn.
    const q=w.events.find(e=>e.kind==='qual')
    let qualified=q.alive.concat(order(q,q.third).slice(0,5))
    if(t.name==='Mistrzostwa świata'){
      const visitors=guests.slice(0,t.expanded?30:14).map(([name],i)=>{
        const id=teams.length+i
        w.power[id]=rating31(name)
        w.rosters[id]??=range(11).map(j=>1000001+11*i+j)
        return id
      })
      qualified=q.alive.filter((_,i)=>i%3!==2).concat(visitors)
    }
    t.ids=t.alive=seeded31(w,qualified,t.size)
    t.ids.forEach(id=>t.table[id]=[0,0,0,''])
  }
  if(t.quiet84)quiet84(w,t)
  if(t.swap84)settle84(w,t)
  if(t.round<t.phase)return groupPairs83(t,t.round)
  // v84: the beaten semi-finalists meet once more, a day before the final.
  if(t.losers84)return [t.losers84.slice()].map(home83(t))
  if(t.kind==='world'?(t.round-t.phase)%2===1:t.first&&two83(t))return t.first.map(([a,b])=>[b,a])
  if(t.duel83)return range(t.alive.length/2).map(i=>[t.alive[2*i+1],t.alive[2*i]])
  const count=t.paths84?t.alive.length/2:t.alive.length-2**Math.floor(Math.log2(t.alive.length-1))
  const ties=range(count).map(i=>t.alive.slice(2*i,2*i+2))
  // The better side of a two-legged tie hosts the return, the host of a tournament is always at home.
  return t.legs83>0?ties.map(p=>p.reverse()):ties.map(home83(t))
}
// The club that takes a seat of the play-offs. A second team never goes up, so in the lower
// league its place goes to the next club.
function seat90(w,t,[l,place,kind,arg]){
  const e=w.events[l],bar=t.bar90,title=bar.prize==='title',view=title&&bar.half!=null?half96(e,bar.half):e
  // Stage 3: the champion of a tournament, a club of a zone, one of the sixteen of a league with
  // divisions (their winners and the best of the rest, in the order of the table), the loser of
  // other play-offs, or the best of the year who did not win them.
  if(kind==='c')return e.crown96?.[place]??final96(e)[place]
  if(kind==='z')return view.zones96?order(view,view.zones96[arg])[place-1]:order(view)[2*(place-1)+arg]
  if(kind==='q'){
    const all=order(e),heads=(e.rule90.divs||[]).map(div=>all.find(id=>div.includes(id))),rest=all.filter(id=>!heads.includes(id)).slice(0,bar.seats.length-heads.length)
    return all.filter(id=>heads.includes(id)||rest.includes(id))[place-1]
  }
  if(kind==='l'||kind==='y'){
    const other=w.events.find(x=>x.bar90&&x.name===arg),year=able95(w,l,final96(e)).filter(id=>id!==other?.winner)
    return kind==='l'&&other&&!other.walk96?other.ids.find(id=>id!==other.winner):year[place-1]
  }
  const table=title?order(view):final96(e)
  // v96: the clubs with a ticket for Europe (the first of the table and the cup winner) stand aside.
  if(bar.past!=null){
    const cup=w.events.find(e=>e.name==='Puchar kraju · '+lands[leagues[l][1]])?.winner,hold=[...new Set([...table.slice(0,bar.past),cup,...table])].filter(id=>id!=null).slice(0,bar.past+1)
    const rest=table.filter(id=>!hold.includes(id)&&!reserve90(id))
    return kind==='p'?rest[place-1]:rest.find(id=>table.indexOf(id)>=place-1)
  }
  // v95: the club that already has its place in Europe from the cup leaves this one to the next.
  if(t.bar90.prize==='euro'&&place===3&&table.slice(0,3).includes(w.events.find(e=>e.name==='Puchar kraju · '+lands[leagues[l][1]])?.winner))return table[3]
  return (l===t.upper||t.bar90.prize==='down'?table:able95(w,l,table))[place-1]
}
// A season begun before package 95 has its play-offs in another form.
export function bars95(c){
  for(const t of c?.world?.events||[]){
    const old=t.bar90
    if(!old?.places)continue
    t.bar90={seats:old.seed.map(i=>i?[t.d,old.places[i-1]]:[t.upper,old.rival]),play:old.play,legs:old.play.map(()=>old.legs),prize:'tie'}
    if(t.ids.length)t.ids=old.seed.map(i=>t.ids[i])
  }
}
// The rounds nobody could watch: the table is ready when the career joins in.
function quiet84(w,t){
  for(;t.round<t.quiet84;t.round++)for(const [a,b] of groupPairs83(t,t.round)){
    const x=poisson84(w,a,b,1),y=poisson84(w,b,a,-1)
    tally84(t,a,x,y);tally84(t,b,y,x)
    t.games.push([a,b,x,y,null])
  }
  delete t.quiet84
}
// Poisson draw around the expected goals of one side.
function poisson84(w,i,j,ground){
  const mean=goals31(strength(w,i),strength(w,j),ground),u=rand(w)
  let n=0,p=Math.exp(-mean),sum=p
  while(u>sum&&n<9){n++;p*=mean/n;sum+=p}
  return n
}
// One result in the table of a team.
function tally84(t,id,g,h){
  const l=t.table[id]??=[0,0,0,'']
  l[0]+=g>h?3:g===h?1:0;l[1]+=g;l[2]+=h;l[3]=(l[3]+(g>h?'Z':g<h?'P':'R')).slice(-5)
  const col=g>h?4:g===h?5:6
  l[col]=(l[col]||0)+1
}
const knock84={16:'1/16 finału',8:'1/8 finału',4:'Ćwierćfinał',2:'Półfinał',1:'Finał'}
function stage83(t){
  if(t.friendly83)return 'Mecz towarzyski'
  if(t.round<t.phase)return (t.neutral83?'Faza grupowa · ':'')+'Kolejka '+(t.round+1)
  if(t.duel83)return 'Dwumecz'
  if(t.losers84)return 'Mecz o trzecie miejsce'
  if(t.paths84||t.take83==='bar')return t.round?'Finał':'Półfinał'
  return knock84[t.pairs?.length]||'1/'+t.pairs?.length
}
// v83: in the winter of the Asian championship the player is with his country until it
// goes out, so the club plays without him.
export function camp83(c,f=upcoming(c)){
  const w=c.world
  if(!f||f.national||!w)return ''
  const t=w.events.find(e=>e.winter83)
  return t?.ids.length&&t.winner==null&&t.alive.includes(w.nation)&&!selection(c)?'Zgrupowanie kadry · '+t.name:''
}
// v90: the steps of the play-offs that have more than one, named from the last one back.
// v95: the part of a table a club stands in, and its place as the page shows it.
export const parts96=t=>t.parts90||t.zones96
export const part95=(t,id)=>parts96(t)?.findIndex(ids=>ids.includes(id))??0
export const place95=(t,id)=>{const at=part95(t,id);return (own95(t,at)?order(t,parts96(t)[at]):order(t)).indexOf(id)+1}
// The longest time without a match in league d this season, in days.
export const pause95=(w,d)=>{const days=(w.calendar||[]).filter(([,i])=>i===d).map(x=>x[0]);return days.reduce((max,day,i)=>i?Math.max(max,day-days[i-1]):0,0)}
export const bar90=(t,step=step90(t).step)=>{
  const {play}=t.bar90
  if(t.bar90.prize==='title')return {2:'Finał',4:'Półfinał',8:'Ćwierćfinał'}[play[step]]||'1/'+play[step]/2+' finału'
  if(t.bar90.prize==='euro')return step||play.length===1?'O Puchar Odkrywców':'Pierwsza runda baraży'
  if(play.length===1)return t.bar90.prize==='tie'?'O utrzymanie lub awans':t.bar90.prize==='up'?'O awans':'O utrzymanie'
  return ['Finał baraży','Półfinał baraży',play[step]===2?'Pierwsza runda baraży':'Ćwierćfinał baraży'][play.length-1-step]||'Pierwsza runda baraży'
}
// v90: the rounds of a cup or of play-offs, the last one first: [name, matches, results].
// A round that is not played yet has no results.
export function ladder90(t){
  const play=t.bar90?.play||t.play90||(t.kind==='playoff'?t.four?[4,2]:[2]:[]),list=[]
  let at=t.games96||0,left=t.cross96?play[0]*1.5:t.pool96||t.summer96||t.state96?play[0]:t.ids.length
  // v96: the rounds before the groups.
  let before=0
  t.pre96?.forEach((n,k)=>{if(t.legs96&&k%2)return;const r=t.legs96?k>>1:k,games=t.games.slice(before,before+=t.legs96?n:n/2),now=games.length?games:(k===t.round||t.legs96&&k+1===t.round)&&t.pairs||[];if(now.length)list.unshift([r?'Runda '+(r+1):'Runda wstępna',now,games,undefined])})
  if((t.pool96||t.summer96||t.state96)&&t.round<t.phase)return list
  if(!play.length)for(let n=left;n>1;n-=play.at(-1)/2)play.push(2*(n-2**Math.floor(Math.log2(n-1))))
  play.forEach((n,step)=>{
    const name=t.summer96&&step===2?'Mecz o trzecie miejsce':t.bar90?bar90(t,step):t.kind==='playoff'?t.four?['Półfinał o awans','Finał o awans'][step]:'O utrzymanie lub awans':
      n<left?t.cross96?'Baraż o 1/8 finału':t.byes96?'Pierwsza runda':step?'Runda '+(step+1):'Runda wstępna':{2:'Finał',4:'Półfinał',8:'Ćwierćfinał'}[n]||'1/'+n/2+' finału'
    const first=start90(t,step),{legs}=step90(t,first)
    for(let leg=0;leg<legs;leg++){
      const games=t.games.slice(at,at+=n/2),pairs=games.length?games:first+leg===t.round&&t.pairs||[]
      if(pairs.length)list.unshift([name+(legs>1?leg?' · Rewanż':' · Pierwszy mecz':''),pairs,games,leg?list[0]?.[1]:undefined])
    }
    left-=n/2
  })
  return list
}
// What the page tells a club that rests or joins a cup later, or nothing.
export function bye90(t,id){
  // v95: the third club of Turkey goes straight to the last match of the play-offs.
  if(t.bar90)return t.winner==null&&t.alive.includes(id)&&enter90(t,id)>t.round&&t.bar90.seats[t.ids.indexOf(id)][0]!==t.upper?wait95(t.d):''
  if(t.kind!=='cup'||t.winner!=null||!t.alive.includes(id))return ''
  if(!t.play90)return !t.round&&t.pairs&&!t.pairs.some(p=>p.includes(id))?'Wolny los. Gracie od następnej rundy.':''
  const k=enter90(t,id)
  return k===t.round?'':step90(t,k).step===cups90.find(x=>x.name===t.name)?.late?.from?{32:'Zaczynacie od 1/16 finału',16:'Zaczynacie od 1/8 finału',8:'Zaczynacie od ćwierćfinału'}[t.play90[step90(t,k).step]]||'Gracie od następnej rundy.':'Wolny los. Gracie od następnej rundy.'
}
export function upcoming(c){
  const w=c.world
  if(!w?.calendar.length)return
  const [date,i]=w.calendar[0],t=w.events[i],national=['national','qual'].includes(t.kind)
  const me=national?w.nation:w.me
  const opponent=t.pairs?.find(p=>p.includes(me))?.find(id=>id!==me)
  const stage=t.bar90&&!(t.pool96&&t.round<t.phase)?bar90(t):t.pre96?.length>t.round?(t.legs96?t.round>>1:t.round)?'Runda '+((t.legs96?t.round>>1:t.round)+1):'Runda wstępna':t.state96&&t.round<t.phase?t.state96==='cross'?'Faza grupowa '+(t.round+1):'Faza ligowa · '+(t.round+1)+'/'+t.phase:t.summer96&&t.round<t.phase?'Faza ligowa · '+(t.round+1)+'/'+t.phase:(t.summer96||t.state96)&&t.losers84?'Mecz o trzecie miejsce':t.pool96&&t.round<t.phase?'Faza grupowa '+(t.round+1-(t.pre96?.length||0)):t.cross96&&t.round>=t.phase&&!step90(t).step?'Baraż o 1/8 finału':t.cont96&&t.byes96&&!step90(t).step?'Pierwsza runda':t.play90&&t.pairs?.length*2<t.alive.length?(t.round?'Runda '+(step90(t).step+1):'Runda wstępna'):t.kind==='playoff'?(t.four?(t.round?'Finał o awans':'Półfinał o awans'):'O utrzymanie lub awans'):t.kind==='cup'&&!t.round&&!t.play90?'Runda wstępna':t.kind==='league'?'Kolejka '+(t.round+1):t.round<t.phase?'Faza ligowa '+(t.round+1):t.pairs?.length===1?'Finał':t.kind==='world'&&t.round<t.phase+2?'Baraż':'1/'+t.pairs?.length
  const leg=(t.round>=t.phase||pre96leg(t))&&two83(t)?(t.first?' · rewanż':' · pierwszy mecz'):''
  return {t,date,me,opponent,national,stage:(t.real83?stage83(t):stage)+leg,home:t.pairs?.some(p=>p[0]===me),...(nobody90(t)?{neutral88:true}:hosted90(t)?{hosted90:true}:{})}
}
// v88: the ground of a match nobody plays at home: a city for the clubs, the country of
// the hosts for the national teams.
export function stage88(c,f){
  const {t}=f,at=t.real83?t.host83??t.ground83:null
  if(f.neutral88)return arena88(t,c.season,[team(f.me),team(f.opponent)])
  return at==null?null:{city:team(at),country:teamData[at][3],capacity:info(c.world,at).capacity||seats88[teamData[at][3]]||40000}
}
function seek(c){
  const w=c.world
  while(w.calendar.length){
    if(w.calendar[0][0]>230)turn95(c)
    const t=w.events[w.calendar[0][1]]
    t.pairs=schedule(c,t)
    const f=upcoming(c)
    if(f.opponent!=null&&(!f.national||!selection(c)))return
    resolve(c)
    // v95: a league with a long winter break has no match on the last day before the window.
    if(f.date<=230&&w.calendar[0]?.[0]>230){turn95(c);market(c,false);if(w.market)return}
  }
  finish(c)
}
// v88: a player who has just chosen another country may have the old one waiting as the next match.
// Then nobody stands on the other side, so the calendar moves on to the first match he really plays.
export function replan88(c){
  const w=c.world
  if(!w?.calendar?.length||w.market||w.end||upcoming(c).opponent!=null)return false
  seek(c)
  return true
}
// Player identities survive promotion and transfers. Replacement ids start a new generation.
const first='Leon Jan Leo Enzo Kai Noa Luis Hugo Alex Sam Omar Tiago Max Adam Eric Marco Emil Ian Luca Kamil Noah Rui'.split(' ')
const last='Vega Lindahl Serrano Kłos Renner Pintor Arden Wilk Salgado Itoya Falk Nowacki Katori Dembari Cheng Rossetti Kingsley Foxton Cruzado Melis Castell Satori Kimura Nerini Marinov Solis Novotny Alami Royce Bergman Morita Okoro'.split(' ')
// Every first name can meet every surname, so release42.test.mjs checks that no
// pair is a known footballer.
const localNames=[
 ['Jan Jakub Michał Kamil Piotr Oskar Alan Gabriel Krzysztof Marcel Szymon Mateusz Patryk Wojciech Filip Paweł','Wójcik Nowicki Sawicki Bielecki Malec Kruczek Pawlik Gajda Borkowski Wilk Sroka Mazur Rutka Zając Kowal Górski Szczepaniak Olcha Cieślak Modrzew Zięba Krawczyk Maj Lis'],
 ['Joe Theo Jordan Aaron Ethan Finn Kai James Cole Harvey Nathan Archie Lewis Harry Jack Alfie','Reeve Moss Ashdown Eddowes Hartley Nolan Thackray Morley Selwyn Hargrave Wexford Scotney Calder Jamieson Garside Brookes Hadley Burnside Halloran Whitlock Hollis Fenner Portman Wainwright'],
 ['José Mateo Pablo Hugo Diego Álvaro Rafa Iker Gael Andrés Mario Daniel Sergio Iván Carlos Alejandro','Soto Barrera Ríos Vega Moncada Luna Pradera Campos Arrieta Belmonte Cabañas Espinar Fajardo Galindo Herranz Ibarra Valcárcel Montalvo Naranjo Olmedo Pastrana Quiroga Robledo Salcedo'],
 ['Luca Matteo Lorenzo Marco Diego Simone Pietro Gino Andrea Paolo Alessandro Enzo Davide Fabio Antonio Carlo','Albani Bellandi Caruso Damiani Fantini Galvani Lombardi Mancuso Nardi Orlandi Pagani Quaranta Ravelli Salvetti Tedesco Urbani Valenti Zambelli Cattani Fiorini Lanza Marinelli Olivieri Castelli'],
 ['Erik Jonas Leon Karl Tobias Paul Max Lukas Noah Felix Julian Elias Timo Niklas David Lars','Aumann Brenner Dressler Eichhorn Falkner Grunwald Hollmann Imhof Kessler Lindner Mertens Nagel Ostermann Pfeiffer Reuter Sattler Thiele Ulrich Vollmer Wendt Zeller Bachmann Rosner Steinhoff'],
 ['Théo Jules Hugo Lucas Malik Amine Karim Léo Nathan Mathis Paul Enzo Tom Louis Alexandre Maxime','Aubert Bellanger Carpentier Delmas Esnault Fournel Gaillard Hamelin Jourdan Kessous Lemaire Marchal Noël Ollier Pasquier Renaud Sauvage Tessier Vasseur Wallon Colin Briand Chauvin Moulin']
].map(pool=>pool.map(text=>text.split(' ')))
for(const name of lands.slice(countries.length))localNames.push(names90[name]?.map(text=>text.split(' ')))
function rosterName(c,id,base){
  const n90=country(base),late=id>=player90,n=late?id-player90:id-1,turn=late?generation90:generation,since=c.world.since90?.[n90]
  // v90: the men of a national team and those from before the leagues came keep the names they had.
  const known=n90>=countries.length&&!late&&(place90(base)==null||Math.floor(n/turn)<=Math.floor((n%turn*13%20+since-2)/20))
  // Stage 3: a guest of the Americas takes the names of a neighbour with the same language.
  // v96: and a small club of a Brazilian state takes Brazilian names.
  const far=(n90<0||teamData[base][6]==='B')&&late&&c.world.localNames&&teamData[base][6]
  if(far){
    const [given,family]=localNames[lands.indexOf(far==='B'?'Brazylia':['Jamajka','Kanada'].includes(teamData[base][3])?'USA':far==='S'?'Kolumbia':'Meksyk')],k=id*37+base*61
    return given[Math.floor(k/family.length)%given.length]+' '+family[k%family.length]
  }
  const pool=!known&&c.world.localNames&&n90<c.world.coeff.length&&localNames[n90]
  if(!pool)return first[(id*17+Math.floor(id/31)*7)%first.length]+' '+last[id%last.length]
  const [given,family]=pool
  if(n90>=countries.length){
    // v90: every man of a country has a place, and all places take the full list of names once,
    // so two clubs never share an eleven. A successor moves on by eighty places: the player
    // there stops in the same summer, and nobody in the team has that surname.
    const at=(place90(base)*11+n%turn%11+80*Math.floor(n/turn))*61%(given.length*family.length)
    return given[Math.floor(at/family.length)]+' '+family[at%family.length]
  }
  const k=id*37+base*61
  return given[Math.floor(k/family.length)%given.length]+' '+family[k%family.length]
}
// v63: a made-up name for somebody who does not play, from a number between 0 and 1.
export const person63=x=>first[Math.floor(x*1e4)%first.length]+' '+last[Math.floor(x*1e6)%last.length]
// The strength alone, the same number as athlete(c,id).level.
function level90(c,id){
  if(!id||id>1000000&&id<player90)return athlete(c,id).level
  const late=id>=player90,n=late?id-player90:id-1,turn=late?generation90:generation,index=n%turn
  const base=Math.floor(index/11)+(late?firstClub90:0),stopped=Math.floor((index*13%20+c.season-1)/20)>Math.floor(n/turn)
  return clamp(c.world.power[base]+(index*7)%17-8+form40(id,stopped?36:17+((index*13+c.season-1)%20)),5)
}
export function athlete(c,id){
  // In the line-ups of the world a winger plays in the front three.
  if(!id)return {name:c.name,age:c.age,role:c.role==='Skrzydłowy'?'Napastnik':c.role,level:overall(c),country:nationalIds.indexOf(c.world.nation)}
  if(id>1000000&&id<player90){
    const n=id-1000001,at=Math.floor(n/11),base=teams.length+at,j=n%11,[given,family]=names83[guests83[at].names]
    return {name:given[(n*5+at*3)%given.length]+' '+family[(n*7+at)%family.length],age:19+(n*7+c.season)%16,
      role:j<3?'Napastnik':j<6?'Pomocnik':j<10?'Obrońca':'Bramkarz',level:clamp((c.world.power[base]??guests83[at].power)+n%13-6),country:europe83.length+at}
  }
  const late=id>=player90,n=late?id-player90:id-1,turn=late?generation90:generation
  const index=n%turn,j=index%11,base=Math.floor(index/11)+(late?firstClub90:0)
  const retired=Math.floor((index*13%20+c.season-1)/20)>Math.floor(n/turn)
  return {retired,name:rosterName(c,id,base),
    age:retired?36:17+((index*13+c.season-1)%20),role:j<3?'Napastnik':j<6?'Pomocnik':j<10?'Obrońca':'Bramkarz',
    level:clamp(c.world.power[base]+(index*7)%17-8+form40(id,retired?36:17+((index*13+c.season-1)%20)),5),country:nations.indexOf(teamData[base][3])}
}
function score(c,t,id,g,h,r){
  const w=c.world
  const replacement=Math.max(0,['Napastnik','Pomocnik','Obrońca'].indexOf(c.role))*3+2
  const roster=r?w.rosters[id].map((p,j)=>j===replacement?null:p):w.rosters[id]
  // v90: only the strength counts here, so nobody's name is put together for every match.
  const levels=roster.map(i=>level90(c,i))
  // v96: a state championship keeps the lines of the player's own club only (the save stays small).
  const line=t.state96&&id!==w.me?()=>[0,0,0,0,0,0]:i=>t.stats[id+'.'+i]??=[0,0,0,0,0,0] // goals, assists, games, total rating x10, awards, shutouts
  function pick(weights,except){
    const values=weights.map((x,j)=>roster[j]==null||roster[j]===except?0:x*levels[j])
    let n=rand(w)*values.reduce((a,b)=>a+b,0)
    return roster[values.findIndex(v=>(n-=v)<0)]
  }
  const pool=r?[...roster.filter(Boolean),0]:roster
  const ratings=new Map(pool.map(i=>[i,55+Math.floor(rand(w)*16)+(g>h?5:0)])),add=(i,n)=>ratings.set(i,ratings.get(i)+n)
  for(let k=0;k<g;k++){
    const striker=r&&k<r.goals?0:pick([38,21,14,9,7,5,2,2,1,1])
    const assist=r&&k>=r.goals&&k<r.goals+r.assists?0:rand(w)<.76?pick([8,10,10,22,18,16,6,5,3,2],striker):null
    line(striker)[0]++;add(striker,12)
    if(assist!=null){line(assist)[1]++;add(assist,8)}
    t.scorers.push(striker)
  }
  if(!h){line(roster[10])[5]++;if(r&&c.role==='Obrońca')line(0)[5]++}
  if(r)ratings.set(0,Math.round((r.rating||6)*10))
  for(const i of pool){const own=line(i);own[2]++;own[3]+=Math.min(100,ratings.get(i))}
  // v96: nobody is rated above ten, so a team-mate with a goal and many assists never stands above
  // a player who got the full mark. The player is last in the pool and takes a draw at the top.
  const mark=i=>Math.min(100,ratings.get(i)),best=pool.reduce((a,b)=>mark(b)>mark(a)||b===0&&mark(b)===mark(a)?b:a)
  return {id:best,line:line(best),rating:mark(best)}
}
function resolve(c,r){
  const w=c.world,{t,me,national,stage}=upcoming(c)
  // Stage 3: play-offs with one club on both seats have no match on their days.
  if(t.walk96){delete t.pairs;w.calendar.shift();return}
  const group=t.round<t.phase&&!(t.pre96?.length>t.round),league=t.kind==='league'
  const firstLeg=firstLeg83(t)
  const winners=[]
  t.scorers=[]
  for(const [a,b] of t.pairs){
    const user=r&&(a===me||b===me)
    const neutral=t.real83?neutral83(t):t.kind==='national'&&t.phase===3||nobody90(t)
    const goals=(i,j)=>poisson84(w,i,j,neutral?atHome84(t,i)-atHome84(t,j):i===a?1:-1)
    const [x,y]=user?(a===me?r.score:[...r.score].reverse()):[goals(a,b),goals(b,a)]
    const best=[]
    for(const [i,g,h] of [[a,x,y],[b,y,x]]){
      t.table[i]??=[0,0,0,'']
      if(!t.group||group)tally84(t,i,g,h)
      const from=t.scorers.length
      best.push({...score(c,t,i,g,h,user&&i===me?r:null),club:i})
      if(user){
        r.scorers??=[]
        r.scorers[i===me?0:1]={team:team(i),players:t.scorers.slice(from).map(id=>athlete(c,id).name)}
      }
    }
    // v96: the summer cup of the north has no draw: penalties at once, two points for the winner, one for the loser.
    if(t.summer96&&group&&x===y){const own=user&&r.pens47?.tally,win=own?(own[0]>own[1])===(a===me)?a:b:rand(w)<penalties31(strength(w,a),strength(w,b))?a:b;t.table[win][0]++;(t.pens96??=[]).push(win);if(user)c.log.push('Rzuty karne · wygrywa '+team(win))}
    let star=best.sort((a,b)=>b.rating-a.rating)[0]
    // v53: the best of all twenty-two. A draw at the top goes to the player.
    if(user&&r.fair53){
      const own=best.find(b=>b.club===me),mark=Math.round(r.rating*10)
      if(own&&mark>=star.rating)star={id:0,line:t.stats[me+'.0'],rating:mark,club:me}
      r.manOfMatch=star.id===0
    }else if(user&&r.manOfMatch)star={id:0,line:t.stats[me+'.0']}
    if(user){
      const club=star.id?star.club:me
      const slot=w.rosters[club].indexOf(star.id)
      let number=[9,11,7,10,8,6,2,3,4,5,1][slot]
      if(club===me&&Number(c.number)===number)number=12
      r.mvp={club,name:athlete(c,star.id).name,number:star.id?number:c.number}
      r.sides=[me,me===a?b:a]
    }
    star.line[4]++
    if(!star.id){w.stars++;c.log.push('Zawodnik meczu')}
    const previous=t.first?.find(([i,j])=>i===b&&j===a)
    const diff=x-y+(previous?previous[3]-previous[2]:0)
    if(user&&previous)c.log.push('Dwumecz · '+[x+previous[3],y+previous[2]].join(' : '))
    const level=diff===0&&!group&&!league&&!firstLeg
    // Stage 3: in some steps a level tie goes to the better side of the season, which is at home today.
    const edge=level&&!!t.bar90?.edge?.[step90(t).step]
    // v96: in the cup of the north the goals away decide a level tie: those of the visitors of the first match, and today's.
    const away=level&&!edge&&t.away96&&previous?Math.sign(previous[3]-y):0,pens=level&&!edge&&!away
    // v47: the player's own shoot-out decides his tie.
    const own=user&&pens&&r.pens47?.tally,lot=pens?rand(w):0
    const winner=edge||diff>0||away>0||pens&&(own?own[0]>own[1]===(a===me):lot<penalties31(strength(w,a),strength(w,b)))?a:b
    if(!group&&!league)winners.push(winner)
    t.games.push([a,b,x,y,pens?winner:null])
    if(user&&edge){c.log.push('Remis daje awans wyżej rozstawionym · '+team(winner));r.through47=winner===me}
    if(user&&away){c.log.push('Awans dzięki bramkom na wyjeździe · '+team(winner));r.through47=winner===me}
    if(user&&pens)c.log.push('Rzuty karne'+(own?' '+turn50(own,a!==me).join(' : '):'')+' · wygrywa '+team(winner))
    if(user&&(pens||t.kind!=='league'&&!group&&!firstLeg))r.through47=winner===me
  }
  // v96: the names of this round's scorers are read above and never again. A career with the
  // leagues of the Americas does not carry them through every save (package 95 stays as it was).
  if(w.divisions.length>64)t.scorers=[]
  t.round++
  if(group&&t.round===t.phase&&!t.friendly83){
    const groups=groups84(t).map(ids=>order(t,ids))
    // v96: the summer cup: the first of each table meets the fourth of the other, the second the third.
    if(t.state96){t.alive=ladder96(t,groups);t.games96=t.games.length}
    else if(t.summer96){const [mx,us]=t.sides96.map(ids=>order(t,ids));t.alive=[us[0],mx[3],us[1],mx[2],us[2],mx[1],us[3],mx[0]];t.games96=t.games.length;t.drawn90=0}
    else if(t.pool96){
      // Stage 3: two go on from a group: a winner meets the second of the next group, first away. One: a draw.
      t.games96=t.games.length
      t.alive=t.cross96?groups.map(g=>g[1]).concat(groups.map(g=>g[0])):t.pool96>1?range(groups.length/2).flatMap(i=>[groups[2*i+1][1],groups[2*i][0],groups[2*i][1],groups[2*i+1][0]]):groups.map(g=>g[0])
      if(t.cross96){t.need96=1;cross96(w,t)}
      for(const e of w.events)if(e.cross96===t.name&&e.year96===t.year96)cross96(w,e)
      // Audit B1: the cups of the continents draw the winners of the groups against the seconds, who are at home first.
      if(t.cont96&&!t.cross96&&t.pool96>1){const low=shuffle(w,groups.map(g=>g[1])),high=shuffle(w,groups.map(g=>g[0]));t.alive=low.flatMap((id,i)=>[id,high[i]])}
      if(t.pool96>1)t.drawn90=0
    }else if(t.kind==='world'){
      const sorted=groups[0]
      bracket27(w,t,sorted)
    }else if(t.kind==='qual'&&!t.real83){
      t.third=groups.map(g=>g[3])
      t.alive=groups.flatMap(g=>g.slice(0,3))
    }else{
      t.alive=t.skip84?byes84(t,groups):tree31(t,groups)
      if(t.letter){
        t.ranks=groups;t.eight84=t.alive.slice()
        if(t.letter!=='A')t.winner=order(t,groups.map(g=>g[0]))[0]
      }
    }
  }else if(firstLeg){
    t.first=t.games.slice(-t.pairs.length)
  }else if(t.losers84&&!group){
    t.bronze84=winners[0]
    if(r&&winners[0]===me)c.log.push('Trzecie miejsce · '+t.name)
    delete t.losers84
  }else if(!group&&!league){
    if(t.third84&&winners.length===2)t.losers84=t.alive.filter(id=>!winners.includes(id))
    if(t.letter&&winners.length===4){
      t.four84=winners.slice()
      // One of the four is the host of the last matches in Europe.
      if(t.zone83==='EU'&&t.ground83!=null&&!winners.includes(t.ground83))t.ground83=winners.reduce((a,b)=>w.power[b]>w.power[a]?b:a)
    }
    t.alive=winners.concat(t.alive.slice(t.pairs.length*2))
    if(t.byes){
      t.alive=t.bracket27?winners.flatMap((id,i)=>[id,t.byes[i]]):shuffle(w,t.alive.concat(t.byes))
      delete t.byes
    }else if(t.bracket27&&winners.length>=4){
      // Winners inherit their seeded path and higher slots host the return leg.
      const slots=winners.length===8?[0,7,4,3,2,5,6,1]:[0,3,2,1]
      t.alive=range(winners.length/2).flatMap(i=>slots[2*i]<slots[2*i+1]?[winners[2*i+1],winners[2*i]]:winners.slice(2*i,2*i+2))
    }
    if(t.first&&t.legs83)t.legs83--
    delete t.first
    if(t.pre96?.length===t.round&&t.legs96){
      // v96: the beaten of the last round of the main cup of the south go on in the second cup.
      if(t.cont96===1){t.out96=t.pairs.flat().filter(id=>!winners.includes(id));for(const e of w.events)if(e.cont96===2&&e.zone96===t.zone96&&e.year96===t.year96)drawn96(w,e)}
      drawn96(w,t)
    }else if(t.pre96?.length===t.round)pots96(w,t)
    if(t.alive.length===1&&t.kind!=='qual'){
      t.winner=t.alive[0]
      // v96: the small clubs of a state championship leave the squads when it ends (the save keeps none of them between).
      if(t.state96){
        for(const id of t.ids)if(teamData[id][6]==='B')w.rosters[id]=null
        // A state the player does not play in keeps only its final (the save of a career in Brazil stays in iCloud).
        if(!t.ids.includes(w.me)&&globalThis.THIN96!==0){t.games=t.games.slice(-1);t.stats={};for(const id of t.ids)t.table[id]=[0,0,0,''];t.thin96=1}
      }
      if(t.bar90?.prize==='title')crown96(c,t,r)
      if(t.kind==='world'&&!wide90(w)&&w.coeff[country(t.winner)]!=null)w.coeff[country(t.winner)]+=2
      final52(c,t,me,r)
      if(t.winner===me&&r&&t.kind!=='playoff'){w.medals++;const prize=Math.max(10,c.salary*(t.kind==='world'?16:t.kind==='national'?12:{1:16,2:10}[t.cont96]||5));c.cash+=prize;c.log.push('Trofeum zdobyte: '+t.name+' · +'+Math.round(prize*100)+' zł')}
    }
  }
  if(league&&t.round===t.rule90?.split?.after){
    const d=w.events.indexOf(t),sister=t.rule90.split.merge?leagueEvents90(w).filter((e,i)=>leagues[i][1]===leagues[d][1]&&leagues[i][2]===leagues[d][2]):null
    if(!sister)split90(t)
    else if(sister.every(e=>e.round===e.rule90.split.after))merge90(c,...sister)
    // Two groups that go on together are announced by the one the player stands in now.
    for(const e of sister||[t]){
      const part=e.parts90?.findIndex(ids=>ids.includes(w.me))??-1
      if(part>=0)c.log.push('Podział tabeli · '+parted90(e,w.events.indexOf(e),part))
    }
  }
  // Stage 3: the first tournament is over: its table is kept, and the second begins from nothing.
  if(league&&t.rule90?.halves&&t.round===t.rule90.halves&&!t.first96){
    t.first96={table:Object.fromEntries(t.ids.map(id=>[id,t.table[id].slice()]))}
    for(const id of t.ids)t.table[id]=[0,0,0,'']
  }
  if(league&&t.round===rounds90(t)){
    // A league whose title is played for has no champion by its table.
    const table=order(t);t.winner=t.lower90||t.rule90?.crown?null:table[0]
    const line=t.stats[w.me+'.0'],tier=leagues[w.events.indexOf(t)]?.[2]
    if(t.winner===w.me&&line)push52(c,{kind:'title',name:'Mistrzostwo · '+t.name,season:c.season,team:team(w.me),points:t.table[w.me][0],ahead:t.table[w.me][0]-t.table[table[1]][0],games:line[2],goals:line[0],assists:line[1],captain:!!r?.captain52,...(tier>1?{up:true}:{})})
  }
  if(r){
    w.last=t.name+' · '+stage
    if(national){w.caps++;if(!r.bars54)w.trust=clamp(w.trust+(r.rating>=7?4:-2))}
    else{
      w.tenure++
      const status=['Ulubieniec','Ikona','Legenda'][[100,250,500].indexOf(w.tenure)]
      if(status){w.loyalty.push(team(w.me)+' · '+status);c.ties[2]=clamp(c.ties[2]+10);c.log.push(status+' klubu')}
    }
    const board=leaders(c,t),hero=board.find(p=>!p.id)
    if(hero?.g>0)r.race={g:hero.g,place:1+board.filter(p=>p.g>hero.g).length,gap:board[0].g-hero.g}
  }
  delete t.pairs
  w.calendar.shift()
  // v83: the last match of a round of qualifiers decides who goes on.
  if(t.take83&&t.round>=t.phase&&!w.calendar.some(([,k])=>w.events[k]===t)){
    end83(c,t,tools83)
    if(r)c.log.push(news83(t,me))
  }
}
export function leaders(c,t){
  return Object.entries(t.stats).map(([key,[g,a,m,r,star,clean]])=>{
    const [club,id]=key.split('.').map(Number)
    const weight=!t.weighted?1:wide90(c.world)?{1:2,5:1}[rank90(country(club))]??1.5:1+c.world.coeff[country(club)]/50
    return {...athlete(c,id),record:t.stats[key][6]??g,id,club,g:g*weight,a:a*weight,points:(g+a)*weight,m,r:r/m/10,star,clean}
  }).sort((a,b)=>b.g-a.g||b.a-a.a)
}
// The Golden Ball goes only to someone who won the Champions League, the World
// Cup or the championship of his continent this season and played in it for the winning side. Among
// them the best season decides: the numbers of the three tournaments and the
// league, where a goal counts for more in a stronger league.
// A loaded save calls the first of them simply "Liga Elity".
export const major33=name=>/^Liga Elity/i.test(name||'')||crown83(name)
export function ballon33(c){
  const w=c.world,found=new Map()
  for(const e of w.events.filter(e=>major33(e.name)&&e.winner!=null))
    for(const p of leaders(c,e)){
      if(p.club!==e.winner||!p.m)continue
      const q=found.get(p.id)||{...p,titles33:[],score33:0}
      q.titles33.push(e.name)
      q.score33+=10+1.5*p.points+2*p.star+p.r+p.clean
      found.set(p.id,q)
    }
  done95(w).forEach((t,d)=>{
    const level=w.divisions[d].reduce((n,id)=>n+w.power[id],0)/w.divisions[d].length
    for(const p of leaders(c,t)){
      const q=found.get(p.id)
      if(q)q.score33+=(p.points+2*p.star+p.clean)*clamp(level)/85+p.r
    }
  })
  return [...found.values()].sort((a,b)=>b.score33-a.score33)
}
// The book of all time with the season being played. After its last match the season is in the
// book already (`finish` below) and does not count twice.
export function book91(c){
  const w=c.world,stats=Object.fromEntries(Object.entries(w.records).map(([key,line])=>[key,line.slice()]))
  const over=w.history?.at(-1)?.season===c.season
  for(const e of w.events.filter(e=>!over||open95(e)))for(const [key,line] of Object.entries(e.stats)){
    const totals=stats[key]??=[0,0,0,0,0,0,0]
    line.forEach((v,i)=>totals[i]+=v)
    if(e.kind==='league')totals[6]=Math.max(totals[6],line[0])
  }
  return stats
}
// A league whose season goes on after the summer.
const open95=e=>!!e.year95&&e.closed95==null||!!e.year96&&e.winner==null
export function combined(w,top=true){
  return {weighted:top,stats:Object.assign({},...done95(w).filter((_,i)=>!top||leagues[i][2]===1).map(t=>t.stats))}
}
// v90: an award for players of many leagues compares plain numbers. In a country of v90 a few
// strong clubs play a weak field, so there they count as much as the league is worth next to
// the same level of the first six countries, which keep a full weight.
export function weights90(w){
  const mean=list=>list.reduce((n,v)=>n+v,0)/list.length,level=w.divisions.map(ids=>mean(ids.map(id=>w.power[id])))
  return level.map((v,d)=>leagues[d][1]<countries.length?1:Math.min(1,v/mean(level.filter((_,i)=>leagues[i][1]<countries.length&&leagues[i][2]===leagues[d][2]))))
}
export function standings(t){return order(t)}
// v90: what the places of a league are worth this season. up and drop go straight, sure
// also counts the place the play-offs of the league below always take, risk every place
// that can still cost the league.
// Before two groups meet, their first four all have a way up, and nobody a sure one.
const up95=(w,d)=>{const e=w.events[d];return e.rule90.split?.merge&&!e.parts90?0:Array.isArray(e.rule90.up)?0:e.rule90.up}
export function moves90(w,d){
  const feed=w.events.filter(e=>e.kind==='playoff'&&e.upper===d),rule=w.events[d]?.rule90,top=leagues[d][2]===1
  if(rule)return {top,up:up95(w,d),drop:rule.down,sure:rule.down,risk:rule.down+seats90(w,d).filter(([,,danger])=>danger).length}
  const drop=feed.reduce((n,e)=>n+e.direct,0)
  return {top,up:w.events.find(e=>e.kind==='playoff'&&e.d===d)?.direct||0,drop,sure:drop+feed.filter(e=>e.four).length,risk:drop+feed.length}
}
// The colour of every place in the table: 'promote', 'playoff', 'drop' or nothing.
export function zones90(w,d,table=standings(w.events[d])){
  const n=table.length,own=w.events.find(e=>e.kind==='playoff'&&e.d===d),feed=w.events.filter(e=>e.kind==='playoff'&&e.upper===d),{up,sure}=moves90(w,d)
  if(!w.events[d].rule90){
    const more=own?up+(own.four?4:1):0,edge=n-sure-feed.filter(e=>!e.four).length
    return table.map((_,i)=>i<up?'promote':i>=n-sure?'drop':i<more||i>=edge?'playoff':'')
  }
  const able=able95(w,d,table),{split}=w.events[d].rule90,seats=seats90(w,d)
  // Stage 3: the places of the play-offs for the title in the running tournament; who goes down, the year says.
  const e96=w.events[d],crown=bars90.find(b=>b.d===d&&b.prize==='title'&&(b.half==null||b.half===now96(e96)))
  // Stage 3: before the groups of the best are made, their places only lead on.
  if(split?.zero&&!split.merge&&!w.events[d].parts90)return table.map((_,i)=>i<split.parts.reduce((n,p)=>n+(p[1]?p[0]:0),0)-(split.groups?0:split.parts.at(-1)[0])?'playoff':'')
  if(crown||e96.rule90.halves){
    const in96=new Set(crown?crown.seats.map(seat=>seat90(w,{bar90:crown,upper:crown.upper,d},seat)):[]),year=final96(e96),last=new Set(down96(w,d)),head=new Set(able95(w,d,year).slice(0,up))
    return table.map(id=>last.has(id)?'drop':head.has(id)?'promote':in96.has(id)?'playoff':'')
  }
  if(split?.merge&&!w.events[d].parts90)return table.map((_,i)=>i<split.merge?'playoff':'')
  const low=new Set(seats.filter(s=>!s[2]).map(s=>s[1])),high=new Set(seats.filter(s=>s[2]).map(s=>s[1]))
  return table.map((id,i)=>{
    const k=able.indexOf(id)
    return k>=0&&k<up?'promote':i>=n-sure?'drop':high.has(i+1)||low.has(k+1)?'playoff':''
  })
}
// Everything scouts see: league numbers of this season, last season, honours.
export function scouting31(c){
  const w=c.world
  const level=d=>w.divisions[d].reduce((n,id)=>n+w.power[id],0)/w.divisions[d].length
  const parts=lines95(w)
  const lines=parts.map(p=>p.line)
  const sum=i=>lines.reduce((n,l)=>n+l[i],0),games=sum(2)
  const now={role:c.role,goals:sum(0),assists:sum(1),clean:sum(5),games,rating:games?sum(3)/games/10:6}
  const last=c.archive?.at(-1),closed=last?.season===c.season
  const before=c.archive?.at(closed?-2:-1)
  const honors=((closed?last:before)?.honors||[]).filter(h=>!minor52.includes(h))
  const points=honors.reduce((n,h)=>n+(h.startsWith('Mistrzostwo ·')||h==='Awans'?1.5:/^(Król strzelców|Najlepszy w lidze|Piłkarz roku|Kryształowa Piłka|Kryształowy But)/.test(h)?2:h==='Spadek'?-1:.7),0)
  const earlier=(c.history||[]).filter(g=>g.kind==='league'&&g.season===c.season-1&&Number.isFinite(g.rating))
  const total=key=>earlier.reduce((n,g)=>n+(g[key]||0),0)
  const previous=earlier.length?output31({role:c.role,goals:total('goals'),assists:total('assists'),
    clean:earlier.filter(g=>g.score?.[1]===0).length,games:earlier.length,rating:total('rating')/earlier.length}):null
  // Before twelve games of a new season the previous one speaks for the player.
  const fresh=output31(now),share=Math.min(1,games/12)
  const output=previous==null||share===1?fresh:Math.round(output31({...now,games:games&&Math.max(12,games),goals:now.goals/Math.max(1,games)*Math.max(12,games),assists:now.assists/Math.max(1,games)*Math.max(12,games),clean:now.clean/Math.max(1,games)*Math.max(12,games)})*share+previous*(1-share))
  // Numbers count at the level where they were made, not at the new club's.
  const former=leagues.findIndex(l=>l[0]===earlier.at(-1)?.competition)
  const weights=parts.map(p=>[p.line[2],level(p.d)])
  if(former>=0&&games<12)weights.push([12-games,level(former)])
  const weight=weights.reduce((n,x)=>n+x[0],0)
  const league=weight?weights.reduce((n,x)=>n+x[0]*x[1],0)/weight:level(division(w))
  const ability=overall(c)
  const reach=reach31({league,output,previous,honors:points,age:c.age,ability,caps:w.caps})
  return {...now,output,previous,honors,age:c.age,ability,league,reach,fame:fame31(honors,(closed?last:before)?.tier)}
}
// Stage 3D: who asks for a player across an ocean. Europe among itself is as it was. Inside the two
// Americas the first two levels of another country look; Europe looks at the first two levels of
// the Americas with its first leagues and the second leagues of its five big countries; a club of
// the Americas takes a man from Europe only into its first league, and only from the first two
// levels. A world without these leagues (package 95) is not touched.
export function near96(w,club=w.me){
  if(w.divisions.length<=64)return ()=>true
  const d=(w.next||w.divisions).findIndex(ids=>ids.includes(club)),mine=leagues[d]?.[1],level=leagues[d]?.[2]??1,here=zone96(mine)
  return x=>{
    if(x.country===mine)return true
    const there=zone96(x.country)
    if(!here&&!there)return true
    if(here&&there)return x.tier<3
    if(level>2)return false
    return here?x.tier===1||x.tier===2&&rank90(x.country)===1:x.tier===1
  }
}
function bidders31(c,scout){
  const w=c.world,clubs=[],near=near96(w)
  ;(w.next||w.divisions).forEach((ids,d)=>{for(const id of ids)if(id!==w.me&&!reserve90(id)){const x={id,power:w.power[id],country:leagues[d][1],tier:leagues[d][2]};if(near(x))clubs.push(x)}})
  // v95: the weakest league is a small shop window. Only a great prize takes a man further.
  const small=wide90(w)&&rank90(country(w.me))===5&&scout.fame<2?clubs.filter(x=>x.power<=w.power[w.me]+12):clubs
  // v49: talks behind the scenes make bigger clubs look, never more than five points up.
  return shortlist31(small,{reach:scout.reach+Math.min(5,(c.ev49?.pull||0)*.45),country:country(w.me),salt:c.season,ability:scout.ability,output:scout.output,own:w.power[w.me],fame:scout.fame})
}
// Clubs following the player right now. The next window starts from this list.
export function watchers31(c){
  if(!c.world||c.world.loan)return {scout:null,clubs:[]}
  const scout=scouting31(c)
  return {scout,clubs:scout.games<3&&scout.previous==null?[]:bidders31(c,scout).slice(0,3)}
}
// A club that keeps its player pays what he is worth now, never less than before.
function renew35(c){
  const w=c.world
  if(w.loan)return
  const now=Math.round(wage35({interest:reputation(c),power:w.power[w.me],star:starRating(c),age:c.age+1})*(w.role31?roles31[2].pay:1)*pay90(country(w.me)))
  if(now<=c.salary){
    // v54: from 32 on a new deal may be a smaller one.
    const less=cut54(now,c.salary,c.age+1)
    if(less<c.salary){c.log.unshift('Nowa umowa · pensja '+Math.round(c.salary*100)+' → '+less*100+' zł za mecz');c.salary=less;c.cut54=(c.cut54||0)+1}
    return
  }
  c.log.unshift('Nowa umowa · pensja '+Math.round(c.salary*100)+' → '+now*100+' zł za mecz')
  c.salary=now
}
// v49: the club behind a conversation: the old rival, the money far away, or the
// best one that would take him.
function tip49(c,{kind,id},pool){
  const w=c.world,mine=country(w.me)
  const near=near96(w),list=(w.next||w.divisions).flatMap((ids,d)=>ids.map(id=>({id,power:w.power[id],country:leagues[d][1],tier:leagues[d][2]}))).filter(x=>x.id!==w.me&&!reserve90(x.id)&&(kind!=='far'||near(x)))
  const top=l=>l.sort((a,b)=>b.power-a.power||a.id-b.id)[0]?.id
  if(kind==='derby')return list.some(x=>x.id===id)?id:undefined
  if(kind==='far')return top(list.filter(x=>x.country!==mine&&x.tier>1&&x.power<w.power[w.me]))
  return top(pool.slice())
}
const why49={derby:'Wiemy, jaki szalik nosisz. Zapłacimy za to, żebyś go zmienił.',far:'U nas będziesz gwiazdą. Samolot już czeka.',pull:'Powiedziałeś głośno, że chcesz odejść. My słuchaliśmy.',sell:'Kluby już się dogadały. Brakuje tylko twojego podpisu.',late:'Zegar tyka. Papiery są gotowe, wystarczy podpis.'}
// The window closes tonight: one offer, one evening.
export function openLate49(c){
  const s=c.ev49,at=s?.tips?.findIndex(t=>t.kind==='late')
  if(!(at>=0))return false
  s.tips.splice(at,1)
  if(c.world.end||c.world.market||c.world.loan)return false
  market(c,false,'late')
  return true
}
function market(c,summer,only){
  const w=c.world
  if(w.loan||summer&&c.age>=40)return
  const scout=scouting31(c),{output,reach,ability}=scout
  const listed=c.ties[0]<25,fold=summer&&w.fold40===w.me,ends=(w.until??0)<=c.season+1,over=summer&&!fold&&ends&&release54(c,output)
  const forced=summer&&(fold||over||c.ties[0]<32&&ends)
  const count=1+Number(rand(w)<.25+output/90)+Number(rand(w)<(output-25)/70)+Number(!!(w.request||listed||c.shop?.staff?.agent&&rand(w)<.5))
  const pool=bidders31(c,scout)
  const picks=only?[]:pool.slice(0,Math.min(4,count))
  const tipped=new Map()
  for(const tip of only?[{kind:only}]:c.ev49?.tips||[]){
    const id=tip49(c,tip,pool)
    if(id==null||tipped.has(id))continue
    const at=picks.findIndex(p=>p.id===id)
    if(at>=0)picks.splice(at,1)
    else if(picks.length>3)picks.pop()
    picks.push({id});tipped.set(id,tip.kind)
  }
  if(!only&&c.ev49){c.ev49.tips=[];if(summer)delete c.ev49.pull}
  // v54: the telephone of a veteran does not have to ring.
  const quiet=!only&&!tipped.size&&!fold&&silence54(c,output)
  if(quiet)picks.length=0
  else if(!picks.length)picks.push({id:w.divisions[division(w)].find(id=>id!==w.me&&!reserve90(id))})
  // From 30 on the childhood club asks every summer.
  const home=c.home35?.id
  if(summer&&home!=null&&home!==w.me&&c.age>=30&&!quiet){
    const at=picks.findIndex(p=>p.id===home)
    if(at>=0)picks.splice(at,1)
    else if(picks.length>3)picks.pop()
    picks.push({id:home})
  }
  // A coach who trusted the player and moved up asks for him.
  const call=w.call40?.season===c.season&&w.call40.club!==w.me?w.call40:null
  if(call&&!quiet){
    const at=picks.findIndex(p=>p.id===call.club)
    if(at>=0)picks.splice(at,1)
    else if(picks.length>3)picks.pop()
    picks.push({id:call.club})
  }
  const wantsLoan=!only&&!summer&&!quiet&&(listed||c.ties[0]<45)
  if(wantsLoan){
    // A loan only makes sense where the player would actually play.
    const regular=pool.concat(bidders31(c,{...scout,reach:Math.max(28,Math.min(reach,Math.round(ability+output*.1+12)))})).find(p=>p.role<2)
    if(regular){const at=picks.findIndex(p=>p.id===regular.id);if(at>=0)picks.splice(at,1);picks.unshift(regular)}
  }
  const offers=picks.map(({id},i)=>{
    const power=w.power[id],loan=wantsLoan&&i===0
    const interest=reputation(c)
    const called=!loan&&id===call?.club,role=loan||id===home?0:Math.max(0,role31(power,ability,output,scout.fame)-Number(called))
    // The best player in the world is not paid like a junior any more.
    const deal={interest,power,star:starRating(c),age:scout.fame===3?Math.max(23,c.age):c.age}
    const rate=wage35(deal)*roles31[role].pay*pay90(country(id))
    const raise=!loan&&power>w.power[w.me]&&output>=45?Math.min(c.salary*(1.1+output*.002),rate*1.3):0
    const tip=loan?undefined:tipped.get(id),more={derby:1.35,far:3,sell:1.1}[tip]||1
    const years=1+Math.floor(rand(w)*3),salary=Math.max(2,Math.round(Math.max(rate,raise,tip==='far'?c.salary:0)*more))
    return {id,years,reaction:tip==='derby'?-30:tip==='sell'?0:fold?0:country(id)===country(w.me)?-15:-5,
      salary,
      bonus:Math.max(1,Math.round(wage35({...deal,share:1/120}))),
      // v54: every season above the first is paid for when the ink is dry.
      fee:(c.shop?.staff.agent?Math.ceil(value(c)/80)*(1+(c.shop.rank48?.agent||0)):0)+(loan?0:(years-1)*fee54(salary)),loan,role,bench:role>1,
      ...(tip?{tip49:tip}:{}),
      why:tip?why49[tip]:loan?'Wypożyczymy cię do lata. U nas będziesz grać regularnie.':id===home?'Tu zaczęła się twoja historia. Wróć do domu.':called?'Trener '+call.name+' zna cię z poprzedniego klubu i chce grać z tobą dalej.':reason31(scout,{id},role)}
  })
  // v88: a club that keeps its player has a new contract with him before the window opens.
  if(summer&&ends&&!forced){w.until=c.season+(c.age>=32?2:3);w.renew88=true}
  open88(w)
  for(const o of offers)if(!o.loan)o.deal88=price88(c,o.id,summer,forced,o.tip49==='far')
  offers.sort((a,b)=>Number(b.loan)-Number(a.loan)||w.power[b.id]-w.power[a.id])
  w.market={summer,listed:listed&&!only,forced,...(over?{over54:true}:{}),...(quiet?{quiet54:true}:{}),...(only?{late49:true}:{}),...(fold?{fold}:{}),scout31:{output,reach,goals:scout.goals,assists:scout.assists,games:scout.games},offers}
}
// A window that was open when v80 came: the same prize, the same promise.
export function promise80(c){
  const last=c.archive?.at(-1),fame=fame31(last?.honors,last?.tier)
  if(fame<2||last.season<c.season-1)return
  for(const o of c.world?.market?.offers||[]){
    const role=famed31(o.role,fame)
    if(o.loan||!(o.role>role))continue
    o.salary=Math.max(o.salary,Math.round(o.salary*roles31[role].pay/roles31[o.role].pay))
    o.role=role;o.bench=role>1
  }
}
// The best player of all leagues of one level in every country with leagues.
export const prime80=tier=>'Piłkarz roku · '+(['Najwyższe ligi','Drugie ligi','Trzecie ligi'][tier-1]||'Liga')
export function requestMove(c){
  const w=c.world
  if(!w||w.request||w.loan||c.stage!=='hub'||c.seed!=null)return
  w.request=true
  if(w.terms?.release)return
  for(const i of [0,2])c.ties[i]=clamp(c.ties[i]-10)
}
export function account(c){
  const years=c.finances??=[]
  if(years.at(-1)?.season!==c.season)years.push({season:c.season,appearances:0,wages:0,awards:0,expenses:0})
  return years.at(-1)
}
export function recordFee(c,fee){
  if(!fee)return
  const y=account(c)
  y.fees=(y.fees||0)+fee
}
export function variable22(o){
 if(!o||o.loan||o.salary<3)return
 const cut=Math.max(1,Math.round(o.salary*.2))
 return {...o,salary:o.salary-cut,terms:{...o.terms,win:cut*2,assist:cut},variable:true}
}
export function loyalty26(c,o){
 if(!o||o.loan||o.salary<2)return
 const cut=Math.max(1,Math.round(o.salary*.15))
 const agent=c.shop?.staff?.agent?2:0
 const mentor=c.arcs21?.[6]?.trust>=60?2:0
 const word=Math.min(3,c.kept22||0)
 const award=cut*(15+agent+mentor+word)
 return {...o,salary:o.salary-cut,terms:{...o.terms,loyalty26:award},boost26:{agent:agent*cut,mentor:mentor*cut,word:word*cut}}
}
// How much the player can push: form, rival bids, an agent, personality and
// how far below the player's reach the club sits.
export function leverage31(c,o){
  const w=c.world,m=w.market
  const output=m.scout31?.output??40,reach=m.scout31?.reach??w.power[o.id]
  return output*.55+(m.offers.length-1)*6+(c.shop?.staff?.agent?12:0)+(activeStyle30(c)?.argument||0)*3+(c.kin37?.done.studia?9:0)+Math.max(-10,Math.min(16,(reach-w.power[o.id])*1.6))
}
export function talkChance31(c,index,key){
  const o=c.world.market.offers[index]
  return chance31(o,key,leverage31(c,o))
}
export function talk31(c,index,key){
  const m=c.world?.market,o=m?.offers[index]
  if(c.stage!=='report'||!o||m.signed)return false
  const roll=hash31(c.world.seed,o.id,index,key.length*7+key.charCodeAt(0),(o.talk31?.done||[]).length)
  if(!haggle31(o,key,leverage31(c,o),roll))return false
  o.bench=o.role>1
  return true
}
// Same money, different split. The club agrees to any of the three.
export function split31(c,index,mode){
  const m=c.world?.market,o=m?.offers[index]
  if(c.stage!=='report'||!o||m.signed||o.loan)return false
  if(mode==='variable'&&!variable22(o)||mode==='loyalty'&&!loyalty26(c,o))return false
  if(mode)o.mode=mode
  else delete o.mode
  return true
}
export function package31(c,o){
  return o.mode==='loyalty'?loyalty26(c,o):o.mode==='variable'?variable22(o):o
}
// v88: what the market sees in the player, in the words of fees88.mjs.
export function market88(c,summer=!!c.world.market?.summer){
  const w=c.world,scout=scouting31(c),past=(c.archive||[]).filter(a=>a.season>=c.season-3).map(a=>[a.season,a.honors||[]])
  // The season that has just ended is the newest one, otherwise the one before it.
  const newest=past.at(-1)?.[0]===c.season?c.season:c.season-1,seasons=[0,1,2].map(i=>past.find(([s])=>s===newest-i)?.[1]||[])
  const crystals=(c.archive||[]).filter(a=>a.season<newest-2&&a.honors?.some(h=>/^Kryształowa Piłka/.test(h))).length
  return {level:level88Of(scout),age:c.age,room:potential35(c)-overall(c),fame:fame88(seasons,crystals),role:c.role,left:(w.until??c.season+1)-c.season-(summer?1:.5)}
}
export const worthOf88=c=>worth88(market88(c))
// The fee of one offer. A club that lets its player go gets nothing for him.
export function price88(c,id,summer=!!c.world.market?.summer,free=!!c.world.market?.forced,rich=false){
  const w=c.world
  return deal88(w,{...market88(c,summer),from:w.me,to:id,free,winter:!summer,rival:derby88(w.me,id),asked:!!w.request,listed:c.ties[0]<25,rich,clause:!!w.terms?.release})
}
export const records63=['','Rekord transferowy klubu','Rekord transferowy ligi','Rekord transferowy świata']
export function accept(c,index,variable=false){
  const w=c.world,m=w?.market,base=m?.offers[index],o=variable==="loyalty"?loyalty26(c,base):variable?variable22(base):base
  if(c.stage!=='report'||!o||m.signed||c.story!=null)return false
  if(c.age>=40&&w.end)return false
  if(o.loan)w.loan={role31:w.role31,terms:w.terms,signedSR:w.signedSR,until:w.until??c.season+1,id:w.me,salary:c.salary,bonus:c.bonus,tenure:w.tenure,ties:c.ties.slice(0,3)}
  m.signed=o
  const sum=o.loan?0:(o.deal88??price88(c,o.id)).fee,mark=book88Deal(w,o.id,sum)
  ;(c.moves26??=[]).push({from:w.me,to:o.id,season:c.season,summer:m.summer,salary:o.salary,fee:o.fee,...(o.loan?{}:{sum88:sum,top:mark.top,...(mark.top?{was88:mark.was}:{})}),kind:o.loan?'Wypożyczenie':o.variable?'Premie za wyniki':o.terms?.loyalty26?'Lojalność':'Stała pensja',...(m.late49?{late55:true}:{})})
  if(!o.loan)c.moves22=(c.moves22||0)+1
  c.log.unshift('Reakcja kibiców · '+o.reaction)
  c.ties[2]=clamp(c.ties[2]+o.reaction)
  w.request=false
  c.cash+=o.fee
  recordFee(c,o.fee)
  const top=c.moves26.at(-1).top
  if(top)c.log.unshift(records63[top]+' · '+team(o.id)+' · '+money88(sum))
  return true
}
// Guest teams retain their original competition. The first six countries share their places
// by the ranking, the countries of v90 always have the places their clubs had as guests.
export function places22(w){
 const ranking=range(countries.length).sort((a,b)=>w.coeff[b]-w.coeff[a]||a-b)
 const places=countries.map(()=>[0,0,0])
 for(const [i,[,original]] of europe.entries()){
   const slots=original.filter(id=>homeLeague90(id)<first90).length
   const weights=[[5,5,4,3,3,1],[3,3,2,2,2,2],[1,1,1,1,1,0]][i]
   const queue=weights.flatMap((n,j)=>Array(n).fill(ranking[j]))
   for(let j=0;j<slots;j++)places[queue[j]??ranking[j%ranking.length]][i]++
 }
 for(let n=countries.length;n<w.coeff.length;n++)places[n]=(places90(n)||[0,0,0]).slice()
 return places
}
export function europe22(w,top){
 const places=places22(w),taken=new Set()
 const pools=europe.map(([,original],i)=>{
   const ids=original.filter(id=>!isClub90(id,w))
   for(const [n,pool] of top.entries()){
     const winner=w.events.find(e=>e.kind==='cup'&&e.name==='Puchar kraju · '+lands[n])?.winner
     // v91: a country with nothing above the Continental Cup sends its champion there, and the
     // cup winner to the Discoverers Cup: nobody passes the champion.
     const seat=n>=countries.length&&!places[n][0]&&places[n][1]===1?2:1
     const order=i===seat&&winner!=null?[winner,...pool]:pool
     for(let j=0;j<places[n][i];j++){
       const id=order.find(k=>!taken.has(k))
       taken.add(id);ids.push(id)
     }
   }
   return ids
 })
 return holders95(w,pools)
}
function holders95(w,pools){
 // Champions League and Europa League holders enter the top competition.
 // Exchange guest slots so the 108 entries stay unique even across relegation.
 const holders=w.events.filter(t=>t.kind==='world').map(t=>t.winner)
 for(const [club,target] of [[holders[0],0],[holders[1],0],[holders[2],1]]){
   if(club==null||pools.slice(0,target+1).some(ids=>ids.includes(club)))continue
   const source=pools.find(ids=>ids.includes(club)),guest=ids=>ids.findLastIndex(id=>!isClub90(id,w)&&!holders.includes(id))
   // Without a guest the last one in moves over, and a league club goes on to the next cup.
   const put=(id,k)=>{
     const dest=pools[k],free=guest(dest),slot=free<0?dest.findLastIndex(x=>!holders.includes(x)):free,out=dest[slot]
     if(source)source[source.indexOf(club)]=out
     else if(free<0&&k<2)put(out,k+1)
     dest[slot]=id
   }
   put(club,target)
 }
 return pools
}
// ---- Europe with all the countries -------------------------------------------
// Level countries stand in the order of the first ranking.
const level95=[1,2,3,4,5,9,6,10,8,0,13,15,11,7,12,14,16,17]
export const ranking95=w=>europe90.slice().sort((a,b)=>w.coeff[b]-w.coeff[a]||level95.indexOf(a)-level95.indexOf(b))
// Two points for a win and one for a draw, shared among the clubs of a country.
function year95(w){
  const sum=lands.map(()=>0),clubs=lands.map(()=>new Set())
  w.events.filter(t=>t.kind==='world').forEach((t,i)=>{
    for(const id of t.ids){const n=country(id);if(n>=0)clubs[n].add(id)}
    for(const [a,b,x,y] of t.games)for(const [id,g,h] of [[a,x,y],[b,y,x]]){const n=country(id);if(n>=0)sum[n]+=(g>h?2:g===h?1:0)*[1.6,1.2,1][i]}
  })
  w.year95=sum.map((v,n)=>Math.round(100*v/(clubs[n].size||1))/100)
  // The ranking follows the last years: a country moves by one point at most.
  // Stage 3: the ranking is Europe's. A country overseas keeps its number.
  const now=europe90.slice().sort((a,b)=>w.year95[b]-w.year95[a]||level95.indexOf(a)-level95.indexOf(b)),scale=europe90.map(n=>w.coeff[n]).sort((a,b)=>b-a)
  w.coeff=w.coeff.map((v,n)=>{const at=now.indexOf(n);if(at<0)return v;const want=scale[at];return want>v+2?v+1:want<v-2?v-1:v})
}
// Places by the ranking: the Elite League, the Continental Cup, the Discoverers Cup and a club
// in the summer qualifying. The two best countries of the last season get one more at the top.
export function places95(w){
  const list=ranking95(w),places=[]
  // v96: the real list of 2027: two clubs in the second cup down to the tenth country, two qualifiers from the tenth to the twelfth.
  list.forEach((n,k)=>places[n]=real96?[k<4?4:k<5?3:k<6?2:k<9?1:0,k<10?2:k<17?1:0,k<10?1:k<17?2:3,k<4?0:k>8&&k<12?2:1]:[k<4?4:k<5?3:k<6?2:k<9?1:0,k<6?2:k<17?1:0,k<6?1:k<9?2:1,k<4?0:1])
  list.slice(0,9).sort((a,b)=>(w.year95?.[b]??0)-(w.year95?.[a]??0)||list.indexOf(a)-list.indexOf(b)).slice(0,2).forEach(n=>places[n][0]++)
  return places
}
function europe95(w,top){
  const places=places95(w),list=ranking95(w),taken=new Set(),pools=[[],[],[]]
  const table=top.map(ids=>ids.filter(id=>!apart90(id)&&!reserve90(id))),put=(k,id)=>{pools[k].push(id);taken.add(id)}
  const cup=n=>w.events.find(e=>e.kind==='cup'&&e.name==='Puchar kraju · '+lands[n])?.winner
  const from=(ids,n)=>[...new Set(ids)].filter(id=>id!=null&&!taken.has(id)).slice(0,n)
  // The clubs of countries without a league, in the order of this summer.
  const abroad=europe.flatMap(([,ids])=>ids).filter(id=>!isClub90(id,w)).map(id=>[id,w.power[id]+rand(w)*8]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
  for(const n of list)for(const id of from(table[n],places[n][0]))put(0,id)
  const real=real96
  for(const id of from(abroad,real?2:3))put(0,id)
  const seats=[[],[]]
  // v96: a second qualifier of a country is its runner-up, on the path of the leagues.
  for(const n of list)for(let q=0;q<places[n][3];q++){const id=from(table[n],1)[0];seats[list.indexOf(n)>8&&!q?0:1].push(id);taken.add(id)}
  for(const id of from(abroad,99)){
    if(seats[0].length<12&&!seats[0].some(x=>teamData[x][3]===teamData[id][3]))seats[0].push(id)
    else if(seats[1].length<(real?8:6))seats[1].push(id)
    else continue
    taken.add(id)
  }
  // Two matches at each other's ground. The strongest meets the weakest.
  const play=ids=>{
    const sorted=ids.slice().sort((a,b)=>w.power[b]-w.power[a]||a-b),won=[],lost=[]
    for(let i=0;i<sorted.length/2;i++){
      const a=sorted[i],b=sorted[sorted.length-1-i],diff=poisson84(w,a,b,1)+poisson84(w,a,b,-1)-poisson84(w,b,a,1)-poisson84(w,b,a,-1)
      const first=diff>0||!diff&&rand(w)<penalties31(strength(w,a),strength(w,b))
      won.push(first?a:b);lost.push(first?b:a)
    }
    return [won,lost]
  }
  w.quali95=seats.flat()
  const strong=seats[0].slice().sort((a,b)=>w.power[b]-w.power[a]||a-b),[through,out]=play(strong.slice(4))
  out.forEach(id=>put(2,id))
  for(const ids of [strong.slice(0,4).concat(through),seats[1]]){const [won,lost]=play(ids);won.forEach(id=>put(0,id));lost.forEach(id=>put(1,id))}
  for(const n of list)for(const id of from([cup(n),...table[n]],places[n][1]))put(1,id)
  for(const id of from(abroad,real?1:6))put(1,id)
  // The last country of the ranking has its cup winner in the third cup.
  // v96: the winner of the play-off for Europe has one of his country's places; in England the winner of the league cup has it.
  const euro=n=>real?w.events.find(e=>e.bar90?.prize==='euro'&&leagues[e.d][1]===n&&e.winner!=null&&!e.walk96)?.winner??w.events.find(e=>e.kind==='cup'&&e.name==='Puchar ligi · '+lands[n]&&lands[n]==='Anglia')?.winner:null
  for(const n of list)for(const id of from([euro(n),...(places[n][1]?table[n]:[cup(n),...table[n]])],places[n][2]))put(2,id)
  // v95: the winner of the play-off for Europe, unless the table has given him a place already.
  const more=real?[]:w.events.filter(e=>e.bar90?.prize==='euro'&&e.winner!=null&&!taken.has(e.winner))
  for(const e of more)put(2,e.winner)
  for(const id of from(abroad,(real?5:11)-more.length))put(2,id)
  return holders95(w,pools)
}
export function europeStatus27(c,id){
 const w=c.world,summer=!!w.market?.summer
 const events=w.events.filter(t=>t.kind==='world')
 const season=seasonLabel(c.season+Number(summer))
 const index=(summer?w.entries||[]:events.map(t=>t.ids)).findIndex(ids=>ids.includes(id))
 if(index<0)return {index,season,label:summer&&!w.entries?'Losowanie przed nami':'Poza pucharami Europy',stage:summer?'Nowy sezon':'Bieżący sezon'}
 const t=events[index],label=europe[index][0]
 if(summer)return {index,season,label,stage:'Zakwalifikowany',active:true}
 const bye=t.byes?.includes(id)
 const active=!!(bye||t.alive.includes(id))
 const stage=t.winner===id?'Zdobywca trofeum':!active?'Odpadł':t.round<t.phase?'Faza ligowa · '+t.round+'/'+t.phase:bye?'Awans do 1/8 finału':['Baraż','1/8 finału','Ćwierćfinał','Półfinał','Finał'][Math.floor((t.round-t.phase)/2)]||'Finał'
 return {index,season,label,stage,active}
}
export function objective22(c){
 const w=c.world
 const [stat,label,ratio]=c.role==='Obrońca'?['clean','Czyste konta',.6]:c.role==='Pomocnik'?['a','Asysty',.75]:c.role==='Skrzydłowy'?['ga','Gole i asysty',1.15]:['g','Gole',1]
 const progress=lines95(w).reduce((n,{line})=>n+({g:line[0],a:line[1],ga:line[0]+line[1],clean:line[5]||0})[stat],0)
 return {label,progress,target:w.target22??Math.ceil(w.goal*ratio),reward:Math.max(5,Math.round(c.salary*2.5))}
}
// v90: up and down by the rules written in the season itself. Reserve sides stay where they
// are, their place goes to the next club, so every league keeps its size.
function climb90(w,next,own=()=>true){
  const swap=(up,down)=>up.forEach((id,i)=>{
    const from=next.findIndex(ids=>ids.includes(id)),to=next.findIndex(ids=>ids.includes(down[i])),a=next[from].indexOf(id),b=next[to].indexOf(down[i])
    next[from][a]=down[i];next[to][b]=id
  })
  const events=leagueEvents90(w),wide=wide90(w)
  events.forEach((e,d)=>{
    const [,n,level]=leagues[d]
    // Every border once, from its first league below.
    if(!e.rule90||!own(d)||level===1||leagues.findIndex(l=>l[1]===n&&l[2]===level)!==d)return
    // Stage 3: the level above may have two groups as well, and each sends its own clubs down.
    const of=v=>leagues.flatMap((l,i)=>l[1]===n&&l[2]===v&&i<events.length?[i]:[]),lows=of(level),uppers=of(level-1)
    const up=lows.flatMap(i=>able95(w,i,final96(events[i])).slice(0,events[i].rule90.up))
    // Stage 3C2: a club that goes up from the level above cannot come down from it in the same year (the
    // champion of a spring tournament may end the year at the bottom): the next one above it goes instead.
    const tops=of(level-2),away=!tops.length?[]:[...uppers.flatMap(i=>able95(w,i,final96(events[i])).slice(0,events[i].rule90.up)),
      ...w.events.filter(t=>t.bar90&&t.winner!=null&&uppers.includes(t.d)&&(t.bar90.prize==='up'||t.bar90.prize==='tie'&&t.winner!==t.ids[t.bar90.seats.findIndex(([l])=>tops.includes(l))])).map(t=>t.winner)]
    const down=uppers.flatMap(u=>{
      const list=down96(w,u),table=final96(events[u]).slice().reverse()
      return list.map(id=>away.includes(id)?table.find(x=>!away.includes(x)&&!list.includes(x))??id:id)
    })
    for(const t of w.events.filter(t=>t.bar90&&t.winner!=null)){
      const {prize,seats}=t.bar90,above=t.ids[seats.findIndex(([l])=>uppers.includes(l))]
      if(prize==='title')continue
      if(prize==='down'){if(uppers.includes(t.d))down.push(t.ids.find(id=>id!==t.winner))}
      else if(lows.includes(t.d)){
        if(prize==='up')up.push(t.winner)
        else if(t.winner!==above){up.push(t.winner);down.push(above)}
      }
    }
    // Stage 3: as many go up as come down, whatever a year of older rules left: the next of the table fill in.
    const sure=[...new Set(up)],rest=lows.flatMap(i=>able95(w,i,final96(events[i])).map((id,place)=>[place,id])).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).filter(id=>!sure.includes(id))
    while(sure.length<down.length&&rest.length)sure.push(rest.shift())
    swap(sure.slice(0,down.length),down.slice(0,sure.length))
  })
  // A first team that comes down into the league of its second team pushes it one level lower,
  // and the best of those who went down stays.
  if(wide)events.forEach((e,upper)=>{
    if(!e.rule90||!own(upper)||leagues[upper][2]!==2)return
    for(const side of next[upper].filter(id=>next[upper].includes(parent90(id)))){
      const stays=order(e).find(id=>!next[upper].includes(id)&&!reserve90(id)&&leagues[next.findIndex(ids=>ids.includes(id))][2]===3)
        ??next.filter((_,d)=>leagues[d][1]===leagues[upper][1]&&leagues[d][2]===3).flat().filter(id=>!reserve90(id)&&!apart90(id)).reduce((a,b)=>w.power[b]>w.power[a]?b:a)
      swap([stays],[side])
    }
  })
  if(wide)groups90(next,own)
}
// The two groups of a third level follow the map. Every group keeps its size.
export function groups90(next,own=()=>true){
  leagues.forEach(([,n,level,first],d)=>{
    if(level!==3||!own(d)||leagues[d+1]?.[1]!==n||leagues[d+1][2]!==3||axis90(first[0])==null)return
    const all=next[d].concat(next[d+1]),west=new Set(all.slice().sort((a,b)=>axis90(a)-axis90(b)||a-b).slice(0,first.length))
    next[d]=all.filter(id=>west.has(id));next[d+1]=all.filter(id=>!west.has(id))
  })
}
function finish(c){
  // v95: a league from spring to autumn counts with the season it has closed. Who joined one in
  // the winter stands in a table that goes on: a place, but no title and no awards of the league.
  const w=c.world,done=done95(w),now=division(w),was=w.turn95?.season===c.season&&w.turn95.me===w.me
  const d=was?done.findIndex((e,i)=>year90(i)&&e.ids.includes(w.me)):now,t=was?done[d]:w.events[d],half=open95(t),place=final96(t).indexOf(w.me)+1
  w.end=true
  if(wide90(w))year95(w)
  const next=leagueEvents90(w).map((e,i)=>year90(i)?w.divisions[i].slice():final96(e))
  const top=w.coeff.map((_,n)=>order(done[top90(n)]))
  w.entries=wide90(w)?europe95(w,top):europe22(w,top)
  if(wide90(w)){
    const own=w.quali95.indexOf(w.me)
    if(own>=0)c.log.push('Eliminacje do Ligi Elity · '+['Twój klub wszedł do Ligi Elity','Zagracie w Pucharze Kontynentu','Zagracie w Pucharze Odkrywców'][w.entries.findIndex(ids=>ids.includes(w.me))])
    w.super95=w.events.filter(t=>t.kind==='world').slice(0,2).map(t=>t.winner)
    if(supers96.length)w.super96=Object.fromEntries(supers96.filter(s=>!s.year&&w.divisions.length>top90(s.land)).map(s=>[s.land,clubs96(w,s.land,w.events)]))
  }
  // The leagues of nations play every second year, so a season without them changes nothing.
  ladder84(w,tools83)
  for(const e of w.events.filter(e=>e.kind==='playoff'&&!e.bar90)){
    const low=next[e.d],high=next[e.upper]
    for(let i=0;i<e.direct;i++){
      const index=high.length-1-e.offset*e.direct-i
      ;[low[i],high[index]]=[high[index],low[i]]
    }
    if(e.four){
      const index=high.length-1-e.direct
      const promoted=low.indexOf(e.winner)
      ;[low[promoted],high[index]]=[high[index],low[promoted]]
    }else if(e.winner===e.ids[0]){
      const index=high.indexOf(e.ids[1])
      ;[low[e.direct],high[index]]=[high[index],low[e.direct]]
    }
  }
  climb90(w,next,i=>!year90(i))
  w.next=next
  const change=leagues[d][2]-leagues[next.findIndex(ids=>ids.includes(w.me))][2]
  const honors=[]
  if(change)honors.push(change>0?'Awans':'Spadek')
  // Stage 3: a title won in play-offs is on the list already, whichever club the player has now.
  const crowned=w.crowns96||[];delete w.crowns96
  const first=t.rule90?.crown?crowned.length>0:place===1&&!half,all95=[...done,...w.events.slice(w.divisions.length).filter(e=>e.closed95==null&&!e.kept96&&!(e.year96&&e.winner==null))]
  if(first&&!t.rule90?.crown)honors.push('Mistrzostwo · '+t.name)
  honors.push(...crowned)
  // A title won before a move in the winter stays with the player.
  for(const e of w.turn95?.season===c.season&&!was?done.filter((e,i)=>year90(i)&&!e.rule90?.crown&&e.winner===w.turn95.me):[])honors.push('Mistrzostwo · '+e.name)
  const all=leaders(c,combined(w,false)),local=half?[]:leaders(c,t)
  const score=p=>p.points+p.r+p.star*2+p.clean
  // v90: the same for the awards that players of several leagues share.
  const worth90=weights90(w),league90=new Map(w.divisions.flatMap((ids,i)=>ids.map(id=>[id,worth90[i]])))
  const fair=p=>score(p)*(league90.get(p.club)??1),shared=['Młody zawodnik roku',prime80(leagues[d][2])]
  const best=(pool,rate=score)=>pool.sort((a,b)=>rate(b)-rate(a))[0]
  const winners={},crystal=ballon33(c),young=all.filter(p=>p.age<=21)
  for(const [label,pool] of Object.entries({'Młody zawodnik roku':young,'Najlepszy w klubie':local.filter(p=>p.club===w.me),
    'Najlepszy w lidze':local,[prime80(leagues[d][2])]:all.filter(p=>leagues[w.divisions.findIndex(ids=>ids.includes(p.club))][2]===leagues[d][2]),'Kryształowa Piłka':crystal})){
    const p=label==='Kryształowa Piłka'?pool[0]:best(pool,shared.includes(label)?fair:score)
    if(p){winners[label]=p.name;if(!p.id)honors.push(label)}
  }
  const xi=['Bramkarz','Obrońca','Pomocnik','Napastnik'].flatMap((role,i)=>local.filter(p=>p.role===role).slice(0,[1,4,3,3][i]))
  if(xi.some(p=>!p.id))honors.push('Jedenastka sezonu')
  // v52: the vote, with the numbers of the whole season next to every name.
  const whole=p=>{
    const sum=[0,0,0,0]
    for(const e of all95)for(const [key,line] of Object.entries(e.stats))if(+key.split('.')[1]===p.id)sum.forEach((_,i)=>sum[i]+=line[i])
    return {...p,record:sum[0],raw52:sum[1],r:sum[3]/Math.max(1,sum[2])/10}
  }
  const ranked=(pool,rate=score)=>pool.slice().sort((a,b)=>rate(b)-rate(a))
  const table52=(pool,rate)=>votes52(pool.slice(0,30),rate).map((v,i)=>i<3?{...v,...pick52(whole(pool[i])),team:team(pool[i].club)}:v)
  const vote=gala52(c,[['Kryształowa Piłka',table52(crystal,p=>p.score33)],['Najlepszy w lidze',table52(ranked(local),score)],['Młody zawodnik roku',table52(ranked(young,fair),fair)]])
  const world52=ranked(leaders(c,combined(w)))
  const best11=['Bramkarz','Obrońca','Pomocnik','Napastnik'].flatMap((role,i)=>world52.filter(p=>p.role===role).slice(0,[1,4,3,3][i]))
  const mine52=(c.history||[]).filter(g=>g.season===c.season&&g.kind==='league'&&Number.isFinite(g.rating))
  honors.push(...awards52(c,{tier:leagues[d][2],games:mine52.length,average:mine52.reduce((n,g)=>n+g.rating,0)/(mine52.length||1),
    rank:local.slice().sort((a,b)=>b.points-a.points).findIndex(p=>!p.id),xi:best11.some(p=>!p.id)}))
  const history=[...all95,combined(w)].map(e=>{
    const board=leaders(c,e)
    // A friendly or a single tie gives no awards, a long table only when it is complete.
    const small=e.friendly83||e.duel83||e.real83&&e.kind==='qual'&&(!e.phase||e.round<e.phase)
    if(!small&&['world','cup','qual','national'].includes(e.kind)&&board.some(p=>!p.id)){
      const star=best(board.slice())
      if(star&&!star.id)honors.push('Zawodnik turnieju · '+e.name)
    }
    if((e.winner===w.me&&e.kind!=='league'&&e.bar90?.prize!=='title'||e.winner===w.nation)&&board.some(p=>!p.id))honors.push(e.name)
    const top=['g','a','points'].map((key,i)=>{
      board.sort((a,b)=>b[key]-a[key])
      if(e.kind!=='playoff'&&!small&&board[0]?.[key]&&board.some(p=>!p.id&&p[key]===board[0][key])&&(e.name||leagues[d][2]===1))
        honors.push(!e.name&&i===0?'Kryształowy But':['Król strzelców','Najlepszy asystent','Lider kanadyjskiej'][i]+' · '+(e.name||'Świat'))
      return board[0]?.[key]?[board[0].id,board[0][key]]:null
    })
    // Stage 3: where play-offs give the title, the champion is the last one crowned (two a season in some lands).
    return [e.name||'Świat',e.rule90?.crown?(e.crown96||[]).findLast(id=>id!=null)??e.winner??null:e.winner,...top]
  })
  for(const e of all95.filter(e=>!open95(e)))for(const [key,line] of Object.entries(e.stats)){
    const totals=w.records[key]??=[0,0,0,0,0,0,0]
    line.forEach((v,i)=>totals[i]+=v)
    if(e.kind==='league')totals[6]=Math.max(totals[6],line[0])
  }
  // v83: the champions of the other continents belong to the history as well.
  w.history.push({season:c.season,history:[...history,...others83(c,tools83).map(([name,id])=>[name,id,null,null,null])]})
  close83(c,tools83)
  const goal=objective22(c)
  const met=goal.progress>=goal.target
  if(met)c.targets22=(c.targets22||0)+1
  const podium=places50(local.slice()),extra50=prize50(podium,c.salary)
  const bonus=(met?goal.reward:0)+extra50+honors.filter(paid52).length*Math.max(3,c.salary)+(first?6*c.salary:0)
  const minutes=(c.history||[]).filter(g=>g.kind==='league'&&g.season===c.season).reduce((sum,g)=>sum+(g.minutes??90),0)
  const played=(c.history||[]).filter(g=>g.season===c.season&&g.kind==='league'&&Number.isFinite(g.rating))
  const talent=review35(c,played.length,played.reduce((n,g)=>n+g.rating,0)/(played.length||1),honors.some(paid52))
  w.close22={...goal,met,bonus,podium50:podium,prize50:extra50,minutes,talent35:talent}
  c.cash=Math.round((c.cash+bonus)*100)/100
  const year=yearEnd35(c)
  if(year.income||year.bill){
    const y=account(c)
    y.other=Math.round(((y.other||0)+year.income)*100)/100
    y.expenses=Math.round((y.expenses+year.paid)*100)/100
    // The caller books the whole change of the wallet as awards, so take these out.
    y.awards=Math.round((y.awards-year.income+year.paid)*100)/100
    w.close22.year35=year
  }
  // A title won in play-offs was counted on the day of its final.
  if(first&&!t.rule90?.crown)w.medals++
  if(change>0&&place!==1&&!was)push52(c,{kind:'up',name:'Awans',season:c.season,team:team(w.me),place})
  c.log.push('Premie sezonowe łącznie · '+bonus*100+' zł')
  c.archive??=[]
  c.archive.push({tier:leagues[d][2],season:c.season,club:c.club,team:team(w.me),place,...(half?{half95:true}:{}),...(t.year95?{year95:t.year95}:{}),honors,winners,...(vote.place<=30?{vote52:vote.place}:{}),objective:w.close22,xi:xi.map(p=>p.name),goals:lines95(w).reduce((s,{line})=>s+line[0],0),assists:lines95(w).reduce((s,{line})=>s+line[1],0)})
  trim40(c,tools40)
  // Rare, and never at the top: the player's own club goes under.
  if(leagues[d][2]>1&&!year90(now)&&!w.loan&&!c.folded40&&c.season>=4&&c.age<38&&c.home35?.id!==w.me&&rand(w)<.03){
    c.folded40=c.season;w.fold40=w.me
    c.log.unshift('Upadłość klubu · '+team(w.me))
  }
  market(c,true)
}
const paid52=h=>h!=='Spadek'&&!minor52.includes(h)
const pick52=p=>({g:p.record,a:p.raw52,r:Math.round(p.r*10)/10})
// The last match of a cup, lifted or lost. A player who missed it was in the stand.
function final52(c,t,me,r){
  if(['playoff','qual','league'].includes(t.kind)||t.pairs.length!==1||!t.pairs[0].includes(me)||!(r||t.stats[me+'.0']))return
  const [a,b,x,y,pens]=t.games.at(-1)
  push52(c,{kind:t.winner===me?'cup':'lost',name:t.name,season:c.season,teams:[team(a),team(b)],ids:[a,b],mine:a===me?0:1,score:[x,y],...(pens!=null?{pens:r?.pens47?turn50(r.pens47.tally,a!==me):true}:{}),
    ...(r?{goals:r.goals,assists:r.assists,rating:r.rating,captain:!!r.captain52}:{absent:true})})
}
// Stage 3: the winner of the play-offs for the title is the champion of that tournament.
// The labels of the tournaments of a league, when it has two a year.
export const labels96=d=>bars90.filter(b=>b.d===d&&b.prize==='title'&&b.half!=null).sort((a,b)=>a.half-b.half).map(b=>b.name.split(' · ')[0])
function crown96(c,t,r){
  const w=c.world,e=w.events[t.d],half=t.bar90.half??0,me=w.me
  ;(e.crown96??=[])[half]=t.winner
  for(let i=0;i<e.crown96.length;i++)e.crown96[i]??=null
  if(!e.rule90?.halves)e.winner=t.winner
  if(t.quiet96||t.winner!==me)return
  const view=half96(e,half),line=e.stats[me+'.0']||[0,0,0],[a,b,x,y,pens]=t.games.at(-1),label=t.bar90.half!=null?t.name.split(' · ')[0]:null
  ;(w.crowns96??=[]).push('Mistrzostwo · '+e.name)
  push52(c,{kind:'cup',name:'Mistrzostwo · '+(label?label+' · ':'')+e.name,season:c.season,teams:[team(a),team(b)],ids:[a,b],mine:a===me?0:1,score:[x,y],...(pens!=null?{pens:r?.pens47?turn50(r.pens47.tally,a!==me):true}:{}),
    ...(label?{label96:label}:{}),league96:1,place96:order(view).indexOf(me)+1,...(r?{goals:r.goals,assists:r.assists,rating:r.rating,captain:!!r.captain52}:{absent:true})})
  w.medals++
  if(r){const prize=Math.max(10,c.salary*6);c.cash+=prize;c.log.push('Trofeum zdobyte: '+t.name+' · +'+Math.round(prize*100)+' zł')}
}
function person40(c,base){
  const [given,family]=localNames[country(base)]||[first,last]
  return given[Math.floor(rand(c.world)*given.length)]+' '+family[Math.floor(rand(c.world)*family.length)]
}
// What the module of world stories needs from this one.
export const tools40={rand,athlete,country,team,first96:player90,far96:(c,club)=>{const d=c.world.divisions.findIndex(ids=>ids.includes(club));return d<0||leagues[d][2]>1},tier:w=>leagues[division(w)]?.[2],person:person40,table:final96,first:t=>t.rule90?.crown?crowns96(t).at(-1)??order(t)[0]:order(t)[0],nations:nationalIds}
export function simulateAbsence(c){
  const f=upcoming(c),t=f.t,first=t.games.length
  complete(c)
  const [a,b,x,y]=t.games.slice(first).find(([i,j])=>i===f.me||j===f.me)
  return a===f.me?[x,y]:[y,x]
}
export function complete(c,r){
  const w=c.world,f=upcoming(c)
  resolve(c,r)
  sync(c)
  // Complete the same matchday everywhere before a transfer can change the active league.
  if(f.t.kind==='league'){
    while(w.calendar[0]?.[0]===f.date){
      const other=w.events[w.calendar[0][1]]
      other.pairs=schedule(c,other)
      resolve(c)
    }
    if(f.date===230){turn95(c);market(c,false);if(w.market)return}
  }
  seek(c)
}
export function advance(c){
  const w=c.world
  if(w.end&&c.age>=40)return false
  if(w.market?.forced&&!w.market.signed)return false
  const o=w.market?.signed||(w.end&&w.loan)
  if(o){
    w.until=o.until??c.season+o.years+(w.end?1:0)
    delete w.renew88
    w.streak=0
    w.me=o.id;w.tenure=o.tenure||0;c.salary=o.salary;c.bonus=o.bonus
    const role=o.role==null||o.ties?null:roles31[o.role]
    c.ties.splice(0,3,...(o.ties||[role?.trust??(o.bench?35:55),50,35]))
    w.role31=o.ties?o.role31:role&&o.role>1&&!o.loan?{need:role.need,entry:role.entry,level:o.role}:undefined
    w.terms=o.terms||{}
    w.signedSR=o.signedSR??starRating(c)
    delete w.talk;delete w.notice;delete w.retry
    c.log.unshift('Nowy klub · '+team(o.id))
    // v63: a club that got a proper goodbye remembers it.
    const kept63=!o.ties&&c.byes63?.findLast(b=>b.id===o.id)
    if(kept63)c.ties[2]=clamp(c.ties[2]+(kept63.kind==='letter'?20:10))
    if(o.id===c.home35?.id&&!o.ties){
      c.ties[2]=90;c.home35.back=true
      c.log.unshift('Wracasz do klubu z dzieciństwa. Trybuny czekały na to latami.')
    }
  }
  const winter=w.market&&!w.market.summer,late=w.market?.late49
  w.market=null
  if(w.end){
    // A player who stays on a contract his club has renewed gets a new wage every summer.
    if(!o&&(w.renew88||(w.until??0)<=c.season+1)){if(!w.renew88)w.until=c.season+2;renew35(c)}
    delete w.loan
    w.divisions=w.next
    const saga=sagas40(c,tools40)
    // A club that goes under may come from another part of the country.
    if(wide90(w))groups90(w.divisions)
    if(!o)verdict40(c,tools40,false)
    if(w.call40&&w.call40.season<=c.season)delete w.call40
    for(const [d,ids] of w.divisions.entries())for(const id of ids)w.power[id]=homePower35(c,id,season31(id,w.power[id],leagues[d][1],leagues[d][2],rand(w),push40(w,id)))
    for(let id=0;id<teams.length;id++)if(!isClub90(id,w))w.power[id]=nation31(id,w.power[id],rand(w),push40(w,id))
    guests83.forEach((g,i)=>{const id=teams.length+i;w.power[id]=nation31(id,w.power[id]??g.power,rand(w),push40(w,id),g.power)})
    const gone=new Map()
    w.rosters.forEach((roster,club)=>{if(roster&&(club<teams.length||club>=firstClub90))roster.forEach((id,j)=>{
      const p=athlete(c,id)
      if(p.age!==36)return
      if(isClub90(club,w))gone.set(id,{name:p.name,club})
      roster[j]+=id>=player90?generation90:generation
    })})
    legends40(c,gone)
    const mine88=o&&!o.loan&&c.moves26?.at(-1)
    window40(c,tools40,mine88?.summer&&mine88.to===w.me&&mine88.season===c.season?mine88:null)
    saga.show=1
    c.age++;c.season++
    if(c.age>30){
      const care=Number(!!c.shop?.staff?.physio)+Number((c.well22?.healthy||0)>=25)
      c.ability=c.ability.map((v,i)=>Math.max(1,v-years54(c.age,i,care)))
    }
    if(c.well22)c.well22.healthy=0
    season(c)
  }else if(winter){
    if(!o&&!late)verdict40(c,tools40,true)
    sync(c);seek(c)
  }
  coach40(c,tools40)
  return true
}
