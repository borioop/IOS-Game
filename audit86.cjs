// Review of the look that came with v86, in every language since v87. node audit86.cjs /tmp/one-touch 390 844 [original]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const base=career35(players35.good,2,1).c
 Object.assign(base,{name:'Aleksander Wójcik',number:10,event:false,stage:'hub',energy:90,badgeNotice:[]})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult','seen86'])delete base[k];delete base.world.saga40?.show;delete base.world.talk;delete base.world.retry;base.world.signedSR=0;base.goals=15
 const width=+process.argv[3]||390,height=+process.argv[4]||844,original=process.argv[5]==='original'
 const b=await chromium.launch({executablePath:exe}),p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,locale:'pl-PL'})
 try{
 fs.mkdirSync(dir,{recursive:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(String(e))})
 await p.route('http://game.test/**',r=>r.fulfill({path:process.env.CAREER_HTML||'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),base);await p.reload()
 for(const page of ['club','profile','shop','train']){
  await p.click('nav [data-id='+page+']');await p.waitForTimeout(300)
  console.log(page,await p.evaluate(()=>[...document.querySelectorAll('.part33')].map(e=>[e.id,e.offsetHeight,...[...e.children].map(c=>c.className)].join(' ')).join('\n')))
  await p.screenshot({path:dir+'/'+page+'.png'})
  const overflow=await p.evaluate(()=>[...document.querySelectorAll('.panel87,.line87,.brief87 .product,.facts87>div,.shirts48,.head33,.brief87 .guide,.jump33')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>[e.className,e.scrollWidth-e.clientWidth,e.textContent.slice(0,40)]))
  if(!original){
   assert.deepEqual(overflow,[])
   // The page keeps its size, so the next one never opens enlarged. Larger letters come from the phone.
   assert.ok(await p.evaluate(()=>document.querySelector('meta[name=viewport]').content.includes('user-scalable=no')))
   assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.jump33 button,.step,.guide summary')].filter(e=>e.offsetWidth&&(e.offsetWidth<44||e.offsetHeight<44)).map(e=>[e.textContent,e.offsetWidth,e.offsetHeight])),[])
  }
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const snap=async(sel,name)=>{
   await p.locator(sel).first().evaluate(e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-118))
   await p.waitForTimeout(140);await p.screenshot({path:dir+'/'+name+'.png'})
  }
  if(page==='club'){
    console.log('Jump at',await p.locator('.jump33').evaluate(e=>e.getBoundingClientRect().top))
    if(!original){
      await p.locator('#part-cele .panel87 .guide summary').first().click()
      assert.match(await p.locator('#part-cele .guide[open]').first().innerText(),/2,5 pensji/)
      await p.locator('#part-cele .guide[open] summary').first().click()
      await snap('#part-rola .panel87:last-child','wolne')
    }
  }
  if(page==='profile'&&!original){
    assert.equal(await p.locator('#part-ludzie .shirts48').count(),1)
    await snap('.shirts48','koszulki')
    const kits=await p.locator('.shirts48 figure svg').all()
    assert.ok(kits.length>1)
    for(const kit of kits)assert.deepEqual(await kit.locator('text').allTextContents(),['WÓJCIK','10'])
  }
  if(page==='train'&&!original){
    await snap('.bars47','styl')
    assert.ok(await p.locator('.bars47 .pano').evaluate(e=>Math.abs(e.getBoundingClientRect().top-e.closest('.bars47').getBoundingClientRect().top)<4))
    const more=p.getByText('Jak rozwija się zawodnik?',{exact:true})
    await more.click()
    assert.ok(await p.locator('#part-rozwoj .guide[open] p').first().isVisible())
    await more.click()
  }
  if(page==='shop'){
    if(!original)assert.equal(await p.locator('.shirts48').count(),0)
    await snap('#part-sztab .shelf:nth-child(3)','staff')
    await snap('#part-majatek .shelf:has([aria-label="Pojazdy"])','pojazdy')
    if(!original){
      const gaps=await p.locator('.brief87 .rail').evaluateAll(rails=>rails.map(r=>{
        const gap=[...r.children].map(c=>r.parentNode.getBoundingClientRect().bottom-c.lastElementChild.getBoundingClientRect().bottom)
        return [r.ariaLabel,Math.max(...gap),Math.min(...gap)]
      }))
      console.log('gaps',JSON.stringify(gaps))
      for(const [name,max,min] of gaps)assert.ok(max-min<=1&&max<=24,name+' '+max+' / '+min)
      const shelf=p.locator('#part-sztab .shelf').first()
      await shelf.locator('summary').click()
      assert.match(await shelf.locator('details[open]').innerText(),/20 meczów/)
      await shelf.locator('summary').click()
      if(width<640){
       await shelf.locator('.step').last().click();await p.waitForTimeout(520)
       assert.match(await shelf.locator('output').innerText(),/^2 /)
       await shelf.locator('.step').first().click();await p.waitForTimeout(520)
      }
    }
  }
  for(const id of ['cele','umowa','rola','kadra','charakter','ludzie','sztab','majatek','relacje','finanse','liczby','rekordy','gablota','rozwoj']){
   const section=p.locator('#part-'+id)
   if(!await section.count())continue
   await section.evaluate(e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-110))
   await p.waitForTimeout(180)
   await p.screenshot({path:dir+'/'+id+'.png'})
  }
 }
 if(!original){
  await p.evaluate(c=>{c.name='Jan Żółkiewski-Kowalski';c.number=99;c.highStar=10;c.world.caps=24;localStorage['ot.szatnia.1.1']=JSON.stringify(c)},base)
  await p.reload();await p.click('nav [data-id=profile]')
  await snapLongName(p,dir)
  await p.click('nav [data-id=train]');assert.match(await p.locator('#part-rozwoj').innerText(),/10 \/ 10/)
  await p.click('nav [data-id=shop]')
  const expert=p.locator('[data-id=buyHirecoach2]')
  await expert.evaluate(e=>{const el=e.closest('.product');el.scrollIntoView({block:'start',inline:'start'});scrollBy(0,-118)})
  await p.waitForTimeout(250);await p.screenshot({path:dir+'/expert.png'})
  assert.match(await expert.locator('..').innerText(),/150 meczów/)
  await p.evaluate(()=>localStorage['ot.lang']=JSON.stringify('en'));await p.reload();await p.click('nav [data-id=shop]')
  assert.ok(await p.locator('.pitch87 .brief87').count()>2)
  assert.equal(await p.locator('.shirts48').count(),0)
 }
 assert.deepEqual(errors,[])
 console.log('Design review passed',width,height)
 }finally{await b.close()}
})()

async function snapLongName(p,dir){
 const kit=p.locator('.shirts48 svg').first()
 await kit.evaluate(e=>e.scrollIntoView({block:'center'}))
 await p.waitForTimeout(120)
 await p.screenshot({path:dir+'/long.png'})
 assert.deepEqual(await kit.locator('text').allTextContents(),['ŻÓŁKIEWSKI-','KOWALSKI','99'])
 assert.ok(await kit.evaluate(svg=>[...svg.querySelectorAll('text')].every(e=>{const b=e.getBBox();return b.x>24&&b.x+b.width<76})))
}
