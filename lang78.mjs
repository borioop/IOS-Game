// v78: node lang78.mjs puts the languages of the folder lang78 into words78.mjs.
// lang78/es.txt holds one "Polish|Spanish" pair in a line. The game carries every Polish
// text only once: each language is a list in the order of words44.mjs, and "more" keeps the
// pairs that English does not have, among them whole phrases with gaps (lang44.mjs).
// frames.txt has such phrases for all of them, a file of one language wins over it.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {words44} from './words44.mjs'
export const tongues78=['es','pt','de','fr','it','nl','tr','id']
const here=f=>new URL('lang78/'+f+'.txt',import.meta.url)
const own78=k=>existsSync(here(k))?readFileSync(here(k),'utf8').split('\n').filter(l=>l&&!l.startsWith('#')).map(l=>{const i=l.indexOf('|');return [l.slice(0,i),l.slice(i+1)]}):[]
export const frames78=k=>readFileSync(here('frames'),'utf8').split('\n').filter(l=>l&&!l.startsWith('#')).map(l=>l.split('|')).map(r=>[r[0],r[1+tongues78.indexOf(k)]])
export const pairs78=k=>[...frames78(k),...own78(k)]
// The game turns a sum into another currency before the words, so an entry with a sum
// becomes sentences, the one with the sum as a phrase with a gap.
const sum=/\d[\d\u00a0]* zł/
const sums78=pairs=>pairs.filter(([pl])=>sum.test(pl)).flatMap(([pl,t])=>{
  const cut=x=>x.split(/(?<=\.) /),a=cut(pl),b=cut(t)
  if(a.length!==b.length)throw Error('Not the same sentences: '+t)
  return a.map((x,i)=>sum.test(x)?[x.replace(sum,'{#}'),b[i].replace(sum,'{1}')]:[x,b[i]])
})
export function made78(){
 const keys=words44.split('\n').map(l=>l.slice(0,l.indexOf('|'))),known=new Set(keys)
 return '// Made by lang78.mjs from the folder lang78. Do not change it here.\nexport const words78={\n'+tongues78.map(k=>{
  const all=new Map(pairs78(k));for(const [a,b] of sums78([...all]))all.set(a,b)
  return k+':{words:String.raw`'+keys.map(p=>all.get(p)||'').join('\n')+'`,\nmore:String.raw`'+[...all].filter(([p])=>!known.has(p)).map(p=>p.join('|')).join('\n')+'`}'
 }).join(',\n')+'\n}\n'
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){writeFileSync(new URL('words78.mjs',import.meta.url),made78());console.log(tongues78.map(k=>k+' '+pairs78(k).length).join(' · '))}
