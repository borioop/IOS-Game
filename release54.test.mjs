// v54: a career that can go wrong. The rules live in risk54.mjs.
import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,resume,setup,bench,absent,sick54,skip,activity,reserveTraining,trustNeeded31,recovery} from './career.mjs'
import {aims54,drift54,steep54,rotated54,start54,top54,left54,extra54,minutes54,call54,bars54,armband54,caps54,worth54,years54,cut54,release54,silence54,counters54,odds54,fall54} from './risk54.mjs'
import {upcoming,selection,value} from './world.mjs'
import {negotiate,cost54,raise22} from './contracts.mjs'
import {train35,full35,peak54,potential35} from './growth35.mjs'
import {homeRest54,shopSetup,sponsorFee} from './shop.mjs'
import {wage35} from './money35.mjs'
import {reach31} from './transfers31.mjs'
import {candidates37} from './kin37.mjs'
const make=(o={})=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;return Object.assign(c,o)}
const marks=(...r)=>r.map(rating=>({rating,kind:'league',season:1}))
const next=c=>{if(c.stage!=='hub'){delete c.story;resume(c)}}
const play=(c,o={})=>{c.seed??=4+c.played;const r={seed:c.seed,score:[1,1],goals:1,assists:0,success:4,attempts:6,rating:7.4,passes:4,completedPasses:3,shots:2,onTarget:1,wonDuels:0,duels:0,minutes:90,energyUsed:20,actions:[],timeline:[],workRate:'medium',...o};settle(c,r);return r}
test('the bars follow the last five ratings in both directions',()=>{
 const c=make();c.history=marks(5,5,5,5,5);const low=aims54(c);c.history=marks(8.5,8.5,8.5,8.5,8.5);const high=aims54(c)
 for(let i=0;i<5;i++)assert.ok(high[i]>=low[i]&&low[i]>=10&&high[i]<=90,i+'')
 assert.ok(high[0]-low[0]>50)
 assert.ok(drift54(0,90,40)<0&&drift54(0,30,80)>0&&drift54(0,60,60)===0)
 // One match never moves a bar by itself more than a few points.
 for(let i=0;i<5;i++)for(let v=0;v<=100;v+=5)for(let a=0;a<=100;a+=5)assert.ok(Math.abs(drift54(i,v,a))<=5)
})
test('the last points are the hardest and nothing gets stuck at a hundred',()=>{
 assert.equal(steep54(40,55),55);assert.equal(steep54(60,50),50);assert.ok(steep54(85,95)<92);assert.ok(steep54(97,107)<=99)
 const c=make();c.ties=[60,60,60,0,0];c.energy=100
 const seen=[]
 for(let k=0;k<60;k++){next(c);if(absent(c)){skip(c);continue}play(c,{rating:8.6,goals:2,success:6,score:[3,0]});c.energy=100;seen.push([...c.ties.slice(0,3),c.morale]);if(c.world.end)break}
 // v65: a brace in every match may carry a bar all the way, because a good match
 // never takes anything back. The first ordinary one does.
 assert.ok(seen.at(-1).every(x=>x>=70),seen.at(-1)+'')
 const high=[...c.ties.slice(0,3),c.morale]
 if(!c.world.end){next(c);if(!absent(c)){play(c,{rating:6.3,goals:0,assists:0,success:1,completedPasses:0,score:[1,1]});[...c.ties.slice(0,3),c.morale].forEach((v,i)=>{if(high[i]>=90)assert.ok(v<high[i],'pasek '+i+' '+high[i]+' → '+v)})}}
 // A bad month is felt.
 const top=c.ties[0];for(let k=0;k<5&&!c.world.end;k++){next(c);if(absent(c))skip(c);else play(c,{rating:4.8,goals:0,success:0,completedPasses:0,score:[0,2]})}
 if(!c.world.end)assert.ok(c.ties[0]<=top-15,top+' '+c.ties[0])
})
test('rotation: rarer near the first team, never two benches in a row',()=>{
 const c=make(),need=45,share=t=>{let n=0,last=false;for(let k=0;k<600;k++){c.played=k;const now=!start54(c,t,need);assert.ok(!(now&&last),'twice');last=now;n+=now}return n/600}
 const [low,high]=[share(46),share(62)];assert.ok(low>high&&low>.2&&low<.5,low+' '+high);assert.equal(share(top54(need)),0)
 c.played=3;for(const t of [45,55,64])assert.equal(rotated54(c,t,need),rotated54(c,t,need))
 assert.equal(start54(c,44,45),false);assert.ok(top54(62)===70)
})
test('left out of the squad: training stays open and wins the trust back',()=>{
 const c=make();c.world.tenure=10;c.ties[0]=5;c.energy=90
 assert.match(left54(c),/decyzja trenera/);assert.equal(sick54(c),'');assert.equal(absent(c),left54(c))
 assert.ok(reserveTraining(c,0));activity(c,0,2)
 const trust=c.ties[0];skip(c);assert.equal(c.ties[0],trust+5);assert.ok(c.report.left54);assert.equal(c.report.skipped,true)
 // Nobody is lost for ever, even without training.
 let n=0;const d=make();d.world.tenure=10;d.ties[0]=0;while(n++<40&&d.ties[0]<25){next(d);if(absent(d))skip(d);else play(d,{rating:5,goals:0,success:0,completedPasses:0,score:[0,1]})}
 assert.ok(n<14,n+'')
 // A newcomer always gets his first matches.
 const e=make();e.ties[0]=5;e.world.tenure=1;assert.equal(left54(e),'')
})
test('a substitute gets his share of chances, never none',()=>{
 for(let e=46;e<=83;e++){const n=minutes54(9,e);assert.ok(n>=3&&n<=9);if(e>46)assert.ok(n<=minutes54(9,e-1))}
 assert.equal(minutes54(7.4,0),7);assert.equal(extra54(85),1);assert.equal(extra54(84),0)
 const c=make();c.ties[0]=20;c.world.tenure=1;assert.ok(bench(c));assert.ok(setup(c).limit>=3)
})
test('the national team: form decides, and its bars are its own',()=>{
 const c=make();c.world.trust=45
 c.history=marks(6,6,6,6,6);assert.match(call54(c),/potrzeba 6,5/);c.history=marks(7,7,7,7);assert.equal(call54(c),'')
 c.age=35;assert.match(call54(c),/odmładza/);c.age=25
 c.history=[...marks(7.5,7.5,7.5,7.5,7.5),...[1,2,3].map(()=>({rating:5,kind:'national'}))];assert.match(call54(c),/wracasz do klubu/)
 c.history.push(...marks(8,8,8,8,8,8,8,8));assert.equal(call54(c),'','after eight club matches the door is open again')
 c.world.trust=10;assert.match(call54(c),/stawia na innych/)
 assert.deepEqual(bars54(c,false),c.ties.slice(0,3));assert.equal(bars54(c,true)[0],10)
 assert.equal(caps54(2),3);assert.equal(caps54(200),50);assert.equal(armband54(2),1);assert.equal(armband54(200),20)
})
test('a match for the country does not touch the club',()=>{
 const c=make();let f,n=0
 c.world.trust=60
 while((next(c),f=upcoming(c))&&!f.national&&n++<60){if(absent(c)){skip(c);continue}c.energy=95;c.ability=[80,80,80,80,80];play(c,{rating:8.6,goals:3,success:7,score:[4,0]})}
 if(!f?.national)return assert.fail('no call in '+n+' matches: '+selection(c))
 c.energy=90
 const club=c.ties.slice(0,3),trust=c.world.trust,r=play(c,{rating:4.5,goals:0,success:0,completedPasses:0,score:[0,3]})
 assert.deepEqual(r.summary.names54,['Selekcjoner','Drużyna narodowa','Kibice kadry'])
 assert.deepEqual(c.ties.slice(0,3),club);assert.ok(c.world.trust<trust)
 assert.equal(r.summary.before.ties[0],trust);assert.equal(r.summary.after.ties[0],c.world.trust)
 for(let k=0;k<3;k++){const sum=r.why47.filter(x=>x.i===k).reduce((n,x)=>n+x.d,0);assert.ok(Math.abs(sum-(r.summary.after.ties[k]-r.summary.before.ties[k]))<.6,k+' '+sum)}
})
test('talks: a stronger card helps, the club answers, nobody knows for sure',()=>{
 const c=make();c.ties[0]=80;const t={changes:{}}
 for(const cost of [1,2,3]){const p=[1,2,3].map(s=>odds54(c,t,cost,s));assert.ok(p[0]<p[1]&&p[1]<p[2]&&p[0]>=.05&&p[2]<=.96)}
 const cards=[['Gole w sezonie · 12',3],['Staż w klubie · 90',3],['Forma · 8',3]];const old=make({age:33});old.form=-2
 const list=counters54(old,cards,6);assert.equal(list.length,2);assert.equal(cards.reduce((n,a)=>n+a[1],0),7);assert.ok(list.every(x=>/^„.*”$/.test(x.text)))
 // The answer is the same after a restart; across many careers it is not.
 let yes=0,no=0,half=0
 for(let k=0;k<60;k++){
  const d=make();d.number=k+1;d.played=30;d.world.tenure=30;d.ties[0]=78;d.history=marks(8,8,8,8,8);d.goals=12;d.highStar=5
  negotiate(d,'open');if(!d.world.talk)continue
  const i=d.world.talk.cards.findIndex(a=>a&&a[1]>1);if(i<0)continue
  const copy=structuredClone(d);negotiate(d,'bid','salary',i);negotiate(copy,'bid','salary',i);assert.deepEqual(d.world.talk,copy.world.talk)
  const got=d.world.talk?.changes.salary;if(!got)no++;else if(got<raise22(copy,'salary'))half++;else yes++
 }
 assert.ok(yes>8&&no>3,[yes,half,no].join());assert.equal(cost54('salary'),3)
})
test('age: value, pay, reach and the ceiling come down, and one day the phone is silent',()=>{
 for(let a=20;a<39;a++){assert.ok(worth54(a)>=worth54(a+1));assert.ok(wage35({interest:80,power:90,star:9,age:a+1})>=wage35({interest:80,power:90,star:9,age:a})||a>=30)}
 assert.ok(wage35({interest:80,power:90,star:9,age:36})<.65*wage35({interest:80,power:90,star:9,age:30}))
 assert.ok(reach31({league:75,output:90,age:37,ability:75})<reach31({league:75,output:90,age:29,ability:75})-12)
 assert.deepEqual([years54(30,0,0),years54(31,3,0)],[0,0]);assert.ok(years54(36,0,0)>years54(36,3,0));assert.ok(fall54(36,0)>fall54(36,3))
 assert.equal(cut54(50,100,34),70);assert.equal(cut54(90,100,34),90);assert.equal(cut54(50,100,28),100)
 const c=make({age:35});c.scout35=90;assert.ok(peak54(c,0)<peak54(c,3)&&peak54(c,3)<potential35(c))
 let quiet=0;for(let k=0;k<200;k++){const d=make({age:36});d.number=k;quiet+=silence54(d,15)}assert.ok(quiet>60&&quiet<200,quiet+'')
 assert.equal(silence54(make({age:33}),0),false)
 const d=make({age:34});d.ties[0]=30;assert.ok(release54(d,20));d.ties[0]=80;assert.ok(!release54(d,70))
 assert.ok(value(make({age:35}))<.4*value(make({age:26})))
})
test('things help, but they do not play for anyone',()=>{
 const c=make();c.shop={wear:0,pairs:{},life:{road:4,estate:3,home:true,flat:true,bike:true,spa35:true,durability:90},staff:{},deals:{}}
 assert.equal(homeRest54(c),16)
 const base={attrs:{speed:.5,technique:.5,composure:.5,strength:.5,acceleration:.5},free:.5}
 c.shop.wear=1;c.shop.pairs={1:{left:9,q:0}};const s=shopSetup(c,structuredClone(base)).attrs;assert.ok(s.speed>.54&&s.speed<.56,s.speed+'')
 const plain=make(),coach=make();coach.shop={wear:0,pairs:{},life:{},staff:{coach:5},deals:{}};assert.equal(recovery(coach),recovery(plain)+1)
 const cool=make(),warm=make();cool.ties[4]=33;warm.ties[4]=95;cool.salary=warm.salary=60;assert.ok(sponsorFee(warm,8)>sponsorFee(cool,8)*1.2)
})
test('training: the last good rep counts most, an empty session does not stop the clock',()=>{
 const gain=n=>{const c=make();c.scout35=95;c.ability.fill(40);return train35(c,0,n).points}
 assert.ok(gain(0)>0&&gain(0)<gain(1)/3&&gain(3)>gain(1)*3)
 const c=make();c.played=20;c.energy=100;c.lastTraining=[0,0,0,0,0];reserveTraining(c,0);activity(c,0,0);assert.equal(c.lastTraining[0],0)
 assert.ok(!full35(c,0))
})
test('love comes to somebody with a life of his own',()=>{
 const c=make({age:20});assert.equal(candidates37(c).length,0);c.shop={wear:0,pairs:{},life:{personal:2,durability:50},staff:{},deals:{}};assert.equal(candidates37(c).length,2)
})
test('a rookie with a poor start still plays and still has a way up',()=>{
 let bad=0
 for(let k=0;k<12;k++){
  const c=make();c.number=k+2;let out=0,n=0
  for(let m=0;m<20;m++){next(c);if(absent(c)){if(left54(c))out++;c.energy=80;if(reserveTraining(c,0))activity(c,0,2);skip(c);continue}c.energy=90;n++;assert.ok(setup(c).limit>=3);play(c,{rating:5.7,goals:0,success:1,completedPasses:1,score:[0,1]})}
  if(out>6)bad++;assert.ok(trustNeeded31(c)>0)
 }
 assert.equal(bad,0)
})
