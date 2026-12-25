// The public page with the privacy policy, in both languages, from the same text
// that the game shows in Settings. node appstore/build.mjs → appstore/privacy.html
import {writeFileSync} from 'node:fs'
import {policy51,contact51} from '../legal51.mjs'
import {set44,say44} from '../lang44.mjs'
const part=lang=>{
 set44(lang,'PLN')
 return '<main lang="'+lang+'"><h1>ONE TOUCH · '+say44('Prywatność i licencje')+'</h1>'+policy51.map(([a,b])=>'<h2>'+say44(a)+'</h2><p>'+say44(b)+'</p>').join('')+'<h2>'+say44('Kontakt')+'</h2><p>'+(contact51||'—')+'</p></main>'
}
writeFileSync(new URL('privacy.html',import.meta.url),'<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>ONE TOUCH · Prywatność / Privacy</title><style>body{margin:0;background:#06122b;color:#dbe7f6;font:17px/1.6 system-ui}main{max-width:680px;margin:auto;padding:32px 20px}main+main{border-top:3px solid #dfff43}h1{color:#fff}h2{color:#dfff43;margin-bottom:0}p{margin-top:4px}</style>'+part('pl')+part('en')+'</html>\n')
if(!contact51)console.log('Uzupełnij contact51 w legal51.mjs, zanim opublikujesz stronę.')
