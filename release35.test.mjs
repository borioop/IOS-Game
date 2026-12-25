import test from 'node:test'
import assert from 'node:assert/strict'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {fade35,experience35,potential35,review35,train35,value35} from './growth35.mjs'
import {firms35,homePower35,homes35,profit35,wage35,works35,yearEnd35} from './money35.mjs'
import {legacyAction35,home35,homePanel35,firmsPanel35} from './legacy35.mjs'
import {rookie,sign,setup,settle,resume,absent,skip} from './career.mjs'
import {account,draw27,team,teamData,upcoming} from './world.mjs'
import {shopAction,shopPanel,shopRound,upkeep35} from './shop.mjs'
function player(){
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,nationality:0,stage:'offer'})
  sign(c,0);c.event=false
  return c
}
function season(c){
  for(let i=0;i<110;i++){
    if(absent(c))skip(c)
    else{c.seed=1000+i;settle(c,{seed:c.seed,score:[2,0],goals:1,assists:1,rating:8,success:3,completedPasses:2,passes:2,shots:1,energyUsed:0,minutes:90,actions:[],timeline:[]})}
    if(c.world.end)return
    delete c.story
    resume(c)
  }
  assert.fail('Season did not end')
}
test('training adds parts of a point, slows with level and age and stops at the potential',()=>{
  const c=player();c.scout35=80
  c.ability.fill(20)
  assert.deepEqual(train35(c,0,3),{before:20,after:22.32,points:2.32,coach:false})
  assert.equal(c.ability[0],22);assert.equal(value35(c,0),22.32)
  c.ability[1]=70;const young=train35(c,1,3).points
  c.age=31;c.ability[2]=70;assert.ok(train35(c,2,3).points<young/2)
  c.age=16;c.ability[3]=79;for(let i=0;i<9;i++)train35(c,3,3)
  assert.equal(value35(c,3),80);assert.equal(train35(c,3,3).points,0)
  c.ability[4]=20;c.shop={life:{},staff:{coach:9},deals:{},pairs:{}}
  assert.ok(train35(c,4,3).points>2.32*1.2)
  assert.ok(c.ability.every(Number.isInteger))
})
test('good matches teach what was used, breaks cost little and only from the age of 21',()=>{
  const c=player();c.scout35=99;c.ability.fill(89);c.grow35=[.9,.9,.9,.9,.9]
  assert.deepEqual(experience35(c,{rating:5.5,goals:1,shots:2}),[])
  assert.deepEqual(experience35(c,{rating:9,goals:0,shots:2,wonDuels:0,completedPasses:1,actions:[]}),[1,3])
  assert.equal(value35(c,0),89.9)
  const d=player();d.ability.fill(60);d.played=400
  assert.deepEqual(fade35(d),[])
  d.age=25
  for(let i=0;i<600;i++){d.played++;fade35(d)}
  assert.deepEqual(d.ability.map((v,i)=>value35(d,i)),[48,48,48,48,48])
})
test('the ceiling rises with seasons on the pitch and never sits below an old career',()=>{
  const c=player(),start=potential35(c)
  assert.ok(start>=74&&start<=80)
  assert.deepEqual(review35(c,30,7.7,true),{from:start,to:start+4})
  assert.deepEqual(review35(c,10,9,false),{from:start+4,to:start+4})
  c.age=33;assert.equal(review35(c,38,9,true).to,start+4)
  const old=player();old.ability=[97,90,88,80,60]
  assert.equal(potential35(old),97)
})
test('big clubs pay a proven star in full and a teenager a part of it',()=>{
  const at={interest:90,power:95}
  const boy=wage35({...at,star:5,age:17}),star=wage35({...at,star:10,age:26})
  assert.ok(star>boy*2.5&&star<400,boy+' '+star)
  assert.ok(wage35({interest:30,power:40,star:2,age:16})<5)
})
test('a contract that runs out is renewed for more, never for less',()=>{
  const c=player();c.salary=900
  season(c);c.world.until=c.season+1
  if(c.world.market)c.world.market.forced=false
  delete c.story;resume(c)
  assert.equal(c.salary,900)
  c.salary=2;c.highStar=6;c.ability.fill(70);season(c);c.world.until=c.season+1
  if(c.world.market)c.world.market.forced=false
  delete c.story;resume(c)
  assert.ok(c.salary>2)
})
test('companies pay what the plan says and houses cost 3% a season',()=>{
  const c=player();c.season=5;c.cash=60000
  assert.equal(legacyAction35(c,'w35-firm-brand'),false)
  assert.ok(legacyAction35(c,'w35-firm-bistro'))
  assert.equal(c.cash,57500)
  assert.equal(legacyAction35(c,'w35-firm-bistro'),false)
  c.ties[2]=60;assert.equal(legacyAction35(c,'w35-plan-bistro-face'),false)
  assert.ok(legacyAction35(c,'w35-plan-bistro-grow'))
  assert.equal(yearEnd35(c).income,0);assert.equal(c.firms35.bistro.level,1)
  c.ties[2]=80;assert.ok(legacyAction35(c,'w35-plan-bistro-face'))
  const before=c.cash,year=yearEnd35(c)
  assert.equal(year.income,profit35(firms35[0],1,'face'));assert.equal(c.cash,before+year.income);assert.equal(c.ties[2],75)
  assert.ok(shopAction(c,'buyLifeflat'))
  assert.equal(upkeep35(c),105)
  const cash=c.cash;assert.equal(yearEnd35(c).paid,105)
  assert.ok(c.cash<cash+300)
})
test('an unpaid bill waits, takes the comfort away and can be settled',()=>{
  const c=player();c.shop={wear:0,pairs:{},life:{estate:3,road:2},staff:{},deals:{}}
  c.cash=200
  const bill=upkeep35(c);assert.equal(bill,Math.round(4500*.03)+Math.round(7500*.03)+Math.round(12500*.03))
  const year=yearEnd35(c)
  assert.equal(c.cash,0);assert.equal(c.shop.arrears35,bill-200);assert.equal(year.paid,200)
  c.energy=50;c.log=[];shopRound(c,{score:[1,0],goals:0,assists:0});assert.equal(c.energy,50)
  assert.match(shopPanel(c),/Zaległe utrzymanie/)
  c.cash=1000;assert.ok(shopAction(c,'buyArrears'));assert.equal(c.shop.arrears35,undefined)
  shopRound(c,{score:[1,0],goals:0,assists:0});assert.equal(c.energy,55)
})
test('the childhood club: chosen once, one project a season, stronger next year, always a way home',()=>{
  const c=player(),three=homes35(c)
  assert.equal(new Set(three).size,3);assert.deepEqual(three,homes35(c))
  assert.ok(three.every(id=>teamData[id][3]==='Polska'&&!/ (II|U\d+)( |$)/.test(team(id))))
  assert.match(homePanel35(c),/Komu kibicujesz/)
  assert.ok(legacyAction35(c,'w35-home-1'));assert.equal(legacyAction35(c,'w35-home-0'),false)
  assert.equal(c.home35.id,three[1]);assert.equal(home35(c).name,team(three[1]))
  c.cash=1e6
  assert.equal(legacyAction35(c,'w35-work'),false)
  for(c.season=3;c.season<12;c.season++){
    legacyAction35(c,'w35-work');assert.equal(legacyAction35(c,'w35-work'),false)
  }
  assert.ok(c.home35.level>=8);assert.ok(c.home35.spent>=works35.reduce((n,w)=>n+w[1],0))
  assert.ok(homePower35(c,three[1],30)>=78);assert.equal(homePower35(c,three[0],30),30)
  assert.doesNotMatch(homePanel35(c)+firmsPanel35(c),/NaN|undefined/)
  c.season=1;c.age=31;season(c)
  const offer=c.world.market.offers.find(o=>o.id===three[1])
  assert.equal(offer.role,0);assert.match(offer.why,/domu/)
})
test('season accounts still add up with companies and houses',()=>{
  const c=player();c.season=4;c.cash=9000
  assert.ok(legacyAction35(c,'w35-firm-bistro'));assert.ok(shopAction(c,'buyLifeflat'))
  const start=c.cash+account(c).expenses
  season(c)
  const y=c.finances.at(-1)
  assert.equal(Math.round(start+y.wages+y.awards+(y.other||0)+(y.fees||0)-y.expenses),Math.round(c.cash))
  assert.ok(c.world.close22.year35.bill>0&&c.world.close22.talent35.to>=c.world.close22.talent35.from)
})
test('from the eighth star every opponent is prepared',()=>{
  const c=player();c.ability.fill(99)
  const easy=setup(c);assert.equal(easy.challenge,0)
  c.highStar=10;const hard=setup(c)
  assert.ok(Math.abs(hard.challenge-.3)<1e-9&&hard.keeper>easy.keeper&&hard.skill<easy.skill)
})
// v27 to v33 threw here in every draw, so the new season of that career could never start.
test('the Champions League draw works with seven clubs from one country',()=>{
  const ids=[71,306,0,14,13,80,251,157,158,153,414,70,72,165,415,417,1,15,16,252,420,422,254,310,418,416,419,423,69,17,309,425,421,365,426,424]
  for(let seed=1;seed<=12;seed++){
    const days=draw27(ids,seed*7919),meetings=new Map(ids.map(id=>[id,new Set()]))
    for(const [a,b] of days.flat()){
      assert.notEqual(teamData[a][3],teamData[b][3])
      meetings.get(a).add(b);meetings.get(b).add(a)
    }
    assert.ok([...meetings.values()].every(s=>s.size===8))
  }
})
// The whole career without pictures. Bounds are wide on purpose: they catch a
// broken economy or a dead end, not a change of taste.
test('ten seasons: nobody gets stuck, nobody drowns in money, matches bring at most half of the income',async()=>{
  const run=promisify(execFile)
  const [weak,good,great]=await Promise.all([['weak',1],['good',2],['great',3]].map(async([kind,seed])=>
    JSON.parse((await run(process.execPath,['bot35.mjs','10',seed,kind],{cwd:import.meta.dirname,maxBuffer:1e8})).stdout)))
  const last=x=>x.years.at(-1),million=x=>last(x).cash/1e6
  const share=x=>last(x).ads/100/x.finances.slice(0,10).reduce((n,y)=>n+y.wages+y.awards+(y.other||0)+(y.fees||0),0)
  for(const x of [weak,good,great])assert.equal(x.years.length,10)
  // v54: who misses 85% of everything lives on the bench, and on the pay of one.
  assert.ok(million(weak)>.02&&million(weak)<1,'weak '+million(weak))
  assert.ok(million(good)>3&&million(good)<14,'good '+million(good))
  assert.ok(million(great)>8&&million(great)<28,'great '+million(great))
  assert.ok(last(weak).ovr>=38&&last(good).ovr>=60&&last(great).ovr>=78,[weak,good,great].map(x=>last(x).ovr).join())
  assert.ok(great.years[2].ovr<75,'too fast '+great.years[2].ovr)
  assert.ok(good.years.some(y=>y.tier===1))
  assert.ok(share(good)<.55&&share(great)<.5,share(good)+' '+share(great))
})
