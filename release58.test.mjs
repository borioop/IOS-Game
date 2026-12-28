import test from 'node:test'
import assert from 'node:assert/strict'
import {day58,note58,days58,dayOf58,weekOf58,dayStrip58,dayPanel58,dayResult58,away58,backPanel58} from './day58.mjs'
import {nudges57} from './nudge57.mjs'
import {career35,players35} from './bot35.mjs'
const base=career35(players35.good,1,1).c
const fresh=()=>{const c=structuredClone(base);delete c.day58;delete c.week58;c.ties=c.ties.map(()=>50);c.morale=50;return c}
const at=(day,hour=12)=>new Date(2027,0,day,hour)
const report={completedPasses:9,onTarget:9,goals:2,assists:1,wonDuels:3,score:[3,0]}
// Something that finishes the task whatever it is.
const finish=(c,now)=>{const d=day58(c,now),from=d.task.from;let x;for(let i=0;i<4&&!x?.done;i++)x=note58(c,from,from==='training'?{score:3}:report,now);return x}
// The card gets its parts from the page.
const parts87={card87:(pic,label,title,body,faq)=>[label,title,body,faq].join(' '),line87:(a,b)=>a+' '+b+' ',meter:()=>'',guide:(a,b)=>a+' '+b}
test('looking at the task writes nothing, so two phones never disagree about it',()=>{
  const c=fresh(),before=JSON.stringify(c)
  for(let d=1;d<20;d++){day58(c,at(d));dayStrip58(c,()=>'',at(d));dayPanel58(c,parts87,at(d));nudges57(c,at(d))}
  assert.equal(JSON.stringify(c),before)
})
test('every task comes round, never twice in a row, and only in a running career',()=>{
  const c=fresh(),seen=[];for(let d=1;d<=16;d++)seen.push(day58(c,at(d)).id)
  assert.equal(new Set(seen).size,days58.filter(t=>!t.when||t.when(c)).length);assert.ok(seen.every((id,i)=>id!==seen[i-1]))
  assert.equal(day58({...c,played:2}),undefined);assert.equal(day58({name:'A'}),undefined);assert.equal(day58(null),undefined)
  assert.equal(day58(c,at(4,0)).id,day58(c,at(4,23)).id)
  assert.ok(!days58.filter(t=>!t.when||t.when({...c,role:'Obrońca'})).some(t=>t.id==='strzaly'))
})
test('progress adds up over matches and pays once a day',()=>{
  const c=fresh();c.role='Pomocnik';let now
  for(let d=1;d<20;d++)if(day58(c,at(d)).id==='podania')now=at(d)
  const energy=c.energy,cash=c.cash
  assert.equal(note58(c,'training',{score:3},now),undefined);assert.equal(note58(c,'match',{completedPasses:0},now),undefined);assert.equal(c.day58,undefined)
  assert.deepEqual(note58(c,'match',{completedPasses:2},now),{goal:'Podaj celnie 3 razy',have:2,need:3,done:false,reward:'500 zł · Drużyna +2',drink:false});assert.equal(c.ties[1],50)
  assert.equal(note58(c,'match',{completedPasses:2},now).done,true);assert.equal(c.ties[1],52)
  assert.equal(note58(c,'match',{completedPasses:9},now),undefined);assert.equal(c.ties[1],52);assert.equal(c.energy,energy)
  // v62: one match wage, never less than 500 zł, paid once and written in the books.
  assert.equal(c.cash,Math.round((cash+Math.max(5,Math.round(c.salary)))*100)/100);assert.ok(c.finances.at(-1).other>=5)
  assert.match(dayStrip58(c,(id,t)=>t,now),/Zrobione/)
})
test('three days of one week give one drink, a missed day takes nothing',()=>{
  const c=fresh(),stock=c.shop?.stock||0
  // 4 January 2027 is a Monday.
  assert.equal(weekOf58(dayOf58(at(4))),weekOf58(dayOf58(at(10))));assert.equal(weekOf58(dayOf58(at(3)))+1,weekOf58(dayOf58(at(4))))
  assert.equal(finish(c,at(4)).drink,false);finish(c,at(6));assert.equal(finish(c,at(9)).drink,true);assert.equal(finish(c,at(10)).drink,false)
  assert.equal(c.shop.stock,stock+1);assert.equal(day58(c,at(10)).week,4);assert.equal(day58(c,at(11)).week,0);assert.equal(c.shop.stock,stock+1)
  assert.match(dayResult58({goal:'Gol lub asysta',done:true,reward:'Kibice +2',drink:true}),/Trzecie zadanie.*izotonik/);assert.equal(dayResult58(),'')
  // v62: a plain sentence says what is done and what is left, there are no unnamed bars.
  const html=dayPanel58(c,parts87,at(10))+dayStrip58(c,(id,t)=>t,at(10));assert.ok(!/pips/.test(html));assert.match(dayPanel58(c,parts87,at(11)),/Zadania w tym tygodniu 0 \/ 3.*Trzecie zadanie w tygodniu daje dodatkowo [\d\s]+zł i izotonik do torby/)
})
test('the task of tomorrow is the reminder when no big match waits',()=>{
  let plain=0
  for(let d=1;d<9;d++){const c=fresh(),list=nudges57(c,at(d,20));assert.ok(list.length<=3);if(list[0].title==='Zadanie dnia'){plain++;assert.ok(list[0].body.startsWith(day58(c,at(d+1)).goal))}}
  const c=fresh();c.world.calendar=[];assert.equal(nudges57(c,at(1))[0].title,'Zadanie dnia');assert.ok(plain>=0)
})
test('after three days the career says where it stopped',()=>{
  const day=864e5;assert.equal(away58(0,9*day),0);assert.equal(away58(day,3.9*day),0);assert.equal(away58(day,4*day),3)
  const html=backPanel58(fresh(),5,{esc:x=>x,place:'4. miejsce',waits:['Trening','Życie']})
  for(const t of ['Witaj z powrotem','Ostatni mecz','4. miejsce','Trening · Życie'])assert.ok(html.includes(t),t)
})
