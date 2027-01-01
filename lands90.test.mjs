// v90: leagues of the Netherlands and Scotland, and an engine that reads its rules from data.
// node --test lands90.test.mjs
import './lands90-one.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {load,play,begin,checker} from './bot90.mjs'
import {teams,leagues as first21} from './season26.mjs'
import {clubs90,plan90} from './clubs90.mjs'
import {derbies90,leagues,lands,rules90,cups90,reserve90,isClub90,clubsOf90,leagueEvents90,places90,person90,player90,firstClub90,seatsOf90,enter90,rounds90,world90,newer90,tongue90,bars90} from './lands90.mjs'
import {ruleText90} from './rules95.mjs'
import {teamData,pairs,leaguePairs90,standings,athlete,team,academy,weights90,selection,upcoming,info,moves90,ladder90,bye90,firstLeg83} from './world.mjs'
import {final88,hosted90,nobody90,arena88} from './finals88.mjs'
import {courses37,foreign37,lonely37,times37,spend37} from './kin37.mjs'
import {ground50} from './side50.mjs'
import {look49} from './events49.mjs'
import {verdict40} from './world40.mjs'
import {place31,setup,codes90} from './career.mjs'
import {ahead63} from './last63.mjs'
import {stake38} from './stakes38.mjs'
import {derby88,classic88} from './rivals88.mjs'
import {seat88,record88,open88,book88Deal} from './fees88.mjs'
import {cloud57,sum57,seal90,open90} from './cloud57.mjs'
import {save361} from './poster361.mjs'
import {bundle} from './bundle.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
const ready=(origin,seasons,o={})=>{const wrong=[],{c}=play(g,{seed:origin*20+1,origin,nationality:g.nations.indexOf(lands[origin]),seasons,...o},checker(g,t=>wrong.push(t)));return {c,wrong}}
test('v90: numbers that stand in every save never move',()=>{
 assert.equal(teams.length,536);assert.equal(first21.length,21);assert.equal(firstClub90,692);assert.equal(player90,2000001)
 assert.deepEqual(leagues.slice(0,21),first21)
 assert.deepEqual(leagues.slice(21).map(l=>l[0]),['Liga Holenderska 3','Liga Holenderska 2','Liga Holenderska 1','Liga Szkocka 3','Liga Szkocka 2','Liga Szkocka 1'])
 // The first and the last club of each country. Later countries only follow after 771.
 assert.deepEqual([692,741,742,771].map(team),['Utrecht Werfkelder', 'Raalte Oogstfeest', 'Glasgow Riveters', 'Methil Seacoal']);assert.equal(teamData.length,772)
 assert.equal(new Set(teamData.map(t=>t[0])).size,772)
 // Eight guests from abroad have a league now and keep their numbers.
 assert.deepEqual(leagues.slice(21).flatMap(l=>l[3]).filter(id=>id<692).sort((a,b)=>a-b),[417,418,430,437,446,452,461,466])
 for(let d=21;d<leagues.length;d++)for(const id of leagues[d][3])assert.equal(teamData[id][3],lands[leagues[d][1]])
 // The eleven men of a club: nobody in two clubs, and a new one when somebody stops.
 const all=new Set();for(let id=692;id<772;id++)for(let j=0;j<11;j++)all.add(person90(id,j,1));assert.equal(all.size,880);assert.equal(Math.min(...all),player90)
})
test('v90: no two clubs of a country share their names, and no team has a surname twice',()=>{
 const c={season:1,world:{localNames:true,coeff:Array(lands.length).fill(9),power:teamData.map(()=>60)}}
 for(const season of [1,7,15,30])for(const land of [6,7]){
  c.season=season
  const all=new Map(),clubs=leagues.filter(l=>l[1]===land).flatMap(l=>l[3])
  for(const id of clubs){
   const men=Array.from({length:11},(_,j)=>{const at=id*11+j;return athlete(c,id>=firstClub90?person90(id,j,season):at+1+536*11*Math.floor((at*13%20+season-1)/20))})
   assert.ok(men.every(p=>!p.retired));assert.equal(new Set(men.map(p=>p.name.split(' ').at(-1))).size,11,team(id)+' '+season)
   for(const p of men)all.set(p.name,(all.get(p.name)||0)+1)
  }
  // At the start everybody has a name of his own but for four Dutchmen: 616 men, 612 names.
  const twice=[...all.values()].filter(n=>n>1).length
  assert.ok(season===1?twice<=(land===6?4:0):twice<clubs.length*11/10,lands[land]+' '+season+' '+twice)
 }
})
test('v90: the clubs fit the plan and every ladder closes',()=>{
 for(const p of plan90.slice(0,2)){
  const size=l=>l.ids.length,[three,two,one]=p.leagues
  assert.equal(new Set(p.leagues.flatMap(l=>l.ids)).size,p.leagues.reduce((n,l)=>n+size(l),0))
  for(const l of p.leagues)assert.equal((l.rule.split?l.rule.split.after:l.rule.rounds??2*(size(l)-1))%(size(l)-1),0,l.name)
  assert.equal(three.rule.up,two.rule.down);assert.equal(two.rule.up,one.rule.down)
  for(const [low,high] of [[three,two],[two,one]])for(const b of bars90.filter(b=>leagues[b.d][0]===low.name)){
   const own=b.seats.filter(([l])=>l===b.d).map(s=>s[1]).sort((x,y)=>x-y);assert.equal(own[0],low.rule.up+1);assert.deepEqual(b.seats.filter(([l])=>l===b.upper).map(s=>s[1]),[size(high)-high.rule.down])
   // Every step takes out half of those who play.
   let left=b.seats.length;for(const [i,n] of b.play.entries()){assert.ok(n<=left);left-=n/2}assert.equal(left,1)
  }
  assert.ok(p.reserves.every(id=>/ II$/.test(teamData[id][0])));assert.ok(!one.ids.some(reserve90))
 }
 for(const c of cups90){
  let left=lands.indexOf(teamData[leagues.find(l=>l[1]===c.land)[3][0]][3])===c.land?leagues.filter(l=>l[1]===c.land).flatMap(l=>l[3]).filter(id=>!reserve90(id)).length:0
  for(const n of c.play){assert.ok(n%2===0&&n<=left);left-=n/2}
  assert.equal(left,1,c.name);assert.equal(c.dates.length,c.play.length)
 }
 assert.deepEqual([places90(6),places90(7)],[[2,2,2],[0,1,1]])
 for(let id=692;id<772;id++)assert.ok(seatsOf90(id)>=500,team(id))
})
test('v90: a career in the Netherlands and one in Scotland keep every rule',()=>{
 for(const origin of [6,7]){
  const {c,wrong}=ready(origin,2),w=c.world
  assert.deepEqual(wrong,[],lands[origin]);assert.equal(c.season,3);assert.equal(w.version,world90);assert.equal(w.divisions.length,27)
  assert.deepEqual(leagueEvents90(w).map(t=>t.kind),Array(27).fill('league'))
  // Rounds: 34, 38 and 34 in the Netherlands, 36, 36 and 33+5 in Scotland.
  assert.deepEqual(w.events.slice(21,27).map(rounds90),[34,38,34,36,36,38])
 }
})
test('v90: a club plays 56 matches at most in the Netherlands and 62 in Scotland',()=>{
 // Three European cups: eight rounds, a play-off and three rounds of two legs, a final.
 const europe=8+2*4+1,most=(land,d,last)=>rounds90({rule90:rules90[d],ids:leagues[d][3]})+cups90.filter(c=>c.land===land).reduce((n,c)=>n+c.play.length-(c.late?.from||0),0)+europe
 assert.equal(most(7,26),62)
 // The Dutch clubs of the European cups rest in the first round of their cup.
 const cup=cups90.find(c=>c.land===6);assert.ok(50-cup.play[0]>=6);assert.equal(most(6,23)-1,56)
 // The same in a season that was played.
 const {c}=ready(7,2),count=new Map();let top=0
 play(g,{career:c,seed:141,origin:7,seasons:1},(name,c)=>{if(name!=='end')return
  for(const e of c.world.events)if(['league','cup','world','playoff'].includes(e.kind))for(const [a,b] of e.games)for(const id of [a,b])count.set(id,(count.get(id)||0)+1)
  for(const [ids,limit] of [[c.world.divisions[23],56],[c.world.divisions[26],62]])for(const id of ids){assert.ok(count.get(id)<=limit,team(id)+' '+count.get(id));top=Math.max(top,count.get(id))}})
 assert.ok(top>=45,'the best clubs play in Europe as well: '+top)
})
test('v90: the first club comes from the third level and is no reserve side',()=>{
 for(const origin of [6,7])for(let n=0;n<24;n++){
  const c={origin,trial:n%20,report:{seed:n*31},number:n,role:'Napastnik',ability:[40,40,40,40,40]},ids=[0,1,2].map(i=>academy(c,i))
  assert.equal(new Set(ids).size,3)
  for(const id of ids){assert.equal(leagues.findIndex(l=>l[3].includes(id)),origin===6?21:24);assert.ok(!reserve90(id))}
 }
})
test('v90: the table splits after 33 rounds, points stay and nobody crosses the line',()=>{
 const wrong=[],see=checker(g,t=>wrong.push(t));let looked=0
 play(g,{seed:141,origin:7,nationality:3,seasons:3},(name,c)=>{
  see(name,c)
  const t=c.world.events[26]
  if(t.round<33){assert.equal(leaguePairs90(t,33),undefined);assert.equal(t.parts90,undefined);return}
  if(t.round===33&&name==='match'){
   looked++
   const order=standings(t),points=id=>t.table[id][0]
   assert.deepEqual([...t.parts90[0]].sort(),order.slice(0,6).sort());assert.equal(points(order[0])>=points(order[5]),true)
   for(let k=33;k<38;k++){const round=leaguePairs90(t,k);assert.equal(new Set(round.flat()).size,12);for(const [a,b] of round)assert.equal(t.parts90[0].includes(a),t.parts90[0].includes(b))}
  }
  // The lower six never stand above the upper six, whatever they win.
  assert.deepEqual(standings(t).slice(0,6).sort(),[...t.parts90[0]].sort())
 })
 assert.deepEqual(wrong,[]);assert.ok(looked>0)
})
test('v90: three and four meetings: half of them at home',()=>{
 const ids=Array.from({length:12},(_,i)=>i),home={},meet={}
 for(let k=0;k<33;k++)for(const [a,b] of pairs(ids,k)){home[a]=(home[a]||0)+1;(meet[Math.min(a,b)+'-'+Math.max(a,b)]??=[]).push(a)}
 assert.ok(Object.values(home).every(n=>n===16||n===17));assert.ok(Object.values(meet).every(m=>m.length===3&&new Set(m).size===2))
 const ten=ids.slice(0,10),h={};for(let k=0;k<36;k++)for(const [a] of pairs(ten,k))h[a]=(h[a]||0)+1
 assert.ok(Object.values(h).every(n=>n===18))
})
// A career of the time before v90, begun by the game itself with the switch off.
const old=JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.LANDS90=0
const {load,play}=await import(${JSON.stringify(new URL('bot90.mjs',import.meta.url).href)}),g=await load(${JSON.stringify(here)});let n=0
class Stop extends Error{}
try{play(g,{seed:7,origin:1,seasons:3},(name,c)=>{if(name==='match'&&c.season===2&&++n===20){process.stdout.write(JSON.stringify(c));throw new Stop()}})}catch(e){if(!(e instanceof Stop))throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString())
test('v90: a running career ends its season as begun and gets the two countries with the next one',()=>{
 const c=structuredClone(old),names=c.world.events.map(e=>e.name).join(),power=c.world.power.slice(),wrong=[],see=checker(g,t=>wrong.push(t));let joined=0
 assert.equal(c.world.version,2);assert.equal(c.world.divisions.length,21);assert.equal(c.world.events[21].kind,'cup')
 play(g,{career:c,seed:7,origin:1,seasons:2},(name,c)=>{
  const w=c.world
  if(c.season===2){assert.equal(w.divisions.length,21);assert.equal(w.version,2);assert.equal(w.events.map(e=>e.name).join(),names)}
  if(name==='season'&&c.season===3){
   joined++
   assert.equal(w.divisions.length,27);assert.equal(w.version,world90)
   for(let d=21;d<27;d++)assert.deepEqual(w.divisions[d],leagues[d][3])
   // New clubs come with the strength of the plan, former guests with the one they have now.
   for(const id of [692,741,771])assert.equal(w.power[id],clubs90[id-692][4])
   for(const id of [417,437])assert.ok(Math.abs(w.power[id]-power[id])<=6)
  }
  see(name,c)
 })
 assert.equal(joined,1);assert.deepEqual(wrong,[]);assert.equal(isClub90(417,old.world),false);assert.equal(isClub90(417,c.world),true);assert.equal(clubsOf90(old.world).length,414);assert.equal(clubsOf90(c.world).length,502)
})
test('v90: a save of a newer game stays closed, on the phone and in the cloud',async()=>{
 const c=structuredClone(old);assert.equal(newer90(c),false);c.world.version=3;assert.equal(newer90(c),false)
 const future=structuredClone(old);future.world.version=world90+1;assert.equal(newer90(future),true)
 assert.match(save361(2,null,false,'#fff',true),/Zapis z nowszej wersji gry.*Zaktualizuj grę/);assert.doesNotMatch(save361(2,null,false,'#fff'),/nowszej/)
 // One cloud, phones with this game, and what package 88 does with a text it gets.
 const cells=new Map(),phone=device=>{
  const disk=new Map(),store=()=>({getItem:k=>disk.get(k)??null,setItem:(k,v)=>{disk.set(k,v)},removeItem:k=>{disk.delete(k)}})
  const ask=async(what,o={})=>{if(/start|heads/.test(what))return {works:true,device,heads:Object.fromEntries([...cells].map(([k,v])=>[k,v.head]))};if(what==='cloud.read')return cells.get(o.key)?.text;cells.set(o.key,{head:o.head,text:o.text});return 'ok'}
  return {disk,cloud:cloud57({ask,store,key:i=>'k'+i})}
 }
 const a=phone('iPhone'),b=phone('iPad'),three=JSON.stringify(c)
 a.disk.set('k1',three);await a.cloud.start()
 const copy=cells.get('career.1');assert.equal(copy.text,'v3|'+three);assert.equal(JSON.parse(copy.head).v,3);assert.equal(JSON.parse(copy.head).sum,sum57(three))
 assert.throws(()=>JSON.parse(copy.text),'package 88 finds no career in it')
 assert.deepEqual(open90(copy.text),[3,three]);assert.deepEqual(open90('{}'),[2,'{}']);assert.equal(seal90('{}',2),'{}')
 await b.cloud.start();assert.equal(b.disk.get('k1'),three)
 // Package 88 has put an older career there: the player is asked, nothing is taken by itself.
 const two=JSON.stringify(old);cells.set('career.1',{head:JSON.stringify({sum:sum57(two),at:9e15,name:old.name,number:old.number,season:9,played:9999,goals:1}),text:two})
 await b.cloud.news();assert.equal(b.disk.get('k1'),three);assert.ok(b.cloud.state.asks[1])
 // A game of the future has been here: this one leaves the copy and its own save alone.
 const later=JSON.stringify(future);cells.set('career.1',{head:JSON.stringify({sum:sum57(later),at:9e15,v:world90+1,name:'X',number:1,season:9,played:9999,goals:1}),text:seal90(later,world90+1)})
 a.disk.set('k1',JSON.stringify({...c,cash:c.cash+1}));await a.cloud.news()
 assert.equal(cells.get('career.1').text,seal90(later,world90+1));assert.equal(JSON.parse(a.disk.get('k1')).cash,c.cash+1);assert.deepEqual([a.cloud.state.newer,a.cloud.state.asks],[{1:true},{}])
 const empty=phone('new');await empty.cloud.start();assert.equal(empty.disk.get('k1'),undefined)
 // A newer save on the disk is neither sent nor replaced.
 const d=phone('back');d.disk.set('k2',later);await d.cloud.start();assert.equal(cells.has('career.2'),false);assert.equal(d.disk.get('k2'),later)
})
test('v90: every name a module of the page takes comes out of the bundle',()=>{
 const text=readFileSync(new URL('bundle.mjs',import.meta.url),'utf8'),list=/bundle\(\['count55'[^\]]*'hub'\]\)/.exec(text)[0].match(/'(\w+)'/g).map(s=>s.slice(1,-1))
 assert.ok(list.indexOf('lands90')>list.indexOf('clubs90')&&list.includes('names90'))
 for(const m of list)for(const [,names,from] of readFileSync(new URL(m+'.mjs',import.meta.url),'utf8').matchAll(/^import (\{.*\}) from '\.\/(\w+)\.mjs'/gm)){
  assert.ok(list.indexOf(from)>=0&&list.indexOf(from)<list.indexOf(m),m+' needs '+from)
  const made=/return \{(.*)\}\n\}\)\(\);$/.exec(bundle([from]))[1].split(',')
  for(const n of names.slice(1,-1).split(',').map(s=>s.trim().split(' as ')[0]).filter(Boolean))assert.ok(made.includes(n),m+' takes '+n+' from '+from)
 }
})
test('v90: England and Scotland speak one language, the Netherlands another',()=>{
 assert.deepEqual(['Szkocja','Anglia','Holandia'].map(tongue90),['Anglia','Anglia','Holandia'])
 const course=courses37.find(x=>x.id==='jezyk'),england=360,scotland=742,holland=692
 const at=(origin,me,langs)=>({origin,age:22,played:30,energy:90,cash:50,morale:60,log:[],season:2,ties:[50,50,50,0,50],kin37:{family:50,friend:50,seen:{family:0,friend:0},book:{},album:[],study:{},done:{},langs,land:{name:teamData[me][3],played:20}},world:{me,tenure:9}})
 const club=n=>leagues.find(l=>l[1]===n&&l[2]===1)[3][0]
 // From England to Scotland and back: abroad, but nobody needs a course or feels lonely.
 for(const [origin,me] of [[1,scotland],[7,club(1)]]){const c=at(origin,me);assert.ok(foreign37(c));assert.equal(course.when(c),false);assert.equal(lonely37(c),false)}
 for(const [origin,me] of [[1,holland],[7,holland],[6,scotland],[0,scotland],[0,club(1)]]){const c=at(origin,me);assert.ok(course.when(c));assert.ok(lonely37(c))}
 assert.equal(foreign37(at(7,scotland)),false)
 // Who has learnt it in one country speaks it in the other.
 assert.equal(course.when(at(0,scotland,['Anglia'])),false);assert.equal(course.when(at(0,club(1),['Anglia'])),false);assert.equal(course.when(at(0,holland,['Anglia'])),true)
 const c=at(0,scotland);c.kin37.study.jezyk=course.need-1
 assert.ok(times37(c).study.some(x=>x.id==='jezyk'))
})
test('v90: the Dutch final is at home for the club that owns the stadium, the Scottish ones are neutral',()=>{
 const t=(name,pair)=>({name,kind:'cup',round:5,phase:0,alive:pair,pairs:[pair]}),dutch='Puchar kraju · Holandia'
 assert.equal(info({power:[]},418).capacity,cups90.find(c=>c.name===dutch).final[2])
 assert.deepEqual([hosted90(t(dutch,[418,417])),nobody90(t(dutch,[418,417])),hosted90(t(dutch,[417,452])),nobody90(t(dutch,[417,452]))],[true,false,false,true])
 for(const name of ['Puchar kraju · Szkocja','Puchar ligi · Szkocja'])assert.ok(nobody90(t(name,[437,742]))&&!hosted90(t(name,[437,742])))
 assert.ok(nobody90(t('Puchar kraju · Anglia',[270,271])));assert.deepEqual(arena88(t(dutch,[417,452]),3),{city:'Rotterdam',country:'Holandia',capacity:47500})
 // In a career the owner of the stadium is always the host, whatever the draw says.
 let seen=0
 play(g,{seed:121,origin:6,seasons:3},(name,c)=>{
  const w=c.world,e=w.events.find(e=>e.name===dutch)
  if(name==='match'&&e.round===5&&e.drawn90!==5){e.alive=[452,418];e.mark=1}
  if(name==='end'&&e.mark){seen++;assert.deepEqual(e.games.at(-1).slice(0,2),[418,452])}
 })
 assert.ok(seen>1)
 // What the player sees: his own ground, a trip, or a neutral city.
 class Stop extends Error{}
 assert.throws(()=>play(g,{seed:121,origin:6,seasons:1},(name,c)=>{
  if(name!=='match')return
  const w=c.world,e=w.events.find(e=>e.name===dutch),i=w.events.indexOf(e);w.calendar=[[416,i]];e.round=5
  const as=(me,pair)=>{w.me=me;e.alive=pair.slice();e.pairs=[pair];return upcoming(c)}
  const home=as(418,[418,452]);assert.deepEqual([ground50(home),home.stage],['home','Finał'])
  const cfg=setup(c);assert.deepEqual([cfg.final32,cfg.venue,cfg.capacity,cfg.neutral50],[true,'stadium',47500,false])
  assert.equal(ground50(as(452,[418,452])),'away');assert.equal(setup(c).final32,true)
  assert.equal(ground50(as(452,[452,417])),'neutral');assert.equal(setup(c).arena88.city,'Rotterdam')
  throw new Stop()
 }),Stop)
})
test('v90: the award for the player of the year knows how strong a league is',()=>{
 const {c}=ready(6,1),w=c.world,value=weights90(w)
 assert.ok(value.slice(0,21).every(v=>v===1));assert.ok(value.slice(21).every(v=>v>.6&&v<=1))
 assert.ok(value[23]>value[26]&&value[23]<.97,'Dutch goals count for more than Scottish ones and less than those of the big leagues')
})
test('v90: small leagues: the red zone, the coach and the national team follow their size',()=>{
 const {c}=ready(7,1),w=c.world,look=(d,place)=>{
  const t=w.events[d],copy={...c,world:{...w,me:t.ids[0]}};t.round=20
  t.ids.forEach((id,i)=>{t.table[id]=[i===0?100-place*2+1:100-(i<place?i:i+1)*2,0,0,'']})
  assert.equal(standings(t).indexOf(w.divisions[d][0])+1,place);return look49(copy,{})
 }
 // Scotland: only the last two can go down. The Netherlands: three of 18, two of 20. The third level is safe.
 for(const [d,place,down] of [[26,10,false],[26,11,true],[25,8,false],[25,9,true],[23,15,false],[23,16,true],[22,18,false],[22,19,true],[24,10,false],[5,18,true],[5,17,false]])assert.equal(look(d,place).down,down,leagues[d][0]+' '+place)
 // Three places below the paper cost a coach his job in a league of ten, in a league of twenty they do not.
 const fate=(d,off)=>{
  const ids=leagues[d][3],me=ids[4],order=ids.filter(id=>id!==me);order.splice(4+off,0,me)
  const power=[];ids.forEach((id,i)=>{power[id]=90-i})
  const k={season:2,ties:[50,50,50],log:[],world:{me,power,divisions:leagues.map(l=>l[3]),coach40:{club:me,name:'X',style:0,since:1},events:[{kind:'league',ids,...(d>20?{rule90:rules90[d]}:{})}]}}
  return verdict40(k,{table:()=>order,rand:()=>.5,person:()=>'Y',team})
 }
 assert.deepEqual([[25,3],[26,3],[22,3],[5,3],[22,5],[5,5]].map(x=>fate(...x)),['zwolniony','zwolniony',undefined,undefined,'zwolniony','zwolniony'])
 // A player of the third level is not called up, one of the second can be.
 const call=d=>selection({...c,ability:[80,80,80,80,80],highStar:5,world:{...w,me:w.divisions[d][0],trust:90}})
 assert.match(call(24),/drugi poziom/);assert.doesNotMatch(String(call(25)),/drugi poziom/);assert.match(call(21),/drugi poziom/)
})
test('v90: derbies, transfer records and offers know the two countries',()=>{
 for(const [a,b] of derbies90){assert.ok(derby88(a,b)&&derby88(b,a));assert.equal(teamData[a][3],teamData[b][3]);assert.ok(isClub90(a)&&isClub90(b))}
 // The great matches: Amsterdam and Rotterdam, the two clubs of Glasgow.
 assert.deepEqual([classic88(452,418),classic88(437,742),classic88(417,418),derby88(466,437)],[true,true,false,false])
 const {c}=ready(6,2),w=c.world;open88(w)
 const club=d=>w.divisions[d].find(id=>!reserve90(id))
 for(const [d,seat] of [[23,[6,1]],[22,[6,2]],[21,[6,3]],[26,[7,1]],[25,[7,2]],[24,[7,3]]])assert.deepEqual(seat88(w,club(d)),seat)
 // The record of a league starts where the plan puts it and grows with a bigger deal only.
 const before=record88(w,club(23))[1];assert.ok(before>=31&&before<60);assert.ok(record88(w,club(26))[1]>=13);assert.ok(record88(w,club(22))[1]<before)
 book88Deal(w,club(23),before+9);assert.equal(record88(w,w.divisions[23].filter(id=>!reserve90(id))[1])[1],before+9)
 // A reserve side never makes an offer, and both countries do.
 const from=new Set()
 for(const origin of [6,7])play(g,{seed:origin*20+3,origin,seasons:3,style:'stay',skill:0},(name,c)=>{if(name==='market')for(const o of c.world.market.offers){assert.ok(!reserve90(o.id),team(o.id));from.add(teamData[o.id][3])}})
 assert.ok(from.has('Holandia')&&from.has('Szkocja'),[...from].join())
})
const careers90=[3,9,1,2,4,5,6,7,8,10,11,12].flatMap(seed=>[[6,seed],[7,seed]])
test('v90: the page of the competitions: the rounds of cups and play-offs, byes and the return match',()=>{
 const names=new Set(),told=new Set(),stakes=new Set();let ties=0
 // Which career reaches the play-offs is luck, so new ones are played until every kind of round was seen.
 const rests=['Zaczynacie od 1/8 finału','Wolny los. Gracie od następnej rundy.'],enough=()=>ties>2&&names.size>=2&&rests.some(x=>told.has(x))
 for(const [origin,seed] of careers90)if(!enough())play(g,{seed:origin*20+seed,origin,seasons:3,style:'stay'},(name,c)=>{
  const w=c.world
  if(name==='match'){
   const f=upcoming(c),t=f.t,list=ahead63(c)
   for(const e of w.events.filter(e=>e.kind==='cup'&&e.play90)){const b=bye90(e,w.me);if(b){told.add(b);assert.ok(e!==t,'a club that rests has no match')}}
   if(t.bar90){
    stakes.add(stake38(c,f).text);names.add(f.stage)
    // Nothing is drawn in the play-offs, so an unknown rival is told by the name of the round.
    for(const x of list)if(x.name===t.name&&x.opponent==null)assert.match(x.wait90,/baraży$/)
   }
   // The return is known from the first whistle: the same two clubs, the other ground.
   if(f.opponent!=null&&t.kind!=='national'&&firstLeg83(t)){ties++;const back=list.filter(x=>x.name===t.name)[1];assert.equal(back.opponent,f.opponent,t.name);assert.equal(back.home,!f.home)}
  }
  if(name==='end')for(const t of w.events.filter(e=>e.kind==='cup'||e.kind==='playoff')){
   const rounds=ladder90(t),all=rounds.slice().reverse().flatMap(r=>r[2])
   assert.deepEqual(all,t.games,t.name);assert.equal(new Set(rounds.map(r=>r[0])).size,rounds.length,t.name)
   if(t.kind==='cup')assert.deepEqual([rounds[0][0],rounds[1][0]],['Finał','Półfinał'],t.name)
   if(t.bar90){assert.deepEqual([rounds[0][0],rounds[1][0]],['Finał baraży · Rewanż','Finał baraży · Pierwszy mecz'],t.name);assert.deepEqual(rounds[0][1][0].slice(0,2),rounds[1][1][0].slice(0,2).reverse());assert.equal(rounds[0][3],rounds[1][1])}
  }
 })
 assert.ok(ties>2,'two-legged ties '+ties);assert.ok(rests.some(x=>told.has(x)),[...told].join())
 assert.ok(names.size>=2,[...names].join());for(const x of stakes)assert.ok(['Od tego dwumeczu zależy, w której lidze zagracie za rok','Mecz i rewanż. Zwycięzca dwumeczu gra dalej'].includes(x))
})
test('v90: the words under a table say what its rule does',()=>{
 assert.equal(ruleText90(20),undefined)
 for(const d of [21,22,23,24,25,26]){
  const r=rules90[d],[plain,bar='',extra='']=ruleText90(d),ties=bars90.find(b=>b.d===d),all=[plain,bar,extra].join(' '),above=leagues.findIndex(l=>l[1]===leagues[d][1]&&l[2]===leagues[d][2]-1),below=leagues.findIndex(l=>l[1]===leagues[d][1]&&l[2]===leagues[d][2]+1),size=leagues[d][3].length
  assert.equal(/Dwa pierwsze kluby awansują/.test(plain),r.up===2,leagues[d][0]);assert.equal(/Pierwszy klub awansuje/.test(plain),r.up===1)
  assert.equal(/ostatnie spadają|Dwa ostatnie kluby spadają/.test(plain),r.down===2);assert.equal(/ostatni spada|Ostatni klub spada/.test(plain),r.down===1);assert.equal(/nikt nie spada/.test(plain),!r.down)
  if(ties){const own=ties.seats.filter(([l])=>l===d).map(s=>s[1]).sort((x,y)=>x-y);assert.ok(bar.includes('Miejsca '+own[0]+'–'+own.at(-1)),bar);assert.equal(ties.seats.find(([l])=>l===above)[1],leagues[above][3].length-rules90[above].down,'the club above the relegated ones')}
  // The league above tells the same story from the other side.
  if(below>=0&&bars90.some(b=>b.d===below))assert.ok(/przedostatni|Trzeci klub od końca|Przedostatni/.test(all),all);assert.ok(size-r.down>0)
 }
})
test('v90: two clubs of one city have different letters on the scoreboard',()=>{
 for(const land of [6,7]){
  const clubs=leagues.filter(l=>l[1]===land).flatMap(l=>l[3]);let same=0
  for(const a of clubs)for(const b of clubs)if(a<b&&team(a).slice(0,3)===team(b).slice(0,3)){same++;const [x,y]=codes90(team(a),team(b));assert.notEqual(x,y,team(a)+' '+team(b));assert.ok(x.length===3&&y.length===3)}
  assert.ok(same>5)
 }
 assert.deepEqual(codes90('Glasgow Cranes','Glasgow Riveters'),['CRA','RIV'])
})
// Found by three readers of the first version.
import {tools40} from './world.mjs'
import {window40} from './world40.mjs'
import {matchDay31} from './weather.mjs'
import {kit90} from './career.mjs'
import {next361,poster361} from './poster361.mjs'
import {ending82} from './grammar78.mjs'
import {set44,say44} from './lang44.mjs'
const days=(season,date)=>Math.round(matchDay31(season,date)/864e5)
test('v90: no club of the two countries plays two days in a row at home',()=>{
 const fresh=begin(g,{seed:141,origin:7}).world
 for(const land of ['Holandia','Szkocja']){
  const d=lands.indexOf(land),own=fresh.events.map((e,i)=>({e,i})).filter(({e,i})=>i<leagues.length?leagues[i][1]===d:e.name.endsWith('· '+land)||e.kind==='playoff'&&leagues[e.d][1]===d)
  assert.equal(own.filter(x=>x.e.kind==='league').length,3);assert.ok(own.some(x=>x.e.kind==='cup'))
  const when=own.map(x=>[x.e,fresh.calendar.filter(k=>k[1]===x.i).map(k=>k[0])])
  for(const [a,x] of when)for(const [b,y] of when)if(a!==b&&!(a.kind==='league'&&b.kind==='league')&&!(a.kind==='playoff'&&b.kind==='playoff'))for(const m of x)for(const n of y)for(const season of [1,2,3,4])
   assert.ok(Math.abs(days(season,m)-days(season,n))>=2,a.name+' '+m+' / '+b.name+' '+n)
  // The play-offs: a match every three days, both legs and all rounds.
  for(const [e,x] of when)if(e.bar90)for(let i=1;i<x.length;i++)for(const season of [1,2,3,4])assert.ok(days(season,x[i])-days(season,x[i-1])>=3,e.name+' '+x)
 }
})
test('v90: more clubs, more deals in a summer, and ninety for the clubs of before',()=>{
 const now=begin(g,{seed:3,origin:6}),was=structuredClone(old);assert.equal(clubsOf90(was.world).length,414)
 assert.equal(window40(was,tools40).length,90)
 const deals=window40(now,tools40);assert.equal(clubsOf90(now.world).length,502);assert.equal(deals.length,110)
})
test('v90: the two countries join and everybody keeps his name',()=>{
 const c=structuredClone(old),names=new Map(),men=w=>[...w.rosters.flatMap(r=>r||[]),...Object.keys(w.records).map(k=>+k.split('.')[1]),...w.history.flatMap(h=>h.history.flatMap(r=>r.slice(2).filter(Boolean).map(x=>x[0])))].filter(id=>id>0)
 for(const id of men(old.world))names.set(id,athlete(old,id).name)
 play(g,{career:c,seed:7,origin:1,seasons:2})
 assert.deepEqual(c.world.since90,{6:3,7:3});assert.ok(names.size>5000)
 for(const [id,name] of names)assert.equal(athlete(c,id).name,name,'man '+id)
 for(const id of men(c.world))assert.doesNotMatch(athlete(c,id).name,/undefined/)
 // The men of the national teams of the two countries, who had no names at all for a while.
 for(const n of ['Holandia','Szkocja'])for(let j=0;j<11;j++)assert.doesNotMatch(athlete(c,1+tools40.nations[g.nations.indexOf(n)]*11+j).name,/undefined/)
 // Who starts at a former guest after the join is a Dutchman or a Scot by name. A new career has nothing to keep.
 let changed=0;for(const club of [417,418,430,446,452,461,437,466])for(let j=0;j<11;j++){const at=club*11+j,turn=s=>Math.floor((at*13%20+s-1)/20);if(turn(c.season)>turn(2)&&athlete(c,1+at+5896*turn(c.season)).name!==athlete(old,1+at+5896*turn(c.season)).name)changed++}
 assert.ok(changed>0);assert.equal(begin(g,{seed:3,origin:6}).world.since90,undefined)
})
test('v90: the old coach never calls from a reserve side',()=>{
 const {c}=ready(6,1),w=c.world,ids=w.divisions[22],me=ids.find(id=>!reserve90(id)),called=new Set()
 // Everybody within reach of the call plays in the league of the reserve sides.
 w.me=me;w.power=w.power.map((p,id)=>ids.includes(id)?60:20);w.power[me]=52
 const table=ids.filter(id=>id!==me);table.unshift(me)
 for(let i=0;i<40;i++){
  const k={season:2,ties:[90,50,50],log:[],world:{...w,call40:undefined,coach40:{club:me,name:'X',style:0,since:1}}};let n=0
  assert.equal(verdict40(k,{table:()=>table,rand:()=>n++?i/40:.2,person:()=>'Y',team}),'awans');called.add(k.world.call40.club)
 }
 assert.ok(called.size>5);for(const id of called)assert.ok(!reserve90(id),team(id))
})
test('v90: the page of a cup tells about reserve sides and late clubs what is true',()=>{
 const page=readFileSync(new URL('hub.mjs',import.meta.url),'utf8')
 assert.match(page,/cup\?\.main&&leagues\.some\(l=>l\[1\]===cup\.land&&l\[3\]\.some\(reserve90\)\)\?'Drużyny rezerw nie grają w pucharze kraju\.'/)
 assert.deepEqual([6,7].map(land=>leagues.some(l=>l[1]===land&&l[3].some(reserve90))),[true,false])
 // Four clubs come late to both cups of Scotland, whoever of them plays in Europe.
 assert.ok(page.includes('Cztery kluby wchodzą do pucharu kraju od 1/8 finału'))
 const w=begin(g,{seed:141,origin:7}).world;let cups=0
 for(const cup of cups90.filter(x=>x.late)){const t=w.events.find(e=>e.name===cup.name);assert.equal(t.ids.filter(id=>enter90(t,id)===cup.late.from).length,4,cup.name);assert.equal(t.play90[cup.late.from],/kraju/.test(cup.name)?16:8);cups++}
 assert.equal(cups,2)
})
test('v90: two teams never look like one on the pitch',()=>{
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),far=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i])),of=id=>({color:teamData[id][1],accent:teamData[id][2]})
 for(const [,,,ids] of leagues)for(const a of ids)for(const b of ids)if(a!==b){
  const k=kit90(of(a),of(b),a,b);assert.deepEqual([k.away,k.awayTrim].sort(),[of(b).color,of(b).accent].sort());assert.equal(k.styles[0],a%4)
  // Halves of the same two colours, the other way round.
  // v91: stripes, hoops and sashes too.
  if(k.styles[0]===k.styles[1])assert.ok(far(k.away,k.homeTrim)>=96||far(k.awayTrim,k.home)>=96,team(a)+' '+team(b))
  else if(a%4===b%4)assert.equal(k.styles[1],a%4===1?0:1)
 }
 assert.deepEqual([[731,739],[715,707],[711,723]].map(([a,b])=>kit90(of(a),of(b),a,b).styles),[[3,1],[3,1],[3,1]])
 // Royal blue and navy, both with red: the visitors change.
 assert.equal(kit90(of(755),of(762),755,762).away,of(762).accent)
 assert.deepEqual(kit90({color:'#111111',accent:'#ffffff'},{color:'#eeeeee',accent:'#dd1122'},0,1),{home:'#111111',homeTrim:'#ffffff',away:'#eeeeee',awayTrim:'#dd1122',styles:[0,1]})
})
test('v90: play-offs of two legs are told once and in short on the first page and on the poster',()=>{
 let seen=0
 for(const [origin,seed] of careers90)if(!seen)play(g,{seed:origin*20+seed,origin,seasons:3,style:'stay'},(name,c)=>{
  if(name!=='match'||seen>3)return
  const f=upcoming(c);if(!f.t.bar90)return
  seen++;const stake=stake38(c,f),strip=next361(f,new Date(0),stake),cfg=setup(c),poster=poster361(c,f,cfg,cfg.weather||{hour:'20:00',label:'Bezchmurnie',temp:9,wind:0},new Date(0),'0',stake,'')
  assert.match(strip,/stake39/);assert.doesNotMatch(strip,/<em>/);assert.ok(strip.includes('<small>'+f.stage+'</small>'),strip)
  assert.match(poster,new RegExp('<small>[^<]*1970 · '+f.stage+'</small><h1>Baraż</h1>'))
 })
 assert.ok(seen>0)
})
test('v90: the button of the match stands above the bar at the bottom, and long titles get their lines',()=>{
 const page=readFileSync(new URL('hub.mjs',import.meta.url),'utf8'),look=readFileSync(new URL('hub.template',import.meta.url),'utf8')
 assert.match(page,/go\.getBoundingClientRect\(\)\.bottom<=\(h\.querySelector\(':scope>nav'\)/)
 assert.match(look,/\.sheet header\{[^}]*height:auto;min-height:54px\}/);assert.match(look,/@media\(max-width:350px\)\{\.home35 \.stats26\{grid-template-columns:2fr 1fr 1fr\}/)
})
test('v90: Turkish endings after the second team of a club, and a French medal inside a list',()=>{
 assert.deepEqual(['in','den','e'].map(k=>'Amsterdam Grachten II'+ending82('Amsterdam Grachten II',k)),['Amsterdam Grachten II’nin','Amsterdam Grachten II’den','Amsterdam Grachten II’ye'])
 assert.equal('Madrid Sol B'+ending82('Madrid Sol B','den'),'Madrid Sol B’den');assert.equal('Torino Mole U23'+ending82('Torino Mole U23','de'),'Torino Mole U23’te')
 set44('fr','EUR');const list=say44('Odznaki · Gole w meczu · 3, Wygrane różnicą min. 3 goli · 5');set44('pl','PLN')
 assert.match(list,/Victoires par 3 buts ou plus · 5$/);assert.doesNotMatch(list,/różnicą/)
})
test('v90: a comment taken out of the page is never a line of a text',()=>{
 const used=new Set([...readFileSync(new URL('bundle.mjs',import.meta.url),'utf8').matchAll(/'(\w+)'/g)].map(m=>m[1]));let lines=0
 for(const name of used){
  let text;try{text=readFileSync(new URL(name+'.mjs',import.meta.url),'utf8')}catch{continue}
  let open=0;for(const line of text.split('\n'))if(line.startsWith('// ')){lines++;assert.ok(open%2===0,name+': '+line)}else open+=line.split('`').length-1
 }
 assert.ok(lines>1000);assert.doesNotMatch(bundle(['lands90']),/^\/\/ /m)
})
test('v91: a champion never plays in a lower European cup than the winner of the national cup',()=>{
 const {c}=play(g,{seed:141,origin:7,nationality:g.nations.indexOf('Szkocja'),seasons:1,style:'stay'}),w=structuredClone(c.world),land=lands.indexOf('Szkocja')
 const top=lands.map((n,i)=>w.divisions[leagues.findIndex(l=>l[1]===i&&l[2]===1)]),[first,second,,fourth]=top[land]
 let cup=w.events.find(e=>e.name==='Puchar kraju · Szkocja');if(!cup)w.events.push(cup={kind:'cup',name:'Puchar kraju · Szkocja'})
 const seats=winner=>{cup.winner=winner;const e=g.europe22(w,top).map(ids=>ids.filter(id=>top[land].includes(id)));return e}
 assert.deepEqual(places90(land),[0,1,1])
 assert.deepEqual(seats(fourth),[[],[first],[fourth]]);assert.deepEqual(seats(first),[[],[first],[second]]);assert.deepEqual(seats(undefined),[[],[first],[second]])
 // The Netherlands have places above: there the cup winner keeps the way into the second cup.
 const n=lands.indexOf('Holandia'),dutch=w.events.find(e=>e.name==='Puchar kraju · Holandia')
 if(dutch){dutch.winner=top[n][7];assert.ok(g.europe22(w,top)[1].includes(top[n][7]))}
})
