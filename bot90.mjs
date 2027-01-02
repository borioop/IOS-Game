// Dev tool of v90, never on a page: a career played without pictures and a look at every rule
// of the leagues on the way. The modules come from any copy of the game, so an old package
// and the new one can play the same career.
//   const g=await load(dir); const {c}=play(g,{seed,origin,seasons,style},checker(g,fail))
// Math.random is replaced, so the same seed always gives the same career.
// style: 'climb' takes the best offer, 'stay' only when forced, 'roam' a random one (also loans).
import {pathToFileURL} from 'node:url'
import {join,resolve} from 'node:path'
import {existsSync} from 'node:fs'
let dice=1
Math.random=()=>((dice=(Math.imul(dice,1664525)+1013904223)>>>0)/4294967296)
export async function load(dir){
  const at=resolve(dir),get=f=>import(pathToFileURL(join(at,f)).href)
  const names=['career','world','season26','transfers31','shop','health','stories','growth35','dare43','stakes38','contracts','last63',...(existsSync(join(at,'lands90.mjs'))?['lands90']:[])]
  const mods=await Promise.all(names.map(n=>get(n+'.mjs')))
  return {dir:at,...Object.assign({},...mods),hub:Object.fromEntries(names.map((n,i)=>[n,mods[i]]))}
}
const roles=['Napastnik','Skrzydłowy','Pomocnik','Obrońca']
export function begin(g,{seed=1,origin=0,nationality=origin,role=roles[seed%4],trial=[0,4,9,15][seed%4],pick}={}){
  dice=seed*7919+13
  const c=Object.assign(g.rookie('Bot '+seed,role,2+seed%30),{stage:'offer',trial,nationality,origin,report:{seed:1000+seed*37}})
  const open=g.offers(c)
  g.sign(c,open[(pick??seed)%open.length]);c.event=false
  return c
}
// One step: a match (or an absence), the market, the next day. `at` is told about every moment.
export function step(g,c,o,at=()=>{}){
  const {rand,skill,style}=o,w=c.world,say=(name,x)=>at(name,c,x)
  if(g.absent(c))g.skip(c)
  else{
    if(c.energy>=58)g.activity(c,c.ability.indexOf(Math.min(...c.ability)),1+skill)
    if(c.energy<48)g.shopAction(c,'buyDrink0')
    for(let i=0;i<4;i++)if(!c.shop?.deals[i])g.shopAction(c,'buyDeal'+i)
    for(const key of ['agent','physio','coach'])if(!c.shop?.staff[key])g.shopAction(c,'buyHire'+key)
    if(!c.shop?.wear)g.shopAction(c,'buyBoot3')
    c.seed=1+Math.floor(rand()*1e9)
    say('match')
    const f=g.upcoming(c),cfg=g.setup(c),chance=.15+.12*skill+.002*(g.overall(c)-w.power[f.opponent]),actions=[]
    let goals=0,assists=0,success=0,yellows=0,used=0,red=false,injury
    for(let i=0;i<cfg.limit;i++){
      used+=3.1
      const ok=rand()<chance,h=g.hash31(c.seed,i*7+3),kind=['pass','pass','shot','shot','shot','header','dribble','tackle'][Math.floor(h*8)],was=goals
      if(ok){success++;if(rand()<.3)goals++;else if(rand()<.2)assists++}
      const goal=goals>was,shot=goal&&!['shot','header'].includes(kind)?'shot':kind
      actions.push({kind:shot,ok,goal,minute:Math.max(cfg.entry||1,Math.round((i+1)*90/(cfg.limit+1))),...(['shot','header'].includes(shot)?{distance:shot==='header'?7:Math.round(9+g.hash31(c.seed,i*7+5)*19)}:{})})
      const e=g.incident(c.seed,i,!ok&&rand()<.16,'medium',Math.min(1,cfg.fatigue+used/100),cfg.physio,yellows,cfg.hurt49)
      if(e.yellow)yellows++
      if(e.red||e.injury){red=e.red;injury=e.injury;break}
    }
    const mine=goals+assists+Number(rand()<.55),theirs=Math.floor(rand()*3)
    g.settle(c,{seed:c.seed,score:[mine,theirs],goals,assists,success,rating:Math.min(10,5+success*.4+goals*.5+assists*.3),completedPasses:success,passes:success+1,shots:goals+1,
      energyUsed:Math.round(used),red,injury,yellows,actions,minutes:90,timeline:[]})
    if(c.story!=null&&!g.chooseStory(c,0))g.chooseStory(c,1)
  }
  if(w.market){
    say('market')
    const pool=w.next||w.divisions,level=x=>g.leagues[pool.findIndex(ids=>ids.includes(x.id))]?.[2]??9
    const tier=g.leagues[g.division(w)][2],list=w.market.offers
    let take=-1
    if(style==='climb'){
      const best=list.map((x,i)=>[i,level(x),w.power[x.id]]).sort((a,b)=>a[1]-b[1]||b[2]-a[2])[0]
      if(best&&(best[1]<tier||w.market.forced||best[2]>w.power[w.me]+3))take=best[0]
    }else if(style==='roam'){if(list.length&&(w.market.forced||rand()<.7))take=Math.floor(rand()*list.length)}
    else if(w.market.forced)take=0
    // Another country first, when the test wants one.
    if(o.want){const i=list.findIndex(x=>o.want(x.id));if(i>=0)take=i}
    if(take>=0)g.accept(c,take)
  }
  if(w.end){say('end');if(c.age>=40)return false}
  const was=c.season
  g.resume(c)
  if(c.stage==='report'&&w.market?.forced&&!w.market.signed){g.accept(c,0);g.resume(c)}
  if(c.season!==was)say('season')
  if(g.offers43(c).length)g.takeDare43(c,(o.seed+c.season)%g.offers43(c).length)
  if(style==='roam'&&rand()<.02)g.requestMove(c)
  if(!Number.isFinite(c.cash)||c.cash<0)throw Error('wallet '+c.cash)
  return true
}
export function options({seed=1,skill=seed%3,style=['climb','roam','stay'][(seed>>2)%3],...o}={}){
  let s=119+skill*7+seed*1009
  return {...o,seed,skill,style,rand:()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
}
export function play(g,o={},at){
  const c=o.career||begin(g,o),run=options(o),last=c.season+(o.seasons||12)
  for(let i=0;c.season<last;i++){
    if(i>4000)throw Error('the calendar does not move')
    if(!step(g,c,run,at))break
  }
  return {c}
}
// Checks every rule of the leagues, cups, play-offs, Europe and the calendar while the bot plays.
// Only for a copy with the countries of v90. fail(text) hears about everything that is wrong.
export function checker(g,fail,o={}){
  const {leagues,rules90,reserve90,apart90,rounds90,places90,slice90,seats90,wide90,world90}=g.hub.lands90,{team,standings,places95}=g
  const days=new Map();let turned=false,season=0,full=false,before=null,start=null,seasons=0,kept=null,sizes=[],opened=0
  const open=c=>{days.clear();season=c.season;for(const [d,i] of c.world.calendar)(days.get(i)||days.set(i,[]).get(i)).push(d)}
  const see=(name,c)=>{
    const w=c.world,say=text=>fail('season '+c.season+' '+text)
    // Audit: a save of an older form ends its running year by the old rule and begins the new form at the turn
    // of the year, with other days in the spring. The days that are still ahead are read again then.
    if(season===c.season&&w.calendar[0]?.[0]>230&&turned!==w.calendar[0][0]){
      const now=turned=w.calendar[0][0],next=new Map()
      for(const [d,i] of w.calendar)if(d>now)(next.get(i)||next.set(i,[]).get(i)).push(d)
      for(const [i,list] of days)days.set(i,list.filter(d=>d<=now).concat(next.get(i)||[]))
      for(const [i,list] of next)if(!days.has(i))days.set(i,list)
    }
    if(season!==c.season&&name!=='end'){turned=false
      const first=!season;open(c)
      // Once a new season has begun every league is there.
      if(!first){full=true;if(w.divisions.length!==leagues.length||w.version!==world90)say('leagues '+w.divisions.length+' version '+w.version)}
      else full=w.divisions.length===leagues.length
      const n=w.divisions.length
      // A career met in the middle of a season may be past the day when two groups became three.
      w.divisions.forEach((ids,d)=>{if(ids.length!==leagues[d][3].length&&!(first&&rules90[d].split?.merge)||new Set(ids).size!==ids.length)say('size '+leagues[d][0])
        if(ids.some(id=>g.teamData[id][3]!==(g.lands90||g.hub.lands90.lands)[leagues[d][1]]))say('a foreign club in '+leagues[d][0])})
      const all=w.divisions.flat();if(new Set(all).size!==all.length)say('a club twice')
      w.divisions.forEach((ids,d)=>{if(leagues[d][2]===1&&ids.some(reserve90))say('reserve on top')})
      if(!first&&before&&before.length===n)leagues.forEach(([,land,level],d)=>{
        // Exactly as many clubs move as the rules say, over every border of a country.
        const lows=leagues.flatMap((l,i)=>l[1]===land&&l[2]===level?[i]:[])
        if(d<21||level===1||lows[0]!==d)return
        // A bankrupt club changes places with one from the level below, on top of the rule, even one that has just gone down.
        if(Object.entries(w.saga40?.clubs||{}).some(([id,x])=>x.kind==='upadlosc'&&x.since===c.season&&g.teamData[id][3]===g.teamData[w.divisions[d][0]][3]))return
        const ups=leagues.flatMap((l,i)=>l[1]===land&&l[2]===level-1?[i]:[]),up=ups[0],low=lows.flatMap(i=>w.divisions[i]),high=ups.flatMap(i=>w.divisions[i])
        // v95: from spring to autumn the clubs move in the winter.
        const old=rules90[d].year?start:before
        if(old?.length!==n)return
        const moved=lows.flatMap(i=>old[i]).filter(id=>high.includes(id)).length,down=ups.flatMap(i=>old[i]).filter(id=>low.includes(id)).length
        const sure=lows.reduce((n,i)=>n+rules90[i].up,0),bars=g.hub.lands90.bars90.filter(b=>lows.includes(b.d)&&!['down','euro','title'].includes(b.prize)||ups.includes(b.d)&&b.prize==='down').length
        // A second team that won its way up stays below when its first team comes down into that very league:
        // one of those who went down stays instead (seen first in phase C2, Belgium, with a new course of chance).
        const was=ups.flatMap(i=>old[i]),back=lows.flatMap(i=>old[i]).filter(id=>reserve90(id)&&low.includes(id)&&high.includes(g.hub.lands90.parent90(id))&&!was.includes(g.hub.lands90.parent90(id))).length
        if(moved!==down||moved<sure-back||moved>sure+bars)say('moves '+leagues[d][0]+' '+moved+' '+down)
      })
      if(w.coeff.some(x=>!Number.isFinite(x))||w.coeff.length!==({21:6,27:8,64:18}[n]||g.hub.lands90.lands.length))say('coeff '+w.coeff)
      for(const [d,ids] of w.divisions.entries())for(const id of ids)if(!(w.power[id]>0)||w.rosters[id]?.length!==11&&w.rosters[id]?.length!==(w.rosters[0]||[]).length)say('power or roster '+team(id)+' '+w.power[id]+' '+w.rosters[id]?.length)
      const own=w.divisions.flatMap(ids=>ids.flatMap(id=>w.rosters[id]));if(new Set(own).size!==own.length)say('a player in two clubs')
      seasons++;start=w.divisions.map(x=>x.slice())
    }
    if(name==='match'){
      // The list of the next matches begins with the match that is played now.
      const f=g.upcoming(c),a=g.ahead63(c)[0]
      if(f?.opponent!=null&&f.t.kind!=='qual'&&f.t.kind!=='national'&&(!a||a.name!==f.t.name||a.opponent!=null&&a.opponent!==f.opponent))say('ahead '+f.t.name+' '+team(f.opponent)+' / '+a?.name+' '+(a?.opponent==null?'-':team(a.opponent)))
    }
    if(name!=='end')return
    before=w.divisions.map(x=>x.slice())
    const day=new Map(),put=(id,d,t)=>{if(d==null)return;const k=id+'@'+d;if(day.has(k))say('two matches '+team(id)+' day '+d+' '+t.name+' / '+day.get(k));day.set(k,t.name)}
    w.events.forEach((e,i)=>{
      // v95: a league from spring to autumn has the end of one season in the autumn and the
      // beginning of the next one in the spring. A cup may have a round over two legs.
      const run=!!e.year95&&e.closed95==null,half=e.year95&&(e.rule90?.weeks?.autumn??rules90[e.closed95??i].weeks.autumn),legs=e.legs95||e.play90?.map(()=>1)
      const every=days.get(e.closed95??i)||[],known=(e.year95?[...Array(Math.max(0,rounds90(e)-every.length)).fill(null),...every]:every).slice(run?half:0,e.closed95!=null?half:undefined).filter(d=>!run||d==null||d>230),all=e.kind==='league'&&!run?rounds90(e):e.play90?legs.reduce((a,b)=>a+b):known.length,dates=[...Array(Math.max(0,all-known.length)).fill(null),...known]
      if(run&&e.round!==known.length)say('spring '+e.name+' '+e.round+' '+known.length)
      if(e.kind==='league'){
        const weeks=run?e.round:rounds90(e),split=e.rule90?.split,rounds=Array.from({length:weeks},(_,k)=>slice90(e,k))
        if(rounds.flat().length!==e.games.length)say('rounds '+e.name+' '+e.games.length)
        if(!e.year95&&known.length===weeks&&known.filter(d=>d<=230).length!==(e.rule90?.weeks?.autumn??Math.ceil(weeks/2)))say('autumn '+e.name)
        const home={},all={},meet={}
        rounds.forEach((list,k)=>{
          if(new Set(list.flatMap(x=>x.slice(0,2))).size!==2*list.length)say('a club twice in a round '+e.name)
          for(const [a,b] of list){put(a,dates[k],e);put(b,dates[k],e);home[a]=(home[a]||0)+1;for(const id of [a,b])all[id]=(all[id]||0)+1;const m=meet[[a,b].sort((x,y)=>x-y).join('-')]??={n:0,h:{}};m.n++;m.h[a]=(m.h[a]||0)+1}
        })
        if(run)return
        if(rounds.at(-1).length!==rounds[0].length&&!split?.merge&&!split?.groups)say('last day '+e.name)
        const off=Object.keys(all).map(id=>Math.abs((home[id]||0)-all[id]/2));if(Math.max(...off)>(split||e.rule90?.divs||e.rule90?.derby?1:.5))say('home '+e.name+' '+off.join(' '))
        const times=weeks/(e.ids.length-1+e.ids.length%2)
        // Stage 3: a league that does not play everybody twice (once, or once and a few more) has every pair as often as the rounds allow.
        const even=Number.isInteger(times)&&times%2===0
        // Audit A1, A2: everybody once a cycle, the rivals of the round of derbies twice, once at each ground.
        const derby=e.rule90?.derby,cycles=derby?weeks/e.ids.length:0
        if(derby){
          const list=Object.values(meet),twice=list.filter(m=>m.n===2*cycles)
          if(list.length!==e.ids.length*(e.ids.length-1)/2||twice.length!==e.ids.length/2||list.some(m=>m.n!==cycles&&m.n!==2*cycles)||new Set(Object.keys(meet).filter(k=>meet[k].n===2*cycles).flatMap(k=>k.split('-'))).size!==e.ids.length)say('derbies '+e.name)
          if(twice.some(m=>Object.values(m.h).some(x=>x!==cycles))||list.some(m=>Object.values(m.h).some(x=>x>Math.ceil(m.n/2))))say('derby hosts '+e.name)
        }
        if(!derby&&!split&&!e.zones96)for(const [k,m] of Object.entries(meet))if(even?m.n!==times||Object.values(m.h).some(x=>x!==times/2):m.n<Math.floor(times)||m.n>Math.ceil(times)||Object.values(m.h).some(x=>x>Math.ceil(Math.ceil(times)/2)))say('meetings '+e.name+' '+k)
        if(!derby&&!split&&!e.zones96&&!even&&Object.keys(meet).length!==e.ids.length*(e.ids.length-1)/2)say('a pair never met '+e.name)
        if(split&&!split.merge){
          const [first,...low]=e.parts90,table=standings(e),part=id=>e.parts90.findIndex(ids=>ids.includes(Number(id)))
          // Stage 3: groups of the best stand side by side at the top, and their rows alternate.
          const high=split.groups?e.parts90.slice(0,split.groups.length).flat():first
          if(high.some(id=>table.indexOf(id)>=high.length))say('the lower part overtook '+e.name)
          // Zones of seven and a part of seven rest one club a round.
          const zone=!e.rule90.mix&&e.zones96?.[0].length,early=zone?2*(zone-1):split.after,later=id=>{const at=part(id),n=split.parts[at][1]??weeks-split.after,m=e.parts90[at].length;return m%2?n*(m-1)/m:n}
          const want=Object.entries(all).filter(([id,n])=>n!==early+later(id));if(want.length)say('matches '+e.name)
          o.split?.(e,off.filter(x=>x>=1).length,Object.values(meet).filter(m=>m.n===4&&Object.values(m.h).includes(3)).length)
        }
        if(split?.merge&&e.parts90?.length===2&&(e.ids.length!==14||e.parts90[0].some(id=>standings(e).indexOf(id)>7)))say('joint group '+e.name)
      }
      if(e.play90&&!e.thin96){
        // Stage 3: a cup of the calendar year has its own days. The one that ended this season had its autumn in
        // it, the one that runs its spring. Groups come before the ladder.
        let k=0;const seen=new Set(),open=!!e.year96&&e.winner==null,pre=e.pre96||[],pool=e.pool96||e.summer96||e.state96?e.phase-pre.length:0
        const when=r=>!e.year96?dates[r]:open||e.days96[r]<=230?e.days96[r]:null
        const one=(r,n)=>{for(let j=0;j<n/2;j++){const x=e.games[k++];if(!x)return open||say('cup short '+e.name);for(const id of x.slice(0,2)){put(id,when(r),e);if(seen.has(id+'/'+r))say('twice in a round '+e.name);seen.add(id+'/'+r)}}}
        // v96: the rounds before the groups, then the groups of the clubs that came through.
        const early=pre.reduce((a,n)=>a+n/2,0)
        pre.forEach((n,r)=>one(r,n))
        if(pre.length&&e.round>=pre.length&&(e.ids.length%e.size||e.ids.some(id=>!e.all96.includes(id))))say('pots '+e.name)
        for(let r=0;r<pool;r++)if(!pre.length||e.round>=pre.length)one(pre.length+r,e.ids.length)
        if(pool&&e.round>=pre.length+pool){
          if(e.games96!==early+pool*e.ids.length/2)say('groups '+e.name)
          // Stage 3C2: the rows of the clubs of the groups. Thirds of the main cup that come in later have rows of their own.
          const rows=e.ids.map(id=>e.table[id]||[]).map(l=>(l[4]||0)+(l[5]||0)+(l[6]||0));if(rows.some(n=>n!==pool))say('group matches '+e.name)
        }
        e.play90.flatMap((n,step)=>Array(legs[step]).fill(n)).forEach((n,r)=>one(pre.length+pool+r,n))
        if(e.year96&&(e.days96.length!==pre.length+pool+legs.reduce((a,b)=>a+b,0)||open&&e.round!==e.days96.filter(d=>d>230).length))say('days '+e.name+' '+e.round)
        if(!open&&(k!==e.games.length||e.winner==null))say('ladder '+e.name)
        if(e.ids.some(id=>reserve90(id)||apart90(id)))say('reserve in a cup')
        const last=e.games.at(-1);if(!open&&!last.slice(0,2).includes(e.winner))say('winner '+e.name)
      }else if(e.kind==='cup'){}
      if(e.bar90){
        if(e.winner==null)say('no winner '+e.name)
        if(e.bar90.prize!=='down'&&!g.hub.lands90.climbs90(e.bar90.seats.find(([l])=>l!==e.upper)?.[0]??e.d)&&e.ids.some((id,i)=>e.bar90.seats[i][0]!==e.upper&&reserve90(id)))say('reserve in play-offs')
        // Stage 3: one club on both seats has the prize without a match.
        const pool=e.bar90.pool,early=pool&&!e.walk96?pool.rounds*e.ids.length/2:0,n=e.walk96?0:early+e.bar90.play.reduce((a,n,i)=>a+n/2*e.bar90.legs[i],0);if(e.games.length!==n)say('play-off games '+e.games.length+' '+n)
        if(!e.walk96&&(new Set(e.ids).size!==e.bar90.seats.length||e.ids.some(id=>id==null||!e.games.some(x=>x.includes(id)))))say('a seat did not play '+e.name)
        // Nobody has two matches on a day, and the better side is at home in the only match or in the return.
        let k=0;[...Array(pool?pool.rounds:0).fill(e.ids.length),...e.bar90.play.flatMap((n,step)=>Array(e.bar90.legs[step]).fill(n))].forEach((n,r)=>{for(let j=0;j<n/2&&!e.walk96;j++){const x=e.games[k++];if(x)for(const id of x.slice(0,2))put(id,dates[r],e)}})
        // Audit A2: play-offs with groups: everybody twice in a group of four, and the winners of the groups in the final.
        if(pool&&!e.walk96){
          const groups=g.hub.lands90.groups84?.(e)||Array.from({length:pool.groups},(_,i)=>e.ids.slice(i*pool.size,(i+1)*pool.size))
          const rows=e.ids.map(id=>e.table[id]||[]).map(l=>(l[4]||0)+(l[5]||0)+(l[6]||0));if(rows.some(n=>n!==pool.rounds)||e.games96!==early)say('group matches '+e.name)
          if(e.games.slice(0,early).some(([a,b])=>groups.findIndex(ids=>ids.includes(a))!==groups.findIndex(ids=>ids.includes(b))))say('groups mixed '+e.name)
          const last=e.games.at(-1).slice(0,2);if(groups.some(ids=>!ids.some(id=>last.includes(id))))say('final of the groups '+e.name)
        }
        if(e.bar90.prize==='title'){
          const league=w.events.find((x,j)=>x.kind==='league'&&(x.closed95??j)===e.d&&x.crown96?.includes(e.winner))
          if(!league)say('no crown '+e.name)
        }
      }
      if(e.kind==='playoff'&&e.winner==null)say('no winner '+e.name)
    })
    if(w.entries.some(x=>x.length!==36||new Set(x).size!==36||x.some(id=>id==null))||new Set(w.entries.flat()).size!==108)say('entries')
    if(wide90(w)){if(w.entries.flat().some(apart90)||w.entries.flat().some(reserve90))say('who may not play in Europe')}
    else if(kept&&full)g.hub.lands90.lands.slice(6).forEach((land,i)=>{
      // Who won a European cup goes up to the better one, as before: his country then has a place moved.
      if(w.events.some(e=>e.kind==='world'&&g.teamData[e.winner]?.[3]===land))return
      w.entries.forEach((x,k)=>{const n=x.filter(id=>g.teamData[id][3]===land).length;if(n!==places90(6+i)[k])say('European places '+land+' '+n)})
    })
    kept=true
    const text=JSON.stringify(c);if(/NaN|undefined/.test(text))say('NaN');sizes.push(text.length)
  }
  return Object.assign(see,{sizes,get seasons(){return seasons}})
}
