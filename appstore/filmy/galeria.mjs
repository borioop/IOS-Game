// The owner's page with the films of the month, two a day, their words for each app and buttons to save them:
// node appstore/filmy/galeria.mjs <folder with films/ solo/ posters/> <plan.json>...
// <folder>/adresy.json (optional) = {"films/01-bar.mp4":"/_blob/…"}: films kept outside the page's own files.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import {words,tags} from './opisy.mjs'
const [dir,...plans]=process.argv.slice(2),big=t=>t.slice(0,1)+t.slice(1).toLowerCase()
const at=existsSync(join(dir,'adresy.json'))?JSON.parse(readFileSync(join(dir,'adresy.json'),'utf8')):{},where=f=>at[f]??f
const data=plans.flatMap(p=>JSON.parse(readFileSync(p))).sort((a,b)=>a.day-b.day).map(d=>{const n=String(d.day).padStart(2,'0')+'-'+d.id,has=f=>f in at||existsSync(join(dir,f)),[tag,...w]=words[d.id]
 return {d:d.day,n,a:big(d.a),b:big(d.b),w:['tt','ig','x'].map((k,i)=>[0,1].map(l=>w[i][l]+(k==='ig'?'\n\n':' ')+tags(tag,k,l))),f:where('films/'+n+'.mp4'),s:has('solo/s'+n+'.mp4')?where('solo/s'+n+'.mp4'):'',ok:has('films/'+n+'.mp4')}}).filter(d=>d.ok)
const count=new Set(data.map(d=>d.d)).size
writeFileSync(join(dir,'index.html'),`<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Filmiki One Touch na 31 dni</title>
<meta name="claude:search" content="Zestaw pionowych filmików z goli i podań w grze One Touch, dwa na każdy dzień miesiąca. Przy każdym jest film do zapisania, wersja bez napisów i osobne gotowe opisy na TikTok, Instagram i X, po angielsku i po polsku. Granatowa strona z żółtozielonymi przyciskami.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,800&family=Barlow:wght@400;600&display=swap">
<style>
:root{color-scheme:dark;--night:#040c24;--panel:#10285c;--lime:#dfff43;--soft:#c3d1f0}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--night);color:#fff;font:17px/1.5 Barlow,system-ui,sans-serif;overflow-x:clip}
h1,h2,b,.go,.lang button{font-family:'Barlow Condensed',Impact,sans-serif;font-style:italic;font-weight:800;line-height:1}h1,h2,p{margin:0}
header{padding:34px 20px 26px;background:linear-gradient(120deg,#17408f,#0a1a40 70%)}header>*{max-width:1200px;margin-inline:auto}header p{padding-right:max(0px,100% - 62ch)}h1{font-size:clamp(44px,11vw,84px);text-wrap:balance}header p{margin-top:14px;color:#e4ecff}
#bar{margin-top:20px;height:10px;background:#0006}#bar i{display:block;height:100%;width:0;background:var(--lime);transition:width .3s}#count{margin-top:8px;font-weight:600}
main{max-width:1240px;margin:auto;padding:22px 20px 90px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:34px 26px}section h2{font-size:34px;color:var(--lime);margin-bottom:12px}.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:14px}
article{background:var(--panel);display:grid;grid-template-columns:42% minmax(0,1fr);grid-template-rows:auto 1fr auto;align-content:start}article.done{opacity:.55}@media(min-width:580px){article{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto 1fr}.film{grid-row:auto!important}}
.film{position:relative;border:0;padding:0;background:#0a1a40;cursor:pointer;grid-row:1/3;align-self:start;display:block}.film img,.film video{display:block;width:100%;height:auto;aspect-ratio:9/16;object-fit:cover;background:#0a1a40}
.film i{position:absolute;left:50%;top:70%;width:62px;height:62px;margin:-31px;background:var(--lime);clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%)}.film i::after{content:'';position:absolute;left:24px;top:18px;border:13px solid transparent;border-left:20px solid #081430;border-right:0}
.film.on i{display:none}
.top{padding:16px 16px 0}.top h3{margin:0;font:italic 800 28px/1 'Barlow Condensed',Impact,sans-serif;text-wrap:balance}
.save{padding:14px 16px 16px;display:grid;gap:9px;align-content:end}
button{font:inherit;color:inherit}.go,.plain{min-height:46px;border:0;cursor:pointer;padding:8px 14px}.go{background:var(--lime);color:#081430;font-size:22px}.plain{background:#1b3c80;font-weight:600;font-size:16px}.go:active,.plain:active{transform:scale(.98)}
.text{grid-column:1/-1;padding:16px;display:grid;gap:12px;border-top:3px solid var(--night)}.text{align-content:start}.text p{white-space:pre-line;overflow-wrap:break-word}.three{display:grid;grid-template-columns:auto auto auto;gap:7px}.three button{padding:8px 6px}.three .on{background:#fff;color:#081430}.three .was::after{content:' ✓'}.lang{display:flex;margin-top:20px}.lang button{min-height:46px;padding:8px 20px;border:0;background:#0006;font-size:21px;cursor:pointer}.lang .on{background:var(--lime);color:#081430}
label{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:600}input{width:24px;height:24px;accent-color:var(--lime)}
:focus-visible{outline:3px solid #fff;outline-offset:2px}#say{position:fixed;left:16px;right:16px;bottom:16px;margin:auto;width:fit-content;max-width:calc(100% - 32px);padding:13px 20px;background:#fff;color:#081430;font-weight:600;opacity:0;transition:opacity .2s;pointer-events:none}#say.on{opacity:1}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<header><h1>Filmiki na ${count} dni</h1><p>Dwa filmy dziennie. Zapisz film w telefonie, dotknij nazwy aplikacji, a jej opis sam się skopiuje. Każda aplikacja ma własny tekst. Wersja „bez napisów” to najładniejsza akcja z filmu bez tytułu.</p><div class="lang" role="group" aria-label="Język opisów"><button data-lang="0">Po angielsku</button><button data-lang="1">Po polsku</button></div><div id="bar"><i></i></div><p id="count"></p></header>
<main></main><div id="say" role="status"></div>
<script>{
const days=${JSON.stringify(data).replace(/</g,'\\u003c')},main=document.querySelector('main'),say=document.querySelector('#say');let done={},timer=0
try{done=JSON.parse(localStorage['one-touch-filmy']||'{}')}catch{}
const tell=t=>{say.textContent=t;say.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>say.classList.remove('on'),3200)}
const apps=['TikTok','Instagram','X'];let lang=0,was={};try{lang=+localStorage['one-touch-opisy']||0;was=JSON.parse(localStorage['one-touch-skopiowane']||'{}')}catch{}
const card=d=>\`<article id="f-\${d.n}"><button class="film" aria-label="Obejrzyj film \${d.a} \${d.b}"><img src="posters/\${d.n}.jpg" alt="" width="360" height="640" loading="lazy"><i></i></button><div class="top"><h3>\${d.a} \${d.b}</h3></div>
<div class="save"><button class="go" data-file="\${d.f}" data-name="one-touch-\${d.n}.mp4">Zapisz film</button>\${d.s?\`<button class="plain" data-file="\${d.s}" data-name="one-touch-\${d.n}-bez-napisow.mp4">Bez napisów</button>\`:''}</div>
<div class="text"><div class="three" role="group" aria-label="Skopiuj opis">\${apps.map((a,i)=>\`<button class="plain" data-app="\${i}">\${a}</button>\`).join('')}</div><p></p><label><input type="checkbox"> Opublikowany</label></div></article>\`
main.innerHTML=[...new Set(days.map(d=>d.d))].map(n=>\`<section id="dzien-\${n}"><h2>Dzień \${n}</h2><div class="pair">\${days.filter(d=>d.d===n).map(card).join('')}</div></section>\`).join('')
const box=d=>document.getElementById('f-'+d.n)
const text=d=>{const a=box(d),i=d.at||0;a.querySelector('p').textContent=d.w[i][lang];a.querySelectorAll('[data-app]').forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('was',!!was[d.n+k])})}
const words=()=>{days.forEach(text);document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',+b.dataset.lang===lang);b.setAttribute('aria-pressed',+b.dataset.lang===lang)})}
const paint=()=>{let n=0;for(const d of days){const on=!!done[d.n];n+=on;const a=box(d);a.classList.toggle('done',on);a.querySelector('input').checked=on}document.querySelector('#bar i').style.width=n/days.length*100+'%';document.querySelector('#count').textContent='Opublikowane: '+n+' z '+days.length}
words();document.querySelector('.lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lang=+b.dataset.lang;try{localStorage['one-touch-opisy']=lang}catch{}words()})
paint()
let store=null;const ready=window.claude?.use?window.claude.use('downloads').then(x=>store=x).catch(()=>null):Promise.resolve(null)
main.addEventListener('change',e=>{const d=days.find(d=>'f-'+d.n===e.target.closest('article')?.id);if(!d)return;done[d.n]=e.target.checked;try{localStorage['one-touch-filmy']=JSON.stringify(done)}catch{}paint()})
main.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=days.find(d=>'f-'+d.n===b.closest('article').id)
 if(b.classList.contains('film')){if(b.classList.contains('on'))return;document.querySelectorAll('video').forEach(v=>v.pause());b.classList.add('on');const v=document.createElement('video');v.src=d.f;v.controls=true;v.playsInline=true;v.loop=true;v.poster='posters/'+d.n+'.jpg';b.querySelector('img').replaceWith(v);v.play().catch(()=>{});return}
 if(b.dataset.app){d.at=+b.dataset.app;text(d);try{await navigator.clipboard.writeText(d.w[d.at][lang]);was[d.n+d.at]=1;try{localStorage['one-touch-skopiowane']=JSON.stringify(was)}catch{}text(d);tell('Opis na '+apps[d.at]+' skopiowany')}catch{tell('Nie udało się skopiować. Zaznacz tekst palcem.')}return}
 if(b.dataset.file){
  const old=b.textContent;b.disabled=true;b.textContent='Przygotowuję…'
  try{const s=store||await ready;if(!s){tell('Zapis działa po zalogowaniu na claude.ai albo w aplikacji Claude.');return}
   const r=await fetch(b.dataset.file);if(!r.ok)throw Error(r.status);await s.save({filename:b.dataset.name,data:await r.blob()});tell('Film zapisany')}
  catch(x){tell(x?.code==='declined'?'Zapis anulowany':x?.code==='rate_limited'?'Poczekaj chwilę i spróbuj jeszcze raz':'Nie udało się zapisać. Spróbuj jeszcze raz.')}
  finally{b.disabled=false;b.textContent=old}
 }
})
}</script></body></html>
`)
console.log(count,'dni',data.length,'filmów')
