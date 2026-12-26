// Titles, numbers, the slanted cut and the last card of the films, in the type of the game:
// node appstore/filmy/plansze.cjs <plan.json> <folder>
const {chromium}=require('playwright'),{readFileSync,mkdirSync}=require('node:fs'),{join}=require('node:path'),R=join(__dirname,'../../')
const [plan,out]=process.argv.slice(2),b64=(f,m)=>'data:'+m+';base64,'+readFileSync(join(R,f)).toString('base64')
const css=`@font-face{font-family:B;src:url(${b64('docs/font/barlow-condensed-latin-800-italic.woff2','font/woff2')})}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;background:transparent;font:italic 800 100px/.94 B;text-transform:uppercase;color:#fff}
.title{position:absolute;left:0;right:0;top:30px;display:grid;justify-items:center;gap:0}
.title span{display:block;white-space:nowrap;padding:22px 52px 18px;background:#040c24f0;clip-path:polygon(26px 0,100% 0,calc(100% - 26px) 100%,0 100%)}
.title .b{background:#dfff43;color:#081430;margin-top:10px}
.tag{position:absolute;left:44px;top:16px;display:flex;font-size:46px;line-height:1}.tag b,.tag i{padding:14px 26px 11px;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)}.tag b{background:#dfff43;color:#081430}.tag i{background:#040c24e6;margin-left:-6px}
.end{position:absolute;inset:0;background:radial-gradient(75% 46% at 50% 42%,#17408f,#0a1a40 60%,#040c24);display:grid;place-content:center;justify-items:center}.end img{width:660px}
.end p{margin-top:64px;font-size:70px}.end .shops{margin-top:66px;display:grid;gap:20px}.end .shops span{display:flex;align-items:center;justify-content:center;gap:26px;width:600px;height:140px;background:#dfff43;color:#081430;font-size:76px;clip-path:polygon(20px 0,100% 0,calc(100% - 20px) 100%,0 100%);white-space:nowrap}.end .shops img{width:84px;height:84px}.end .shops b{font-weight:800;padding-top:6px}.end .site{margin-top:50px;font-size:56px;text-transform:none;color:#c3d1f0}`
const name=m=>{const h=x=>m.l.includes(x);if(m.r.assist)return m.type==='free'?'Free-kick cross':h('assist-header')?'Assist · header':h('assist-volley')?'Assist · volley':'Assist'
 return m.type==='free'?'Free kick':m.type==='penalty'?'Penalty':m.type==='cornerHeader'?'Corner':m.type==='header'?'Header':m.type==='volley'?'Volley':h('longpass')&&!m.r.finish?'Long pass':h('chip')?'Chip':h('curl')?'Curler':h('far')?'Long range':h('angle')?'Tight angle':h('top')?'Top corner':'Finish'}
module.exports={name}
if(require.main===module)(async()=>{
 mkdirSync(out,{recursive:true});const days=JSON.parse(readFileSync(plan)),b=await chromium.launch(),jobs=[]
 for(const d of days){
  jobs.push(['t-'+d.id,`<div class="title"><span>${d.a}</span><span class="b">${d.b}</span></div>`])
  d.clips.forEach((m,i)=>jobs.push(['n-'+m.id,`<div class="tag"><b>${i+1}/${d.clips.length}</b><i>${name(m)}</i></div>`]))
 }
 jobs.push(['end',`<div class="end"><img src="${b64('docs/img/logo-pion.webp','image/webp')}"><p>One-Touch: Football Career</p><div class="shops"><span><img src="${b64('appstore/strona/app-store.svg','image/svg+xml')}"><b>App Store</b></span><span><img src="${b64('appstore/strona/google-play.svg','image/svg+xml')}"><b>Google Play</b></span></div><p class="site">one-touch-game.pl</p></div>`])
 // The buttons of the website, both shops. They say neither "soon" nor "download", so that a film
 // stays true whichever day it is posted. One above the other: the apps draw their icons on the right edge.
 // The cut: a band wider than the screen, so that the change behind it is never seen.
 jobs.push(['cut','<style>body{width:2200px}</style><svg width="2200" height="1920" style="display:block"><path d="M320 0H2200L1880 1920H0Z" fill="#040c24"/><path d="M320 0h44L44 1920H0ZM2156 0h44L1880 1920h-44Z" fill="#dfff43"/></svg>'])
 await Promise.all([0,1,2].map(async i=>{const p=await b.newPage();for(const [n,h] of jobs.filter((_,j)=>j%3===i)){await p.setViewportSize({width:n==='cut'?2200:1080,height:n.startsWith('t-')?360:n.startsWith('n-')?110:1920});await p.setContent('<style>'+css+'</style>'+h);await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));for(const s of document.querySelectorAll('.title span')){let z=s.className?96:138;do s.style.fontSize=(z-=2)+'px';while(s.offsetWidth>980)}});await p.screenshot({path:join(out,n+'.png'),omitBackground:true})}}))
 await b.close();console.log(jobs.length,'plansz')
})()
