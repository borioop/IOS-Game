import test from 'node:test'
import assert from 'node:assert/strict'
import {act,update,miss53} from './game.mjs'
import {KINDS,build,setupOf} from './scenarios.mjs'
import {rookie,sign} from './career.mjs'
import {catalog,shopAction,shopRound,span77} from './shop.mjs'
import {set44,say44} from './lang44.mjs'
// A kick at the goal, followed to its end. Every touch on the way is written down.
function strike(k,i){
 const s=build(setupOf(k,i*37),i*911+5,[i%3,i%5]);s.wind=0
 for(let f=0;f<i%60&&s.phase==='aim';f++)update(s,1/120)
 if(s.phase!=='aim'||s.passOnly||s.defending||s.ball.y>32)return
 const b=s.ball
 if(!act(s,{kind:b.z>1?'header':b.z>.4?'volley':'shot',angle:Math.atan2(((i%9)-4)*.95-b.x,b.y),power:.55+(i%5)*.1,lift:.08+(i%4)*.08,spin:0}))return
 const from=s.events.length;let framed=false,first=null
 for(let f=0;f<1500&&['flight','catch','out'].includes(s.phase);f++){update(s,1/120);if(!first&&s.last!==s.hero){first=s.last;framed=!!s.frame49}}
 return {s,first,framed,way:s.events.slice(from).map(e=>e.kind).filter(Boolean)}
}
test('v77: a clean ball to the scorer is an assist, a touch on the way is not',()=>{
 const n={clean:0,touched:0,framed:0}
 for(let k=0;k<KINDS.length;k++)for(let i=0;i<110;i++){
  const r=strike(k,i);if(!r||!r.s.score[0]||r.s.last===r.s.hero)continue
  const at=r.way.findIndex(e=>['shot','header','volley'].includes(e)),kicks=r.way.filter(e=>['shot','header','volley'].includes(e)).length
  if(kicks>1){assert.ok(!r.s.assist,'the second partner in a row: '+r.way);continue}
  if(at>0){n.touched++;assert.ok(!r.s.assist,r.way.join('>'))}
  else if(r.framed){n.framed++;assert.ok(!r.s.assist,'off the frame')}
  else{n.clean++;assert.equal(r.s.assist,true,r.way.join('>'));assert.match(r.s.finish,/Asysta/)}
 }
 assert.ok(n.clean>15&&n.touched>15,JSON.stringify(n))
})
test('v77: a pass that bounces off one partner to another gives no assist',()=>{
 for(const same of [true,false]){
  let seen=0
  for(let i=0;i<260&&seen<6;i++){
   const s=build(setupOf(KINDS.findIndex(k=>k.name==='pass'),i*37),i*911+5,[i%3,i%5]);s.wind=0
   for(let f=0;f<i%60&&s.phase==='aim';f++)update(s,1/120)
   if(s.phase!=='aim')continue
   const p=s.mates.filter(m=>!m.gk&&Math.hypot(m.x,m.y)<20&&Math.hypot(m.x-s.ball.x,m.y-s.ball.y)>4)[0];if(!p)continue
   if(!act(s,{kind:'pass',angle:Math.atan2(p.x-s.ball.x,s.ball.y-p.y),power:.5,lift:.05,spin:0})||s.kind!=='pass')continue
   for(let f=0;f<900&&s.last===s.hero&&s.phase==='flight';f++){
    const near=s.mates.filter(m=>!m.gk).sort((a,b)=>Math.hypot(a.x-s.ball.x,a.y-s.ball.y)-Math.hypot(b.x-s.ball.x,b.y-s.ball.y))
    // The ball has just come off a boot: of the man who shoots next or of another one.
    s.touch77=same?near[0]:s.mates.find(m=>m!==near[0]&&m!==near[1]&&m!==near[2])||s.keeper
    update(s,1/120)
   }
   if(s.last===s.hero||!s.mates.includes(s.last))continue
   seen++;assert.equal(!!s.assistCandidate,same)
  }
  assert.ok(seen>=3,'scenes: '+seen)
 }
 // The bad first touch itself leaves its mark.
 const s=build(setupOf(KINDS.findIndex(k=>k.name==='pass'),37),916,[1,1]),p=s.mates.find(m=>!m.gk);s.kind='pass';s.real53={wet:true,...s.real53,attack:1,defence:99,touch:1}
 let done=false;for(let k=0;k<400&&!done;k++){s.seed=k;delete p.miss53;delete s.touch77;try{done=miss53(s,p,30)}catch{break}}
 if(done)assert.equal(s.touch77,p)
})
const player=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.ties=[60,60,100,0,70];c.form=10;c.energy=100
 c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}};return c}
const row=(c,id)=>catalog(c).flatMap(g=>g.rows).find(r=>r.id===id)
const r=(o={})=>({score:[1,0],goals:0,assists:0,rating:6,...o})
test('v77: a sponsor signs for twenty matches, with twice the target and twice the bonus',()=>{
 const c=player();assert.equal(span77,20)
 assert.match(row(c,'buyDeal0').detail,/Występy 0\/16/);assert.ok(shopAction(c,'buyDeal0'));assert.equal(c.shop.deals[0],20);assert.equal(row(c,'buyDeal0').lock,'Mecze: 20')
 assert.match(row(c,'buyShoot0').detail,/cztery wypłaty z góry/)
 let bonus=[]
 for(let k=0;k<19;k++){c.ties[4]=70;const m=r();shopRound(c,m);if(m.campaigns)bonus.push([k+1,m.campaigns[0][1],c.report?.sponsorPay])}
 assert.equal(bonus.length,1);assert.equal(bonus[0][0],16);assert.equal(c.shop.deals[0],1);c.ties[4]=70;shopRound(c,r());assert.equal(c.shop.deals[0],undefined);assert.equal(c.shop.span77[0],undefined)
 const wage=player();shopAction(wage,'buyDeal0');wage.ties[4]=70;const cash=wage.cash;shopRound(wage,r());const rate=wage.cash-cash
 assert.ok(Math.abs(bonus[0][1]-2*rate)<.02,bonus[0][1]+' '+rate)
})
test('v77: a contract signed before keeps its ten matches, target and bonus',()=>{
 const c=player();c.shop.deals={0:6};c.shop.targets={0:4};c.shop.names={0:'Ziarno • piekarnia'}
 assert.match(row(c,'buyDeal0').detail,/Występy 4\/8/);assert.match(row(c,'buyShoot0').detail,/dwie wypłaty z góry/)
 const paid=[];for(let k=0;k<6;k++){c.ties[4]=70;const m=r();shopRound(c,m);if(m.campaigns)paid.push(k)}
 assert.deepEqual(paid,[3]);assert.equal(c.shop.deals[0],undefined)
 assert.ok(shopAction(c,'buyDeal0'));assert.equal(c.shop.deals[0],20)
})
test('v77: the new words are in English too',()=>{
 set44('en','GBP')
 try{
  assert.match(say44('Wynik pierwszego meczu'),/First leg/);assert.match(say44('Pierwszy mecz'),/First leg/)
  const c=player(),group=catalog(c).find(g=>g.title==='Sponsorzy');assert.match(group.help,/20 meczów/);assert.match(say44(group.help),/20 matches/)
  shopAction(c,'buyDeal0');assert.doesNotMatch(say44(row(c,'buyShoot0').detail),/[ąćęłńóśźż]|wypłaty/)
 }finally{set44('pl','PLN')}
})
