// v44: the game thinks and saves in Polish. This module puts another language or
// currency on the screen: it watches the page and rewrites the texts that appear,
// so the language can change at any time and no career has to be converted.
import {words44} from './words44.mjs'
import {rules44} from './rules44.mjs'
import {teams} from './season26.mjs'
// Fixed rates of the game: 100 zł is 25 €, 25 $ or 20 £.
export const coins44={PLN:['zł',1],EUR:['€',.25],USD:['$',.25],GBP:['£',.2]}
const state={lang:'pl',coin:'PLN',miss:null}
const letter=/\p{L}/u,start=/^„?[\p{L}\d]+/u
let index,upper,names
const cache=new Map()
const flip=t=>t[0]===t[0].toLowerCase()?t[0].toUpperCase()+t.slice(1):t[0].toLowerCase()+t.slice(1)
function build(){
 const all=new Map()
 for(const line of words44.split('\n')){const i=line.indexOf('|');if(i>0)all.set(line.slice(0,i),line.slice(i+1))}
 for(const t of teams)if(!all.has(t[0]))all.set(t[0],t[0])
 for(const [a,b] of [...all])if(/[^.]\.$/.test(a)&&/\.$/.test(b)&&!all.has(a.slice(0,-1)))all.set(a.slice(0,-1),b.slice(0,-1))
 for(const [a,b] of [...all])if(b&&letter.test(a[0])&&!all.has(flip(a)))all.set(flip(a),/^I\b/.test(b)||a[0]===a[0].toLowerCase()&&a.length<3?b:flip(b))
 names=new Set(teams.flatMap(t=>t[0].split(/\s+/)))
 index=shelf(all)
 upper=shelf([...all].map(([a,b])=>[a.toUpperCase(),b.toUpperCase()]))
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
  const k=(letter.test(t[i])||t[i]==='„')&&(!i||!letter.test(t[i-1]))?start.exec(t.slice(i,i+40))?.[0]:null
  if(!k){out+=t[i++];continue}
  const hit=map.get(k)?.find(([a])=>t.startsWith(a,i)&&!(letter.test(a.at(-1))&&letter.test(t[i+a.length]||' ')))
  if(hit){out+=hit[1];i+=hit[0].length;continue}
  if(k[0]==='„'){out+='„';i++;continue}
  if(names.has(k)){out+=k;i+=k.length;continue}
  lost.push(k);out+=k;i+=k.length
 }
 return [out,lost]
}
// Numbers of an English text: 7,5 is 7.5 and 12 500 is 12,500.
const figures=t=>t.replace(/(\d),(\d)(?!\d\d(?!\d))/g,'$1.$2').replace(/(\d)[\u00a0\u202f](?=\d{3})/g,'$1,')
export function coin44(t){
 if(state.coin==='PLN'&&state.lang==='pl')return t
 const [sign,rate]=coins44[state.coin]
 return t.replace(/([+−-]?)(\d[\d\u00a0\u202f ]*(?:,\d+)?)[\u00a0\u202f ]?(mln )?zł/g,(_,plus,n,mln)=>{
  const v=Number(n.replace(/[\u00a0\u202f ]/g,'').replace(',','.'))*rate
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
 if(board)return board[1]+say44(board[2])
 r=t
 if(state.lang==='en'){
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
export function set44(lang,coin,miss){
 state.lang=lang;state.coin=coins44[coin]?coin:'PLN';state.miss=miss||null
 cache.clear()
 if(lang==='en'&&!index)build()
}
export const now44=()=>({...state})
// The letters of a crest and of a scoreboard follow the language: Hiszpania H, Spain S.
export const crest44=name=>say44(name).split(' ').filter(s=>s!=='and'&&s!=='i').map(s=>s[0]).join('').slice(0,3).toUpperCase()
export const code44=name=>say44(name).slice(0,3).toUpperCase()
const attributes=['aria-label','placeholder','title']
// A page keeps the original of every text it shows, so nothing is translated twice.
export function watch44(win){
 const doc=win.document,shown=new WeakMap()
 const text=n=>{
  if(n.parentNode?.closest?.('select,script,style,text,[translate=no]'))return
  const old=shown.get(n),from=old&&old[1]===n.data?old[0]:n.data,to=say44(from)
  if(to!==n.data)n.data=to
  shown.set(n,[from,to])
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
 new win.MutationObserver(list=>{
  for(const m of list){
   if(m.type==='characterData')text(m.target)
   else if(m.type==='attributes')attribute(m.target,m.attributeName)
   else for(const n of m.addedNodes)if(n.isConnected)tree(n)
  }
 }).observe(doc,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes})
 const c=win.CanvasRenderingContext2D?.prototype
 if(c&&!c.said44){
  c.said44=true
  for(const k of ['fillText','strokeText','measureText']){
   const draw=c[k]
   c[k]=function(t,...rest){return draw.call(this,say44(t),...rest)}
  }
 }
 const all=()=>{doc.documentElement.lang=state.lang;tree(doc)}
 all()
 // The Polish original of a text node, for the code that saves what it shows.
 return {all,origin:n=>shown.get(n)?.[0]??n.data}
}
