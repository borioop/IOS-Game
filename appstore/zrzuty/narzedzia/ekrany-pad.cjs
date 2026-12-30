// Screens of the career for the wide pictures (tablet, open phone): ./run.sh ekrany-pad.cjs [name regexp]
//   L=pl|en|de…   SIZE=640x1000  DPR=4   OUT=<folder> (zrzuty/pad/<language>)
// Not whole screens but their boards, each in its own file: the height of a board is another one in every language, and
// between the boards of the game stand photographs that the pictures leave out. The capture of a board starts at 0,0.
const {chromium,devices}=require('playwright'),fs=require('node:fs'),{join}=require('node:path')
const GRA=join(__dirname,'gra'),web=join(GRA,'ios/Web'),T=require(join(GRA,'appstore/galeria/tongues.cjs'))
const lang=process.env.L||'pl',only=process.argv[2]&&new RegExp(process.argv[2]),[W,H]=(process.env.SIZE||'640x1000').split('x').map(Number),out=process.env.OUT||join(__dirname,'zrzuty','pad',lang)
const popraw=require('./poprawki-gry.cjs')                                                         // the few words that the game itself still has to get right
const HOME=require('./derby.cjs')(lang),KRAJ=require('./derby.cjs').kraj(lang)[1]                   // his club, his national team
// Rounds, first club, seasons of a career with exactly nine shirts in nine colours: they fill three rows of three; no Polish club outside Poland.
const KARIERY={pl:'8,9,5',en:'8,22,5',de:'8,19,5',es:'8,4,5',id:'8,8,5',pt:'8,14,5',nl:'8,22,5',tr:'8,22,5',fr:'8,12,5',it:'8,3,5'}
;(async()=>{
 const imp=f=>import(join(GRA,f)),{star,spell}=await import(join(__dirname,'kariera.mjs')),{stake38}=await imp('stakes38.mjs'),{resume,settle,setup}=await imp('career.mjs'),{script49}=await imp('script49.mjs'),{ask49}=await imp('events49.mjs'),{team}=await imp('world.mjs'),{shirts48}=await imp('career48.mjs')
 fs.mkdirSync(out,{recursive:true})
 const b=await chromium.launch(),x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:+(process.env.DPR||4),locale:T.locale[lang]}),p=await x.newPage(),app=popraw(fs.readFileSync(join(web,'index.html'),'utf8'),lang)
 p.setDefaultTimeout(20000);p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
 await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
 const LIS={skin:'#f2b27e',hair:'#91441e',look48:{cut:0,beard:1,ink:[1]},boots63:'#dfff43'},man=c=>Object.assign(c,structuredClone(LIS)),name=T.player(lang),want=n=>!only||only.test(n)
 const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang,coin])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.coin']=JSON.stringify(coin);if(c)localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang,T.coin(lang)]);await p.goto('http://game.test/');await p.waitForSelector('main');await p.waitForTimeout(700)}
 const CSS='.primary:before,[data-id=kickoff]:before{display:none!important}',all=process.env.CALE
 // (the card of the man of the match grows with the column beside it, another height in every language: flexGrow 0 keeps its own)
 // One board: the band of the screen from the top of the first element to the bottom of the last one, o.over and o.under
 // points more; o.own: only as wide as the element itself; o.free: without the background of the page behind it, so that the
 // board stands on the dark blue of the picture without an edge.
 const board=async(n,from,to=from,o={})=>{
  await p.evaluate(()=>document.querySelectorAll('.rewardToast').forEach(e=>e.remove()))
  const box=()=>p.evaluate(([a,z])=>{const f=document.querySelector(a),l=[...document.querySelectorAll(z)].at(-1);if(!f||!l)throw Error('no '+a+' '+z);const r=f.getBoundingClientRect(),e=l.getBoundingClientRect();return [r.left,r.top,r.width,e.bottom-r.top]},[from,to])
  await p.evaluate(()=>{document.body.style.paddingBottom='900px'});for(let i=0;i<5;i++){const y=(await box())[1];if(i&&Math.abs(y-130)<8)break;await p.evaluate(y=>scrollTo({top:y+scrollY-130,behavior:'instant'}),y);await p.waitForTimeout(900)} // photographs that load late move the page
  const [x,y,w,h]=await box(),over=o.over||0,clip={x:o.own?x:0,y:y-over,width:o.own?w:W,height:h+over+(o.under||0)}
  if(o.free)await p.evaluate(a=>{for(let e=document.querySelector(a).parentElement;e;e=e.parentElement)e.style.setProperty('background','transparent','important')},from)
  await p.screenshot({path:join(out,n+'.png'),clip,style:CSS+(o.free?':is(html,body,main,main *):has('+from.replace(/>.*/,'')+'):is(:before,:after){background:none!important}':''),omitBackground:!!o.free});fs.writeFileSync(join(out,n+'.json'),JSON.stringify([0,0,clip.width,clip.height]));console.log('ok',n,Object.values(clip).map(v=>Math.round(v*10)/10).join(' '))}
 const whole=async n=>{if(all){await p.screenshot({path:join(out,'cale-'+n+'.png'),fullPage:true,style:CSS});console.log('cale',n)}}
 const step=async(n,f)=>{try{await f()}catch(e){console.log(n,e.message.split('\n')[0])}}
 module.exports={}
 if(want('edytor'))await step('edytor',async()=>{await load(null);await p.locator('[data-id=new]').first().tap();await p.waitForTimeout(500);await p.evaluate(()=>{for(const q of ['hair"][value="#91441e','beard"][value="1']){const e=document.querySelector('input[name="'+q+'"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}});await whole('edytor')
  await board('edytor','.appearance','form .chips48',{over:10,under:14})})
 if(want('derby')||want('decyzja')){
  const base=man(star(name,22,4,3,HOME));console.log(team(base.world.me))
  if(want('derby'))await step('derby',async()=>{
   const c=structuredClone(base);for(let i=0;i<70&&stake38(c)?.kind!=='derby';i++){spell(c,1);delete c.story;resume(c);if(c.world.saga40)delete c.world.saga40.show;c.event=false}
   delete c.previewSeed;c.energy=94;await load(c);await p.locator('main [data-id=play]').tap();await p.waitForTimeout(500);await whole('derby-przed');await board('derby-przed','.clash361','.tale361')
   setup(c);c.seed=77
   const actions=[{kind:'shot',ok:true,goal:true,minute:23,distance:14},{kind:'shot',ok:true,goal:true,minute:71,distance:19},{kind:'pass',ok:true,minute:50,distance:26,assist:true},{kind:'dribble',ok:true,minute:61},{kind:'tackle',ok:true,minute:80}]
   settle(c,{seed:77,score:[3,1],goals:2,assists:1,success:7,attempts:8,rating:9.4,completedPasses:6,passes:7,shots:3,onTarget:3,wonDuels:1,duels:1,tackles:1,minutes:90,energyUsed:22,actions,timeline:[],workRate:'medium'})
   delete c.story;delete c.reportStep;await load(c);await whole('derby-po');await board('derby-wynik','.finalScore');await board('derby-liczby','.performance','.performance',{own:true,over:14,under:12,free:true});await p.evaluate(()=>{document.querySelector('.best').style.flexGrow=0});await board('derby-zawodnik','.best','.best',{own:true,free:true})})
  if(want('decyzja'))await step('decyzja',async()=>{const k=process.env.DECYZJA||'trzeci-gol',c=structuredClone(base);spell(c,1);delete c.story;c.stage='report';c.story=ask49(c,c.report,script49.findIndex(e=>e.key===k));c.reportStep='decision';await load(c);await whole('decyzja');await board('decyzja-'+k,'.decision>:not(.pano)','.decision button',{over:16,under:24,free:true})})
 }
 if(want('koszulki'))await step('koszulki',async()=>{
  const [rounds,start,seasons]=(process.env.KARIERA||KARIERY[lang]||KARIERY.en).split(',').map(Number),vet=man(star(name,rounds,start,seasons,HOME,KRAJ));console.log(shirts48(vet).join(' ; '))
  await load(vet);await p.tap('nav [data-id=profile]');await p.waitForTimeout(300);await p.locator('[data-part]').nth(2).tap();await p.waitForTimeout(700);await whole('koszulki');await board('koszulki','.shirts48>div:not(.pano)')})
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
