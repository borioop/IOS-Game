import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {settle,resume,rookie,sign,offers,setup,recovery,reserveTraining,startDrill63,tryDrill63,leftDrill63,activity,trainingKey} from './career.mjs'
import {chemistry,mates63} from './character.mjs'
import {step63,mood63,train35} from './growth35.mjs'
import {split63,legacy27} from './records27.mjs'
import {preparePractice} from './practice.mjs'
import {generate,seedFor} from './match.mjs'
import {career35,players35} from './bot35.mjs'
import {accept,advance,record63,records63,upcoming,academy,startWorld,account,team} from './world.mjs'
import {home63,homePanel35,home35} from './legacy35.mjs'
import {leagues} from './season26.mjs'
import {announce63,stay63,goodbye63,lastPanel63,clubBye63,clubs63,honours63,goals63,epilogue63,ahead63} from './last63.mjs'
import {shoe63,pair63,shopAction,shopRound} from './shop.mjs'
import {chooseStory} from './stories.mjs'
import {packs63,proId63,worth63,grant63,shop63,shopPage63} from './shop63.mjs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8')
const signed=(origin,seed,i)=>{
 const c=rookie('Jan Lis','Napastnik',9);c.origin=c.nationality=origin
 Object.assign(c,{stage:'offer',trial:4,report:{seed,score:[1,0]}})
 sign(c,offers(c)[i]);return c
}
test('v63: the club of the first contract is the childhood club, never a reserve side',()=>{
 for(let origin=0;origin<6;origin++)for(let seed=1;seed<60;seed++)for(let i=0;i<3;i++){
  const c=rookie('Jan Lis','Napastnik',9);c.origin=origin;c.report={seed}
  for(const trial of [4,9,15]){c.trial=trial;const id=academy(c,i);assert.doesNotMatch(team(id),/ (U\d+|II|III|B)$/);assert.equal(leagues.find(l=>l[3].includes(id))[2],3)}
 }
 const c=signed(0,71,1)
 assert.equal(c.home35.id,c.world.me);assert.equal(c.home35.level,0)
 assert.match(homePanel35(c),/Grasz tam, gdzie wszystko się zaczęło/);assert.equal(home35(c).name,team(c.world.me))
})
test('v63: an older save finds its first club, a club chosen before stays',()=>{
 const c=signed(0,71,0),first=c.world.me
 delete c.home35;c.moves26=[{from:first,to:3},{from:3,to:5}];c.world.me=5
 assert.ok(home63(c));assert.equal(c.home35.id,first);assert.equal(home63(c),false)
 c.home35={id:399,level:2,spent:400};home63(c);assert.equal(c.home35.id,399)
 delete c.home35;delete c.moves26;home63(c);assert.equal(c.home35.id,5)
 assert.equal(home63({}),false)
})
test('v63: the profile has chapters in the order asked for',()=>{
 const page=file('hub.mjs').match(/function profile63\(\)\{[\s\S]*?\n\}/)[0]
 const order=[...page.matchAll(/^    \['(\w+)'/gm)].map(m=>m[1])
 assert.deepEqual(order,['rozwoj','charakter','ludzie','liczby','rekordy','gablota'])
 assert.ok(page.indexOf('card361(')<page.indexOf('chapters33('))
 const signs=file('hub.mjs').match(/const sign33=[\s\S]*?\}\)\.map/)[0]
 for(const id of order){assert.match(signs,new RegExp("  "+id+":'"));assert.match(file('hub.template'),new RegExp('\\.tone-'+id+'\\{'))}
})
// The App Store of a test: what was paid for waits until the game takes it.
function world(){
 const disk=new Map(),apple={pro:false,wait:[],n:1,log:[],answer:'bought'}
 const store=()=>({getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)})
 const ask=async(what,o={})=>{
  apple.log.push(what)
  if(what==='store.state')return apple.off?null:{goods:[proId63,...packs63.map(p=>p.id)].map(id=>({id,price:'4,99 zł'})),pro:apple.pro,waiting:apple.wait.slice()}
  if(what==='store.buy'){if(apple.answer!=='bought')return apple.answer;if(o.id===proId63)apple.pro=true;else apple.wait.push({id:o.id,number:'t'+apple.n++});return 'bought'}
  if(what==='store.done'){apple.wait=apple.wait.filter(w=>w.number!==o.number);return true}
  if(what==='store.restore')return true
 }
 return {disk,apple,store,ask}
}
test('v63: a pack is paid once, to a career that is really saved',async()=>{
 const {disk,apple,store,ask}=world(),c=signed(0,71,0);let works=true,open=c
 const s=shop63({ask,store,career:()=>open,taken:n=>!!JSON.parse(disk.get('save')||'{}').paid63?.includes(n)||!!c.paid63?.includes(n),saved(){if(works)disk.set('save',JSON.stringify(c));return works},told(){}})
 await s.start();const from=c.cash
 const {word,sum}=await s.buy(packs63[1].id)
 assert.equal(word,'bought');assert.equal(sum,worth63(c,packs63[1]));assert.equal(c.cash,from+sum);assert.equal(account(c).bought,sum);assert.equal(apple.wait.length,0)
 // The same news twice, and a transaction that comes back after the save.
 apple.wait.push({id:packs63[1].id,number:'t1'});await Promise.all([s.look(),s.look()])
 assert.equal(c.cash,from+sum);assert.equal(apple.wait.length,0)
 // The disk is full: the money is not finished at Apple and is not given twice either.
 works=false;const r=await s.buy(packs63[0].id);assert.equal(r.sum,0);assert.equal(apple.wait.length,1)
 works=true;disk.set('save',JSON.stringify(c));await s.look();assert.equal(apple.wait.length,0);assert.equal(c.cash,from+sum+worth63(c,packs63[0]))
 // Nobody on the screen: the pack waits for a career.
 open=null;await s.buy(packs63[2].id);assert.equal(apple.wait.length,1);open=c;const before=c.cash;assert.equal(await s.look(),worth63(c,packs63[2]));assert.equal(c.cash,before+worth63(c,packs63[2]))
 for(const answer of ['closed','pending','none']){apple.answer=answer;const now=c.cash;assert.deepEqual(await s.buy(packs63[0].id),{word:answer,sum:0});assert.equal(c.cash,now)}
 assert.equal(grant63(c,'pl.borioop.Szatnia.inne','x'),0);assert.equal(grant63(c,packs63[0].id,''),0);assert.equal(grant63(null,packs63[0].id,'x'),0)
})
test('v63: Pro works offline, survives a restart and goes away after a refund',async()=>{
 const {disk,apple,store,ask}=world(),make=()=>shop63({ask,store,career:()=>null,taken:()=>false,saved:()=>true,told(){}})
 const s=make();await s.start();assert.equal(s.pro,false);await s.buy(proId63);assert.equal(s.pro,true);assert.equal(disk.get('ot.pro63'),'true')
 apple.off=true;const next=make();await next.start();assert.equal(next.pro,true)
 apple.off=false;apple.pro=false;await next.look();assert.equal(next.pro,false);assert.equal(disk.has('ot.pro63'),false)
})
test('v63: the page sells only what is on sale, and prices of the App Store untouched',()=>{
 const c=signed(0,71,0),tools={art:n=>'a-'+n,esc:x=>x},shop=goods=>({pro:false,goods,price:id=>goods.find(g=>g.id===id)?.price||''})
 const full=shopPage63(c,shop([proId63,...packs63.map(p=>p.id)].map(id=>({id,price:'29,99 zł'}))),tools)
 assert.equal((full.match(/<b translate="no">29,99 zł<\/b>/g)||[]).length,4);assert.equal((full.match(/data-id="buy63x/g)||[]).length,4)
 const part=shopPage63(c,shop([{id:proId63,price:'1'}]),tools);assert.equal((part.match(/<button[^>]*data-id="buy63x\d" disabled/g)||[]).length,3)
 assert.match(full,/bez płacenia/);assert.match(full,/restore63/)
})
test('v63: the phone and the game speak of the same products and orders',()=>{
 const swift=file('ios/Store.swift'),app=file('ios/SzatniaApp.swift'),list=JSON.parse(file('ios/Store.storekit')),project=file('ios/Szatnia.xcodeproj/project.pbxproj')
 const ids=[proId63,...packs63.map(p=>p.id)]
 for(const id of ids)assert.ok(swift.includes('"'+id+'"'),id)
 assert.deepEqual(list.products.map(p=>p.productID).sort(),ids.slice().sort())
 for(const p of list.products)assert.equal(p.type,p.productID===proId63?'NonConsumable':'Consumable')
 for(const order of new Set([...file('shop63.mjs').matchAll(/ask\('(store\.\w+)'/g)].map(m=>m[1])))assert.ok(app.includes('case "'+order+'"'),order)
 assert.match(project,/Store\.swift/);assert.match(project,/StoreTests\.swift/)
 // A signature that does not hold gives nothing.
 assert.match(swift,/case \.success\(\.unverified\): return "none"/)
 // v73: Apple shows a purchase on the page of the shop only when the game takes it over.
 assert.match(swift,/for await wish in PurchaseIntent\.intents where Self\.known/)
})
test('v63: drills are calm for a beginner, harder and windy for a good player',()=>{
 const make=(kind,exercise,attempt,step)=>preparePractice(generate(seedFor(kind,4711+attempt)),exercise,attempt,step)
 assert.deepEqual([10,44,45,59,60,74,75,100].map(step63),[0,0,1,1,2,2,3,3])
 for(const [exercise,kind] of ['dribble','shot','volley','chainMid','free','penalty'].entries())for(let attempt=0;attempt<3;attempt++){
  const easy=make(kind,exercise,attempt),hard=make(kind,exercise,attempt,3)
  assert.equal(easy.wind,0);assert.equal(make(kind,exercise,attempt,1).wind,0)
  assert.equal(!!hard.wind,![0,5].includes(exercise));assert.ok(Math.abs(hard.wind)<=2.2)
  if([1,2,4].includes(exercise))assert.ok(hard.range>easy.range)
  assert.ok(hard.defenders.length>=easy.defenders.length&&hard.defenders.length<=4)
  for(const p of hard.players)assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.y>-4)
 }
 assert.match(file('main.mjs'),/practicing\?\(state\.wind\?'Wiatr '/)
})
test('v63: a broken off session waits with its attempts and costs nothing more',()=>{
 const c=career35(players35.good,2,1).c;Object.assign(c,{stage:'hub',event:false,energy:80,story:null});delete c.seed;delete c.trainingKey;delete c.sessionResult;if(c.health)c.health.injury=null
 c.ability=c.ability.map(()=>40)
 assert.ok(reserveTraining(c,1));assert.equal(c.energy,62);startDrill63(c,1,99)
 assert.ok(tryDrill63(c,{seed:99,tries:1,passed:1}));assert.equal(tryDrill63(c,{seed:99,tries:1,passed:1}),false)
 assert.equal(tryDrill63(c,{seed:5,tries:2,passed:1}),false);assert.equal(tryDrill63(c,{seed:99,tries:2,passed:3}),false)
 const back=JSON.parse(JSON.stringify(c));assert.deepEqual(leftDrill63(back),{n:1,seed:99,tries:1,passed:1});assert.equal(back.energy,62)
 assert.equal(reserveTraining(back,1),false)
 delete back.drill63;activity(back,1,2,true);assert.equal(back.sessionResult.score,2);assert.equal(leftDrill63(back),null)
 // Two rounds later the old session is gone.
 c.week++;assert.equal(leftDrill63(c),null)
 const young=rookie('Jan Lis','Napastnik',9);young.stage='trial';young.tests=[2];startDrill63(young,1,7);assert.equal(leftDrill63(young).seed,7);young.tests.push(1);assert.equal(leftDrill63(young),null)
})
test('v63: morale moves rest and training, results move the partners',()=>{
 const c=career35(players35.good,2,1).c,at=m=>{const x=structuredClone(c);x.morale=m;return x}
 for(const m of [40,55,70])assert.deepEqual([recovery(at(m)),mood63({morale:m})],[recovery(at(50)),1])
 assert.equal(recovery(at(100))-recovery(at(50)),2);assert.equal(recovery(at(0))-recovery(at(50)),-2)
 assert.equal(mood63(at(100)),1.1);assert.equal(mood63(at(0)),.9);assert.equal(mood63({}),1)
 const gain=m=>{const x=at(m);x.ability=x.ability.map(()=>40);x.grow35=[0,0,0,0,0];return train35(x,1,3).points}
 assert.ok(gain(100)>gain(50)&&gain(50)>gain(0))
 const run=score=>{const x=structuredClone(c);x.history=Array.from({length:5},()=>({score,kind:'league',club:x.club}));return x}
 assert.equal(mates63(run([1,0])),5);assert.equal(mates63(run([0,1])),-5);assert.equal(mates63(run([1,1])),0)
 assert.ok(chemistry(run([1,0]),false).support>chemistry(run([0,1]),false).support)
 assert.equal(chemistry(run([1,0]),true).support,chemistry(run([0,1]),true).support)
})
test('v63: the career split by competition adds up',()=>{
 const c=career35(players35.good,4,1).c,rows=split63(c),sum=k=>rows.reduce((n,r)=>n+r[k],0)
 assert.ok(rows.length>1);assert.equal(sum('g'),c.goals);assert.equal(sum('a'),c.assists)
 assert.match(legacy27(c),/Według rozgrywek/)
})
// ---- The last gaps of the plan ----------------------------------------------
const settled=(c,seed,x={})=>settle(c,{seed:c.seed=seed,success:3,goals:0,assists:0,score:[1,0],rating:6.5,energyUsed:20,shots:2,minutes:90,...x})
test('the last season: announced from 34, one goodbye per ground, a price for changing your mind',()=>{
 const c=signed(0,5,0);c.event=false;c.stage='hub'
 c.age=33;assert.equal(announce63(c),false);assert.equal(lastPanel63(c,()=>''),'')
 c.age=34;const fans=c.ties[2];assert.ok(announce63(c));assert.equal(c.ties[2],fans+10);assert.equal(announce63(c),false)
 const f=upcoming(c),away={...f,home:false},line=goodbye63(c,away)
 assert.ok(line.length>30);assert.equal(goodbye63(c,away),line)
 c.history=[{against:team(f.opponent),season:c.season,away50:true}];assert.equal(goodbye63(c,away),'')
 assert.equal(stay63(c),false);c.season++;assert.ok(stay63(c));assert.equal(c.last63,undefined);assert.equal(c.ties[2],fans)
})
test('a proper goodbye to a club: once, only after signing elsewhere, and the club remembers',()=>{
 const c=signed(0,5,0);c.event=false
 assert.equal(clubBye63(c,'lap'),false)
 const old=c.world.me,to=c.world.divisions.flat().find(id=>id!==old)
 c.stage='report';c.story=null;c.world.market={summer:false,offers:[{id:to,salary:3,bonus:1,fee:5,years:2,reaction:0,terms:{}}]}
 assert.ok(accept(c,0));assert.ok(clubBye63(c,'letter'));assert.equal(clubBye63(c,'lap'),false)
 assert.deepEqual(c.byes63,[{id:old,kind:'letter',season:c.season}])
 assert.match(goodbye63(c,{opponent:old,home:false,t:{}}),/listu/);assert.equal(goodbye63(c,{opponent:old,home:true,t:{}}),'')
 // Coming back: 35 for a stranger, 20 more for somebody who said goodbye.
 c.home35={id:-1};c.world.market.signed={...c.world.market.signed,id:old};c.world.me=to;advance(c)
 assert.equal(c.world.me,old);assert.equal(c.ties[2],55)
})
test('transfer records grow with the club, the league and the world',()=>{
 const c=signed(0,5,0),id=c.world.divisions.flat()[0]
 assert.equal(record63(c,id),0)
 c.age=25;c.world.stars=20;c.world.medals=80;c.highStar=10;c.ability.fill(95)
 assert.equal(record63(c,id),3);assert.ok(records63.every((t,i)=>!i||t))
})
test('the career on one page: clubs, honours and the longest goals',()=>{
 const c={history:[{team:'A',season:1,score:[1,0],goals:1,assists:0,best:{distance:12,minute:5},against:'X'},{team:'A',season:2,score:[1,0],goals:2,assists:1,best:{distance:31,minute:88},against:'Y'},{team:'B',season:3,score:[0,0],goals:0,assists:2},{team:'PL',kind:'national',season:3,score:[0,0],goals:4}],archive:[{honors:['Awans']},{honors:['Awans','Puchar']}]}
 assert.deepEqual(clubs63(c).map(x=>[x.team,x.from,x.to,x.n,x.g,x.a]),[['A',1,2,2,3,1],['B',3,3,1,0,2]])
 assert.deepEqual(honours63(c),[['Awans',2],['Puchar',1]]);assert.deepEqual(goals63(c).map(h=>h.best.distance),[31,12])
 assert.doesNotMatch(epilogue63(c,{esc:String,row:(a,b)=>a+b}),/undefined|NaN/)
})
test('the fixture list agrees with the next match and never repeats a day',()=>{
 for(const [origin,seed] of [[0,5],[2,8],[4,3]]){
  const c=signed(origin,seed,1);c.event=false
  for(let n=0;n<12;n++){
   const list=ahead63(c),f=upcoming(c)
   assert.equal(list.length,6);assert.equal(new Set(list.map(x=>x.date)).size,6)
   assert.equal(list[0].date,f.date);assert.equal(list[0].opponent,f.opponent);assert.equal(list[0].home,f.home)
   const next=list[1];c.stage='hub';settled(c,900+n);if(c.story!=null)[0,1].some(k=>chooseStory(c,k));resume(c);c.event=false
   const now=upcoming(c);if(c.stage!=='hub'||!now)break
   if(next.opponent!=null&&next.date===now.date)assert.equal(next.opponent,now.opponent)
  }
 }
})
test('boots: the colour of the pair on the pitch, the duty to the boot sponsor',()=>{
 const c=signed(0,5,0);c.event=false;c.ties[2]=c.ties[4]=100;c.form=10
 assert.equal(setup({...c,seed:3}).boots63,'')
 assert.ok(shopAction(c,'buyDeal4'));assert.equal(c.shop.wear,pair63);assert.ok(c.shop.pairs[pair63].left>0)
 assert.equal(setup({...c,seed:3}).boots63,shoe63[pair63])
 const r={score:[1,0],goals:0,assists:0,rating:6},cash=c.cash
 shopRound(c,r);assert.ok(c.cash>cash)
 c.shop.wear=0;const poor=c.cash,trust=c.ties[4];shopRound(c,r);assert.equal(c.cash,poor);assert.ok(c.ties[4]<=trust)
 // A worn-out pair is replaced as long as the contract runs.
 c.shop.wear=pair63;c.shop.pairs[pair63].left=1;shopRound(c,r);assert.equal(c.shop.wear,pair63);assert.ok(c.shop.pairs[pair63].left>1)
 for(let i=0;i<18;i++)shopRound(c,r)
 assert.equal(c.shop.deals[4],undefined);assert.equal(c.shop.kit63,undefined)
})
test('shin pads lower the risk for forty matches, wristbands only show',()=>{
 const c=signed(0,5,0);c.event=false;c.cash=1000
 const risk=()=>setup({...c,seed:3}).hurt49??1,before=risk()
 assert.ok(shopAction(c,'buyPads63'));assert.ok(Math.abs(risk()-before*.8)<1e-9)
 for(let i=0;i<40;i++)shopRound(c,{score:[1,0],goals:0,assists:0})
 assert.equal(c.shop.pads63,undefined);assert.equal(risk(),before)
 assert.ok(shopAction(c,'buyBands63'));assert.equal(setup({...c,seed:3}).bands63,true);assert.ok(shopAction(c,'buyBands63'));assert.equal(setup({...c,seed:3}).bands63,false)
})
