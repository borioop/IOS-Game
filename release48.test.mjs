import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,setup,settle,resume} from './career.mjs'
import {overall,target22,team} from './world.mjs'
import {boots,boot48,shopAction,shopPanel,allStyle48,lifestyle} from './shop.mjs'
import {value35} from './growth35.mjs'
import {look48,style48,sight48,barber48,tattoo48,face48,cuts48,beards48} from './look48.mjs'
import {focusRound48,warn48,tens48,position48,moveBlock48,farewell48,bye48,compare48,forecast48,shirts48,roles48} from './career48.mjs'
const make=(role='Napastnik')=>{const c=Object.assign(rookie('Jan Lis',role,9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.cash=5000;c.salary=10
 c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}};return c}
const report=(c,extra={})=>({seed:c.seed,score:[2,0],goals:1,assists:0,rating:7.4,success:4,attempts:6,passes:4,completedPasses:3,shots:2,onTarget:1,energyUsed:8,minutes:90,actions:[],timeline:[],...extra})
const play=(c,extra)=>{c.seed=100+c.played;settle(c,report(c,extra));const r=c.report;delete c.story;resume(c);c.event=false;return r}
test('v48: the barber and the tattooist change the look, cost money and give nothing else',()=>{
 const c=make(),before=[overall(c),c.morale,...c.ties],price=barber48(c)
 assert.ok(style48(c,'cut',5));assert.equal(look48(c).cut,5);assert.equal(c.cash,5000-price)
 assert.equal(style48(c,'cut',5),false);assert.equal(style48(c,'cut',99),false)
 assert.ok(style48(c,'beard',2));assert.ok(style48(c,'hair','#ffffff'));assert.equal(c.hair,'#ffffff')
 const cash=c.cash;assert.ok(style48(c,'ink',1));assert.equal(style48(c,'ink',1),false);assert.equal(c.cash,cash-tattoo48(c))
 assert.deepEqual([overall(c),c.morale,...c.ties],before)
 assert.deepEqual(sight48(c),{cut48:5,beard48:2,ink48:[1]});assert.deepEqual(setup(c).cut48,5)
 c.cash=0;assert.equal(style48(c,'cut',1),false)
 // Old careers have the look they always had.
 delete c.look48;assert.deepEqual(sight48(c),{cut48:0,beard48:0,ink48:[]})
 for(let i=0;i<cuts48.length;i++)for(let j=0;j<beards48.length;j++)assert.doesNotMatch(face48({cut:i,beard:j,ink:[2]}),/undefined|NaN/)
})
test('v48: the weekly focus works only when the session is skipped, and it costs energy',()=>{
 const c=make();c.focus48=2
 const skill=value35(c,2),energy=c.energy
 assert.ok(focusRound48(c,{},false)>0);assert.ok(value35(c,2)>skill);assert.equal(c.energy,energy-6)
 assert.equal(focusRound48(c,{},true),0);assert.equal(focusRound48(c,{injury:{}},false),0)
 c.energy=10;assert.equal(focusRound48(c,{},false),0)
 delete c.focus48;c.energy=90;assert.equal(focusRound48(c,{},false),0)
})
test('v48: the personal coach names the skills that are about to fade',()=>{
 const c=make();c.age=26;c.played=40;c.peaks=[60,60,60,60,60];c.ability=[60,60,60,60,60];c.lastTraining={0:39,1:38,2:29,3:28,4:20}
 const list=warn48(c)
 assert.ok(list.some(x=>x.n===2&&x.left<=3));assert.ok(!list.some(x=>x.n===0))
 c.age=18;assert.deepEqual(warn48(c),[])
})
test('v48: every tenth goal for the club brings one wage, and a new club starts from zero',()=>{
 const c=make();let paid=0
 for(let i=0;i<5;i++)for(const [name,sum] of tens48(c,{goals:2,assists:0,score:[2,1]})){paid+=sum;assert.equal(name,'10 goli w klubie')}
 assert.equal(paid,c.salary)
 c.world.me=(c.world.me+1);assert.deepEqual(tens48(c,{goals:1,assists:0,score:[1,0]}),[]);assert.equal(c.club48.goals,1)
})
test('v48: the position changes once a season with the trust of the coach',()=>{
 const c=make();c.ties[0]=40;assert.match(moveBlock48(c),/60/);assert.equal(position48(c,3),false)
 c.ties[0]=70;assert.equal(position48(c,0),false);assert.ok(position48(c,3))
 assert.equal(c.role,'Obrońca');assert.equal(c.ties[0],65);assert.match(moveBlock48(c),/raz w sezonie/);assert.equal(position48(c,1),false)
 assert.ok(c.world.target22>0);assert.equal(c.world.target22,target22({...c,archive:[]}))
 const r=play(c);assert.ok(r.objective??true);assert.equal(setup(c).role||c.role,'Obrońca')
 assert.equal(roles48.length,4)
})
test('v48: the farewell match counts once and changes no statistics',()=>{
 const c=make();const stats=JSON.stringify([c.goals,c.played,c.cash,c.ties]);c.byeSeed48=77
 const cfg=farewell48(c,setup({...c,previewSeed:77}),77)
 assert.ok(cfg.bye48&&cfg.limit===9&&!cfg.healthEnabled);assert.equal(cfg.seed,77)
 assert.equal(bye48(c,{seed:5,score:[1,0]}),false)
 assert.ok(bye48(c,{seed:77,score:[4,2],goals:2,assists:1,rating:9}));assert.equal(bye48(c,{seed:77,score:[1,0]}),false)
 assert.equal(JSON.stringify([c.goals,c.played,c.cash,c.ties]),stats)
})
test('v48: careers are compared side by side and offers say how hard the league is',()=>{
 const a=make(),b=make();b.name='Piotr Wilk';b.goals=30;b.played=20
 const t=compare48([a,b]);assert.deepEqual(t.names,['Jan Lis','Piotr Wilk']);assert.deepEqual(t.rows[1].best,[false,true]);assert.equal(compare48([a]),null)
 const w=a.world,power=id=>w.power[id],ids=w.divisions.flat(),top=ids.reduce((x,y)=>power(x)>power(y)?x:y)
 assert.ok(forecast48(a,top).gap>=forecast48(a,w.me).gap);assert.match(forecast48(a,top).label,/trudno|Wymagająco/i)
})
test('v48: better boots open with the stars and keep their class until they wear out',()=>{
 const c=make()
 assert.equal(boots.length>=7,true);const plain=boot48(c,1)
 c.highStar=7;const best=boot48(c,1);assert.notEqual(best.name,plain.name);assert.match(best.name,/ III$/)
 c.cash=1e6;assert.ok(shopAction(c,'buyBoot1'));assert.ok(c.shop.pairs[1].q>0)
 const worn=boot48(c,1,c.shop.pairs[1].q).name;c.highStar=0;assert.equal(boot48(c,1,c.shop.pairs[1].q).name,worn)
})
test('v48: staff has three ranks and at most four brands pay at once',()=>{
 const c=make();c.cash=1e6;c.highStar=8;c.ties=[80,80,95,50,95];c.played=60
 assert.ok(shopAction(c,'buyHirecoach2'));assert.equal(c.shop.rank48.coach,2);assert.equal(c.shop.staff.coach,150)
 let n=0;for(let i=0;i<8;i++)if(shopAction(c,'buyDeal'+i))n++
 assert.ok(n<=4,n);assert.equal(Object.values(c.shop.deals).filter(Boolean).length,n)
 const i=Object.keys(c.shop.deals)[0];if(i!=null){c.energy=80;const cash=c.cash;assert.ok(shopAction(c,'buyShoot'+i));assert.ok(c.cash>cash);assert.equal(c.energy,65);assert.equal(shopAction(c,'buyShoot'+i),false)}
 const html=shopPanel(c);assert.doesNotMatch(html,/undefined|NaN/);assert.match(html,/Garderoba/)
})
test('v48: the wardrobe is part of the collection',()=>{
 const c=make();c.cash=1e7;c.highStar=9;const n=lifestyle(c)
 assert.ok(shopAction(c,'buyTierwear'));assert.equal(lifestyle(c),n+1);assert.ok(allStyle48>29)
})
test('v48: the shirts of the career list each club once',()=>{
 const c=make();play(c);play(c);assert.deepEqual(shirts48(c),[team(c.world.me)])
 c.world.caps=2;assert.equal(shirts48(c).length,2)
})
