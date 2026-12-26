import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume} from './career.mjs'
import {prime80,promise80,overall,team,tools40} from './world.mjs'
import {fame31,famed31,role31,roles31,shortlist31,reason31} from './transfers31.mjs'
import {summerPage40} from './world40.mjs'
import {trophy52} from './gala52.mjs'
import {words44} from './words44.mjs'
import {names80,name80} from './names42.mjs'
import {badges} from './stories.mjs'
// Two seasons of a Pole who scores in every match; his country is the strongest one.
const champion=()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;let n=0
 for(let year=0;year<2;year++){
  for(let i=0;i<160;i++){
   const w=c.world
   w.power[w.me]=88;w.power[w.nation]=140
   c.seed=8e6+n++
   settle(c,{seed:c.seed,rating:9,score:[6,0],success:3,goals:4,assists:1,energyUsed:0})
   delete c.story;c.energy=100
   if(w.end)break
   resume(c)
  }
  if(!year)resume(c)
 }
 return c
}
const c=champion()
test('v80: the winner of the Crystal Football is offered the first eleven, never the bench',()=>{
 const a=c.archive.at(-1),offers=c.world.market.offers
 assert.ok(a.honors.includes('Kryształowa Piłka')&&a.honors.includes('Mistrzostwa Europy'),a.honors.join())
 assert.ok(overall(c)<70,'he is still far below the level of the giants')
 assert.ok(offers.length)
 for(const o of offers){
  assert.equal(o.role,0,team(o.id));assert.equal(o.bench,false)
  assert.match(o.why,/Kryształow|Najlepszy piłkarz świata|zna cię|domu/)
 }
 // The same numbers without the prize would mean the bench of the strongest club.
 assert.ok(role31(97,50.8,100)>1);assert.equal(role31(97,50.8,100,fame31(['Kryształowa Piłka'])),0)
})
test('v80: other great prizes open the door too, small ones do not',()=>{
 assert.equal(fame31(['Kryształowa Piłka','Najlepszy w lidze'],2),3)
 assert.equal(fame31(['Kryształowy But · Świat'],1),2);assert.equal(fame31(['Zawodnik turnieju · Mistrzostwa Europy'],3),2)
 assert.equal(fame31([prime80(1)],1),2);assert.equal(fame31([prime80(2),'Najlepszy w lidze'],2),0)
 assert.equal(fame31(['Najlepszy w lidze'],1),1);assert.equal(fame31(['Gol sezonu','Awans','Jedenastka sezonu'],1),0);assert.equal(fame31(undefined,1),0)
 assert.deepEqual([0,1,2,3].map(r=>famed31(r,2)),[0,1,1,1]);assert.deepEqual([0,1,2,3].map(r=>famed31(r,1)),[0,0,1,2]);assert.deepEqual([0,1,2,3].map(r=>famed31(r)),[0,1,2,3])
 const clubs=[{id:1,power:97,country:1},{id:2,power:95,country:2}],from={reach:99,country:0,salt:3,ability:50,output:90}
 assert.ok(shortlist31(clubs,from).every(o=>o.role>1));assert.ok(shortlist31(clubs,{...from,fame:3}).every(o=>o.role===0))
 assert.doesNotMatch(reason31({role:'Napastnik',goals:3,assists:1,games:20,rating:6.5,honors:[],age:20,output:30},{id:4},2),/Kryształow/)
})
test('v80: a window already open in a save keeps the promise, once',()=>{
 const p=structuredClone(c),o=p.world.market.offers.find(o=>!o.loan)
 o.role=3;o.bench=true;o.salary=72
 promise80(p);assert.equal(o.role,0);assert.equal(o.bench,false);assert.equal(o.salary,Math.round(72*roles31[0].pay/roles31[3].pay))
 const paid=o.salary;promise80(p);assert.equal(o.salary,paid)
 const q=structuredClone(c),x=q.world.market.offers.find(o=>!o.loan);q.archive.at(-1).honors=['Awans'];x.role=2;promise80(q);assert.equal(x.role,2)
})
test('v80: champions of Europe are the golden generation of that summer',()=>{
 const p=structuredClone(c),nation=p.world.nation
 resume(p)
 const news=p.world.saga40.news.filter(x=>x.kind==='kadra')
 assert.equal(news.length,1);assert.equal(news[0].id,nation);assert.match(news[0].text,/^Mistrzowie Europy\./)
 assert.equal(p.world.saga40.clubs[nation].kind,'kadra')
 const page=summerPage40(p,{...tools40,esc:String}),first=page.match(/<article.*?<\/article>/)[0]
 assert.ok(first.includes('Złote pokolenie kadry')&&first.includes(team(nation))&&first.includes('mine40'),first)
})
test('v80: the best player of all leagues of one level has a name that says so',()=>{
 const a=c.archive.at(-1),label=prime80(a.tier)
 assert.ok(a.winners[label]);assert.ok(!Object.keys(a.winners).includes('Gracz klasy'))
 assert.deepEqual([1,2,3].map(prime80),['Piłkarz roku · Najwyższe ligi','Piłkarz roku · Drugie ligi','Piłkarz roku · Trzecie ligi'])
 assert.equal(trophy52(label),'obelisk')
 for(const x of ['Piłkarz roku','Najwyższe ligi','Drugie ligi','Trzecie ligi'])assert.ok(words44.includes('\n'+x+'|'),x)
})
test('v80: a career saved with the old names keeps every award, medal and title',()=>{
 const back={'Najlepszy w klubie':'Gracz klubu','Najlepszy w lidze':'Gracz ligi','Lider kanadyjskiej':'Lider G+A','Dotrzymane obietnice':'Słowo honoru','Styl gry':'Pasek'}
 const old=t=>{for(const [a,b] of Object.entries(back))if(t===a||t.startsWith(a+'-')||t.startsWith(a+' · '))return b+t.slice(a.length);return t}
 const keys=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[old(k),v])),p=structuredClone(c),won=x=>badges(x).filter(b=>b.won).map(b=>b.id)
 p.archive.forEach(a=>{a.honors=a.honors.map(old);a.winners=keys(a.winners)});p.badgeBook=keys(p.badgeBook)
 p.titles43={open:['Król strzelców','Kryształowy'],pick:'Kryształowy'};p.badgeNotice=['Pasek · Playmaker · 1'];p.log=['Odznaki · Gracz klubu · 1, Awans · 1']
 assert.notDeepEqual(p.archive,c.archive)
 names80(p);assert.deepEqual(p.archive,c.archive);assert.deepEqual(p.badgeBook,c.badgeBook);assert.deepEqual(won(p),won(c))
 assert.equal(p.titles43.pick,'Zdobywca Kryształowej Piłki');assert.ok(p.titles43.open.includes(p.titles43.pick))
 assert.deepEqual(p.badgeNotice,['Styl gry · Playmaker · 1']);assert.deepEqual(p.log,['Odznaki · Najlepszy w klubie · 1, Awans · 1'])
 // The shoe and other names that only begin alike stay, and the second reading changes nothing.
 for(const t of ['Kryształowy But','Po latach juniorzy pytają','Gracz ligi mistrzów'])assert.equal(name80(t),t)
 const once=JSON.stringify(p);names80(p);assert.equal(JSON.stringify(p),once)
 for(const id of ['Najlepszy w klubie-1','Najlepszy w lidze-1'])assert.equal(badges(c).find(b=>b.id===id).tab,'Sezon')
})
