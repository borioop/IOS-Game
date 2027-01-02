// v65: a choice in the club keeps the player where he was, savings are gone and their
// money is back, the advert doubles the whole pay. node release65-smoke.cjs [folder]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{
 const {rookie,sign,settle}=await import('./career.mjs'),{offer46}=await import('./ads46.mjs')
 const dir=process.argv[2],b=await chromium.launch(),errors=[],web=path.join(__dirname,'ios/Web')
 const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,age:23,cash:9000,energy:90,played:14,salary:900,bonus:200,life:{since:1,turn:-5}});return c}
 const phone=()=>{const port={postMessage:m=>Promise.resolve(m==='watch'?'earned':m==='options'?'no':'')};Object.defineProperty(window,'webkit',{value:{messageHandlers:{reward:port}}})}
 await Promise.all([[390,664,'pl'],[320,568,'pl'],[834,1194,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1,reducedMotion:'reduce'}),name=lang+width
  await x.route('http://game.test/**',r=>{const f=new URL(r.request().url()).pathname;r.fulfill({path:web+(f==='/'?'/index.html':f)})})
  await x.addInitScript(phone)
  const open=async c=>{const p=await x.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto('http://game.test/')
   await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload();return p}
  const saved=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const shot=async(p,n)=>{if(dir){await p.waitForTimeout(350);await p.screenshot({path:path.join(dir,n+'-'+name+'.png')})}}

  // 1. Every evening of private life: the chapter and the card stay on the screen.
  const c=make();c.savings23={balance:1500,rate:25,trips:1}
  let p=await open(c);await p.tap('nav [data-id=shop]');await p.tap('[data-life=zycie]')
  // v66: the evening has three ways, each one with its own cards.
  const ids=[]
  for(const way of ['bliscy','druzyna','nauka']){
   await p.evaluate(w=>document.querySelector('.doors66 [data-id=eve66'+w+']').click(),way)
   ids.push(...await p.evaluate(way=>[...document.querySelectorAll('#part-zycie [data-id]:not([disabled])')].map(e=>[way,e.dataset.id]),way))
  }
  assert.ok(ids.length>=17,ids.join())
  for(const [way,id] of ids){
   await p.evaluate(c=>localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c)),c);await p.reload();await p.tap('nav [data-id=shop]');await p.tap('[data-life=zycie]');await p.evaluate(w=>document.querySelector('.doors66 [data-id=eve66'+w+']').click(),way)
   const from=await p.evaluate(id=>{const e=document.querySelector('[data-id="'+id+'"]');for(let d=e.closest('details');d;d=d.parentElement.closest('details'))d.open=true;e.scrollIntoView({block:'center'})
    const part=e.closest('.part33').id;let card=e;while(card.parentElement.id!==part)card=card.parentElement
    window.at65=[...document.getElementById(part).children].indexOf(card);return part},id)
   await p.waitForTimeout(30)
   if(id==='private0')await shot(p,'przed')
   await p.evaluate(id=>document.querySelector('[data-id="'+id+'"]').click(),id);await p.waitForTimeout(40)
   const now=await p.evaluate(from=>{const parts=[...document.querySelectorAll('.part33')],i=parts.findLastIndex(e=>e.getBoundingClientRect().top<=innerHeight*.45),card=document.getElementById(from)?.children[window.at65]?.getBoundingClientRect()
    return {part:parts[i]?.id,seen:card?Math.min(innerHeight,card.bottom)-Math.max(0,card.top):0}},from)
   // A card that gets shorter lets the next chapter come up, the card itself stays.
   assert.ok(now.part===from||now.seen>100,name+' '+id+' '+now.part+' '+now.seen);assert.ok(now.seen>60,name+' '+id+' karta '+now.seen)
   if(id==='private0')await shot(p,'po')
  }
  // 2. The money put aside in an older save is on the account, nothing speaks of savings.
  let s=await saved(p);assert.ok(!('savings23' in s));assert.equal(await p.locator('.budget23,[data-id^=reserve],[data-id=withdraw]').count(),0)
  assert.doesNotMatch(await p.locator('main').innerText(),/oszczędn|rezerwy|savings/i)
  await p.tap('nav [data-id=club]');await p.evaluate(()=>document.querySelector('#part-finanse').scrollIntoView());await shot(p,'finanse');await p.close()

  // 3. The advert doubles everything the pay screen adds up.
  const d=make();d.seed=7;settle(d,{seed:7,score:[2,1],goals:2,assists:0,success:5,rating:8.1,passes:5,completedPasses:4,shots:4,onTarget:3,wonDuels:1,duels:1,minutes:90,energyUsed:20,actions:[],timeline:[]});d.event=false
  const whole=offer46(d);assert.ok(whole>d.rewardBase)
  p=await open(d);await p.locator('[data-id=double46]').waitFor();const text=(await p.locator('.pay46').innerText()).toLowerCase();assert.match(text,lang==='pl'?/całą kwotę/:/whole sum/);await shot(p,'wyplata')
  await p.tap('[data-id=double46]');await p.locator('.pay46').waitFor({state:'detached'});s=await saved(p)
  assert.equal(s.cash,Math.round((d.cash+whole)*100)/100);assert.equal(s.report.pay46,whole);await shot(p,'podwojona')
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await x.close()
 }))
 assert.deepEqual(errors,[]);console.log('release65-smoke ok');await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
