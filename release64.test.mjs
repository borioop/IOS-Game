// v64: the open matters of the locker, trust in two ways, the shelves of the lifestyle and the
// shop before the App Store answers.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {career35,players35} from './bot35.mjs'
import {catalog,shopPanel} from './shop.mjs'
import {wait62} from './todo51.mjs'
import {work64,legacyAction35} from './legacy35.mjs'
import {shopPage63,packs63,proId63} from './shop63.mjs'
import {steps47,level47} from './form47.mjs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8')
const hub=()=>{const c=career35(players35.good,2,1).c;Object.assign(c,{event:false,stage:'hub',cash:9e4});for(const k of ['report','seed','story'])delete c[k];return c}
const c=hub()
test('v64: the project of the first club waits in the locker only when it can be paid for',()=>{
 const p=structuredClone(c);assert.equal(work64(p),true);assert.ok(wait62(p).some(x=>x.id==='home'&&x.at==='w35-work'))
 p.cash=1;assert.equal(work64(p),false);assert.ok(!wait62(p).some(x=>x.id==='home'))
 p.cash=9e4;assert.ok(legacyAction35(p,'w35-work'));assert.equal(work64(p),false,'one a season')
})
test('v64: the chapters of the lifestyle hold every shelf once',()=>{
 const source=file('hub.mjs'),part=source.slice(source.indexOf('function life64'),source.indexOf('function salon48'))
 const used=[...part.matchAll(/shelf\(([^)]*)\)/g)].flatMap(m=>[...m[1].matchAll(/'([^']+)'/g)].map(x=>x[1]))
 const all=[...file('shop.mjs').match(/const shelves=\{(.*)\}/)[1].matchAll(/(?:^|,)'?([^,:']+)'?:/g)].map(m=>m[1])
 assert.equal(new Set(used).size,used.length);assert.deepEqual(used.slice().sort(),all.sort())
 for(const g of catalog(c))assert.ok(used.includes(g.title),g.title)
 const one=shopPanel(c,'GIFT',['Buty']);assert.equal((one.match(/class="shelf"/g)||[]).length,1);assert.doesNotMatch(one,/GIFT/)
 assert.match(shopPanel(c,'GIFT',['Napoje']),/GIFT/);assert.equal((shopPanel(c).match(/class="shelf"/g)||[]).length,catalog(c).length)
})
test('v64: the companies left the club, form and morale left the locker',()=>{
 const source=file('hub.mjs'),club=source.slice(source.indexOf('function clubPage33'),source.indexOf('function clubPage33')+6000)
 assert.doesNotMatch(club,/firmsPanel35/);assert.match(source,/'firmy','Firmy','Twoje firmy'/)
 const locker=source.slice(source.indexOf('function locker(p)'),source.indexOf('const complexions='));assert.doesNotMatch(locker,/fit63|Morale|Forma/)
 assert.doesNotMatch(source+file('hub.template'),/many62/)
})
test('v64: the whole shop is there while the App Store is silent, and sells nothing',()=>{
 const shop=(goods,pro=false)=>({pro,goods,price:id=>goods.find(g=>g.id===id)?.price||''}),tools={art:n=>n,esc:x=>x}
 const all=[proId63,...packs63.map(p=>p.id)],quiet=shopPage63(c,shop([]),{...tools,polish:true})
 assert.equal((quiet.match(/data-id="buy63x\d" disabled/g)||[]).length,4)
 for(const p of JSON.parse(file('ios/Store.storekit')).products)assert.ok(quiet.includes('>'+p.displayPrice.replace('.',',')+' zł</b>'),p.productID)
 assert.match(quiet,/soon64/);assert.doesNotMatch(shopPage63(c,shop([]),tools),/ zł<\/b>/,'a planned price is Polish only')
 const open=shopPage63(c,shop(all.map(id=>({id,price:'$1.99'}))),{...tools,polish:true})
 assert.doesNotMatch(open,/disabled|soon64|wait64/);assert.equal((open.match(/\$1\.99/g)||[]).length,4)
 assert.doesNotMatch(shopPage63(c,shop([],true),{...tools,polish:true}),/soon64|buy63x0/)
 assert.match(shopPage63(null,shop([]),tools),/zaczniesz karierę/)
})
test('v64: a bar of style says the level and the way to the next one',()=>{
 assert.deepEqual([0,9,10,37,69,70,299,300].map(level47),[0,0,1,2,2,3,4,5]);assert.equal(steps47.length,5)
 assert.match(file('hub.mjs'),/' do poziomu '/)
})
