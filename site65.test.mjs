// The page one-touch-game.pl (docs/): complete, in two languages, without private data.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,statSync} from 'node:fs'
const at=p=>new URL('docs/'+p,import.meta.url),read=p=>readFileSync(at(p),'utf8')
const pages=['index.html','pl/index.html','en/index.html','prywatnosc/index.html','en/privacy/index.html','pomoc/index.html','en/support/index.html','404.html']
test('strona: domena i plik reklamowy są na miejscu',()=>{
 assert.equal(read('CNAME').trim(),'one-touch-game.pl');assert.ok(existsSync(at('.nojekyll')))
 assert.equal(read('app-ads.txt'),readFileSync(new URL('appstore/app-ads.txt',import.meta.url),'utf8'))
})
test('strona: każdy plik i odnośnik istnieje, nic nie prowadzi do obcych serwerów po zasoby',()=>{
 for(const p of pages){const h=read(p);assert.ok(!/undefined|NaN|\[object/.test(h),p)
  for(const [,u] of h.matchAll(/(?:src|href|poster|data-film)="(\/[^"?]*)/g))assert.ok(existsSync(at(u.slice(1)+(u.endsWith('/')?'index.html':''))),p+' '+u)
  assert.ok(!/(?:src|srcset)="https?:/.test(h),p)
 }
})
test('strona: angielska wersja nie ma polskich słów, a polska mówi o tym samym',()=>{
 for(const p of pages.filter(p=>p.startsWith('en/')||p==='index.html')){const h=read(p).replace(/<a class="lang"[^]*?<\/a>|lang="pl">Polski/g,'').replace(/<[^>]*>/g,' ');assert.ok(!/[ąćęłńśźż]/i.test(h),p+' '+h.match(/.{0,30}[ąćęłńśźż].{0,30}/i))}
 const parts=p=>(read(p).match(/<(section|article|details|li)\b/g)||[]).length;assert.ok(parts('index.html')>10);assert.equal(parts('index.html'),parts('pl/index.html'))
 // v67: English stands at the main address and the old one leads there.
 assert.match(read('index.html'),/<html lang="en">/);assert.match(read('pl/index.html'),/<html lang="pl">/);assert.match(read('en/index.html'),/http-equiv="refresh" content="0;url=\/"/)
})
test('strona: lekka na telefonie i bez prywatnych danych',()=>{
 for(const f of ['gol','wolny'])for(const l of ['pl','en'])assert.ok(statSync(at('film/'+f+'-'+l+'.mp4')).size<1.6e6)
 for(const p of ['index.html','pl/index.html'])for(const [,u] of read(p).matchAll(/(?:src|poster)="\/([^"?]*webp)/g))assert.ok(statSync(at(u)).size<200e3,u)
 for(const [,u] of read('index.html').matchAll(/data-film="\/(film\/p-[^"]*)/g))assert.ok(statSync(at(u)).size<9e5,u)
 for(const p of pages)assert.ok(!/@(gmail|outlook|wp)\./.test(read(p)),p)
})
test('strona: pokazuje prawdziwą grę — same ekrany, kadry i nagrania z meczu',()=>{
 for(const p of ['index.html','pl/index.html'])for(const [,u] of read(p).matchAll(/<img[^>]*src="\/([^"?]*)/g))assert.match(u,/^img\/(ui\/|k-|logo|app-store\.svg|google-play\.svg)/,u)
 assert.ok(!/not for sale|nie jest na sprzedaż/i.test(read('index.html')+read('pl/index.html')))
})
