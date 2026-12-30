// v65: the tablet in columns that end together, the same page on a phone afterwards; the
// personality chosen by the player; the banner of an achievement in its colours.
// node pad65-smoke.cjs [folder for pictures]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),dir=process.argv[2],b=await chromium.launch(),errors=[],web=path.join(__dirname,'ios/Web')
 const {c:base}=career35(players35.good,2,1),report=structuredClone(base.report)
 Object.assign(base,{event:false,energy:80,stage:'hub',badgeNotice:[]});for(const k of ['report','seed','story','scenes52'])delete base[k];if(base.world.saga40)base.world.saga40.show=false
 const make=async(width,height,lang)=>{
  const x=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:'reduce'}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(name+' '+e))
  await x.route('http://game.test/**',r=>{const f=new URL(r.request().url()).pathname;r.fulfill({path:web+(f==='/'?'/index.html':f)})})
  const open=async c=>{await p.goto('http://game.test/');await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[c,lang]);await p.reload();await p.waitForSelector('header .logo')}
  return {x,p,name,open,shot:n=>dir&&p.screenshot({path:path.join(dir,n+'-'+name+'.png')})}
 }
 // The texts of the cards in the order of the page, whatever columns they stand in.
 const cards=p=>p.evaluate(()=>[...document.querySelectorAll('.part33')].map(box=>[...box.querySelectorAll('.sub33,.guide,.primary,.station,.row')].map(e=>e.textContent.replace(/\s+/g,' ').slice(0,40)).sort().join('|')))
 const flat=p=>p.evaluate(()=>[...document.querySelectorAll('.part33')].map(box=>[...box.children].map(e=>e.className+' '+e.textContent.slice(0,30)).join('|')))
 const tablet=async(w,h,lang)=>{
  const {x,p,name,open,shot}=await make(w,h,lang)
  const look=async at=>{
   await p.waitForTimeout(150);await shot(at)
   const r=await p.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,cols:document.querySelectorAll('.cols65').length,
    // A column may be shorter only by a little: a third of the tallest at most.
    holes:[...document.querySelectorAll('.cols65')].filter(e=>e.offsetParent).map(f=>{const end=[...f.children].map(c=>c.lastElementChild.getBoundingClientRect().bottom),top=f.getBoundingClientRect().top,low=Math.max(...end)-top;return {lost:(Math.max(...end)-Math.min(...end))/low,text:f.textContent.slice(0,40)}}).filter(x=>x.lost>.34),
    // Two cards never lie on each other.
    over:[...document.querySelectorAll('.col65')].filter(c=>[...c.children].some((e,i,l)=>i&&e.getBoundingClientRect().top<l[i-1].getBoundingClientRect().bottom-1)).length}))
   assert.ok(r.wide<=0,name+' '+at+' '+r.wide);assert.deepEqual(r.holes,[],name+' '+at);assert.equal(r.over,0,name+' '+at)
   return r.cols
  }
  await open({...structuredClone(base),report,stage:'report'});await look('raport')
  await open(base)
  // v91: the title and the celebration stand side by side; a list opened in one moves nothing in the other, nor its own button.
  await p.tap('nav [data-id=profile]');await p.waitForTimeout(200)
  if(await p.locator('#part-wyglad .joy39').count()){
   const pair=()=>p.evaluate(()=>['.titles43','.joy39'].map(q=>{const e=document.querySelector('#part-wyglad '+q),y=e.getBoundingClientRect().top;return {y,row:e.querySelector('summary').getBoundingClientRect().top-y,photo:e.querySelector('.pano').getBoundingClientRect().height,all:e.getBoundingClientRect().height}}))
   const shut=await pair();assert.ok(Math.abs(shut[0].y-shut[1].y)<2,name+' side by side')
   for(const i of [0,1]){
    const flip=v=>p.evaluate(([i,v])=>{document.querySelectorAll('#part-wyglad :is(.titles43,.joy39)>details')[i].open=v},[i,v])
    await flip(true);const now=await pair();for(const k of [0,1]){assert.ok(Math.abs(now[k].row-shut[k].row)<2&&Math.abs(now[k].photo-shut[k].photo)<2,name+' moves '+JSON.stringify([shut[k],now[k]]))}
    assert.ok(Math.abs(now[1-i].all-shut[1-i].all)<2,name+' an empty card '+now[1-i].all);await flip(false)
   }
  }
  for(const id of ['club','profile','shop']){await p.tap('nav [data-id='+id+']');const n=await look(id);if(id!=='shop')assert.ok(n>=3,name+' '+id+' '+n)}
  // Every card is there once, and the page of a phone looks as if the tablet never was.
  await p.tap('nav [data-id=club]');await p.waitForTimeout(100);const wide=await cards(p)
  await p.setViewportSize({width:390,height:844});await p.waitForTimeout(400);assert.equal(await p.locator('.cols65,.col65,.grow65').count(),0,name)
  const back=await flat(p);assert.deepEqual(await cards(p),wide);await p.tap('nav [data-id=home]');await p.tap('nav [data-id=club]');assert.deepEqual(await flat(p),back,name+' order')
  // The poster in two halves when it lies, the coach under the clubs when it stands.
  const [a,z]=[Math.min(w,h),Math.max(w,h)]
  await p.setViewportSize({width:z,height:a});await p.waitForTimeout(300);await p.tap('nav [data-id=home]');await p.locator('.home .primary').first().tap();await p.waitForSelector('.poster361')
  const inside=()=>p.evaluate(()=>[document.querySelectorAll('.poster361 .brief43').length,document.querySelectorAll('.brief43').length])
  const play=()=>p.evaluate(()=>{const e=[...document.querySelectorAll('main .primary')].find(e=>e.offsetParent).getBoundingClientRect(),n=document.querySelector('main>nav').getBoundingClientRect();return e.bottom<=n.top+1&&e.top>0})
  if((await inside())[1]){assert.deepEqual(await inside(),[0,1],name+' lying');assert.ok(await play(),name+' button in reach');await shot('plakat')
   await p.setViewportSize({width:a,height:z});await p.waitForTimeout(300);assert.deepEqual(await inside(),[1,1],name+' standing');assert.ok(await play(),name+' button in reach, standing')
   await p.setViewportSize({width:z,height:a});await p.waitForTimeout(300);assert.deepEqual(await inside(),[0,1],name+' lying again')}
  await x.close()
 }
 const phone=async(w,h,lang)=>{
  const {x,p,name,open,shot}=await make(w,h,lang),c=structuredClone(base)
  c.character20={...c.character20,games:Array.from({length:10},()=>[4,0,3,1,0,1,3,1]),decisions:[0,0,0,0,0,0,0,0]};delete c.character20.pick65
  await open(c);await p.tap('nav [data-id=profile]')
  // All eight styles in sight, three of them strong: one works, two can be picked.
  assert.equal(await p.locator('.mood65').count(),8);assert.equal(await p.locator('.mood65.on').count(),1);assert.equal(await p.locator('button.mood65').count(),2)
  const last=p.locator('button.mood65').last();await last.evaluate(e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(60)
  const title=await last.locator('b').innerText(),box=await last.boundingBox();assert.ok(box.height>=44&&box.x>=0&&box.x+box.width<=w);await shot('styl-przed');await last.tap();await p.waitForTimeout(80)
  const on=p.locator('.mood65.on'),now=await on.boundingBox();assert.equal(await on.locator('b').innerText(),title);assert.ok(Math.abs(now.y-box.y)<60,name+' stays '+box.y+' '+now.y);await shot('styl-po')
  assert.ok((await p.locator('.traits20 .pano,.traits20 .friendly,.traits20').first().innerText()).toLowerCase().includes(title.toLowerCase()))
  await p.reload();await p.tap('nav [data-id=profile]');assert.equal(await p.locator('.mood65.on b').innerText(),title,name+' saved')
  assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.mood65 *')].every(e=>{const r=e.getBoundingClientRect();return r.right<=innerWidth&&r.left>=0})),name+' cut')
  if(lang==='en')assert.doesNotMatch(await p.locator('.traits20').innerText(),/[ąćęłńśźż]/i)
  // v87: the styles of play stand under the trainings.
  await p.tap('nav [data-id=train]');assert.equal(await p.locator('.bars47 .gives65').count(),8)
  assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.bars47 *')].every(e=>{const r=e.getBoundingClientRect();return r.right<=innerWidth&&r.left>=0})),name+' cut bars')
  if(lang==='en')assert.doesNotMatch(await p.locator('.bars47').innerText(),/[ąćęłńśźż]/i)
  await p.tap('nav [data-id=profile]')
  // The banners: one place and one size, four looks.
  const seen={}
  for(const [kind,list] of Object.entries({star:['Poziom gwiazdy · 4','Weteran · 15'],medal:['Gole w meczu · 2'],legend:['Gole w karierze · 1000']})){
   await open({...c,badgeNotice:list});const t=p.locator('.rewardToast');await t.waitFor();seen[kind]={kind:await t.getAttribute('data-kind'),box:await t.boundingBox(),text:await t.innerText(),paint:await t.locator('.mark65').evaluate(e=>getComputedStyle(e).backgroundImage+getComputedStyle(e).clipPath)};await shot('baner-'+kind)
   assert.ok(await t.evaluate(e=>[...e.querySelectorAll('small,strong,.mark65')].every(i=>{const a=e.getBoundingClientRect(),r=i.getBoundingClientRect();return r.left>=a.left&&r.right<=a.right+1&&r.top>=a.top-1&&r.bottom<=a.bottom+1})),name+' '+kind)
  }
  assert.deepEqual(Object.values(seen).map(s=>s.kind),['star','medal','legend'],JSON.stringify(seen))
  for(const s of Object.values(seen)){assert.equal(s.box.y,seen.medal.box.y);assert.equal(s.box.width,seen.medal.box.width);assert.ok(Math.abs(s.box.height-seen.medal.box.height)<=2)}
  assert.equal(new Set(Object.values(seen).map(s=>s.paint)).size,3);assert.match(seen.star.text,/★ 4 \/ 10/)
  await x.close()
 }
 await Promise.all([tablet(820,1180,'pl'),tablet(1180,820,'en'),tablet(1024,1366,'pl'),phone(390,844,'pl'),phone(320,568,'en')])
 await b.close();assert.deepEqual(errors,[]);console.log('pad65-smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
