// The owner's page with the films of the month, their words and buttons to save them:
// node appstore/filmy/galeria.mjs <plan.json> <folder with films/ solo/ posters/>
// <folder>/adresy.json (optional) = {"films/01-bar.mp4":"/_blob/…"}: films kept outside the page's own files.
import {readFileSync,writeFileSync,existsSync,statSync} from 'node:fs'
import {join} from 'node:path'
import {words,tags} from './opisy.mjs'
const [plan,dir]=process.argv.slice(2),days=JSON.parse(readFileSync(plan)),big=t=>t.slice(0,1)+t.slice(1).toLowerCase()
const at=existsSync(join(dir,'adresy.json'))?JSON.parse(readFileSync(join(dir,'adresy.json'),'utf8')):{},where=f=>at[f]??f
const data=days.map(d=>{const n=String(d.day).padStart(2,'0')+'-'+d.id,has=f=>existsSync(join(dir,f)),mb=f=>Math.round(statSync(join(dir,f)).size/1e6)
 return {d:d.day,n,a:big(d.a),b:big(d.b),en:words[d.id][0],pl:words[d.id][1],t:[words[d.id][2],...tags].join(' '),f:where('films/'+n+'.mp4'),s:where('solo/s'+n+'.mp4'),mb:has('films/'+n+'.mp4')?mb('films/'+n+'.mp4'):0,solo:has('solo/s'+n+'.mp4')?mb('solo/s'+n+'.mp4'):0}}).filter(d=>d.mb)
writeFileSync(join(dir,'index.html'),`<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Filmiki One Touch na 31 dni</title>
<meta name="claude:search" content="Zestaw pionowych filmików z goli i podań w grze One Touch na każdy dzień miesiąca, na TikTok, Instagram i X. Przy każdym dniu jest film do zapisania, wersja bez napisów i gotowy opis po angielsku i po polsku do skopiowania. Granatowa strona z żółtozielonymi przyciskami.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@1,800&family=Barlow:wght@400;600&display=swap">
<style>
:root{color-scheme:dark;--night:#040c24;--panel:#10285c;--lime:#dfff43;--soft:#c3d1f0}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--night);color:#fff;font:17px/1.5 Barlow,system-ui,sans-serif;overflow-x:clip}
h1,h2,b,.go{font-family:'Barlow Condensed',Impact,sans-serif;font-style:italic;font-weight:800;line-height:1}h1,h2,p{margin:0}
header{padding:34px 20px 26px;background:linear-gradient(120deg,#17408f,#0a1a40 70%)}header>*{max-width:1200px;margin-inline:auto}header p{padding-right:max(0px,100% - 62ch)}h1{font-size:clamp(44px,11vw,84px);text-wrap:balance}header p{margin-top:14px;color:#e4ecff}
#bar{margin-top:20px;height:10px;background:#0006}#bar i{display:block;height:100%;width:0;background:var(--lime);transition:width .3s}#count{margin-top:8px;font-weight:600}
main{max-width:1240px;margin:auto;padding:22px 20px 60px;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,370px),1fr));gap:18px}
article{background:var(--panel);display:grid;grid-template-columns:42% minmax(0,1fr);align-content:start}article.done{opacity:.55}
.film{position:relative;border:0;padding:0;background:#0a1a40;cursor:pointer;grid-row:1/3;align-self:start;display:block}.film img,.film video{display:block;width:100%;height:auto;aspect-ratio:9/16;object-fit:cover;background:#0a1a40}
.film i{position:absolute;left:50%;top:70%;width:62px;height:62px;margin:-31px;background:var(--lime);clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%)}.film i::after{content:'';position:absolute;left:24px;top:18px;border:13px solid transparent;border-left:20px solid #081430;border-right:0}
.film.on i{display:none}
.top{padding:16px 16px 0}.top b{color:var(--lime);font-size:26px}h2{font-size:30px;margin-top:4px}
.save{padding:14px 16px 16px;display:grid;gap:9px;align-content:end}
button{font:inherit;color:inherit}.go,.plain{min-height:46px;border:0;cursor:pointer;padding:8px 14px}.go{background:var(--lime);color:#081430;font-size:22px}.plain{background:#1b3c80;font-weight:600;font-size:16px}.go:active,.plain:active{transform:scale(.98)}
.text{grid-column:1/-1;padding:16px;display:grid;gap:12px;border-top:3px solid var(--night)}.text p{white-space:pre-line;overflow-wrap:anywhere}.text span{color:var(--soft)}.two{display:grid;grid-template-columns:1fr 1fr;gap:9px}
label{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:600}input{width:24px;height:24px;accent-color:var(--lime)}
:focus-visible{outline:3px solid #fff;outline-offset:2px}#say{position:fixed;left:16px;right:16px;bottom:16px;margin:auto;width:fit-content;max-width:calc(100% - 32px);padding:13px 20px;background:#fff;color:#081430;font-weight:600;opacity:0;transition:opacity .2s;pointer-events:none}#say.on{opacity:1}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<header><h1>Filmiki na ${data.length} dni</h1><p>Codziennie jeden film na TikTok, Instagram i X. Zapisz go w telefonie, skopiuj opis i wrzuć. Wersja „bez napisów” to najładniejsza akcja dnia bez tytułu, pod własny tekst albo modny dźwięk.</p><div id="bar"><i></i></div><p id="count"></p></header>
<main></main><div id="say" role="status"></div>
<script>{
const days=${JSON.stringify(data).replace(/</g,'\\u003c')},main=document.querySelector('main'),say=document.querySelector('#say');let done={},timer=0
try{done=JSON.parse(localStorage['one-touch-filmy']||'{}')}catch{}
const tell=t=>{say.textContent=t;say.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>say.classList.remove('on'),3200)}
main.innerHTML=days.map(d=>\`<article id="dzien-\${d.d}"><button class="film" aria-label="Obejrzyj film na dzień \${d.d}"><img src="posters/\${d.n}.jpg" alt="" width="360" height="640" loading="lazy"><i></i></button><div class="top"><b>Dzień \${d.d}</b><h2>\${d.a} \${d.b}</h2></div>
<div class="save"><button class="go" data-file="\${d.f}" data-name="one-touch-\${d.n}.mp4">Zapisz film</button>\${d.solo?\`<button class="plain" data-file="\${d.s}" data-name="one-touch-\${d.n}-bez-napisow.mp4">Bez napisów</button>\`:''}</div>
<div class="text"><p>\${d.en}\\n<span>\${d.pl}</span>\\n<span>\${d.t}</span></p><div class="two"><button class="plain" data-copy="en">Kopiuj EN</button><button class="plain" data-copy="pl">Kopiuj PL</button></div><label><input type="checkbox" id="ok-\${d.d}"> Opublikowany</label></div></article>\`).join('')
const paint=()=>{let n=0;for(const d of days){const on=!!done[d.n];n+=on;const a=document.querySelector('#dzien-'+d.d);a.classList.toggle('done',on);a.querySelector('input').checked=on}document.querySelector('#bar i').style.width=n/days.length*100+'%';document.querySelector('#count').textContent='Opublikowane: '+n+' z '+days.length}
paint()
let store=null;const ready=window.claude?.use?window.claude.use('downloads').then(x=>store=x).catch(()=>null):Promise.resolve(null)
main.addEventListener('change',e=>{const d=days.find(d=>'ok-'+d.d===e.target.id);if(!d)return;done[d.n]=e.target.checked;try{localStorage['one-touch-filmy']=JSON.stringify(done)}catch{}paint()})
main.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;const d=days.find(d=>'dzien-'+d.d===b.closest('article').id)
 if(b.classList.contains('film')){if(b.classList.contains('on'))return;document.querySelectorAll('video').forEach(v=>v.pause());b.classList.add('on');const v=document.createElement('video');v.src=d.f;v.controls=true;v.playsInline=true;v.loop=true;v.poster='posters/'+d.n+'.jpg';b.querySelector('img').replaceWith(v);v.play().catch(()=>{});return}
 if(b.dataset.copy){try{await navigator.clipboard.writeText(d[b.dataset.copy]+'\\n\\n'+d.t);tell('Opis skopiowany')}catch{tell('Nie udało się skopiować. Zaznacz tekst palcem.')}return}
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
console.log(data.length,'dni',data.reduce((n,d)=>n+d.mb+d.solo,0),'MB')
