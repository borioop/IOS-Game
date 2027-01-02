import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {career35,players35} from './bot35.mjs'
import {settle,resume,setup,absent,skip} from './career.mjs'
import {accept,starRating} from './world.mjs'
import {chooseStory} from './stories.mjs'
import {choices52,answer52,close52,all88,lines88} from './laurels88.mjs'
import {trophy52,open52,due52,votes52,gala52,beauty52,round52,missed52,awards52,year52,scene52,minor52} from './gala52.mjs'
import {honours52,trophyRoom52} from './scene52.mjs'
// A strong player plays his season to the end with great results. (v96: his goal is as fine as a goal can be, 94, so the
// goal of the season is his whatever club and league the world gives him; before, a goal of 82 hung on the club's roll.)
const strong=(seasons,start)=>{
 const {c}=career35(players35.great,seasons,start),seen=[]
 for(let i=0;i<90;i++){
  if(c.stage==='report'){if(c.world.end)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);resume(c)}
  if(absent(c))skip(c)
  else{setup(c);c.seed=1+i;settle(c,{seed:c.seed,score:[3,0],goals:2,assists:1,success:9,rating:9.2,completedPasses:9,passes:10,shots:4,energyUsed:20,actions:[{kind:'shot',ok:true,goal:true,minute:30,distance:33,solo:true,gesture:{spin:1}}],minutes:90,timeline:[]})}
  if(c.scenes52)seen.push(...structuredClone(c.scenes52))
 }
 return {c,seen}
}
test('v52: every honour has a photo of its own and every scene its picture',()=>{
 const honours=['Mistrzostwo · Liga','Puchar kraju · Polska','Puchar ligi · Anglia','Liga Elity','Puchar Kontynentu','Puchar Odkrywców','Mistrzostwa świata','Mistrzostwa Europy','Liga Reprezentacji · A','Awans','Kryształowa Piłka','Kryształowy But','Król strzelców · Liga','Najlepszy asystent · Liga','Lider kanadyjskiej · Świat','Młody zawodnik roku','Najlepszy w klubie','Najlepszy w lidze','Gracz klasy','Jedenastka sezonu','Zawodnik turnieju · Liga Elity','Zawodnik meczu',...minor52]
 const files=honours.map(trophy52)
 assert.equal(new Set(files).size,honours.length)
 for(const f of [...files,'klucz'])assert.ok(existsSync('assets/t52-'+f+'.webp'),f)
 for(const h of honours.slice(0,10))assert.ok(existsSync('assets/s52-'+scene52(h)[1]+'.webp'),h)
 for(const f of ['srebro','gala','galawin'])assert.ok(existsSync('assets/s52-'+f+'.webp'),f)
 const page=readFileSync('ios/Web/index.html','utf8')
 for(const f of files)assert.ok(page.includes('assets/t52-'+f+'.webp')&&existsSync('ios/Web/assets/t52-'+f+'.webp'),f)
})
test('v52: finals, the title and the gala come from the real season',()=>{
 const {c,seen}=strong(4,1),names=seen.map(s=>s.kind+' '+(s.name||s.label)),last=c.archive.at(-1)
 assert.ok(c.world.end)
 for(const s of seen.filter(s=>s.kind==='cup'||s.kind==='title'))assert.ok(last.honors.includes(s.name),s.name)
 for(const h of last.honors.filter(h=>/^(Mistrzostwo ·|Puchar |Liga Elity|Liga Reprezentacji · A)/.test(h)))assert.ok(seen.some(s=>s.name===h),h)
 for(const s of seen.filter(s=>s.kind==='cup'))assert.deepEqual([s.score[s.mine],s.goals,s.rating],[3,2,9.2])
 const gala=seen.filter(s=>s.kind==='gala')
 assert.equal(gala.length,1);assert.equal(gala[0].label,'Kryształowa Piłka');assert.equal(gala[0].top.length,3)
 assert.ok(gala[0].top[gala[0].place].me);assert.equal(last.vote52,gala[0].place+1)
 assert.equal(last.winners['Kryształowa Piłka'],gala[0].top[0].name)
 assert.ok(gala[0].top.every((p,i,l)=>!i||p.votes<=l[i-1].votes))
 for(const n of ['Gol sezonu','Jedenastka świata'])assert.ok(last.honors.includes(n),n+' '+names)
 // The awards for a person change neither the reputation nor the wage.
 const a=starRating(c);last.honors=last.honors.filter(h=>!minor52.includes(h));assert.equal(starRating(c),a)
})
test('v52: a scene asks once, shows what really changed and leaves before the next match',()=>{
 const {c}=strong(4,1)
 let guard=0,before=JSON.stringify(c.scenes52)
 assert.ok(c.scenes52.length)
 while(c.scenes52&&guard++<9){
  const s=c.scenes52[0]
  assert.equal(due52(c,false)===undefined,s.kind==='gala')
  if(s.kind==='gala'){assert.equal(answer52(c,0),false);assert.ok(open52(c));assert.equal(open52(c),false)}
  assert.equal(close52(c),!choices52(c,s).length)
  if(!choices52(c,s).length)continue
  c.ties[1]=99;c.morale=96
  const old=[...c.ties,c.morale]
  assert.ok(answer52(c,choices52(c,s).length-1));assert.equal(answer52(c,0),false)
  const now=[...c.ties,c.morale],moved=now.some((v,i)=>v!==old[i])
  assert.ok(s.fx);assert.ok(moved||s.fx.includes('mecz'));assert.ok(now.every(v=>v>=0&&v<=100));assert.ok(close52(c))
 }
 assert.equal(c.scenes52,undefined);assert.ok(before)
 c.scenes52=[{kind:'cup',name:'Liga Elity'}];resume(c);assert.equal(c.scenes52,undefined)
})
test('v52: a promise from the gala is checked a year later',()=>{
 const make=place=>({season:3,ties:[50,50,95,50,50],morale:98,log:[],vow52:{season:2,place:1,label:'Najlepszy w lidze'}}),pool=[{id:4,name:'A',club:1,g:9,a:1,r:80,s:9},{id:0,name:'B',club:2,g:9,a:1,r:80,s:10},{id:5,name:'C',club:3,g:9,a:1,r:80,s:3}]
 const run=order=>{const c=make();gala52(c,[['Najlepszy w lidze',votes52(order.map(i=>pool[i]),p=>p.s)]]);return c}
 const kept=run([1,0,2]),broken=run([0,2,1])
 assert.equal(kept.vows52,1);assert.equal(kept.ties[2],100);assert.match(kept.log[0],/dotrzymana · kibice \+5, morale \+2/)
 assert.equal(broken.vows52,undefined);assert.equal(broken.ties[2],92);assert.equal(kept.vow52,undefined);assert.ok(kept.scenes52[0].word.kept)
})
test('v52: the awards of a season ask for a reason',()=>{
 const c={season:2,age:20,ties:[50,50,90,50,50],world:{me:4},archive:[],ev49:{flags:{}},shop:{life:{}}},r=a=>({rating:8,actions:a})
 assert.ok(beauty52({kind:'shot',distance:27,gesture:{spin:.8},solo:'dribble'})>beauty52({kind:'shot',distance:9}));assert.ok(beauty52({kind:'shot',distance:11,restart:'penalty'})<20)
 year52(c);const ask=(o={})=>awards52(c,{tier:1,games:30,average:7.6,rank:3,xi:false,...o})
 assert.deepEqual(ask(),['Nagroda kibiców','Odkrycie sezonu'])
 assert.deepEqual(ask({games:12}),[])
 for(let i=0;i<4;i++)missed52(c,true)
 for(let i=0;i<10;i++)round52(c,r([]),{name:'X'});assert.ok(ask().includes('Powrót roku'))
 round52(c,r([{kind:'shot',goal:true,distance:34,minute:80,gesture:{spin:.9},solo:'dribble'}]),{name:'X'});assert.ok(ask().includes('Gol sezonu'));assert.equal(c.year52.goal.distance,34)
 c.ev49.flags.fair=1;c.shop.life.foundation=2;assert.ok(ask().includes('Nagroda fair play')&&ask().includes('Nagroda za pomoc innym'))
 c.season=3;assert.equal(year52(c).missed,0);assert.ok(!ask().includes('Nagroda fair play'))
})
test('v52: one award won many times is one statue with a counter',()=>{
 const html=honours52(['Król strzelców · Liga Elity','Król strzelców · Puchar ligi · Anglia','Puchar ligi · Anglia','Spadek'])
 assert.equal(html.match(/<figure/g).length,2);assert.match(html,/× 2/);assert.match(html,/Spadek do niższej ligi/);assert.ok(html.indexOf('t52-misa')<html.indexOf('t52-siatka'))
 const {c}=strong(4,1),room=trophyRoom52(c,s=>String(s))
 // Stage 3 audit: honours without a picture of their own (a play-off, the match of two cup winners) share the key,
 // so two of them in one career are two statues that look alike. Every other statue stands once.
 // v96: every honour stands once by its NAME, and now by its picture too: each cup, league cup and super cup has a photo
 // of its own (grafiki-trofea). The picture shown is the last class with a file. Only a national super cup without
 // a photo of its own would share the one of the super cups of a country.
 const shown=f=>[...f.matchAll(/t52-([\w-]+)/g)].map(m=>m[1]).filter(n=>existsSync('assets/t52-'+n+'.webp')).at(-1)
 const shared=['superpuchar-kraju'],figs=[...room.matchAll(/<figure[\s\S]*?<\/figure>/g)].map(f=>[shown(f[0]),f[0].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()])
 const own=figs.filter(([pic])=>pic!=='klucz');assert.equal(new Set(own.map(f=>f[1])).size,own.length)
 const count={};for(const [pic] of own)count[pic]=(count[pic]||0)+1
 for(const pic in count)assert.ok(count[pic]===1||shared.includes(pic),pic+' × '+count[pic])
 assert.match(room,/Do zdobycia/)
})
test('v96: a cup of each country is a statue of its own, and no caption is empty or undefined',()=>{
 const {c}=strong(2,1)
 c.archive=(c.archive||[]).concat([{season:9,team:'Test FC',honors:['Puchar kraju · Polska','Puchar kraju · Anglia','Puchar kraju · Polska','Superpuchar · Włochy','Superpuchar · Polska','Puchar ligi · Anglia']}])
 const room=trophyRoom52(c,s=>String(s)),figs=[...room.matchAll(/<figure[\s\S]*?<\/figure>/g)].map(f=>f[0])
 for(const [name,n] of [['puchar-kraju-polska',2],['puchar-kraju-anglia',1],['superpuchar-wlochy',1],['superpuchar-polska',1],['puchar-ligi-anglia',1]]){
  const f=figs.filter(x=>x.includes('t52-'+name+' ')||x.includes('t52-'+name+'"'));assert.equal(f.length,1,name);assert.ok(existsSync('assets/t52-'+name+'.webp'),name)
  assert.equal(/× (\d+)/.exec(f[0])?.[1]??'1',String(n),name)
 }
 // A career without a national team id (an old or broken save) still names its continental title.
 const caps=[c,{...c,world:{...c.world,nation:undefined}}].flatMap(x=>[...trophyRoom52(x,s=>String(s)).matchAll(/<b>([^<]*)<\/b>/g)].map(m=>m[1]))
 assert.ok(caps.length&&caps.every(t=>t.trim()&&!/undefined|null|NaN/.test(t)),caps.join('|'))
 const words=new Set(readFileSync('words44.mjs','utf8').split('\n').map(l=>l.split('|')[0]))
 for(const lang of ['de','es','fr','it','pt','nl','tr','id']){const have=new Set(readFileSync('lang78/'+lang+'.txt','utf8').split('\n').map(l=>l.split('|')[0]))
  for(const t of new Set(caps.filter(t=>words.has(t))))assert.ok(have.has(t),lang+': '+t)}
 for(const t of new Set(caps))assert.ok(words.has(t)||/^[\d×\s·]+$/.test(t),'no English text for '+t)
})
