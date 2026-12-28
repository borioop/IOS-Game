// Real screens of the career for the App Store gallery, in every language of the game:
// node appstore/galeria/screens.cjs <folder> [pl|en|de,es…] [name regexp]
// PAD=1 takes the pictures on an iPad 13″ instead of an iPhone 6.9″.
// SIZE=669x951 takes them on a screen of any size, such as the open iPhone Duo.
const pad=!!process.env.PAD,[W,H]=process.env.SIZE?process.env.SIZE.split('x').map(Number):pad?[1032,1376]:[440,956]
const {chromium,devices}=require('playwright'),{mkdirSync,readFileSync}=require('node:fs'),{join}=require('node:path'),{pick,locale,player,coin}=require('./tongues.cjs')
const out=process.argv[2],langs=pick(process.argv[3]),only=process.argv[4]&&new RegExp(process.argv[4]),dpr=Number(process.env.DPR||(pad?2:3))
const web=process.env.WEB||join(__dirname,'../../ios/Web')
;(async()=>{
 const {star,young,spell,rival}=await import('./career.mjs'),{script49}=await import('../../script49.mjs'),{ask49}=await import('../../events49.mjs'),{team}=await import('../../world.mjs')
 const {season55}=await import('../../record55.mjs'),{negotiate}=await import('../../contracts.mjs'),{stake38}=await import('../../stakes38.mjs'),{resume}=await import('../../career.mjs'),{moments38}=await import('../../voice38.mjs')
 // Long names in narrow tiles break at a syllable, with a hyphen.
 const soft=()=>{const long=[['Landencompetitie','Landencompe\u00adtitie'],['Publiekslieveling','Publieks\u00adlieveling'],['Spelletjesavond','Spelletjes\u00adavond'],['Capocannoniere','Capocanno\u00adniere']];for(const b of document.querySelectorAll('.tile52 b,.ways37 *'))for(const t of b.childNodes)if(t.nodeType===3)for(const [a,z] of long)t.data=t.data.replace(a,z)}
 const app=readFileSync(join(web,'index.html'),'utf8'),b=await chromium.launch()
 for(const lang of langs){
  mkdirSync(join(out,lang),{recursive:true})
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:dpr,locale:locale[lang]}),p=await x.newPage(),name=player(lang)
  p.setDefaultTimeout(15000);p.on('pageerror',e=>console.log(lang,e.message))
  await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
  const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang,coin])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.coin']=JSON.stringify(coin);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang,coin(lang)]);await p.goto('http://game.test/');await p.waitForSelector('main');await p.waitForTimeout(700)}
  const base=star(name),veteran=star(name,8,4,8),kid=young(name,3),still=async()=>{for(let y=-1,n;y!==(n=await p.evaluate(()=>scrollY));y=n)await p.waitForTimeout(350)}
  const shot=async(n,c,act)=>{
   if(only&&!only.test(n))return
   try{await load(structuredClone(c));await act?.();await still();await p.evaluate(()=>document.querySelectorAll('.rewardToast').forEach(e=>e.remove()));await p.evaluate(soft);await p.waitForTimeout(250);await p.screenshot({path:join(out,lang,n+'.png'),style:'.primary:before,[data-id=kickoff]:before{display:none!important}'});console.log('ok',lang,n)}
   catch(e){console.log(lang,n,e.message.split('\n')[0])}
  }
  // A place on the page put under the top edge, or under the bar of the club.
  const to=(s,gap=70)=>p.evaluate(([s,gap])=>{const e=[...document.querySelectorAll(s)][0];if(!e)throw Error('no '+s);scrollTo({top:e.getBoundingClientRect().top+scrollY-gap,behavior:'instant'})},[s,gap])
  // The first card right under the bar of the club, also when the page has grown in the meantime.
  const under=async s=>{for(let i=0;i<4;i++){const off=await p.evaluate(s=>{const bar=document.querySelector('[data-part]').parentElement.getBoundingClientRect().bottom,d=Math.round(document.querySelector(s).getBoundingClientRect().top-bar-12);if(Math.abs(d)>2)scrollBy({top:d,behavior:'instant'});return d},s);if(Math.abs(off)<=2)return;await p.waitForTimeout(400)}}
  const part=id=>async()=>{await p.tap('nav [data-id=club]');await p.waitForTimeout(250);await p.tap('[data-part='+id+']');await p.waitForTimeout(500)}
  const page=(id,s,gap)=>async()=>{await p.tap('nav [data-id='+id+']');await p.waitForTimeout(350);if(s)await to(s,gap)}
  await shot('szatnia',base);await shot('start',kid)
  for(const n of ['cele','umowa','rola','kadra','relacje','zycie','finanse'])await shot(n,base,part(n))
  await shot('ludzie',base,async()=>{await part('relacje')();await to('.ties33',150)})
  await shot('dom',base,async()=>{await part('zycie')();await still();await under('.person37')})
  const near=structuredClone(base),{t}=season55(near);t.stats[near.world.me+'.0'][0]=Math.max(t.stats[near.world.me+'.0'][0],24)
  await shot('rekordy',near,async()=>{await part('cele')();await p.evaluate(()=>{const e=document.querySelector('.marks55').previousElementSibling;scrollTo({top:e.getBoundingClientRect().top+scrollY-64,behavior:'instant'})})})
  await shot('trening',base,page('train'));await shot('sklep',base,page('shop'));await shot('profil',base,page('profile'))
  await shot('gablota',veteran,page('profile','.shelf52',150))
  await shot('medale',base,page('profile','.trophyCase',12))
  await shot('tabela',base,async()=>{await page('club')();await p.locator('main [data-id=league]').first().tap();await p.waitForTimeout(400)})
  await shot('plakat',base,async()=>{await p.locator('main [data-id=play]').tap();await p.waitForTimeout(500)})
  const asked=(key,ins)=>{const c=structuredClone(base);spell(c,1);delete c.story;c.stage='report';if(ins)(c.ev49??={}).ins={...c.ev49.ins,...ins};c.story=ask49(c,c.report,script49.findIndex(e=>e.key===key));c.reportStep='decision';return c}
  for(const k of ['nieznajomy','przed-barazem','trzeci-gol','samoboj'])await shot('decyzja-'+k,asked(k))
  // The first derby, final and match for the title of this career, before the whistle.
  const big=structuredClone(base),seen={};for(let i=0;i<70&&!big.world.end;i++){const k=stake38(big)?.kind;if(k&&!seen[k]){seen[k]=1;const c=structuredClone(big);delete c.previewSeed;c.energy=94;await shot('plakat-'+k,c,async()=>{await p.locator('main [data-id=play]').tap();await p.waitForTimeout(500)})}spell(big,1);if(big.world.end)break;delete big.story;resume(big);if(big.world.saga40)delete big.world.saga40.show;big.event=false}
  const talk=structuredClone(base);spell(talk,1);talk.stage='report';talk.story=6000+moments38.indexOf('zwyciestwo')*10+3;talk.reportStep='decision';await shot('wywiad',talk)
  const after=structuredClone(base);spell(after,1);delete after.story;await shot('raport',after)
  const talks=structuredClone(base);talks.world.until=talks.season+1;talks.world.tenure=30;try{negotiate(talks,'open')}catch(e){console.log(e.message)}
  await shot('rozmowa',talks,async()=>{await part('umowa')();await p.locator('[data-id=contract]').first().tap();await p.waitForTimeout(400)})
  // Finals, titles and the gala.
  const w=base.world,me=team(w.me),other=rival(base),ids=[w.me,other],report={score:[2,1],rating:8.7,goals:2,assists:1,actions:[],skipped:false}
  const scene=(s,end)=>{const c=structuredClone(base);c.stage='report';c.report={...report,...(end?{skipped:true}:{})};if(end)c.world.end=true;c.scenes52=[s];return c}
  const cup=(title,o={})=>({kind:'cup',name:title,season:c5,teams:ids.map(team),ids,mine:0,score:[2,1],goals:2,assists:1,rating:8.7,...o}),c5=base.season
  const top=[{me:true,name,team:me,g:41,a:19,r:8.4,votes:66,club:w.me},{name:'Tomás Arrieta',team:team(83),g:38,a:12,r:8.1,votes:52,club:83},{name:'Emil Strand',team:team(263),g:30,a:22,r:7.9,votes:40,club:263}]
  await shot('puchar',scene(cup('Puchar kraju · Anglia')),()=>p.waitForTimeout(1200))
  await shot('elita',scene(cup('Liga Elity',{captain:true})),()=>p.waitForTimeout(1200))
  await shot('swiat',scene(cup('Mistrzostwa świata',{ids:[w.nation,w.nation+1],teams:[team(w.nation),team(w.nation+1)]})),()=>p.waitForTimeout(1200))
  await shot('srebro',scene(cup('Liga Elity',{kind:'lost',score:[1,2],goals:1,assists:0,rating:7.4})),()=>p.waitForTimeout(1200))
  await shot('mistrz',scene({kind:'title',name:'Mistrzostwo · Liga Angielska 1',season:c5,team:me,points:88,ahead:4,games:36,goals:33,assists:14}),()=>p.waitForTimeout(1200))
  await shot('awans',scene({kind:'up',name:'Awans',season:c5,team:me,place:2}),()=>p.waitForTimeout(1200))
  await shot('gala',scene({kind:'gala',label:'Kryształowa Piłka',season:c5,place:0,top},true),()=>p.waitForTimeout(1200))
  await shot('galawin',scene({kind:'gala',label:'Kryształowa Piłka',season:c5,place:0,top,open:true,word:{kept:true}},true),()=>p.waitForTimeout(1600))
  // The window: who calls.
  const calls=structuredClone(base);spell(calls,140);delete calls.story;if(calls.world.market)await shot('oferty',calls,()=>p.waitForTimeout(500));else console.log('no market')
  await x.close()
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
