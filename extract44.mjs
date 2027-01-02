// Dev tool of v44: every Polish text a source file can put on the screen, cut
// into the pieces that lang44.mjs looks up. The test uses it to prove that no
// piece is missing in the English dictionary.
import {readFileSync} from 'node:fs'
export const matchFiles44=['count55','health','weather','duel','plays33','chain','guard53','own53','game','scenarios','clock31','commentary','pens47','match','fx','match19','match20','choice47','view','contact','strikeView','practice','brief43','main']
export const careerFiles44=['count55','phone71','repeat55','side50','weather','health','character','episodes','panorama','look48','transfers31','risk54','sponsors93','goods74','goods92','goods68','legacy95','shop','league','names42','lands90','rules95','save90','finals88','rivals88','fees88','nations83','tour83','ratings31','growth35','morale95','money35','venues','world40','gala52','world','last63','rival41','savings65','notice65','cols65','legacy35','arcs21','memory21','promises22','records27','stakes38','voice38','room38','kin37','peak96','record55','script49','events49','gear50','bond50','joy39','stage39','brief43','dare43','form47','medals49','medals55','stories','life','contracts','career48','career','gauge67','sense50','todo51','fresh86','day58','nudge57','widget68','copies57','fans70','shop63','laurels88','scene52','paper68','legal51','poster361','studio88','hub']
const word=/\p{L}/u
// String literals of a module, without comments and regular expressions.
export function literals44(s){
 const out=[];let i=0,last='('
 const quote=q=>{let t='';i++;while(i<s.length&&s[i]!==q){if(s[i]==='\\'){const n=s[i+1];t+=n==='n'?'\n':n==='u'?String.fromCharCode(parseInt(s.slice(i+2,i+6),16)):n;i+=n==='u'?6:2}else t+=s[i++]}i++;return t}
 const template=()=>{let t='';i++;while(i<s.length&&s[i]!=='`'){if(s[i]==='$'&&s[i+1]==='{'){let d=1;i+=2;const from=i;while(d){if(s[i]==='{')d++;if(s[i]==='}')d--;i++}out.push(...literals44(s.slice(from,i-1)));t+='{x}'}else if(s[i]==='\\'){t+=s[i+1];i+=2}else t+=s[i++]}i++;return t}
 while(i<s.length){
  const c=s[i]
  if(c==='/'&&s[i+1]==='/'){while(i<s.length&&s[i]!=='\n')i++;continue}
  if(c==='/'&&s[i+1]==='*'){i=s.indexOf('*/',i)+2;continue}
  if(c==="'"||c==='"'){out.push(quote(c));last='x';continue}
  if(c==='`'){out.push(template());last='x';continue}
  if(c==='/'&&/[(,=:[!&|?{};\n]/.test(last)){let set=false;i++;while(s[i]!=='/'||set){if(s[i]==='\\')i++;else if(s[i]==='[')set=true;else if(s[i]===']')set=false;i++}i++;while(/[a-z]/.test(s[i]))i++;last='x';continue}
  if(/[\p{L}\d_$]/u.test(c)){const m=/^[\p{L}\d_$]+/u.exec(s.slice(i,i+80))[0];if(/^['"`]/.test(s.slice(i+m.length).trimStart())&&s.slice(i+m.length).trimStart()[0]===':'){}i+=m.length;last=/^(return|typeof|case|in|of)$/.test(m)?'(':'x';if(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(m)||/^\s*:/.test(s.slice(i,i+3))&&/^\p{Lu}\p{Ll}+$/u.test(m))out.push(m);continue}
  if(!/\s/.test(c))last=c
  i++
 }
 return out
}
// The pieces of one literal: without tags and attributes, cut where a name or a
// number comes in and where the interface puts a separator.
export function pieces44(t){
 return t.replace(/(aria-label|placeholder|title|alt)="([^"]*)"?/g,'>$2<').replace(/<[^<>]*(>|$)/g,'\n').replace(/^[^<>]*[\w-]+="[^"]*"?[^<>]*>/,'\n').replace(/^[^"<>]*"[^<>]*>/,'\n').replace(/&\w+;/g,' ')
  .split(/\n|\||\{\w*\}|\s+[·•／/]\s+|　/).map(core44).filter(Boolean)
}
export const core44=t=>t.replace(/^[^\p{L}„]+/u,'').replace(/[^\p{L}”.?!…)%]+$/u,'').replace(/^„(?=[^”]*$)/,'').replace(/^([^(]*)\)$/,'$1')
const polish=/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/
export function texts44(source){
 const set=new Set()
 for(const l of literals44(source))for(const p of pieces44(l)){
  if(!/\p{L}{2}/u.test(p)&&!/^[a-zA-Z]$/.test(p))continue
  if(!polish.test(p)){
   if(/^[a-z][\w.-]*$/i.test(p)&&!/^\p{Lu}\p{Ll}+$/u.test(p)&&!/^\p{Ll}+$/u.test(p)&&!/^\p{Lu}{3,}$/u.test(p))continue // identifiers
   if(/[{};=<>#_]|--|\d[A-Z]|px|\bvar\(|rgba?\(/.test(p))continue
  }
  set.add(p)
 }
 return set
}
export const read44=f=>readFileSync(new URL(f,import.meta.url),'utf8')
