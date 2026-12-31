// v55: the marks a club and a league remember, what the table has already
// decided, and the small facts of a match that no other module kept. The medals
// of medals55.mjs and some events of script49.mjs read them. Nothing here is
// guessed: every number comes from a match that was played.
import {leagues,rounds90,reserve90,left90,own95,climbs90} from './lands90.mjs'
import {hash31} from './transfers31.mjs'
import {matchDay31} from './weather.mjs'
import {leaders,division,team,worthOf88,moves90} from './world.mjs'
import {cashLabel} from './shop.mjs'
import {form55} from './count55.mjs'
const level=id=>leagues.find(l=>l[3].includes(id))?.[2]??1
// The best league season of any scorer before the player, by club and by league.
export const clubMark55=(c,id)=>c.marks55?.[id]??[27,24,22][level(id)-1]+Math.floor(hash31(id,55)*9)
export const leagueMark55=(c,d)=>c.marks55?.['L'+d]??[36,34,33][leagues[d][2]-1]+Math.floor(hash31(d,551)*6)
// The best scorer in the history of a club and of a national team.
export const clubTotal55=id=>[118,96,80][level(id)-1]+Math.floor(hash31(id,552)*45)
export const nationTotal55=id=>44+Math.floor(hash31(id,553)*22)
const nat=h=>['national','qual'].includes(h.kind)
export const goalsFor55=(c,name)=>(c.history||[]).reduce((n,h)=>n+(!nat(h)&&h.team===name?h.goals||0:0),0)
const caps=c=>(c.history||[]).reduce((n,h)=>n+(nat(h)?h.goals||0:0),0)
export function season55(c){
 const w=c.world,d=division(w),t=w.events[d]
 return {d,t,goals:t?.stats[w.me+'.0']?.[0]||0,mark:clubMark55(c,w.me),league:leagueMark55(c,d)}
}
// What is certain before the last whistle: a title, promotion, safety or the drop.
export function fate55(w){
 const d=division(w),t=w.events[d]
 if(!t?.round)return {now:'',left:0,zone:false}
 const {split}=t.rule90||{},mine=t.table[w.me][0],left=left90(t,w.me)
 // v95: nothing is certain while the points still wait to be halved, or two groups to meet.
 if((split?.halve||split?.merge)&&!t.parts90)return {now:'',left,zone:false}
 // v90: after the split of a table nobody passes a club of the other part, whatever it wins.
 const part=id=>t.parts90?.findIndex(ids=>ids.includes(id))??0,here=part(w.me),beside=own95(t,here)&&here>0
 let {top,up,sure,risk}=moves90(w,d)
 // Groups side by side share the places at the bottom.
 const ids=beside?t.parts90[here]:t.ids,n=ids.length
 if(beside){const low=t.parts90.length-1;up=0;sure=Math.ceil(sure/low);risk=Math.ceil(risk/low)}
 const others=ids.filter(id=>id!==w.me).map(id=>({id,p:t.table[id][0]+(here-part(id))*999}))
 const reach=others.filter(({id,p})=>p+3*left90(t,id)>=mine).length,gone=others.filter(({p})=>p>mine+3*left).length
 const place=1+others.filter(({p})=>p>mine).length
 // Reserve sides never go up, so they are not in the way.
 const now=!reach&&(top||up)?top?'mistrzostwo':'awans':up&&others.filter(({id,p})=>(!reserve90(id)||climbs90(d))&&p+3*left90(t,id)>=mine).length<up?'awans':
  risk&&n-1-reach>=risk?'utrzymanie':sure&&gone>=n-sure?'spadek':''
 return {now,left,zone:risk>0&&place>n-risk,place,n}
}
export function round55(c,r,game,x){
 const s=c.feats55??={},w=c.world,list=r.actions||[],goals=list.filter(a=>a.goal),[a,b]=r.score,won=a>b
 const add=(key,n=1)=>{s[key]=(s[key]||0)+n},top=(key,n)=>{if(n>(s[key]||0))s[key]=n},once=(key,on=true)=>{if(on)s[key]=1}
 // ---- The match itself ----
 for(const e of list)if(e.ok&&['block','intercept','clear'].includes(e.kind))add(e.kind)
 const helps=list.filter(e=>e.assist)
 once('threeHelps',helps.filter(e=>e.minute<=45).length>=3||helps.filter(e=>e.minute>45).length>=3)
 once('sitter',won&&list.some(e=>e.wasted&&e.distance<=6))
 once('firstTouch',r.minutes<90&&!r.injury&&!r.red&&!!list[0]?.goal)
 once('fullGame',(r.minutes??90)>=90)
 once('wish',r.goal49?.key==='eskorta'&&r.goal49.ok)
 once('exStar',x.star&&!game.national&&!!c.moves26?.some(m=>m.from===game.opponent&&m.kind!=='Wypożyczenie'))
 if(c.played===1)once('redDebut',r.red)
 once('redThenThree',c.played===2&&s.redDebut&&r.goals>=3)
 once('threePens',list.filter(e=>e.restart==='penalty').length>=3)
 once('olimpico',goals.some(e=>e.restart==='corner'&&e.kind!=='header'&&e.distance>=28))
 // Both legs of a European tie.
 if(x.knock){
  const leg=s.leg?.season===c.season&&s.leg.id===game.opponent?s.leg:null
  if(leg?.goal&&r.goals)add('twoLegs')
  s.leg=leg?null:{season:c.season,id:game.opponent,goal:r.goals>0}
 }
 const pens=r.pens47?.tally
 if(pens&&r.pens47.kick&&pens[0]>pens[1]){add('penShoot');once('penShootCup',game.national&&/^Mistrzostwa/.test(game.t.name))}
 if((s.low||0)>=3&&r.rating>=8)add('bounce')
 s.low=r.rating<5.5?(s.low||0)+1:0
 if(x.stake?.kind==='final'&&x.before.energy>=95)add('ready')
 // ---- Skills: a loss, and the way back ----
 const now=c.ability,peak=s.peak??=now.slice(),dip=s.dip??={}
 now.forEach((v,i)=>{if(v>=peak[i]){peak[i]=v;if(dip[i]){delete dip[i];add('rebuilt')}}else if(peak[i]-v>=2)dip[i]=1})
 if(c.shop?.staff?.agent)once('agent')
 if(x.tens)add('tens',x.tens)
 // ---- Relations ----
 for(const p of Object.values(c.room38?.people||{}))if(p.tie>=90){
  const pal=(s.pals??={})[p.id]??=[0,0]
  if(pal[0]!==c.season){pal[1]=pal[0]===c.season-1?pal[1]+1:1;pal[0]=c.season;top('pal',pal[1])}
 }
 const low=s.lows??={}
 if(!game.national)for(const i of [0,1,2]){if(c.ties[i]<25)low[i]=1;else if(c.ties[i]>=85&&low[i]){delete low[i];add('mended')}}
 once('newRoom',!game.national&&c.ties[1]>=100&&w.tenure<=46&&!!c.moves26?.length)
 // ---- A year without a gap ----
 const y=(s.years??={})[c.season]??={n:0,star:10}
 y.star??=10
 y.n++;y.star=Math.min(y.star,c.highStar||0)
 if(s.last?.some((v,i)=>now[i]<v))y.loss=1
 if(c.morale<70)y.sad=1
 if(c.life?.since)y.love=1
 s.last=now.slice()
 for(const k of Object.keys(c.shop?.deals||{}))(s.deal??={})[k]??=c.season
 for(const k of Object.keys(s.deal||{}))if(!c.shop?.deals?.[k])delete s.deal[k];else top('dealYears',c.season-s.deal[k])
 top('worth',worthOf88(c))
 // ---- The national team ----
 if(game.national){
  once('cap17',w.caps<=1&&c.age<18)
  if(x.captain)once('youngBand',c.age<=21)
  if(/^Mistrzostwa/.test(game.t.name)&&game.t.kind==='national'){
   ;(s.cups??={})[c.season]=1
   const stage={4:1,2:2,1:3}[x.pairs]||0
   top('cupStage',stage)
   if(!x.pairs){const g=s.group?.season===c.season?s.group:s.group={season:c.season,n:0,all:true};g.n++;if(!r.goals)g.all=false;once('groupGoals',g.n>=3&&g.all)}
   if(stage===3){once('finalGoal',/świata/.test(game.t.name)&&r.goals>0);once('bandCup',!!x.captain&&(won||pens?.[0]>pens?.[1]))}
  }
  if(!s.nationTop&&caps(c)>nationTotal55(w.nation)){s.nationTop=1;c.log.push('Najlepszy strzelec w historii reprezentacji · '+caps(c)+' '+form55(caps(c),'gol','gole','goli'))}
 }
 if(game.t.kind!=='league')return
 // ---- The league: player of the month and the team of the week ----
 const day=matchDay31(c.season,game.date),key=c.season+'-'+day.getUTCMonth(),m=s.month
 if(m&&m.key!==key){
  if(m.n>=3&&m.sum/m.n>=7.8){
   const k=Math.min(3,100-c.ties[2]),mo=Math.min(2,100-c.morale)
   c.ties[2]+=k;c.morale+=mo;add('months');r.month55=true
   c.log.push('Zawodnik miesiąca w lidze'+(k||mo?' · '+[k&&'kibice +'+k,mo&&'morale +'+mo].filter(Boolean).join(', '):''))
  }
  if(m.n>=4&&m.all)add('monthGoals')
  s.month=null
 }
 const q=s.month??={key,n:0,sum:0,all:true}
 q.n++;q.sum+=r.rating;if(!r.goals)q.all=false
 if(r.rating>=8.5){add('week');c.log.push('Jedenastka kolejki')}
 // ---- The table ----
 // v95: a league from spring to autumn has seasons of its own.
 const year=game.t.year95||c.season
 const f=fate55(w),old=s.fate?.season===year?s.fate:{now:'',zone:false}
 // Safety is news only for a side that had something to fear.
 if(f.now==='utrzymanie'&&f.place<=f.n*.6)f.now=old.now==='utrzymanie'?'utrzymanie':''
 if(f.now!==old.now){
  if(f.now==='mistrzostwo'&&r.goals)add('titleGoal')
  if(f.now==='utrzymanie'&&!f.left&&old.zone)add('escape')
  s.fate={season:year,now:f.now,at:c.played,zone:f.zone,left:f.left}
 }else s.fate={...old,season:year,zone:f.zone,left:f.left}
 // ---- The scorers ----
 const {t,goals:mine,mark,league,d}=season55(c),half=Math.ceil(rounds90(t)/2)
 if(t.round>=6&&mine>0){
  const board=leaders(c,t),i=board.findIndex(p=>!p.id),before=s.rank?.season===year?s.rank:null
  once('top10',i<10);once('top3',i<3);once('autumn',i===0&&t.round===half)
  if(!f.left&&i===0){once('lastRound',before?.now>1);once('ten',mine-(board[1]?.g||0)>=10)}
  s.rank={season:year,now:i+1,at:i<3&&!(before?.best<=3)?c.played:before?.at,best:Math.min(before?.best??99,i+1)}
 }
 // ---- Records ----
 const broken=s.broken?.season===year&&s.broken.club===w.me?s.broken:s.broken={season:year,club:w.me}
 if(mine>mark){
  ;(c.marks55??={})[w.me]=mine
  if(!broken.mark){
   broken.mark=1;add('clubMarks')
   const k=Math.min(8,100-c.ties[2]),pay=Math.round(c.salary*4*100)/100
   c.ties[2]+=k;c.cash=Math.round((c.cash+pay)*100)/100
   c.log.push('Rekord klubu · '+mine+' '+form55(mine,'gol','gole','goli')+' w sezonie ligowym · +'+cashLabel(pay)+(k?', kibice +'+k:''))
   r.mark55={goals:mine,club:team(w.me),pay}
  }
 }
 if(mine>league){
  ;(c.marks55??={})['L'+d]=mine
  if(!broken.league){broken.league=1;add('leagueMarks');c.log.push('Rekord ligi · '+mine+' '+form55(mine,'gol','gole','goli')+' w sezonie');r.league55=true}
 }
 const all=goalsFor55(c,team(w.me))
 if(all>clubTotal55(w.me)&&!s.tops?.[w.me]){(s.tops??={})[w.me]=1;c.log.push('Najlepszy strzelec w historii klubu · '+all+' '+form55(all,'gol','gole','goli'))}
}
// The four marks to beat: what the player has and what the best before him had.
export function marks55(c){
 const w=c.world,x=season55(c),mine=goalsFor55(c,team(w.me)),nation=caps(c)
 return [['Rekord klubu w jednym sezonie ligi',x.goals,x.mark],['Rekord ligi w jednym sezonie',x.goals,x.league],
  ['Najlepszy strzelec w historii klubu',mine,Math.max(clubTotal55(w.me),0)],['Najlepszy strzelec w historii kadry',nation,nationTotal55(w.nation)]]
}
// A match without the player breaks the run of the season.
export function missed55(c){((c.feats55??={}).years??={})[c.season]=Object.assign(c.feats55.years[c.season]||{n:0,star:10},{out:1})}
// A summer when a much stronger club was told no.
export function refuse55(c){
 const w=c.world,m=w?.market
 if(!m||m.signed||m.forced||w.loan)return
 if(m.offers.some(o=>!o.loan&&w.power[o.id]-w.power[w.me]>=8))(c.feats55??={}).refused={club:team(w.me),season:c.season}
}
