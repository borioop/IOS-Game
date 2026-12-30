import test from 'node:test'
import assert from 'node:assert/strict'
import {act,update,chaser74} from './game.mjs'
import {KINDS,build,setupOf} from './scenarios.mjs'
import {rookie,sign} from './career.mjs'
import {kin37} from './kin37.mjs'
import {train35} from './growth35.mjs'
import {catalog,shopAction,shopPanel,news68,open68,part68,lifestyle} from './shop.mjs'
import {goods68,sum68,gain74,most74} from './goods68.mjs'
import {goods74} from './goods74.mjs'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {set44,say44} from './lang44.mjs'
const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
// A pass to one of the men in front, followed to its end.
function pass(kind,i,see){
 const s=build(setupOf(KINDS.findIndex(k=>k.name===kind),i*37),i*911+5,[i%3,i%5]);s.wind=0
 for(let f=0;f<i%60&&s.phase==='aim';f++)update(s,1/120)
 if(s.phase!=='aim')return
 const men=s.mates.filter(p=>!p.gk&&near(p,s.ball)<32&&near(p,s.ball)>4&&p.y<s.ball.y+6).sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y)),p=men[i%Math.min(3,men.length||1)]
 if(!p)return
 const high=i%2&&kind!=='pass',d=near(p,s.ball)
 if(!act(s,{kind:'pass',angle:Math.atan2(p.x-s.ball.x,s.ball.y-p.y)+(i%7-3)*.012,power:Math.min(1,(high?.3:.28)+d/(high?52:44)),lift:high?.68:.05,spin:0})||s.kind!=='pass')return
 for(let f=0;f<1500&&['flight','catch','out'].includes(s.phase);f++){const before=s.last;update(s,1/120);see(s,before)}
 return s
}
test('v75: two mates never shoot at once, and offside after a shot by a mate stays',()=>{
 let shots=0,both=0,offside=0
 for(const kind of ['pass','cutback','overload','cross','shot','angle','freeCross','corner'])for(let i=0;i<70;i++){
  let shooter=null,beside=null,clean=false
  const s=pass(kind,i,s=>{
   if(shooter&&s.kind==='rebound')clean=false
   if(s.last===s.hero||!s.mates.includes(s.last))return
   if(shooter&&clean&&s.last!==shooter&&beside.includes(s.last))both++
   if(s.last!==shooter){shooter=s.last;clean=true;beside=s.mates.filter(q=>q!==shooter&&near(q,shooter)<2.5)}
  })
  if(s&&shooter){shots++;if(s.message==='Spalony')offside++}
 }
 assert.ok(shots>200,'shots by a mate: '+shots);assert.equal(both,0,'two shots at once');assert.ok(offside>4,'offside after a shot by a mate: '+offside)
})
test('v75: a man offside right beside the shooter does not spoil the shot',()=>{
 const scene=gap=>{
  const s=build(setupOf(KINDS.findIndex(k=>k.name==='pass'),37),916,[0,0]),[a,b]=s.mates.filter(p=>!p.gk&&!p.extra);s.wind=0
  s.players.forEach((p,i)=>{if(p!==a&&p!==b)Object.assign(p,{x:p.team==='keeper'?0:25+i*.5,y:p.team==='keeper'?0:30,vx:0,vy:0})})
  Object.assign(a,{x:0,y:16,vx:0,vy:0});Object.assign(b,{x:0,y:16-gap,vx:0,vy:0})
  Object.assign(s,{phase:'flight',kind:'pass',last:s.hero,elapsed:.6,offside:[b],seed:4});Object.assign(s.ball,{x:.2,y:16.2,z:.11,vx:0,vy:-3,vz:0})
  let flown=0;for(let f=0;f<400&&s.phase==='flight';f++){update(s,1/120);if(s.last===a)flown=Math.max(flown,near(s.ball,a))}
  return {s,flown,a}
 }
 const close=scene(1.5);assert.ok(close.flown>4,'the shot gets away: '+close.flown)
})
test('v76: every shop card keeps its own height and its photo fills it',()=>{
 const css=readFileSync(new URL('hub.template',import.meta.url),'utf8')
 // A height set aside for cards off the screen stretched the whole shelf to 330 px.
 assert.ok(!/content-visibility|contain-intrinsic/.test(css))
 const shown=new Set()
 for(const season of [1,8,20])for(const star of [0,5,8]){
  const c=make(season);c.highStar=star;c.shop??={};c.shop.pairs={1:{left:1}};c.ties[2]=100
  const cards=[...shopPanel(c).matchAll(/<div class="friendly offerPic ([^>]+)">/g)].map(m=>m[1]);assert.ok(cards.length>60)
  for(const card of cards){const [,photo]=/^art36 a-([\w-]+)/.exec(card)||[];assert.ok(photo,'a shared sheet leaves black bands: '+card);if(!photo.startsWith('n-'))assert.ok(existsSync(new URL('assets/a36-'+photo+'.webp',import.meta.url)),photo);shown.add(photo)}
 }
 // Every photo cut from a sheet is on some card.
 assert.deepEqual(readdirSync(new URL('assets',import.meta.url)).flatMap(f=>/^a36-(k-\w+)\.webp$/.exec(f)?.[1]??[]).filter(n=>!shown.has(n)),[])
})
test('v74: the man who goes for the ball is the one who gets there first',()=>{
 const s=build(setupOf(KINDS.findIndex(k=>k.name==='pass'),37),916,[0,0]),field=s.mates.filter(p=>!p.gk&&!p.extra);s.wind=0
 s.mates.forEach((p,i)=>Object.assign(p,{x:-20+i,y:30,vx:0,vy:0}))
 Object.assign(field[0],{x:3,y:14});Object.assign(field[1],{x:5.5,y:13})
 s.offside=[];Object.assign(s,{phase:'flight',kind:'pass',last:s.hero,elapsed:.5});Object.assign(s.ball,{x:0,y:16,z:.11,vx:4,vy:-2,vz:0})
 assert.equal(chaser74(s),field[0])
 // He keeps the run when another is only as quick, and nobody chases a shot by a mate.
 Object.assign(field[1],{x:3.2,y:14.1});assert.equal(chaser74(s),field[0])
 Object.assign(s,{kind:'shot',last:field[1]});assert.equal(chaser74(s),null)
 Object.assign(s,{kind:'rebound'});assert.equal(chaser74(s),field[0])
})
const make=(season=1)=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=100;c.season=season;kin37(c);return c}
const shelves=['Styl życia','Pojazdy','Nieruchomości','Garderoba','Dla bliskich','Zaplecze']
test('v74: two more things on each of the six shelves in every season',()=>{
 assert.equal(goods74.length,228)
 for(const shelf of ['personal','road','estate','wear','gift','base'])for(let season=2;season<=20;season++)assert.equal(goods74.filter(g=>g[1]===shelf&&g[4]===season).length,2,shelf+' '+season)
 for(let season=2;season<=20;season++){
  const c=make(season),fresh=news68(c),rows=catalog(c)
  for(const title of shelves)assert.ok(rows.find(g=>g.title===title).rows.filter(r=>fresh.includes(r.name)).length>=2,title+' '+season)
 }
})
test('v74: a shelf shows what is open and the next two seasons, and says how many are left',()=>{
 for(const season of [1,4,11,20]){
  const c=make(season),html=shopPanel(c),all=catalog(c).flatMap(g=>g.rows),later=all.filter(r=>Number(/^Od sezonu (\d+)$/.exec(r.lock)?.[1]||0)>season+2)
  assert.equal(html.split('<div class="product">').length-1,all.length-later.length)
  assert.equal([...html.matchAll(/Kolejne sezony: jeszcze (\d+)/g)].reduce((n,m)=>n+ +m[1],0),later.length)
  for(const r of later)assert.ok(!html.includes('>'+r.name+'<'),r.name)
 }
 set44('en','USD');assert.equal(say44('Kolejne sezony: jeszcze 12.'),'Coming in later seasons: 12.');set44('pl','PLN')
})
test('v74: new effects work once or for good, and the lasting ones have a limit',()=>{
 const c=make(20);c.cash=1e7;c.ties=[50,50,50,0,50]
 assert.ok(shopAction(c,'buyown68krawat74'));assert.equal(c.ties[4],53)
 assert.ok(shopAction(c,'buyown68walek74'));assert.equal(c.ties[0],52)
 // Equipment teaches a little more, per cent by per cent.
 const learn=()=>{const x=structuredClone(c);x.ability=[60,60,60,60,60];delete x.growth35;return train35(x,0,3).points},before=learn()
 for(const g of goods74.filter(g=>g[5].drill))assert.ok(shopAction(c,'buyown68'+g[0]),g[0])
 assert.equal(sum68(c.shop.life,'drill'),10);assert.ok(learn()>before&&learn()<before*1.12)
 for(const g of goods68)c.shop.life[g[0]]=true
 for(const what of Object.keys(most74)){assert.ok(sum68(c.shop.life,what)>=most74[what],what);assert.equal(gain74(c.shop.life,what),most74[what])}
})
test('v74: the gauge of the lifestyle does not ask for everything',()=>{
 const c=make(12);shopPanel(c);c.shop??={};c.shop.life??={};assert.equal(part68(c),0)
 for(const g of goods68.filter(g=>g[4]<=12&&!/(74|92)$/.test(g[0])))c.shop.life[g[0]]=true
 const old=part68(c);assert.ok(lifestyle(c)<open68(c)&&old<100)
 for(const g of goods74.filter(g=>g[4]<=12).slice(0,60))c.shop.life[g[0]]=true
 assert.ok(part68(c)>old)
 for(const g of goods74.filter(g=>g[4]<=12))c.shop.life[g[0]]=true
 assert.equal(part68(c),100)
})
test('v74: every new photo knows where its thing stands',()=>{
 const side=JSON.parse(readFileSync(new URL('side74.json',import.meta.url),'utf8')),keys=goods74.map(g=>g[0].slice(0,-2))
 assert.deepEqual(Object.keys(side).sort(),[...keys].sort())
 for(const k of keys){assert.ok(Number.isInteger(side[k])&&side[k]>=0&&side[k]<=10,k);assert.ok(existsSync(new URL('assets/a36-m-'+k+'.webp',import.meta.url)),k)}
})
