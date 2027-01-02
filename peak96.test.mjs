// v96: a relation at its best pays back: won at 100 points, kept from 90, paid once a match.
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,begin,step,options} from './bot90.mjs'
import {held96,view96,turn96,peaks96,people96,top96,keep96,worth96} from './peak96.mjs'
import {kin37} from './kin37.mjs'
import {room38,keys38} from './room38.mjs'
import {chemistry} from './character.mjs'
import {train35} from './growth35.mjs'
import {sponsorFee} from './shop.mjs'
const g=await load(new URL('.',import.meta.url).pathname)
const copy=c=>JSON.parse(JSON.stringify(c))
// A career in its club, a few matches in, standing before a club match at home or away.
function career(seed=3,home=true){
 const o=options({seed,skill:2,style:'stay'}),c=begin(g,{seed})
 for(let i=0;i<60;i++){
  step(g,c,o)
  const f=c.world&&c.stage==='hub'&&!c.event&&!g.absent(c)&&g.upcoming(c)
  if(i>3&&f&&!f.national&&!f.neutral88&&!!f.home===home)return c
 }
 throw Error('no match found')
}
const result=(c,score=[1,1])=>({seed:c.seed,score,goals:0,assists:0,success:3,rating:6.8,completedPasses:3,passes:4,shots:1,energyUsed:24,actions:[],minutes:90,timeline:[]})
function play(c,score){c.seed=12345;g.setup(c);g.settle(c,result(c,score));return c}
const all=(c,n)=>{c.ties[0]=c.ties[1]=c.ties[2]=c.ties[4]=n;const k=kin37(c);k.family=k.friend=n;if(c.life?.since)c.ties[3]=n;for(const key of keys38)room38(c).people[key].tie=n}
test('v96: a premium is won at 100 and kept until the bond falls below 90',()=>{
 const c=career();all(c,99)
 assert.deepEqual(held96(c),{});assert.equal(c.b96,undefined)
 for(const p of peaks96.filter(p=>!p.set)){
  c.ties[p.tie]=top96;assert.ok(held96(c)[p.id],p.id)
  c.ties[p.tie]=keep96;assert.ok(held96(c)[p.id],p.id+' kept at 90')
  c.ties[p.tie]=keep96-1;assert.ok(!held96(c)[p.id],p.id+' lost at 89')
  c.ties[p.tie]=99;assert.ok(!held96(c)[p.id],p.id+' is not won back at 99')
 }
 assert.equal(c.b96,undefined)
})
test('v96: a set needs everybody at 100, and the partner belongs to the close ones while she is there',()=>{
 const c=career();all(c,50);const k=kin37(c)
 delete c.life;k.family=100;k.friend=99
 assert.ok(!held96(c).home);assert.deepEqual(view96(c).find(p=>p.id==='home').people.map(x=>x[1]),[100,99])
 k.friend=100;assert.ok(held96(c).home)
 c.life={since:c.season,turn:0};k.partner={name:'Ola',trait:0,job:'x'};c.ties[3]=95
 let v=view96(c).find(p=>p.id==='home');assert.equal(v.all,3);assert.equal(v.full,2);assert.ok(v.on,'kept: nobody is below 90')
 c.ties[3]=60;assert.ok(!held96(c).home)
 c.ties[3]=100;assert.ok(held96(c).home)
 const m=room38(c);for(const key of keys38)m.people[key].tie=100
 m.people.rywal.tie=99;assert.ok(!held96(c).room);v=view96(c).find(p=>p.id==='room');assert.equal(v.full+' / '+v.all,'4 / 5')
 m.people.rywal.tie=100;assert.ok(held96(c).room)
 m.people.mlody.tie=91;assert.ok(held96(c).room);m.people.mlody.tie=89;assert.ok(!held96(c).room)
 // A new club is a new dressing room: the premium does not travel.
 for(const key of keys38)m.people[key].tie=100;assert.ok(held96(c).room)
 c.room38.club=-1;assert.ok(!held96(c).room)
})
test('v96: each premium gives exactly what its card says',()=>{
 const c=career();all(c,80);held96(c)
 const on=id=>{const d=copy(c);d.b96={[id]:1};return d}
 // Coach: a tenth more from every training.
 const a=train35(copy(c),1,2).points,b=train35(on('coach'),1,2).points
 assert.ok(b>a&&b/a<1+worth96.drill+.02,'training '+a+' → '+b)
 // Team: three points of accuracy for the partners, in the club only.
 assert.ok(Math.abs((chemistry(on('team'),false).support-chemistry(c,false).support)*8-worth96.aim)<1e-9)
 assert.equal(chemistry(on('team'),true).support,chemistry(c,true).support)
 // Sponsors: a tenth more.
 assert.ok(Math.abs(sponsorFee(on('brands'),1e5)/sponsorFee(c,1e5)-(1+worth96.pay))<.001)
 // Dressing room: one action more in a club match, also above the limit.
 const room=copy(c);for(const key of keys38)room38(room).people[key].tie=100
 c.seed=room.seed=777
 assert.equal(g.setup(room).limit,g.setup(c).limit+worth96.turn)
})
test('v96: home and fans pay once after a match, and only while they are held',()=>{
 const c=career(3,true);all(c,80);c.energy=70;c.morale=60
 const plain=play(copy(c)),d=copy(c);kin37(d).family=kin37(d).friend=100;if(d.life?.since)d.ties[3]=100;d.ties[2]=100
 play(d)
 assert.equal(d.energy-plain.energy,worth96.rest)
 assert.equal(d.log.filter(t=>t.startsWith('Dom za plecami')).length,1)
 assert.equal(d.log.filter(t=>t.startsWith('Nazwisko na trybunach')).length,1)
 assert.ok(d.log.includes('Nazwisko na trybunach · morale +3'))
 assert.ok(plain.log.every(t=>!/Dom za plecami|Nazwisko na trybunach|Premia/.test(t)))
 // Away the stands stay silent.
 const away=career(3,false);all(away,80);away.ties[2]=100;away.morale=60;play(away)
 assert.ok(away.log.every(t=>!t.startsWith('Nazwisko na trybunach')))
 // Lost before the match: nothing is paid, and the journal said so once.
 const e=copy(c);kin37(e).family=kin37(e).friend=100;if(e.life?.since)e.ties[3]=100;held96(e);kin37(e).friend=70
 const had={...e.b96};assert.deepEqual(turn96(e,had),['Premia utracona · Dom za plecami']);assert.deepEqual(turn96(e,{...(e.b96||{})}),[])
 e.energy=70;const f=play(copy(e)),plain2=copy(c);kin37(plain2).friend=70;kin37(plain2).family=100;plain2.energy=70
 assert.equal(f.energy,play(plain2).energy)
})
test('v96: a career from before the update gets the premiums it already deserves and loses nothing',()=>{
 const c=career();all(c,100);delete c.b96
 const before=copy(c);held96(c)
 assert.deepEqual(Object.keys(c.b96).sort(),peaks96.map(p=>p.id).sort())
 const {b96,...rest}=c;assert.deepEqual(JSON.parse(JSON.stringify(rest)),(({b96,...x})=>x)(before))
 assert.deepEqual(held96({}),{});assert.deepEqual(view96({ties:[1,2,3]}).length,peaks96.length)
 assert.deepEqual(people96({},'home'),[])
})
