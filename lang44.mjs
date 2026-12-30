// v44: the game thinks and saves in Polish. This module puts another language or
// currency on the screen: it watches the page and rewrites the texts that appear,
// so the language can change at any time and no career has to be converted.
import {words44} from './words44.mjs'
import {rules44,nth44} from './rules44.mjs'
import {words78} from './words78.mjs'
import {grammar78} from './grammar78.mjs'
import {teams} from './season26.mjs'
import {teams90} from './lands90.mjs'
// Fixed rates of the game: 100 zł is 25 €, 29 $ or 22 £.
// What one złoty buys. For one euro there are 1.16 dollars and 0.88 pounds, as at a bank.
export const coins44={PLN:['zł',1],EUR:['€',.25],USD:['$',.29],GBP:['£',.22]}
const state={lang:'pl',coin:'PLN',miss:null}
const letter=/\p{L}/u,start=/^„?[\p{L}\d]+/u
let index,upper,names,proper
const cache=new Map()
// v78: more languages. English is the pattern and keeps its own rules.
export const langs78=[['en','English'],['es','Español'],['pt','Português (Brasil)'],['de','Deutsch'],['fr','Français'],['it','Italiano'],['nl','Nederlands'],['tr','Türkçe'],['id','Bahasa Indonesia'],['pl','Polski']]
// v82: Turkish has İ next to i and I next to ı, a Dutch sentence begins with IJ.
const flip=(t,l='pl')=>{const n=l==='nl'&&/^(ij|IJ)/.test(t)?2:1,a=t.slice(0,n);return (a===a.toLocaleLowerCase(l)?a.toLocaleUpperCase(l):a.toLocaleLowerCase(l))+t.slice(n)}
let built,frames,exact,digits78=false
function build(lang){
 const all=new Map(),other=words78[lang]
 const own=other?.words.split('\n')
 words44.split('\n').forEach((line,n)=>{const i=line.indexOf('|');if(i>0)all.set(line.slice(0,i),own?.[n]||line.slice(i+1))})
 frames=new Map()
 for(const line of other?.more.split('\n')||[]){
  const i=line.indexOf('|')
  if(i<1)continue
  const a=line.slice(0,i),b=line.slice(i+1)
  if(!a.includes('{')){all.set(a,b);continue}
  const k=start.exec(a)?.[0]||'',one=[frame78(a),b]
  if(!frames.has(k))frames.set(k,[])
  frames.get(k).push(one)
 }
 const clubs=teams.concat(teams90)
 for(const t of clubs)if(!all.has(t[0]))all.set(t[0],t[0])
 for(const [a,b] of [...all])if(/[^.]\.$/.test(a)&&/\.$/.test(b)&&!all.has(a.slice(0,-1)))all.set(a.slice(0,-1),b.slice(0,-1))
 for(const [a,b] of [...all])if(b&&letter.test(a[0])&&!all.has(flip(a)))all.set(flip(a),/^I\b/.test(b)||a[0]===a[0].toLowerCase()&&a.length<3?b:flip(b,lang))
 names=new Set(clubs.flatMap(t=>t[0].split(/\s+/)))
 // v91: a club that keeps its name keeps its letters: BRIGHTON is no BRİGHTON in Turkish. Only
 // the clubs of Turkey follow the Turkish rule.
 proper=new Set(clubs.filter(t=>all.get(t[0])===t[0]&&t[3]!=='Turcja').map(t=>t[0]))
 built=lang;digits78=!!other;exact=all
 index=shelf(all)
 upper=shelf([...all].map(([a,b])=>[a.toUpperCase(),proper.has(a)?a.toUpperCase():b.toLocaleUpperCase(lang)]))
}
// Entries by their first word, the longest first.
function shelf(all){
 const map=new Map()
 for(const [a,b] of all){
  const k=start.exec(a)?.[0]
  if(!k)continue
  if(!map.has(k))map.set(k,[])
  map.get(k).push([a,b])
 }
 for(const l of map.values())l.sort((x,y)=>y[0].length-x[0].length)
 return map
}
function pieces(t,map){
 let out='',i=0
 const lost=[]
 while(i<t.length){
  const k=(letter.test(t[i])||t[i]==='„'||digits78&&t[i]>='0'&&t[i]<='9'&&!/[\d.,]/.test(t[i-1]||''))&&(!i||!letter.test(t[i-1]))?start.exec(t.slice(i,i+40))?.[0]:null
  if(!k){out+=t[i++];continue}
  const hit=map.get(k)?.find(([a])=>t.startsWith(a,i)&&!(letter.test(a.at(-1))&&letter.test(t[i+a.length]||' ')))
  if(hit){out+=hit[1];i+=hit[0].length;continue}
  if(!letter.test(k)){out+=k;i+=k.length;continue}
  if(k[0]==='„'){out+='„';i++;continue}
  if(names.has(k)){out+=k;i+=k.length;continue}
  lost.push(k);out+=k;i+=k.length
 }
 return [out,lost]
}
// v78: a whole phrase with gaps, for a language that needs another order of words. In the
// Polish text {} is any words and {#} a number. In the other one {1} is the first gap
// translated, {1o} and {1a} its ordinal, {1?gol:goles} the form for one and for many.
// v82: {1:in} puts a Turkish case behind a name or a number, with the right vowel.
function frame78(a){
 return new RegExp('^'+a.split(/(\{#?\})/).map(p=>p==='{}'?'(.+?)':p==='{#}'?'([+−-]?\\d[\\d\u00a0\u202f,.]*|\ue000.)':p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$','u')
}
function fill78(b,got,g){
 return b.replace(/\{(\d)(o|a|:(\w+)|(?:<(\d+))?\?([^:}]*):([^}]*))?\}/g,(_,n,how,end,under,one,many)=>{
  const v=got[n-1]??''
  if(end){const w=/\p{L}/u.test(v)?part78(v,g):v;return g.ending?w+g.ending(w,end):w}
  if(how==='o'||how==='a')return g.nth(v.replace(/\D/g,''),how==='a')
  if(how){const x=Number(v.replace(/[^\d,]/g,'').replace(',','.'));return (under?x<under:g.one(x))?one:many}
  return /\p{L}/u.test(v)?part78(v,g):v
 })
}
function whole78(t,g){
 for(const k of [start.exec(t)?.[0],''])for(const [test,b] of (k!=null&&frames.get(k))||[]){
  const m=test.exec(t)
  if(m)return fill78(b,m.slice(1),g)
 }
 // The same phrase may stand in quotation marks or close a sentence.
 if(t[0]==='„'&&t.endsWith('”')&&t.length>2){const r=whole78(t.slice(1,-1),g);return r==null?r:'„'+r+'”'}
 if(t.endsWith('.')&&!t.endsWith('..')){const r=whole78(t.slice(0,-1),g);return r==null?r:r.endsWith('.')?r:r+'.'}
}
function part78(t,g,keep){
 const one=whole78(t,g)??exact.get(t)
 if(one!=null)return one
 // A phrase may also be one sentence of a longer text.
 if(keep)t=t.split(/(?<=[.!?…]”?) (?=[\p{Lu}„+−\d\ue000])/u).map((s,i,all)=>{const r=all.length>1?whole78(s,g):null;return r==null?s:keep(g.figures(r))}).join(' ')
 const loud=/\p{Lu}{3}/u.test(t)&&t===t.toUpperCase()
 let [out,lost]=pieces(t,index)
 if(loud&&lost.length)[out,lost]=pieces(t,upper)
 state.miss?.(t,lost,out)
 return out
}
// Money and dates are ready before the words, and stay out of their way.
function say78(t){
 const g=grammar78[state.lang],kept=[],keep=x=>{kept.push(x);return '\ue000'+String.fromCharCode(0xe100+kept.length-1)}
 let r=coin44(t,keep)
 r=g.dates(r,keep)
 r=r.split(/( [·•] |\n)/).map((p,i)=>i%2||!letter.test(p)?p:g.table[p]??p.replace(/\S.*\S|\S/s,x=>part78(x,g,keep))).join('')
 r=g.figures(r)
 // At home or away, behind the name of the other club.
 r=r.replace(/ \(([DW])\)$/,(_,x)=>' ('+g.side[x==='D'?0:1]+')')
 // A kept phrase may hold a kept sum.
 for(let i=0;i<3&&r.includes('\ue000');i++)r=r.replace(/\ue000(.)/g,(_,x)=>kept[x.charCodeAt(0)-0xe100])
 return g.quotes(r)
}
// Numbers of an English text: 7,5 is 7.5 and 12 500 is 12,500.
const figures=t=>t.replace(/(\d),(\d)(?!\d\d(?!\d))/g,'$1.$2').replace(/(\d)[\u00a0\u202f](?=\d{3})/g,'$1,')
// v88: fees between clubs are written in euros everywhere, in Poland too. Whoever counts
// in pounds or dollars reads the same fee in his own money.
function euro88(t,g,keep){
 const sign=state.coin==='PLN'?'€':coins44[state.coin][0],rate=state.coin==='PLN'?1:coins44[state.coin][1]/coins44.EUR[1]
 return t.replace(/(\d[\d\u00a0\u202f ]*(?:,\d+)?)[\u00a0\u202f ](mln|tys\.)[\u00a0 ]€/g,(_,n,unit)=>{
  const raw=Number(n.replace(/[\u00a0\u202f ]/g,'').replace(',','.'))*rate*(unit==='mln'?1:.001),big=Math.round(raw*1000)>=1000
  // 900 thousand euros are more than a million dollars: the unit follows the sum.
  const v=big?raw>=100?Math.round(raw):Math.round(raw*10)/10:Math.round(raw*1000)
  if(g)return keep(g.money(big?v:v*1000,big,sign))
  if(state.lang==='pl')return v.toLocaleString('pl-PL')+'\u00a0'+(big?'mln':'tys.')+'\u00a0'+sign
  return sign+v.toLocaleString('en-GB')+(big?'M':'K')
 })
}
export function coin44(t,keep=x=>x){
 if(state.coin==='PLN'&&state.lang==='pl')return t
 const g=grammar78[state.lang]
 const [sign,rate]=coins44[state.coin]
 return euro88(t,g,keep).replace(/([+−-]?)(\d[\d\u00a0\u202f ]*(?:,\d+)?)[\u00a0\u202f ]?(mln )?zł/g,(_,plus,n,mln,at,all)=>{
  let v=Number(n.replace(/[\u00a0\u202f ]/g,'').replace(',','.'))*rate
  // What is missing is never nothing: 1 zł short is 1 €, not 0 €.
  if(/(Brakuje|Need) $/.test(all.slice(0,at)))v=Math.max(1,v)
  if(g)return keep(plus+g.money(v,mln,sign))
  const text=v.toLocaleString(state.lang==='pl'?'pl-PL':'en-GB',{maximumFractionDigits:mln?1:0})+(mln?state.lang==='pl'?' mln':'M':'')
  return plus+(state.lang==='pl'||sign==='zł'?text+' '+sign:sign+text)
 })
}
export function say44(text){
 const t=String(text)
 if(state.lang==='pl'&&state.coin==='PLN'||!t.trim())return t
 let r=cache.get(t)
 if(r!=null)return r
 // The codes of a scoreboard are names: LAT is Latina, not „lat”.
 const board=/^(.{2,3}　\d+ – \d+　.{2,3}　)(.*)$/u.exec(t)
 // Only the trial match has no clubs: there the board says us and them.
 if(board)return board[1].replace(/^MY　|　RYW　/g,x=>x.replace(/\p{L}+/u,say44))+say44(board[2])
 r=t
 if(grammar78[state.lang])r=say78(r)
 else if(state.lang==='en'){
  for(const [from,to] of rules44)r=r.replace(from,to)
  if(letter.test(r)){
   const loud=/\p{Lu}{3}/u.test(r)&&r===r.toUpperCase()
   let [out,lost]=pieces(r,index)
   if(loud&&lost.length)[out,lost]=pieces(r,upper)
   state.miss?.(t,lost,out)
   r=out
  }
  r=figures(coin44(r)).replace(/„/g,'“')
 }else r=coin44(r)
 if(cache.size>6000)cache.clear()
 cache.set(t,r)
 return r
}
// The full name typed by the player is never translated.
export function keep44(name){
 if(!index||!name||cache.get(name)===name)return
 const k=start.exec(name)?.[0]
 if(!k)return
 index.set(k,[[name,name],...(index.get(k)||[]).filter(([a])=>a!==name)])
 for(const w of name.split(/\s+/))names.add(w)
 cache.clear();cache.set(name,name)
}
export const life78=()=>grammar78[state.lang]?.life||'Styl życia'
export const drill82=()=>grammar78[state.lang]?.drill||'Trening'
export function set44(lang,coin,miss){
 state.lang=lang;state.coin=coins44[coin]?coin:'PLN';state.miss=miss||null
 cache.clear()
 if(lang!=='pl'&&built!==lang)build(lang)
}
export const now44=()=>({...state})
// The letters of a crest and of a scoreboard follow the language: Hiszpania H, Spain S.
// A name that stays as it is keeps its letters: Milano is MIL in Turkish too.
const loud44=(name,cut)=>{const t=say44(name);return cut(t).toLocaleUpperCase(t===name?'pl':state.lang)}
// A place that stands alone (5. in Polish) in the way of the chosen language: 5th, 5e, ke-5.
export const nth82=n=>state.lang==='pl'?n+'.':state.lang==='en'?nth44(n):grammar78[state.lang]?.nth(n)||n+'.'
export const crest44=name=>loud44(name,t=>t.split(/[ -]/).filter(s=>s&&!/^(and|i|y|e|und|et|en|ve|dan)$/.test(s)).map(s=>s[0]).join('').slice(0,3))
export const code44=name=>loud44(name,t=>t.slice(0,3))
const attributes=['aria-label','placeholder','title']
// A page keeps the original of every text it shows, so nothing is translated twice.
export function watch44(win){
 const doc=win.document,shown=new WeakMap(),plain=new WeakSet()
 const text=n=>{
  if(n.parentNode?.closest?.('select,script,style,text,[translate=no]'))return
  const old=shown.get(n),from=old&&old[1]===n.data?old[0]:n.data,to=say44(from)
  if(to!==n.data)n.data=to
  shown.set(n,[from,to])
  // v91: a style sheet makes capitals by the language of the element.
  const p=n.parentElement
  if(state.lang==='tr'&&to===from&&proper?.has(from.trim())){if(p&&!p.lang){p.lang='en';plain.add(p)}}
  else if(p&&plain.has(p)&&from.trim()){plain.delete(p);p.removeAttribute('lang')}
 }
 const attribute=(e,name)=>{
  const now=e.getAttribute(name)
  if(now==null||e.closest('select'))return
  const all=shown.get(e)||{},old=all[name],from=old&&old[1]===now?old[0]:now,to=say44(from)
  if(to!==now)e.setAttribute(name,to)
  all[name]=[from,to];shown.set(e,all)
 }
 const tree=n=>{
  if(n.nodeType===3)return text(n)
  if(n.nodeType!==1&&n.nodeType!==9)return
  const walk=doc.createTreeWalker(n,5)
  for(let x=n;x;x=walk.nextNode()){
   if(x.nodeType===3)text(x)
   else if(x.nodeType===1)for(const a of attributes)if(x.hasAttribute(a))attribute(x,a)
  }
 }
 const read=list=>{
  for(const m of list){
   if(m.type==='characterData')text(m.target)
   else if(m.type==='attributes')attribute(m.target,m.attributeName)
   else for(const n of m.addedNodes)if(n.isConnected)tree(n)
  }
 }
 const eye=new win.MutationObserver(read)
 eye.observe(doc,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes})
 const c=win.CanvasRenderingContext2D?.prototype
 if(c&&!c.said44){
  c.said44=true
  for(const k of ['fillText','strokeText','measureText']){
   const draw=c[k]
   // A surname or a number on a shirt is not a word: the drawing sets raw44 around it.
   c[k]=function(t,...rest){return draw.call(this,this.raw44===true?t:say44(t),...rest)}
  }
 }
 const all=()=>{
  const root=doc.documentElement
  root.lang=state.lang==='pt'?'pt-BR':state.lang
  // The one text that a style sheet draws.
  root.style?.setProperty('--skip78',JSON.stringify(say44('Dotknij, aby przewinąć')))
  tree(doc)
 }
 all()
 // v87: a page that was just drawn speaks its language at once, before anyone measures it.
 // Safari does not hold the place by itself when a text above gets longer.
 const now=()=>read(eye.takeRecords())
 // The Polish original of a text node, for the code that saves what it shows.
 return {all,now,origin:n=>shown.get(n)?.[0]??n.data}
}
