import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {catalog,shopAction,shopRound,shopPanel,shelf93,have93,all93,part68} from './shop.mjs'
import {sponsors93,goals93,first93,stay93,newDeals93} from './sponsors93.mjs'
import {fresh86} from './fresh86.mjs'
import {gauges67} from './gauge67.mjs'
import {nudges57} from './nudge57.mjs'
import {people21} from './memory21.mjs'
import {poster361} from './poster361.mjs'
import {career35,players35} from './bot35.mjs'
import {set44,say44} from './lang44.mjs'
const file=f=>readFileSync(new URL(f,import.meta.url),'utf8'),hub=file('hub.mjs')
const make=season=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,season,age:16+season,cash:9000,energy:90,played:40,salary:100});c.ties=[70,70,90,0,60];c.shop={wear:0,pairs:{},life:{phone:true,wear:6},staff:{},deals:{}};return c}
const brands=c=>catalog(c).find(g=>g.title==='Sponsorzy').rows
test('v93: every season from the second to the sixteenth brings brands nobody saw before',()=>{
 assert.equal(sponsors93.length,40);assert.equal(new Set(sponsors93.map(b=>b[0])).size,40);assert.equal(new Set(sponsors93.map(b=>b[1])).size,40)
 for(let s=2;s<=16;s++){
  const c=make(s),fresh=newDeals93(c);assert.ok(fresh.length>=2,'season '+s);assert.ok(brands(c).filter(r=>fresh.includes(r.name)).length===fresh.length);assert.ok(fresh86(c).shop)
  assert.equal(shopPanel(c,['Sponsorzy']).split('class="tag68"').length-1,fresh.length)
 }
 assert.deepEqual(newDeals93(make(1)),[]);assert.ok(sponsors93.every((b,i)=>!i||b[4]>=sponsors93[i-1][4]))
})
test('v93: a brand of a season signs, counts its goal, pays and lets go like the old ones',()=>{
 const c=make(5),i=first93+sponsors93.findIndex(b=>b[4]===5),row=brands(c).find(r=>r.id==='buyDeal'+i)
 assert.equal(row.lock,'');assert.ok(shopAction(c,'buyDeal'+i));assert.equal(c.shop.deals[i],20);assert.equal(c.shop.names[i],row.name);assert.ok(!newDeals93(c).includes(row.name))
 assert.equal(brands(c)[0].id,'buyDeal'+i,'a contract stands first')
 const cash=c.cash;for(let n=0;n<20;n++){c.ties[4]=70;shopRound(c,{score:[2,0],goals:2,assists:1,onTarget:3,completedPasses:9,wonDuels:2,rating:8.6})}
 assert.ok(c.cash>cash);assert.equal(c.shop.deals[i],undefined);assert.ok(goals93.every(g=>g[1]>0))
})
test('v93: a brand waits for its season, leaves after four, a contract runs on',()=>{
 const early=brands(make(3)).find(r=>r.name===sponsors93.find(b=>b[4]===4)[0]);assert.equal(early.lock,'Od sezonu 4');const c=make(3);assert.equal(shopAction(c,early.id),false)
 const old=sponsors93[0],later=make(2+stay93);assert.ok(!brands(later).some(r=>r.name===old[0]));later.shop.deals[first93]=7;assert.ok(brands(later).some(r=>r.name===old[0]))
 assert.ok(Math.max(...Array.from({length:20},(_,s)=>[...shopPanel(make(s+1),['Sponsorzy']).matchAll(/class="product"/g)].length))<=27)
})
test('v93: every brand has a photo and a name in every language',()=>{
 const files=readdirSync(new URL('assets',import.meta.url));for(const b of sponsors93)assert.ok(files.includes('a36-'+b[1]+'.webp'),b[1])
 for(const l of ['en','es','de','fr','tr']){set44(l,'EUR');for(const b of sponsors93)assert.notEqual(say44(b[0]),b[0],l)}
 set44('pl','PLN')
})
test('v93: the task of the day is gone from the game, the reminders and both widgets',()=>{
 for(const f of ['hub.mjs','nudge57.mjs','widget68.mjs','day58.mjs','copies57.mjs','hub.template','ios/CareerCard.swift','ios/Widget/CareerWidget.swift','android/app/src/main/java/pl/borioop/onetouch/CareerWidget.kt'])assert.doesNotMatch(file(f).replaceAll("row('Zadanie dnia'",''),/[Zz]adani[ea] dnia|dayStrip58|dayPanel58|Tagesaufgabe|LocalDate/,f)
 const {c}=career35(players35.good,2,1);c.day58={day:1,id:'mecze',have:1};c.week58={week:1,done:2};assert.ok(nudges57(c).every(x=>x.title!=='Zadanie dnia'))
})
test('v93: one word for one thing: the bonds are Relacje, the mood is Morale',()=>{
 const {c}=career35(players35.good,1,1);assert.equal(gauges67(c)[0].name,'Relacje');for(const f of ['hub.mjs','sense50.mjs','gauge67.mjs'])assert.doesNotMatch(file(f),/Szczęście/)
})
test('v93: the words of the captain stand under the morale and above the briefing',()=>{
 const body=poster361.toString();assert.match(body,/fit63\(c\)\+speech\+brief\+/);assert.match(hub,/goalPanel49\(c\),speechPanel39\(stake\)\)/)
})
test('v93: one card for the role in the club, one for the country, next matches above the calendar',()=>{
 const role=hub.slice(hub.indexOf('function rolePanel('),hub.indexOf('// Free kicks and penalties')),country=hub.slice(hub.indexOf('function nationalPanel('),hub.indexOf('// v93: a heading inside'))
 assert.equal(role.split('card87(').length-1,1);assert.doesNotMatch(role,/progressCard/);assert.equal(country.split('card87(').length-1,1);assert.equal(country.split('progressCard(').length-1,1)
 assert.match(hub,/html\+=ahead93\+'<details><summary>Terminarz/);assert.ok(hub.indexOf('class="zones"')<hub.indexOf("html+=ahead93+'"))
 assert.doesNotMatch(hub+file('studio88.mjs')+file('studio88.css'),/identity88/)
 assert.doesNotMatch(file('hub.template').match(/\n\.station\{[^}]*/)[0],/animation/)
})
test('v93: the people of the career are tiles, not a fold with folds of the same look',()=>{
 const c={arcs21:{6:{name:'Artur <b>',trust:70,path:[{j:0,index:0,season:1,played:4}],season:1,club:'Klub'},1:{name:'Ola',trust:80,path:[0,1,3,5].map(j=>({j,index:0,season:1,played:9})),season:1,club:'Klub'}}}
 const html=people21(c);assert.equal(html.split('<details class="one96"').length-1,2);assert.ok(html.startsWith('<section class="people21"><details class="album37 folk96">'));assert.ok(html.includes('Artur &lt;b&gt;'));assert.ok(html.includes('Bliska relacja')&&html.includes('Rozdziały 1 / 4'));assert.equal(people21({}),'')
})
test('v93: every shelf says how much of it is bought, the page and the dressing room the sum of it',()=>{
 const c=make(20);c.cash=1e12;c.life={since:1,name:'Ola'}
 const sum=()=>catalog(c).map(g=>shelf93(c,g.title,g.rows)).filter(Boolean).reduce(([a,b],[x,y])=>[a+x,b+y],[0,0])
 assert.deepEqual(sum(),[have93(c),all93(c)]);assert.ok(part68(c)<5)
 const html=shopPanel(c);assert.equal(html.split('class="own93"').length-1,7);assert.equal(shopPanel(c,['Napoje','Buty','Sponsorzy','Sztab']).split('own93').length,1)
 // Buy all there is: every shelf and the whole end at 100%, and not a thing before.
 for(let n=0;n<900;n++){const r=catalog(c).filter(g=>shelf93(c,g.title,g.rows)).flatMap(g=>g.rows).find(r=>!r.lock&&r.id!=='buyMaintain');if(!r)break;assert.ok(part68(c)<100);c.cash=1e12;assert.ok(shopAction(c,r.id),r.id)}
 assert.deepEqual(sum(),[all93(c),all93(c)]);assert.equal(part68(c),100);assert.equal([...shopPanel(c).matchAll(/<strong>100%<\/strong><i/g)].length,7)
})
