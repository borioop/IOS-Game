// v82: the name of a medal is whole in the notification, with its number, in every language;
// the strip stays as tall as with a short name. node release82-smoke.cjs [folder for pictures]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),dir=process.argv[2],b=await chromium.launch(),errors=[],web=path.join(__dirname,'ios/Web')
 const {c}=career35(players35.good,1,1);Object.assign(c,{event:false,energy:80,stage:'hub',badgeNotice:[]});for(const k of ['report','seed','story','scenes52'])delete c[k];if(c.world.saga40)c.world.saga40.show=false
 const names=['Kapitan','Mecze z rzędu z zapasem energii · 10','Król strzelców i asystent w jednym sezonie','Podejrzany koktajl oddany lekarzowi'],start=Date.now()
 // Every language on the narrowest phone, three of them on an ordinary one; three at a time.
 const plan=[...['pl','en','de','es','fr','it','pt','nl','tr','id'].map(l=>[320,l]),...['pl','de','tr'].map(l=>[390,l])]
 const one=async(w,lang)=>{
  const x=await b.newContext({locale:'pl-PL',viewport:{width:w,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:dir?2:1,reducedMotion:'reduce'}),p=await x.newPage()
  p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(lang+w+' '+e))
  await x.route('http://game.test/**',r=>{const f=new URL(r.request().url()).pathname;r.fulfill({path:web+(f==='/'?'/index.html':f)})})
  await p.goto('http://game.test/');let tall=0
  for(const [i,name] of names.entries()){
   // The strip leaves by itself after a few seconds; a slow machine may look too late, so it looks again.
   let r;for(let go=0;go<4&&!r?.size;go++){
    await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[{...c,badgeNotice:[name]},lang]);
    await p.reload();const strip=p.locator('.rewardToast');await strip.waitFor();await p.waitForTimeout(120)
    r=await strip.evaluate(t=>{const s=t.querySelector('strong');return {text:s.textContent,cut:s.scrollWidth>s.clientWidth||s.scrollHeight>s.clientHeight+1,tall:t.offsetHeight,size:parseFloat(getComputedStyle(s).fontSize)}}).catch(()=>null)
   }
   // Letters such as ę come from the second font file, which is 3 px taller.
   if(!i)tall=r.tall
   assert.equal(r.cut,false,w+' '+lang+' '+r.text);assert.ok(r.tall<=tall+4,w+' '+lang+' '+r.text+' '+r.tall+'>'+tall);assert.ok(r.size>=11,w+' '+lang+' '+r.size);if(lang!=='pl')assert.notEqual(r.text,name)
   if(dir)await p.screenshot({path:path.join(dir,lang+w+'-'+i+'.png'),clip:{x:0,y:0,width:w,height:130}})
  }
  await x.close()
 }
 await Promise.all([0,1,2].map(async k=>{for(let i=k;i<plan.length;i+=3)await one(...plan[i])}))
 assert.deepEqual(errors,[]);await b.close();console.log('v82 smoke ok',Math.round((Date.now()-start)/1000)+' s')
})().catch(e=>{console.error(e);process.exit(1)})
