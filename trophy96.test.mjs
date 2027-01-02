// v96: every trophy that shared its picture has a file name of its own (grafiki-trofea/GRAFIKI-TROFEA.md).
// Where that file is missing the shared picture shows; a national super cup shows the one of a country first.
// node --test trophy96.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {own52,mid52,trophy52} from './gala52.mjs'
import {statue52} from './scene52.mjs'
const page=readFileSync('ios/Web/index.html','utf8')
const rule=n=>page.indexOf('.t52-'+n+'{')
test('trophies: own names, in the order the rules must win',()=>{
 assert.equal(own52('Puchar kraju · Polska'),'puchar-kraju-polska');assert.equal(own52('Superpuchar · Włochy'),'superpuchar-wlochy')
 assert.equal(own52('Wielki Puchar Północy · Ameryka Północna'),'wielki-puchar-polnocy');assert.equal(own52('Liga Elity'),'')
 assert.equal(mid52('Superpuchar · Hiszpania'),'superpuchar-kraju');assert.equal(mid52('Superpuchar Elity'),'')
 assert.equal(statue52('Superpuchar · Włochy'),'<i class="statue52 t52-misa t52-superpuchar-kraju t52-superpuchar-wlochy" aria-hidden="true"></i>')
 assert.equal(trophy52('Superpuchar · Włochy'),'misa')
})
test('trophies: the pictures there are win, the missing ones fall back',()=>{
 const drafts=['superpuchar-elity','superpuchar-poludnia','wielki-puchar-poludnia','wielki-puchar-polnocy','puchar-dwoch-oceanow','superpuchar-kraju']
 for(const n of drafts){assert.ok(existsSync('assets/t52-'+n+'.webp')&&existsSync('ios/Web/assets/t52-'+n+'.webp'),n);assert.ok(rule(n)>rule('misa')&&rule(n)>rule('puchar')&&rule(n)>rule('kolumna')&&rule(n)>rule('zagle'),n)}
 for(const n of [...drafts.slice(0,5),'superpuchar-wlochy','superpuchar-turcja'])assert.ok(rule(n)>rule('superpuchar-kraju'),n)
 // All 47 photos of grafiki-trofea travel with the game, each after the shared ones.
 const all=readdirSync('grafiki-trofea').filter(f=>/^t52-.*\.webp$/.test(f)).map(f=>f.slice(4,-5));assert.equal(all.length,47)
 for(const n of all){assert.ok(existsSync('ios/Web/assets/t52-'+n+'.webp'),n);assert.ok(rule(n)>rule('misa')&&rule(n)>rule('puchar'),n)}
 // No file, no rule: a trophy that has no photo yet keeps the class and the shared picture shows.
 assert.equal(rule('superpuchar-nowej-ziemi'),-1)
})
