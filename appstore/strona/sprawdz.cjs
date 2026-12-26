// The page in a browser before it goes out: node appstore/strona/sprawdz.cjs [folder for pictures]
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{readFileSync,existsSync,mkdirSync}=require('node:fs'),{join}=require('node:path')
const root=join(__dirname,'../../docs'),out=process.argv[2],T={html:'text/html',css:'text/css',js:'text/javascript',webp:'image/webp',mp4:'video/mp4',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',txt:'text/plain'}
if(out)mkdirSync(out,{recursive:true})
;(async()=>{
 const b=await chromium.launch(),open=async(w,h,url,o={})=>{
  const x=await b.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900,...o}),p=await x.newPage(),wrong=[];p.wrong=wrong
  p.on('pageerror',e=>wrong.push(e.message));p.on('console',m=>{if(m.type()==='error')wrong.push(m.text())})
  await p.route('**/*',r=>{const u=new URL(r.request().url());let f=decodeURIComponent(u.pathname);if(f.endsWith('/'))f+='index.html';if(u.host!=='one-touch-game.pl'||!existsSync(join(root,f))){wrong.push('brak '+u.href);return r.fulfill({status:404,body:''})}return r.fulfill({body:readFileSync(join(root,f)),contentType:T[f.split('.').pop()]||'text/plain'})})
  await p.goto('https://one-touch-game.pl'+url);await p.evaluate(()=>document.fonts.ready);return p
 }
 const fits=async(p,say)=>{const over=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('h1 span,h2 span,.go,summary,.cap p')].filter(e=>e.offsetWidth).map(e=>{const r=document.createRange();r.selectNodeContents(e);const q=e.closest('.scene')?0:r.getBoundingClientRect().right-innerWidth;return q})]);assert.ok(over.every(n=>n<=0),say+' '+Math.max(...over))}
 const snap=(p,n)=>out&&p.screenshot({path:join(out,n+'.png')})
 const visit=async([w,h,lang])=>{
  const p=await open(w,h,lang==='pl'?'/pl/':'/'),name=lang+w;await fits(p,name);await snap(p,name+'-start')
  // Every picture and every link of the page exists.
  const links=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href^="/"],link[href^="/"],meta[property="og:image"]')].map(e=>new URL(e.href||e.content).pathname))]);for(const l of links)assert.ok(existsSync(join(root,l.endsWith('/')?l+'index.html':l)),l)
  // The slanted cuts: the last scene covers the screen at the end of the road.
  await p.evaluate(()=>{const r=document.querySelector('.road');scrollTo({top:r.offsetTop+r.offsetHeight-innerHeight,behavior:'instant'})});await p.waitForFunction(()=>document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('.scene')?.style.getPropertyValue('--i')==='4',null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(300)
  assert.equal(await p.evaluate(()=>document.elementFromPoint(innerWidth/2,innerHeight/2).closest('.scene').style.getPropertyValue('--i')),'4');await snap(p,name+'-droga')
  // One decision at a time, with its price.
  const s=p.locator('.card summary');await s.nth(2).scrollIntoViewIfNeeded();await s.nth(0).click();await s.nth(2).click();await p.waitForTimeout(600)
  assert.equal(await p.locator('.card details[open]').count(),1);assert.equal(await p.locator('.card details[open] .down').count(),4);await snap(p,name+'-wybor')
  // Two rails: goals in different weather and screens of the game, a finger or a button turns them.
  for(const r of ['.goals','.life']){
   const l=p.locator(r+' .rail');await l.scrollIntoViewIfNeeded();await p.waitForTimeout(900);await snap(p,name+r.replace('.','-'))
   if(w>=900)await p.locator(r+' .turn button').nth(1).click();else await l.evaluate(e=>e.scrollBy({left:600,behavior:'instant'}));await p.waitForTimeout(700)
   assert.ok(await l.evaluate(e=>e.scrollLeft>200),name+' '+r);await snap(p,name+r.replace('.','-')+'2')
   assert.ok(await l.evaluate(e=>[...e.querySelectorAll('img')].filter(i=>{const q=i.getBoundingClientRect();return q.right>0&&q.left<innerWidth}).every(i=>i.complete&&i.naturalWidth)),name+' obrazy '+r)
  }
  await fits(p,name+' koniec');assert.deepEqual(p.wrong,[],name);await p.context().close();return name
 }
 const others=async()=>{
  for(const [n,u] of [['prywatnosc','/prywatnosc/'],['privacy','/en/privacy/'],['pomoc','/pomoc/'],['support','/en/support/'],['404','/404.html']]){const p=await open(390,844,u);await fits(p,n);await snap(p,n);assert.deepEqual(p.wrong,[],n);await p.context().close()}
  // Without script and with less movement everything is still there.
  const p=await open(390,844,'/',{javaScriptEnabled:false});await snap(p,'bez-js');await p.context().close()
  const q=await open(390,844,'/',{reducedMotion:'reduce'});assert.ok(await q.evaluate(()=>[...document.querySelectorAll('.scene')].every(e=>e.offsetHeight===innerHeight&&e.getBoundingClientRect().left===0)));await q.context().close()
 }
 console.log((await Promise.all([visit([390,844,'pl']),visit([320,568,'en']),visit([820,1180,'en']),visit([1440,900,'pl']),others()])).filter(Boolean).join(' ')+' · strona ok')
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
