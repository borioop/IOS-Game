import test from 'node:test'
import assert from 'node:assert/strict'
import {career35,players35} from './bot35.mjs'
import {market88,worthOf88,price88,accept,team,tools40} from './world.mjs'
import {window40,summerPage40} from './world40.mjs'
import {deal88,worth88,fame88,level88Of,rival88,money88,record88,book88Deal,open88,world88,seat88} from './fees88.mjs'
import {set44,say44} from './lang44.mjs'
import {closeSavings65} from './savings65.mjs'
const {c}=career35(players35.good,1,3),w=c.world,find=name=>w.divisions.flat().find(id=>team(id)===name)
const isar=find('München Isar'),rich=n=>w.divisions.flat().filter(id=>seat88(w,id).join()===n+',1').sort((a,b)=>w.power[b]-w.power[a])[0],crown=rich(1),madrid=rich(2)
const star={level:level88Of({ability:74,output:100,previous:95,league:83}),age:18,room:12,role:'Napastnik',left:2,
 fame:fame88([['Mistrzostwo · Liga Niemiecka 1','Kryształowa Piłka','Kryształowy But','Liga Elity','Puchar kraju · Niemcy']])}
const from=(o,to=crown,at=isar)=>deal88(w,{from:at,to,level:80,age:25,role:'Pomocnik',left:3,...o}).fee
test('v88: the best teenager in the world costs hundreds of millions',()=>{
 const fee=from(star)
 assert.ok(fee>world88&&fee<330,'fee '+fee);assert.ok(from(star,madrid)>180)
 // The same player after two seasons without a prize is still dear, but no record.
 assert.ok(from({...star,fame:1})<world88)
})
test('v88: every reason moves the price the right way',()=>{
 const base=from()
 assert.ok(base>15&&base<60,'a very good player of 25 costs '+base)
 for(const [name,o] of Object.entries({level:{level:74},age:{age:32},contract:{left:0},asked:{asked:true},listed:{listed:true},clause:{clause:true},keeper:{role:'Bramkarz'}}))assert.ok(from(o)<base,name)
 for(const [name,o] of Object.entries({level:{level:88},young:{age:20,room:8},prizes:{fame:fame88([['Kryształowa Piłka']])},rival:{rival:true},winter:{winter:true}}))assert.ok(from(o)>base,name)
 assert.equal(from({free:true}),0)
 // A prize fades: this season, a year ago, two years ago, never.
 const ball=['Kryształowa Piłka'],fades=[[ball],[[],ball],[[],[],ball],[]].map(x=>fame88(x));assert.ok(fades.every((x,i)=>!i||x<fades[i-1]));assert.equal(fades[3],1)
 // Who sells and who buys: a poor buyer cannot pay, a poor seller cannot wait.
 const poor=w.divisions.flat().filter(id=>w.power[id]<45),weak=w.divisions.flat().find(id=>w.power[id]>62&&w.power[id]<69)
 assert.ok(from({},poor[0])<1);assert.ok(from({},crown,weak)<base)
 // A small club cannot buy a star for pocket money: he comes for nothing.
 const d88=deal88(w,{from:isar,to:poor[0],level:88,age:30,role:'Pomocnik',left:2});assert.equal(d88.fee,0);assert.ok(d88.gift)
 // One division lower there is less money for the same strength.
 const low={...w,next:null,divisions:w.divisions.map((ids,i,all)=>i===all.findIndex(x=>x.includes(crown))?ids.filter(x=>x!==crown):i===all.findIndex(x=>x.includes(crown))+1?[...ids,crown]:ids)}
 assert.ok(deal88(low,{from:isar,to:crown,level:90,age:25,role:'Pomocnik',left:3}).fee<from({level:90})*.8)
 // Older means cheaper from 21 on, better always means dearer.
 for(let a=22;a<40;a++)assert.ok(worth88({level:80,age:a})<=worth88({level:80,age:a-1}))
 for(let l=31;l<101;l++)assert.ok(worth88({level:l,age:25})>=worth88({level:l-1,age:25}))
})
test('v88: records of the club, the league and the world',()=>{
 const d={divisions:w.divisions,power:w.power.slice()}
 const [club,league,world]=record88(d,crown)
 assert.equal(world,222);assert.equal(league,145);assert.ok(club<league&&club>60,'club '+club)
 assert.equal(book88Deal(d,crown,1).top,0)
 assert.deepEqual(book88Deal(d,crown,club+1),{top:1,was:club});assert.equal(record88(d,crown)[0],club+1)
 assert.deepEqual(book88Deal(d,crown,260),{top:3,was:222});assert.deepEqual(record88(d,crown),[260,260,260])
 assert.equal(record88(d,madrid)[2],260);assert.equal(record88(d,madrid)[1],135)
 assert.equal(book88Deal(d,crown,0).top,0)
 // A record stays when the club gets weaker, and a smaller deal does not lower it.
 open88(d);d.power[madrid]-=12;assert.equal(record88(d,madrid)[0],record88({divisions:d.divisions,power:w.power,fees88:d.fees88},madrid)[0])
 book88Deal(d,crown,30);assert.equal(record88(d,crown)[0],260)
 for(const id of d.divisions.flat()){const r=record88(d,id);assert.ok(r[0]>0&&r[0]<=r[1]&&r[1]<=r[2],team(id))}
})
test('v88: the offer shows the fee and the signing keeps it',()=>{
 const p=career35(players35.good,1,3).c,old=p.world.me,to=p.world.divisions.flat().find(id=>id!==old&&p.world.power[id]>70),worth=worthOf88(p)
 assert.ok(worth>0&&worth<30,'worth '+worth)
 p.stage='report';p.story=null;p.world.market={summer:false,offers:[{id:to,salary:3,bonus:1,fee:5,years:2,reaction:0,terms:{}}]}
 const {fee}=price88(p,to);assert.ok(fee>0);assert.ok(accept(p,0))
 assert.equal(p.moves26.at(-1).sum88,fee)
 // Nobody pays for a player whose club let him go.
 assert.equal(price88(p,to,true,true).fee,0)
 for(const seed of [1,2])for(const m of career35(players35.good,6,seed).c.moves26){
  if(m.kind==='Wypożyczenie'){assert.equal(m.sum88,undefined);continue}
  assert.ok(Number.isFinite(m.sum88)&&m.sum88>=0);assert.equal(!!m.top,m.was88!=null);if(m.top)assert.ok(m.sum88>m.was88)
 }
})
test('v88: the summer of the others looks like a real one',()=>{
 const p=career35(players35.weak,1,2).c,fees=[],tops=[]
 for(let i=0;i<6;i++){
  p.world.saga40.news=[];const done=window40(p,tools40),top=p.world.saga40.news.filter(n=>n.kind==='transfer')
  assert.ok(top.length>=3);assert.ok(top.slice(0,3).every(n=>n.fee>0));assert.ok(top.every((n,i)=>!i||n.fee<=top[i-1].fee))
  assert.equal(top[0].fee,Math.max(...done.map(d=>d.fee)));fees.push(...done.map(d=>d.fee));tops.push(top[0].fee)
  if(!i){const html=summerPage40(p,{...tools40,esc:x=>x,badge:()=>''});assert.match(html,/<em>[\d,]+\u00a0mln\u00a0€<\/em>/)}
  p.season++
 }
 assert.ok(tops.every(x=>x>45&&x<222),tops.join())
 fees.sort((a,b)=>a-b);assert.ok(fees[fees.length>>1]<4);assert.ok(fees.filter(x=>!x).length>fees.length*.05)
 // The player's own move comes first on the page.
 p.world.saga40.news=[];window40(p,tools40,{to:crown,from:isar,sum88:266,top:3})
 const own=p.world.saga40.news.find(n=>n.kind==='transfer')
 assert.equal(own.fee,266);assert.equal(own.top,3);assert.ok(own.text.startsWith(p.name))
})
test('v88: the contract counts the way the page shows it, and a loyal player gets his raise every summer',()=>{
 const {c}=career35(players35.good,2,3),w=c.world
 // A contract to the end of this season: half a year is left in January, nothing in the summer.
 w.until=c.season+1;assert.equal(market88(c,false).left,.5);assert.equal(market88(c,true).left,0)
 w.until=c.season+3;assert.equal(market88(c,false).left,2.5);assert.equal(market88(c,true).left,2)
 // Old medals of the market value become the same steps of the new ones.
 c.badgeBook={'Wartość rynkowa w zł-1000000':true,'Wartość rynkowa w zł-10000000':true,Inny:true};closeSavings65(c)
 assert.deepEqual(Object.keys(c.badgeBook).sort(),['Inny','Wartość rynkowa w mln €-10','Wartość rynkowa w mln €-50'])
})
test('v88: a fee is written in the money of the reader',()=>{
 const plain=m=>money88(m).replace(/\u00a0/g,' ')
 assert.equal(plain(266),'266 mln €');assert.equal(plain(13.5),'13,5 mln €');assert.equal(plain(.85),'850 tys. €')
 const say=(lang,coin,t)=>{set44(lang,coin);return say44(t).replace(/[\u00a0\u202f]/g,' ')}
 assert.equal(say('en','GBP','266 mln €'),'£234M');assert.equal(say('en','USD','13,5 mln €'),'$15.7M');assert.equal(say('en','EUR','850 tys. €'),'€850K')
 assert.equal(say('en','USD','900 tys. €'),'$1M');assert.equal(say('pl','USD','862 tys. €'),'1 mln $');assert.equal(say('en','USD','861 tys. €'),'$999K');assert.equal(say('en','GBP','1 mln €'),'£880K')
 assert.equal(say('pl','PLN','266 mln €'),'266 mln €');assert.equal(say('pl','GBP','13,5 mln €'),'11,9 mln £')
 assert.match(say('de','EUR','13,5 mln €'),/^13,5 Mio\.? €$/);assert.match(say('de','EUR','850 tys. €'),/^850\.000 €$/)
 set44('pl','PLN')
})
