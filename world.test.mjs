import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume,setup,duties,activity} from './career.mjs'
import {countries,teams,leagues,europe,nationGroups} from './season26.mjs'
import {pairs,nations,overall,upcoming,division,accept,standings,requestMove,leaders,team,athlete,book91} from './world.mjs'
import {leagues as leagues90,bars90,cups90,homeLeague90,rounds90,rules90,supers96} from './lands90.mjs'
import {teamData} from './world.mjs'
import {shopPanel,shopAction} from './shop.mjs'
function player(nationality=0){
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{nationality,trial:4,stage:'offer'})
  sign(c,0)
  c.event=false
  return c
}
function match(c,win=true){
  c.seed=c.played+77
  const report={seed:c.seed,rating:win?9:4,score:win?[3,0]:[0,2],success:win?4:0,goals:win?2:0,assists:win?1:0,energyUsed:39}
  assert.equal(settle(c,report),true)
  assert.equal(settle(c,report),false)
  delete c.story
}
function season(c,win=true){
  for(let i=0;i<110;i++){
    match(c,win)
    if(c.world.end)return
    resume(c)
  }
  assert.fail('Season did not end')
}
test('overall uses all five permanent attributes and shop items have individual art',()=>{
  const c=player()
  assert.equal(overall(c),16.6)
  activity(c,2,3)
  assert.equal(c.ability[2],21);assert.equal(overall(c),17)
  c.energy=1;c.form=9;c.morale=100
  assert.equal(overall(c),17)
  // v74: the first season shows what is open and the next two; the last one shows everything.
  for(const [season,cards] of [[1,111],[20,464]]){
    c.season=season
    const art=shopPanel(c).match(/offerPic (?:art36 a-[\w-]+|\w+ shot\d|goods" style="--slot:[^"]+)/g)
    assert.equal(art.length,cards)
    assert.equal(new Set(art).size,art.length)
  }
})
test('league day, extra cup tie, no accidental double settlement',()=>{
  const c=player()
  match(c)
  assert.equal(c.week,1)
  assert.ok(c.world.events.slice(0,leagues.length).every(e=>e.games.length===e.ids.length/2))
  resume(c)
  while(upcoming(c).t.kind==='league'){match(c);resume(c)}
  const week=c.week
  assert.equal(upcoming(c).t.kind,'cup')
  const b=JSON.parse(JSON.stringify(c))
  assert.deepEqual(setup(b),setup(c))
  match(c);match(b)
  assert.equal(b.week,week)
  assert.equal(JSON.stringify(c),JSON.stringify(b))
})
test('winter transfer cannot replay the first half, even after reloading',()=>{
  let c=player()
  requestMove(c);requestMove(c)
  assert.equal(c.ties[0],44)
  while(!c.world.market){match(c);if(!c.world.market)resume(c)}
  const w=c.world
  // v96: England plays through Christmas, so more than half of its rounds are behind it at the winter window.
  assert.ok(w.events.slice(0,21).every((t,i)=>t.round===(rules90[i]?.weeks?.autumn??t.ids.length-1)))
  assert.ok(teamData[w.market.offers[0].id][3]!=='Polska')
  assert.ok(accept(c,0));assert.equal(accept(c,1),false)
  c=JSON.parse(JSON.stringify(c));resume(c)
  assert.equal(c.world.me,w.market.signed.id)
  // v95: some countries play more or fewer rounds before the winter.
  const d=division(c.world),all=rounds90(c.world.events[d]),half=rules90[d]?.weeks?.autumn??Math.ceil(all/2)
  assert.equal(c.week,half)
  assert.ok(upcoming(c).date>230)
  season(c)
  assert.equal(c.history.filter(h=>h.kind==='league').length,(rules90[0]?.weeks?.autumn??17)+all-half)
})
test('loan returns after summer and preserves parent club',()=>{
  const c=player()
  do{c.ties[0]=10;match(c);if(!c.world.market)resume(c)}while(!c.world.market)
  assert.ok(c.world.market.offers[0].loan)
  accept(c,0);resume(c);assert.notEqual(c.world.me,396)
  season(c);resume(c)
  assert.equal(c.world.me,396)
  assert.equal(c.world.loan,undefined)
})
test('promotion, relegation, play-offs, tables, changes to squads and prizes',()=>{
  const c=player(),w=c.world
  const rosters=JSON.stringify(w.rosters)
  season(c)
  assert.equal(c.archive.at(-1).tier,3)
  assert.ok(!c.archive.at(-1).honors.some(h=>['Gracz świata','Kryształowa Piłka','Kryształowy But'].includes(h)))
  // v90: three more for the Netherlands and Scotland, with a club from above and two-legged ties.
  const all=w.events.filter(t=>t.kind==='playoff'),playoffs=all.filter(t=>!t.bar90)
  // v96: the fifteen play-offs of the first six countries are played by their real rules now, as the others
  // (lands96h.test.mjs has their forms).
  assert.equal(all.length,bars90.length)
  assert.equal(playoffs.length,0)
  for(const t of all.filter(t=>t.bar90)){
    // Stage 3 B1: the champion of both tournaments has nobody to meet in the final for promotion.
    if(t.walk96){assert.equal(t.games.length,0);assert.equal(new Set(t.ids).size,1);assert.equal(t.winner,t.ids[0])}
    // Audit A2: groups before the ladder add their own matches (two groups of four, twice each: 24).
    else assert.equal(t.games.length,(t.bar90.pool?t.bar90.pool.groups*t.bar90.pool.rounds*t.bar90.pool.size/2:0)+t.bar90.play.reduce((n,k,i)=>n+t.bar90.legs[i]*k/2,0),t.name)
    // The loser of a tie against the drop goes down, every other winner plays above.
    if(t.bar90.prize==='euro')assert.ok(w.entries.flat().includes(t.winner),t.name)
    // Stage 3: the level above may have two groups (Argentina); the winner plays in one of them.
    // Stage 3 B1: play-offs for the title move nobody.
    else if(t.bar90.prize==='title')assert.ok(t.winner!=null,t.name)
    else if(t.bar90.prize!=='down'){
      const [,land,level]=leagues90[t.upper],above=leagues90.flatMap((l,d)=>l[1]===land&&l[2]===level?[d]:[])
      assert.ok(above.filter(d=>w.next[d].includes(t.winner)).length===1&&!w.next[t.d].includes(t.winner),t.name)
    }
  }
  assert.equal(playoffs.filter(t=>t.four).length,0)
  for(const p of playoffs){
    assert.equal(p.games.length,p.four?3:1)
    if(p.four){
      assert.deepEqual(p.ids,standings(w.events[p.d]).slice(2,6))
      assert.ok(w.next[p.upper].includes(p.winner))
      assert.ok(!w.next[p.d].includes(p.winner))
    }
  }
  assert.equal(w.events.filter(t=>t.kind==='cup'&&t.games.length===t.ids.length-1+(t.legs95||[]).reduce((n,k,i)=>n+(k===2?2**(t.legs95.length-1-i):0),0)).length,/* v96: twelve super cups of the countries and the one of Europe, which the first season has now too. */7+cups90.filter(x=>!x.pool&&!x.byes&&!x.state96/* v96: the state championships of Brazil begin with a league */).length+supers96.length+1)
  // Stage 3 C2: the cup of the north is no full ladder. Five of its 27 clubs wait in the 1/8, so it has 11 ties in
  // round one, then 8, 4 and 2 of two legs and a final of one match: 51 matches, which the count above cannot see.
  const north=w.events.filter(t=>t.byes96);assert.equal(north.length,1);assert.equal(north[0].ids.length,27);assert.equal(north[0].games.length,2*(11+8+4+2)+1);assert.ok(north[0].winner!=null)
  // Audit B16: its final is at the finalist with the better record from the round of 16 on.
  {const g=north[0].games.slice(22,-1),[a,b]=north[0].games.at(-1),record=id=>g.reduce((r,[h,v,x,y])=>h===id?[r[0]+(x>y?3:x===y?1:0),r[1]+x-y,r[2]+x]:v===id?[r[0]+(y>x?3:y===x?1:0),r[1]+y-x,r[2]+y]:r,[0,0,0])
   const p=record(a),q=record(b),i=[0,1,2].find(i=>p[i]!==q[i]);assert.ok(i==null||p[i]>q[i],'the host of the final of the north '+p+' / '+q)}
  // Stage 3 C1: the cups of the calendar year end in the autumn (a new career finds their spring played); the two
  // of Chile have groups before the ladder, and the cups of the next year wait, begun, for the summer.
  const year=w.events.filter(t=>t.year96&&!t.state96)// v96: the state championships of Brazil are counted in lands96k.test.mjs
  // Stage 3 C2: two cups of the south join the six of the countries in both years, and the match of their two
  // winners (two legs in February) is already played: 8 + 1 with a winner, 7 running, 4 with groups.
  // Audit B13: Chile's league cup is played from May to July, so the one of the next year is not begun in August.
  // It ended in July, before the career came, and stays to be looked at: one more with a winner.
  assert.equal(year.filter(t=>t.winner!=null).length,11/* v96: and Canada's cup, over in September */);assert.equal(year.filter(t=>t.kept96).length,1);assert.equal(year.filter(t=>t.winner==null&&t.round>0).length,8/* v96: and Canada's cup of the next year, begun in its preliminary round */)
  assert.equal(year.filter(t=>t.pool96&&!t.kept96&&t.winner!=null&&t.games.length>t.ids.length-1).length,4)
  // The main cup: 96 group matches, 16 + 8 + 4 of two legs, one final. The second one has 16 more: its seconds
  // against the thirds of the main cup. The match of the winners is between exactly those two clubs.
  const south=year.filter(t=>t.cont96&&t.winner!=null).sort((a,b)=>a.cont96-b.cont96)
  // v96: and the qualifying of both, two legs a round: the main cup 3 + 8 + 4 ties, the second its first stage of 16 ties.
  assert.deepEqual(south.map(t=>t.games.length),[(3+8+4)*2+96+16+8+4+1,16*2+96+16+16+8+4+1,2]);assert.equal(south[1].more96.length,8)
  assert.ok(south[1].more96.every(id=>south[0].ids.includes(id)&&!south[1].ids.includes(id)))
  assert.equal(w.events.filter(t=>t.kind==='world'&&t.games.length===18*t.phase+45).length,3)
  for(const cup of w.events.filter(t=>t.kind==='world')){
    const games=cup.games.slice(0,18*cup.phase)
    for(const id of cup.ids){
      assert.equal(games.filter(([a])=>a===id).length,cup.phase/2)
      assert.equal(games.filter(([,b])=>b===id).length,cup.phase/2)
    }
  }
  assert.equal(c.archive[0].xi.length,11)
  assert.equal(standings(w.events[0])[0],396)
  assert.equal(new Set(w.next.flat()).size,new Set(leagues90.flatMap(l=>l[3])).size);assert.equal(new Set(w.next.slice(0,64).flat()).size,1058)
  for(const t of w.events.slice(0,leagues.length)){
    for(const p of leaders(c,t)){
      if(p.role==='Bramkarz')assert.equal(p.g,0)
      else assert.equal(p.clean,0)
    }
    const goals=leaders(c,t).reduce((s,p)=>s+p.g,0)
    assert.equal(goals,t.games.reduce((s,[,,x,y])=>s+x+y,0))
  }
  resume(c)
  assert.equal(division(w),1)
  assert.notEqual(JSON.stringify(w.rosters),rosters)
  season(c,false)
  assert.ok(w.next[0].includes(396))
})
test('nationality without a league, separate captain and 48-team World Cup',()=>{
  const c=player(47)
  c.ability.fill(100)
  for(let i=1;i<=4;i++){
    season(c)
    if(i!==4)resume(c)
  }
  const w=c.world,t=w.events.find(e=>e.name==='Mistrzostwa świata')
  // v83: 16 places for Europe, one more through the play-off of the continents.
  const europe=t.ids.filter(id=>id<teams.length).length
  assert.ok(europe===16||europe===17,String(europe))
  assert.equal(t.ids.length,48)
  // v84: with the match for the third place, as in the real one.
  assert.equal(t.games.length,104)
  assert.equal(t.winner,w.nation)
  assert.equal(team(t.winner),nations[47])
  assert.ok(w.caps>=15)
  assert.equal(w.history.length,4)
  assert.equal(w.records[w.nation+'.0'][2],w.caps)
  assert.equal(athlete(c,0).country,47)
  resume(c)
  w.tenure=0
  assert.equal(duties(c).captain,false)
  for(let n=0;n<150&&(!upcoming(c).national||w.caps<20);n++){match(c);resume(c)}
  assert.ok(upcoming(c).national&&w.caps>=20)
  assert.equal(duties(c).captain,true)
})
test('2026/27 source, two distinct colours and double round robin in all 21 tables',()=>{
  assert.equal(countries.length,6)
  assert.equal(teams.length,536)
  assert.equal(leagues.length,21)
  assert.equal(new Set(leagues.flatMap(l=>l[3])).size,414)
  assert.equal(new Set(europe.flatMap(l=>l[1])).size,108)
  assert.equal(new Set(Object.values(nationGroups).flat()).size,54)
  for(const [name,a,b] of teams){
    assert.ok(name)
    assert.match(a+b,/^#[0-9A-F]{6}#[0-9A-F]{6}$/i)
    assert.notEqual(a,b)
  }
  for(const [,n,t,ids] of leagues){
    const games=new Set()
    for(let i=0;i<2*(ids.length-1);i++){
      const round=pairs(ids,i)
      assert.equal(new Set(round.flat()).size,ids.length)
      for(const [a,b] of round)games.add(a+'-'+b)
    }
    assert.equal(games.size,ids.length*(ids.length-1))
  }
})
test('all academies, two-tone kits and all summer league group sizes',()=>{
  for(let origin=0;origin<6;origin++){
    const c=Object.assign(rookie('Jan Lis','Napastnik',9),{origin,nationality:0,trial:4,stage:'offer'})
    sign(c,0)
    const w=c.world
    assert.equal(teams[w.me][3],countries[origin])
    const {kit}=setup(c)
    assert.deepEqual([kit.home,kit.homeTrim],teams[w.me].slice(1,3))
    assert.ok(kit.awayTrim&&kit.away)
  }
  const c=player()
  season(c)
  const w=c.world
  for(const [i,t] of w.events.slice(0,21).entries()){
    const n=t.ids.length
    assert.equal(w.next[i].length,n)
    assert.equal(t.games.length,n*(n-1))
    for(const id of t.ids){
      const [pts,gf,ga,form,z=0,r=0,p=0]=t.table[id]
      assert.equal(z*3+r,pts)
      assert.equal(z+r+p,2*n-2)
    }
  }
  assert.equal(new Set(w.entries.flat()).size,108)
  assert.equal(new Set(w.nations84.EU.flat()).size,54)
})
test('a Polish third-tier career actually gets a domestic cup fixture',()=>{
 const c=player()
 assert.equal(leagues[division(c.world)][2],3)
 for(let i=0;i<34;i++){
  const f=upcoming(c)
  if(f.t.kind==='cup'){
   assert.equal(f.t.name,'Puchar kraju · Polska')
   return
  }
  match(c)
  resume(c)
 }
 assert.fail('No Polish cup fixture')
})
test('an unsuccessful session consumes energy and the round, even across a reload',()=>{
 const c=player()
 const before=c.energy,skill=c.ability[0]
 activity(c,0,0)
 assert.equal(c.energy,before-18)
 assert.equal(c.ability[0],skill)
 const copy=JSON.parse(JSON.stringify(c))
 activity(copy,0,3)
 assert.equal(copy.ability[0],skill)
 assert.equal(copy.energy,c.energy)
})
test('coach credit is applied, housing is gated and purchased cards wait at the end in price order',()=>{
 const c=player()
 c.cash=10000
 assert.ok(shopAction(c,'buyHirecoach'))
 const initial=c.ability[1]
 activity(c,1,2)
 // 2 points × level .66 × age 1.1 × coach 1.25
 assert.equal(c.ability[1],initial+1)
 assert.equal(c.sessionResult.points,1.82)
 assert.equal(shopAction(c,'buyLifeflat'),false)
 assert.ok(shopAction(c,'buyTierroad0'))
 assert.ok(shopAction(c,'buyTierroad1'))
 assert.equal(shopAction(c,'buyTierroad0'),false)
 c.season=4
 const cash=c.cash
 assert.ok(shopAction(c,'buyLifeflat'))
 assert.equal(cash-c.cash,3500)
 // v74: the gallery opens later, so it is looked for at the end of the career.
 for(const [season,a,b] of [[4,'Skuter','Motocykl'],[20,'Słuchawki','Galeria'],[4,'Bursa klubowa','Mieszkanie'],[4,'Bungalow','Mieszkanie']]){
   const html=shopPanel({...JSON.parse(JSON.stringify(c)),season}),at=name=>html.indexOf('<strong>'+name+'</strong>')
   assert.ok(at(a)>0&&at(a)<at(b),a+' '+b)
 }
})
test('v91: the list of all time holds every match once, also between the last match and the next season',()=>{
  const c=player(),key=()=>c.world.me+'.0'
  match(c);assert.deepEqual(c.world.records,{});const first=book91(c)[key()];assert.equal(first[2]>0||first[0]>0,true);assert.equal(first[0],2)
  season(c)
  const sums=Object.values(c.world.records).reduce((n,l)=>n+l[0],0)
  // v95: the leagues that play from spring to autumn go on, so their matches wait for the winter
  // (stage 3 C1: and so do the cups of the calendar year, begun in the spring).
  const on=c.world.events.filter(e=>e.year95&&e.closed95==null||e.year96&&e.winner==null).reduce((n,e)=>n+Object.values(e.stats).reduce((n,l)=>n+l[0],0),0),book=book91(c)
  assert.ok(sums>0&&on>0);assert.equal(Object.values(book).reduce((n,l)=>n+l[0],0),sums+on)
  assert.ok(Object.entries(c.world.records).every(([k,l])=>book[k][0]>=l[0]&&book[k][2]>=l[2]));assert.deepEqual(book[key()],c.world.records[key()])
})
