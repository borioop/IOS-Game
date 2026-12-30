// Screens of the career for the store pictures: node ekrany.cjs [name regexp]
//   L=pl|en|de…  the language of the game     SIZE=440x956  DPR=4   OUT=<folder> (zrzuty/<language>)
// The careers are played by the bot of the game (career.mjs), only the look of the hero and his club are chosen here.
const {chromium,devices}=require('playwright'),fs=require('node:fs'),{join}=require('node:path')
const GRA=join(__dirname,'gra'),web=join(GRA,'ios/Web'),T=require(join(GRA,'appstore/galeria/tongues.cjs'))
const lang=process.env.L||'pl',only=process.argv[2]&&new RegExp(process.argv[2]),[W,H]=(process.env.SIZE||'440x956').split('x').map(Number),out=process.env.OUT||join(__dirname,'zrzuty',lang)
const HOME=require('./derby.cjs')(lang),KRAJ=require('./derby.cjs').kraj(lang)             // the club of the hero has a derby in its league
const popraw=require('./poprawki-gry.cjs')                                                         // the few words that the game itself still has to get right
;(async()=>{
 const imp=f=>import(join(GRA,f)),{star,spell}=await import(join(__dirname,'kariera.mjs')),{stake38}=await imp('stakes38.mjs'),{resume,settle,setup}=await imp('career.mjs'),{script49}=await imp('script49.mjs'),{ask49}=await imp('events49.mjs'),{team,teamData}=await imp('world.mjs'),{brief43}=await imp('dare43.mjs')
 fs.mkdirSync(out,{recursive:true})
 const b=await chromium.launch(),x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:+(process.env.DPR||4),locale:T.locale[lang]}),p=await x.newPage(),app=popraw(fs.readFileSync(join(web,'index.html'),'utf8'),lang)
 p.setDefaultTimeout(20000);p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
 await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
 const LIS={skin:'#f2b27e',hair:'#91441e',look48:{cut:0,beard:1,ink:[1]},boots63:'#dfff43'},man=c=>Object.assign(c,structuredClone(LIS))
 const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang,coin])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.coin']=JSON.stringify(coin);if(c)localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang,T.coin(lang)]);await p.goto('http://game.test/');await p.waitForSelector('main');await p.waitForTimeout(700)}
 const still=async()=>{for(let y=-1,n;y!==(n=await p.evaluate(()=>scrollY));y=n)await p.waitForTimeout(350)}
 const snap=async n=>{await still();await p.evaluate(()=>document.querySelectorAll('.rewardToast').forEach(e=>e.remove()));await p.waitForTimeout(300);await p.screenshot({path:join(out,n+'.png'),style:'.primary:before,[data-id=kickoff]:before{display:none!important}'});fs.writeFileSync(join(out,n+'.json'),JSON.stringify([0,0,W,H]));console.log('ok',n)}
 const shot=async(n,c,act)=>{if(only&&!only.test(n))return;try{await load(c&&structuredClone(c));if(await act?.()!==false)await snap(n)}catch(e){console.log(n,e.message.split('\n')[0])}}
 const to=(s,gap=70)=>p.evaluate(([s,gap])=>{const e=document.querySelector(s);if(!e)throw Error('no '+s);scrollTo({top:e.getBoundingClientRect().top+scrollY-gap,behavior:'instant'})},[s,gap])
 const tab=(page,i)=>async()=>{await p.tap('nav [data-id='+page+']');await p.waitForTimeout(300);await p.locator('[data-part]').nth(i).tap();await p.waitForTimeout(450)}
 // KLUBY="Śmigło Świdnik:34,…,Polska:38": the shirts of a chosen career, in this order and with these numbers of matches
 const kluby=(c,list)=>{const one=c.history.find(m=>m.minutes!==0);const kraj=teamData.findIndex(t=>t[0]===list.split(',').at(-1).split(':')[0]);c.world.nation=kraj;c.nationality=0;c.history=list.split(',').flatMap(x=>{const [team,n]=x.split(':');return Array.from({length:+n},()=>({...structuredClone(one),team,kind:team==='Polska'?'national':'league'}))})}
 const name=T.player(lang),want=n=>!only||only.test(n)
 // 06 the page of a new career: the editor of the player
 await shot('edytor',null,async()=>{await p.locator('[data-id=new]').first().tap();await p.waitForTimeout(500);await p.evaluate(()=>{for(const q of ['hair"][value="#91441e','beard"][value="1']){const e=document.querySelector('input[name="'+q+'"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}});await to('.appearance',90)})
 if(want('derby')||want('decyzja')||want('szatnia')||want('tabela')||want('profil')){
  const base=man(star(name,22,4,3,HOME));console.log(team(base.world.me))
  await shot('szatnia',base);await shot('profil',base,async()=>{await p.tap('nav [data-id=profile]');await p.waitForTimeout(700)})
  await shot('profil-wyglad',base,async()=>{await p.tap('nav [data-id=profile]');await p.waitForTimeout(700);await to('.appearance',90)})
  await shot('tabela',base,async()=>{await p.tap('nav [data-id=club]');await p.waitForTimeout(350);await p.locator('main [data-id=league]').first().tap();await p.waitForTimeout(400)})
  // 08 the first derby of this career before the whistle, and the report of the very same match
  if(want('derby')){
   const c=structuredClone(base);for(let i=0;i<70&&stake38(c)?.kind!=='derby';i++){spell(c,1);delete c.story;resume(c);if(c.world.saga40)delete c.world.saga40.show;c.event=false}
   const zadanie=brief43(c);if(['pewnosc','powietrze','zero'].includes(zadanie?.id)){zadanie.id='gol';zadanie.need=1} // a task of one line that this match fulfils, or the man of the match moves down
   delete c.previewSeed;c.energy=94;await shot('derby-przed',c,async()=>{await p.locator('main [data-id=play]').tap();await p.waitForTimeout(500)})
   setup(c);c.seed=77
   const actions=[{kind:'shot',ok:true,goal:true,minute:23,distance:14},{kind:'shot',ok:true,goal:true,minute:71,distance:19},{kind:'pass',ok:true,minute:50,distance:26,assist:true},{kind:'dribble',ok:true,minute:61},{kind:'tackle',ok:true,minute:80}]
   settle(c,{seed:77,score:[3,1],goals:2,assists:1,success:7,attempts:8,rating:9.4,completedPasses:6,passes:7,shots:3,onTarget:3,wonDuels:1,duels:1,tackles:1,minutes:90,energyUsed:22,actions,timeline:[],workRate:'medium'})
   for(const k of ['mark55','league55','month55'])delete c.report[k] // another prize of that day would push the man of the match down the page
   delete c.story;delete c.reportStep;await shot('derby-po',c)
  }
  // 10 a decision
  for(const k of (process.env.DECYZJE||'trzeci-gol').split(',')){const c=structuredClone(base);spell(c,1);delete c.story;c.stage='report';c.story=ask49(c,c.report,script49.findIndex(e=>e.key===k));c.reportStep='decision';await shot('decyzja-'+k,c)}
 }
 // 09 the shirts of a long career
 for(const [n,a] of Object.entries({koszulki:[8,KRAJ[0],5,HOME,KRAJ[1]]}))if(want(n)){const vet=man(star(name,...a));if(process.env.KLUBY)kluby(vet,process.env.KLUBY);await shot(n,vet,async()=>{await tab('profile',2)();for(let i=0;i<3;i++){await to('.shirts48 > div',+(process.env.GAP||78));await p.waitForTimeout(700)}})}
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
