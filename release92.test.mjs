// v92: what the owner asked for after playing package 91.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign,duties,reserveTraining,hurt92,sick54} from './career.mjs'
import {upcoming} from './world.mjs'
import {catalog,shopAction,shopRound,part68,open68,news68} from './shop.mjs'
import {goods68,text68} from './goods68.mjs'
import {goods92} from './goods92.mjs'
import {crew92,dance91} from './stage89.mjs'
import {set44,say44} from './lang44.mjs'
const make=(season=1)=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=100;c.season=season;return c}
const row=(c,id)=>catalog(c).flatMap(g=>g.rows).find(r=>r.id===id)
test('v92: eighteen more things on every shelf, most of them open in the first seasons',()=>{
 const shelves=['personal','road','estate','wear','gift','base']
 for(const s of shelves){const own=goods92.filter(g=>g[1]===s);assert.equal(own.length,18);assert.ok(own.filter(g=>g[4]<=5).length>=9,s);assert.deepEqual(own.map(g=>g[4]),own.map(g=>g[4]).sort((a,b)=>a-b))}
 assert.equal(new Set(goods68.map(g=>g[0])).size,goods68.length);assert.equal(new Set(goods68.map(g=>g[2])).size,goods68.length)
 for(const g of goods92)assert.ok(text68(g[5]),g[0])
 // A rich fourth season has far more to buy than the 45 000 credits in the bank.
 assert.ok(goods92.filter(g=>g[4]<=4).reduce((n,g)=>n+g[3],0)>200000)
})
test('v93: the gauge of the lifestyle is full only when everything that is open is bought',()=>{
 const c=make(8);catalog(c);c.shop??={pairs:{},life:{},staff:{},deals:{}};assert.equal(part68(c),0)
 for(const g of goods68.filter(g=>g[4]<=8&&!g[0].endsWith('92')))c.shop.life[g[0]]=true
 const half=part68(c);assert.ok(half>20&&half<80,half)
 for(const g of goods92.filter(g=>g[4]<=8).slice(1))c.shop.life[g[0]]=true
 assert.ok(part68(c)>half&&part68(c)<100);assert.ok(open68(c)>goods92.length/2)
 assert.ok(news68(make(4)).includes('Kino pod gwiazdami'))
})
test('v92: a cook, a media manager, new boots, a shake and four projects can be bought and work',()=>{
 const c=make(4);c.cash=1e6;c.energy=40;c.morale=50
 for(const id of ['buyHirecook92','buyHiremedia92','buyBoot9','buyDrink5','buyLegacytalent92'])assert.ok(shopAction(c,id),id)
 assert.equal(c.energy,85);assert.equal(c.shop.wear,9);assert.equal(c.shop.life.talent92,1);assert.match(row(c,'buyLegacytalent92').detail,/Poziom 1 z 10/)
 const fans=c.ties[2],morale=c.morale;c.log=[];c.energy=50;shopRound(c,{score:[2,0],goals:0,assists:0})
 assert.equal(c.ties[2],fans+1);assert.equal(c.energy,52);assert.ok(c.morale>=Math.min(70,morale));assert.equal(c.shop.staff.cook92,49)
})
test('v92: a ban says why and does not stop training, an injury does',()=>{
 const c=make();assert.equal(upcoming(c).t.kind,'league');c.health={bans:{league:1},yellow:0,why92:{league:'czwarta żółta kartka w lidze'}}
 assert.equal(sick54(c),'Zawieszenie · czwarta żółta kartka w lidze · pozostało spotkań: 1');assert.equal(hurt92(c),false);assert.ok(reserveTraining(c,0))
 delete c.health.why92;assert.equal(sick54(c),'Zawieszenie · pozostało spotkań: 1','a save from before')
 const d=make();d.health={bans:{},yellow:0,injury:'Skręcona kostka',until:null};assert.ok(hurt92(d));assert.ok(!reserveTraining(d,0))
})
test('v92: the dance with the team is one, the team-mates join in',()=>{
 const hero={number:9,team:'home'},mates=Array.from({length:9},(_,i)=>({number:i+2,team:'home'})),keeper={number:1,team:'home',gk:true},rival={number:5,team:'away'}
 let all=0;for(let seed=1;seed<40;seed++){const s={hero,last:hero,seed:seed*977,minute:seed,appearance:{joy:'taniec'}},n=mates.filter(p=>crew92(s,p)).length;all+=n;assert.ok(n>=2,seed+' '+n);assert.ok(!crew92(s,hero)&&!crew92(s,keeper)&&!crew92(s,rival));for(const p of mates)assert.equal(dance91(s,p),'taniec')
  assert.equal(mates.filter(p=>crew92({...s,appearance:{joy:'slizg'}},p)).length,0)}
 assert.ok(all/39/9>.6&&all/39/9<.9)
})
test('v92: Technique takes penalties, Free kicks take free kicks',()=>{
 const c=make(),{best}=duties(c);c.ability=[10,10,best,10,10];assert.deepEqual([duties(c).penalty,duties(c).free],[true,false])
 c.ability=[10,10,10,10,best];assert.deepEqual([duties(c).penalty,duties(c).free],[false,true])
})
test('v92: the new names are in every language',()=>{
 for(const l of ['en','de','es','fr','it','pt','nl','tr','id']){set44(l,'USD');for(const g of goods92)if(!['Roadster','Trimaran','Diadem'].includes(g[2]))assert.notEqual(say44(g[2]),g[2],l+' '+g[2])
  assert.doesNotMatch(say44('Zawieszenie · czwarta żółta kartka w lidze · pozostało spotkań: 1'),/kartka|spotkań/,l);assert.doesNotMatch(say44('Rzuty karne dostaniesz od 80 pkt'),/dostaniesz/,l)}
 set44('pl','PLN')
})

test('every new thing in the shop has its own photo',async()=>{
 const {readFileSync,existsSync}=await import('node:fs'),{createHash}=await import('node:crypto'),file=f=>new URL(f,import.meta.url)
 const names=[...readFileSync(file('GRAFIKI-SKLEP.md'),'utf8').matchAll(/^\| .+? \| `(n-[a-z0-9-]+)` \|/gm)].map(m=>m[1]),page=readFileSync(file('ios/Web/index.html'),'utf8')
 assert.equal(names.length,120)
 for(const n of names){assert.ok(existsSync(file('assets/a36-'+n+'.webp')),n);assert.ok(page.includes('.a-'+n+'{--art:url('),n)}
 assert.equal(new Set(names.map(n=>createHash('md5').update(readFileSync(file('assets/a36-'+n+'.webp'))).digest('hex'))).size,120)
})
