// v35: how a player gets better, how long it lasts and when it ends.
// Every number of the model is in this file.
import {hash31} from './transfers31.mjs'
import {fall54} from './risk54.mjs'
import {gain74} from './goods68.mjs'
import {gain95} from './legacy95.mjs'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const round=x=>Math.round(x*100)/100
// The higher the level, the less a session gives. Above 88 only matches help.
const pace=[[35,.66],[50,.52],[65,.42],[78,.34],[88,.24],[999,.08]]
// Up to 21 a player learns fastest, 26 to 30 is the peak. After that training
// mostly slows the clock down.
const years=[[21,1.1],[25,1],[29,.8],[32,.45],[35,.28],[99,.15]]
const byLevel=v=>pace.find(([limit])=>v<limit)[1]
const byAge=age=>years.find(([limit])=>age<=limit)[1]
// Good seasons raise the ceiling: average rating in the league → points.
export const seasons35=[[7.6,3],[7.1,2],[6.6,1]]
// What scouts see at the start. Same name and number, same talent.
function talent35(c){
  return 74+Math.floor(hash31(c.origin||0,c.number||0,c.skin||0,...String(c.name||'').split('').map(s=>s.charCodeAt(0)))*7)
}
export function potential35(c){
  if(c.scout35)return c.scout35
  // Careers from before v35 get the ceiling they would have earned by now.
  return clamp(Math.max(talent35(c)+Math.round(2.5*(c.archive?.length||0)),...c.ability),1,100)
}
// From 31 on the ceiling itself comes down, speed and strength first.
export const peak54=(c,n)=>Math.max(1,Math.round(potential35(c)-fall54(c.age,n)))
export function value35(c,n){return c.ability[n]+(c.grow35?.[n]||0)}
// Adds a part of a point. Skills stay whole, the rest waits in grow35.
function add35(c,n,x){
  const rest=c.grow35??=[0,0,0,0,0]
  const cap=x>0?Math.max(c.ability[n],peak54(c,n)):100
  const total=clamp(c.ability[n]+rest[n]+x,1,Math.max(cap,c.ability[n]+(x>0?0:rest[n])))
  const whole=Math.floor(total+1e-6),change=whole-c.ability[n]
  c.ability[n]=whole
  rest[n]=Math.max(0,round(total-whole))
  return change
}
// v49: an event outside training that moves a skill. Returns the real change.
export function lift35(c,n,x){
  const before=value35(c,n)
  add35(c,n,x)
  return round(value35(c,n)-before)
}
export function full35(c,n){return value35(c,n)>=peak54(c,n)}
// v54: a poor session still teaches a little, a perfect one more than its parts.
export const drill54=[.25,1,2,3.2]
// v62: `part` is less than one for the second session of a round.
export const second62=.5
// v63: how hard the drills of a skill are, from 0 to 3.
export const step63=skill=>[45,60,75].filter(n=>skill>=n).length
// v63: morale outside training and matches: nothing between 40 and 70, up to 1 at
// 100 and down to −1 at 0. Training moves by a tenth of it.
export const spirit63=({morale:m=50})=>m>70?(m-70)/30:m<40?(m-40)/40:0
export const mood63=c=>1+.1*spirit63(c)
export function train35(c,n,score,part=1){
  const before=value35(c,n)
  const coach=!!c.shop?.staff?.coach&&score>=2
  const bonus=1+(coach?.25+.1*(c.shop.rank48?.coach||0):0)+(c.shop?.life?.pitch35?.1:0)+(c.b96?.coach?.1:0)+(gain74(c.shop?.life,'drill')+gain95(c.shop?.life,'drill'))/100
  add35(c,n,(drill54[clamp(Math.round(score),0,3)])*byLevel(c.ability[n])*byAge(c.age)*bonus*part*mood63(c))
  const after=value35(c,n)
  return {before:round(before),after:round(after),points:round(after-before),coach}
}
// A good match teaches what the player used in it. Returns the skills that went up.
export function experience35(c,r){
  const used=[r.wonDuels>0,r.shots>0,r.goals>0,r.completedPasses>0,(r.actions||[]).some(a=>a.goal&&a.restart==='free')]
  const list=used.map((v,n)=>v?n:-1).filter(n=>n>=0&&!full35(c,n))
  const gain=clamp((r.rating-6)*.13,0,.45)*byAge(c.age)*(c.shop?.life?.video35?1.2:1)
  if(!list.length||!gain)return []
  return list.filter(n=>add35(c,n,gain/list.length)>0)
}
// Skills left alone fade, never below 80% of the best level. Under 21 they hold.
export function fade35(c){
  c.peaks=c.ability.map((v,i)=>Math.max(v,c.peaks?.[i]||0))
  if(c.age<21)return []
  const wait=c.shop?.life?.gym35?18:12
  return c.ability.map((v,n)=>{
    const idle=c.played-(c.lastTraining?.[n]??0)
    if(idle<wait||(idle-wait)%5)return 0
    const loss=c.age<30?.5:(n<2?1+Math.floor((c.age-28)/3)*.5:.75)*(1+gain95(c.shop?.life,'young')/100)
    return -add35(c,n,-Math.min(loss,Math.max(0,value35(c,n)-c.peaks[n]*.8)))
  })
}
// Once a season: does the ceiling move? Called before the summer window.
export function review35(c,games,average,trophies){
  const from=potential35(c)
  const form=games>=18&&c.age<=30?seasons35.find(([min])=>average>=min)?.[1]||0:0
  c.scout35=Math.min(100,from+form+(trophies&&c.age<=30?1:0))
  return {from,to:c.scout35}
}
