// The page one-touch-game.pl (docs/): complete, in two languages, without private data.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,statSync} from 'node:fs'
const at=p=>new URL('docs/'+p,import.meta.url),read=p=>readFileSync(at(p),'utf8')
const pages=['index.html','en/index.html','prywatnosc/index.html','en/privacy/index.html','pomoc/index.html','en/support/index.html','404.html']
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
 for(const p of pages.filter(p=>p.startsWith('en/'))){const h=read(p).replace(/<a class="lang"[^]*?<\/a>|lang="pl">Polski/g,'').replace(/<[^>]*>/g,' ');assert.ok(!/[ąćęłńśźż]/i.test(h),p+' '+h.match(/.{0,30}[ąćęłńśźż].{0,30}/i))}
 const parts=p=>(read(p).match(/<(section|article|details|li)\b/g)||[]).length;assert.equal(parts('index.html'),parts('en/index.html'))
})
test('strona: lekka na telefonie i bez prywatnych danych',()=>{
 assert.ok(statSync(at('img/dotyk-m.webp')).size<160e3);for(const f of ['gol-pl','gol-en','wolny-pl','wolny-en'])assert.ok(statSync(at('film/'+f+'.mp4')).size<1.6e6)
 for(const p of pages)assert.ok(!/@(gmail|outlook|wp)\./.test(read(p)),p)
})
