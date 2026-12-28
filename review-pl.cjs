// Run with NODE_PATH pointing to a local axe-core install, optional baseline CAREER_HTML.
const {chromium}=require('./polish67.cjs')
const fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs')
 const c=career35(players35.good,2,1).c
 Object.assign(c,{name:'Aleksander Wójcik',number:10,event:false,stage:'hub',energy:90,badgeNotice:[],goals:15})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult','seen86'])delete c[k]
 delete c.world.saga40?.show;delete c.world.talk;delete c.world.retry;c.world.signedSR=0
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 const dir=process.argv[2];fs.mkdirSync(dir,{recursive:true})
 try{
 const errors=[]
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'pl-PL',reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push(String(e)))
 await p.route('http://game.test/**',r=>r.fulfill({path:process.env.CAREER_HTML||'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c);await p.reload()
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
 for(const page of ['club','profile','shop','train']){
  await p.click('nav [data-id='+page+']')
  await p.evaluate(()=>document.fonts.ready)
  await p.waitForTimeout(260)
  const metrics=await p.evaluate(()=>{
   const widths=sel=>[...document.querySelectorAll(sel)].map(e=>[e.textContent.trim().slice(0,12),e.offsetWidth,e.offsetHeight])
   const rails=[...document.querySelectorAll('.shelf .rail')].map(e=>{
    const gap=[...e.children].map(x=>e.parentNode.getBoundingClientRect().bottom-x.lastElementChild.getBoundingClientRect().bottom)
    return [e.ariaLabel,Math.round(gap[0]),Math.round(Math.max(...gap)),Math.round(Math.min(...gap))]
   })
   const small=[...document.querySelectorAll('main button,main summary')].filter(e=>e.offsetWidth>0&&(e.offsetWidth<44||e.offsetHeight<44)).map(e=>[e.className,e.textContent.slice(0,20),e.offsetWidth,e.offsetHeight])
   return {rails,tabs:widths('.jump33 button'),small}
  })
  console.log(page,JSON.stringify(metrics.rails),metrics.small.length,JSON.stringify(metrics.tabs))
  const audit=await p.evaluate(async()=>{
    const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
    return {passes:result.passes.map(v=>v.id),manual:result.incomplete.map(v=>v.id),violations:result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>[n.target,n.failureSummary])}))}
  })
  fs.writeFileSync(dir+'/'+page+'.json',JSON.stringify({metrics,audit},null,2))
  console.log(page, audit.violations.map(v=>v.id+' '+v.nodes.length).join(', '),'manual',audit.manual)
 }
 if(!process.env.CAREER_HTML){
  const next=p.locator('#part-sztab .step').nth(1)
  await next.focus()
  await p.keyboard.press('Enter')
  await p.waitForTimeout(100)
  assert.match(await p.locator('#part-sztab output').first().textContent(),/^2 \/ /)
  assert.match(await next.getAttribute('aria-label'),/Sponsorzy/)
  await p.click('nav [data-id=club]')
  const guide=p.locator('#part-cele .guide summary').first()
  await guide.focus()
  await p.keyboard.press('Space')
  assert.equal(await p.locator('#part-cele .guide[open]').count(),1)
  await p.keyboard.press('Enter')
  assert.equal(await p.locator('#part-cele .guide[open]').count(),0)
  await p.click('nav [data-id=home]')
  assert.match(await p.locator('meta[name=viewport]').getAttribute('content'),/user-scalable=no/)
  await p.evaluate(()=>{localStorage['ot.big']='true';localStorage['ot.contrast']='true'})
  await p.reload()
  for(const page of ['club','profile','shop','train']){
   await p.click('nav [data-id='+page+']')
   await p.evaluate(()=>document.fonts.ready)
   assert.ok(await p.evaluate(()=>document.body.classList.contains('contrast44')&&document.documentElement.scrollWidth<=innerWidth))
   assert.ok(await p.locator('nav button.active[aria-current=page]').count())
   console.log(page,'larger text and high contrast',await p.evaluate(()=>[innerWidth,document.querySelector('meta[name=viewport]').content]))
  }
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
