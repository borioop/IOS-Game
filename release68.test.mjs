import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {kin37} from './kin37.mjs'
import {newDeals93} from './sponsors93.mjs'
import {catalog,shopAction,shopPanel,shopRound,news68,part68,lifestyle,base68,upkeep35,homeRest54,picture} from './shop.mjs'
import {goods68,text68} from './goods68.mjs'
import {set44,say44} from './lang44.mjs'
const make=(season=1)=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=100;c.season=season;kin37(c);return c}
const row=(c,id)=>catalog(c).flatMap(g=>g.rows).find(r=>r.id===id)

test('v68: at least three new things open in every season after the first',()=>{
 let money=0
 for(let season=2;season<=20;season++){
  const c=make(season),fresh=news68(c)
  assert.ok(fresh.length>=3,season+': '+fresh.join(', '))
  // They are the ones the shop sells from this season and not before.
  const rows=x=>catalog(x).flatMap(g=>g.rows),now=rows(c),before=rows(make(season-1))
  for(const name of fresh){assert.ok(!String(now.find(r=>r.name===name).lock).startsWith('Od sezonu'),name);assert.equal(before.find(r=>r.name===name).lock,'Od sezonu '+season,name)}
  if(season===2)money=fresh.reduce((n,name)=>n+now.find(r=>r.name===name).price,0)
 }
 assert.deepEqual(news68(make(1)),[]);assert.ok(money*100>80000,'the second season has something to save for: '+money*100+' zł')
 assert.ok(part68(make(9))<=100)
})
test('v68: every thing has its own photo, an effect and words in both languages',()=>{
 const photos=goods68.map(g=>g[6]),names=goods68.map(g=>g[2]);assert.equal(new Set(photos).size,photos.length);assert.equal(new Set(names).size,names.length);assert.equal(new Set(goods68.map(g=>g[0])).size,goods68.length)
 set44('en','USD')
 for(const [key,,name,price,,does,photo] of goods68){
  // v92: a photo that the owner still has to make.
  if(!photo.startsWith('n-'))assert.ok(existsSync(new URL('assets/a36-'+photo+'.webp',import.meta.url)),photo);assert.match(picture('buyown68'+key,name),new RegExp('a-'+photo))
  assert.ok(price>=2&&text68(does));for(const t of [name,text68(does)])assert.doesNotMatch(say44(t),/[ąćęłńóśźż]| po /i,t)
 }
 set44('pl','PLN')
})
test('v68: a gift works at once, a thing for good, and a second purchase is not possible',()=>{
 const c=make(5);c.cash=1e6;Object.assign(kin37(c),{family:40,friend:40});c.ties=[50,50,50,0,50];c.morale=50
 assert.ok(shopAction(c,'buyown68wakacje'));assert.equal(kin37(c).family,52);assert.equal(shopAction(c,'buyown68wakacje'),false);assert.equal(row(c,'buyown68wakacje').lock,'Podarowane')
 assert.ok(shopAction(c,'buyown68rowerIgora'));assert.equal(kin37(c).friend,50)
 // A gift for the partner needs a partner.
 assert.equal(row(c,'buyown68naszyjnik').lock,'Wymaga związku');assert.equal(shopAction(c,'buyown68naszyjnik'),false)
 c.life={...c.life,since:1};c.ties[3]=30;assert.ok(shopAction(c,'buyown68naszyjnik'));assert.equal(c.ties[3],42)
 // Energy after a match, within the old limit, and the upkeep of what stands in the garage.
 const rest=homeRest54(c);assert.ok(shopAction(c,'buyown68ekspres'));assert.ok(homeRest54(c)>rest&&homeRest54(c)<rest+.1)
 const bill=upkeep35(c);assert.ok(shopAction(c,'buyown68kamper'));assert.equal(upkeep35(c),bill+54);assert.ok(homeRest54(c)>rest+.05&&homeRest54(c)<rest+.2)
 // v96: the limit waits for the last thing with rest.
 c.shop.life.road=16;assert.ok(homeRest54(c)<11)
 // An aquarium after a defeat, never past seventy.
 assert.ok(shopAction(c,'buyown68akwarium'));const r={score:[0,1],goals:0,assists:0};c.morale=50;c.log=[];shopRound(c,r);shopRound(c,r);assert.equal(c.morale,50);shopRound(c,r);assert.equal(c.morale,51);c.morale=80;for(let i=0;i<4;i++)shopRound(c,r);assert.equal(c.morale,80)
 // The old collections and their medal count as they did.
 assert.equal(lifestyle(c)-base68(c),6)
})
test('v68, v95: what can be bought stands first from the cheapest, what the player has at the end',()=>{
 const c=make(3);c.cash=1e6;for(const id of ['buyLifephone','buyown68sygnet','buyTierwear0'])assert.ok(shopAction(c,id),id)
 for(const g of catalog(c).filter(g=>['Styl życia','Pojazdy','Nieruchomości','Garderoba','Dla bliskich','Zaplecze'].includes(g.title))){
  const order=g.rows.map(r=>/^(Posiadasz|Podarowane)$/.test(r.lock)?3:String(r.lock).startsWith('Od sezonu')?2:r.lock?1:0);assert.deepEqual(order,[...order].sort(),g.title)
  const free=g.rows.filter(r=>!r.lock).map(r=>r.price);assert.deepEqual(free,[...free].sort((a,b)=>a-b),g.title)
 }
 const html=shopPanel(c);assert.equal(html.split('class="tag68"').length-1,news68(c).length+newDeals93(c).length);assert.ok(!news68(c).includes('Sygnet'))
 const shown=catalog(c).flatMap(g=>g.rows).filter(r=>!(Number(String(r.lock).slice(9))>c.season+2));assert.equal(html.split('<div class="product">').length-1,shown.length)
})
