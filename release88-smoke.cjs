// v88: a match without spectators is played on every ground, a frame that fails does not stop
// the match, finals are on neutral ground, every answer after a trophy brings something,
// and the fee of a transfer is on the offer and on the summer page. A tablet turned at the very
// moment of the touch plays on.
// node release88-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{rookie,sign,settle,resume,setup,absent,skip}=await import('./career.mjs'),{upcoming,accept}=await import('./world.mjs'),{chooseStory}=await import('./stories.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const open=async(width=390,height=844)=>{const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1,reducedMotion:'reduce'}),p=await x.newPage();p.setDefaultTimeout(20000);return p}
 const shot=async(p,n)=>{if(dir)await p.screenshot({path:dir+'/'+n+'.png'})}
 // The match: the loop of the drawing is alive as long as something is painted.
 const young=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(young,0);young.event=false;young.seed=1234
 const base={...setup(structuredClone(young)),muted:true,joy39:undefined}
 const match=async({venue,empty,fail})=>{
  const p=await open(),name=venue+(empty?' empty':''),seen=[];p.on('pageerror',e=>seen.push(e.message))
  const config={...base,venue,...(empty?{empty49:true,attendance:0}:{tifo39:['#cc2233','#ffffff']})};if(empty)delete config.tifo39
  await p.addInitScript(config=>{window.otCareer=config},config)
  await p.route('http://game.test/**',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}));await p.goto('http://game.test/?debug')
  for(let i=0;i<6&&!(await p.evaluate(()=>document.querySelector('#feed').hidden));i++){await p.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelector('#go').click()});await p.waitForTimeout(120)}
  await p.waitForFunction(()=>document.querySelector('#feed').hidden)
  if(fail)await p.evaluate(()=>{const g=document.querySelector('canvas').getContext('2d'),f=g.fillRect;g.fillRect=function(){g.fillRect=f;throw Error('one bad frame')}})
  const painted=await p.evaluate(()=>new Promise(done=>{const g=document.querySelector('canvas').getContext('2d');setTimeout(()=>{const f=g.drawImage;let n=0;g.drawImage=function(...a){n++;return f.apply(this,a)};setTimeout(()=>done(n),900)},300)}))
  assert.ok(painted>3,name+' stands still');assert.deepEqual(seen,fail?['one bad frame']:[],name);await shot(p,'mecz-'+name.replace(' ','-'));await p.context().close()
 }
 const turn=async()=>{
  const x=await b.newContext({...devices['iPad Mini'],locale:'pl-PL'}),p=await x.newPage(),seen=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>seen.push(e.message))
  await p.addInitScript(config=>{window.otCareer=config},{...base,venue:'town'})
  await p.route('http://game.test/**',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}));await p.goto('http://game.test/?debug')
  for(let i=0;i<8&&!(await p.evaluate(()=>document.querySelector('#feed').hidden));i++){await p.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelector('#go').click()});await p.waitForTimeout(150)}
  const {width,height}=p.viewportSize()
  await p.mouse.move(width/2,height*.6);await p.mouse.down();await p.mouse.move(width/2,height*.6+60,{steps:4});await p.mouse.up()
  // Inside the page, so that the turn always falls into the sixth of a second after the touch.
  const marked=await p.evaluate(()=>new Promise(done=>{const t=setInterval(()=>{const o=game.contact?.ball;if(!o||o.x<o.r||o.x>innerWidth-o.r)return;clearInterval(t);document.querySelector('canvas').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:1,isPrimary:true,clientX:o.x,clientY:o.y}));const m=!!game.contact?.mark;dispatchEvent(new Event('resize'));done(m)},16)}))
  await p.waitForFunction(()=>!game.contact)
  assert.ok(marked,'the ball was not touched');assert.deepEqual(seen,[],'a turn at the touch');await x.close()
 }
 // A great career up to the last day of a season with finals.
 const {c}=career35(players35.great,4,1);let final
 for(let i=0;i<95;i++){
  if(c.stage==='report'){if(c.world.end)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);resume(c)}
  if(absent(c)){skip(c);continue}
  if(upcoming(c).neutral88&&!final){final=structuredClone(c);delete final.badgeNotice}
  setup(c);c.seed=1+i;settle(c,{seed:c.seed,score:[3,0],goals:2,assists:1,success:9,rating:9.2,completedPasses:9,passes:10,shots:4,energyUsed:20,actions:[{kind:'shot',ok:true,goal:true,minute:30,distance:29,gesture:{spin:.8}}],minutes:90,timeline:[]})
 }
 const o=structuredClone(c);delete o.scenes52;delete o.badgeNotice;o.story=null;o.age=18
 const w=o.world,rich=w.divisions.flat().filter(id=>id!==w.me).sort((a,b)=>w.power[b]-w.power[a])
 w.market={summer:true,offers:[{id:rich[0],salary:Math.round(c.salary*2.2),bonus:2,fee:9000,years:3,reaction:0,role:0,terms:{}}]}
 const summer=structuredClone(o);accept(summer,0);resume(summer)
 const page=async([width,height,lang])=>{
  const p=await open(width,height),name=lang+width;p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const load=async x=>{await p.evaluate(([x,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(x))},[x,lang]);await p.reload();await p.locator('main').waitFor()}
  const wide=async at=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+at)
  const text=async s=>(await p.locator(s).innerText()).replace(/\s+/g,' ')
  await load(final);if(await p.locator('[data-id=summer40]').count())await p.tap('[data-id=summer40]')
  assert.match(await text('main'),lang==='pl'?/neutralny teren/i:/neutral (venue|ground)/i);await wide('final');await shot(p,'final-'+name)
  await load(c);let n=0
  while(await p.locator('.scene52:not(.gala52)').count()&&n++<4){
   const list=await p.locator('[data-id^=answer52x]').allInnerTexts();assert.ok(list.length>=3&&new Set(list).size===list.length)
   await p.locator('[data-id^=answer52x]').first().tap();await p.locator('.said52').waitFor();assert.doesNotMatch(await text('main'),/bez zmian|no change/i);await wide('scene');await shot(p,'scena-'+n+'-'+name);await p.tap('[data-id=scene52x]')
  }
  assert.ok(n>0,'a trophy without a scene')
  await load(o);await p.tap('[data-id=resultOK]');await p.locator('.fee88').first().waitFor()
  assert.match(await text('.fee88'),lang==='pl'?/\d{2,3} mln €/i:/[€£$]\d{2,3}M/);await p.locator('.why88>summary').first().tap();await wide('offer');await shot(p,'oferta-'+name)
  await load(summer);assert.match(await text('main'),lang==='pl'?/\d+(,\d)? mln €/i:/[€£$]\d+(\.\d)?M/);await wide('summer');await shot(p,'lato-'+name)
  await p.context().close()
 }
 const jobs=[...['village','town','stadium'].flatMap(venue=>[()=>match({venue,empty:true}),()=>match({venue})]),()=>match({venue:'town',fail:true}),turn,()=>page([390,844,'pl']),()=>page([320,568,'en'])]
 try{await Promise.all([0,1,2].map(async()=>{while(jobs.length)await jobs.shift()()}));assert.deepEqual(errors,[]);console.log('release88 ok')}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
