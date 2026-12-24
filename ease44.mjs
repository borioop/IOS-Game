// v44: help for the eyes. Stronger contrast rewrites the pale text colours of a page,
// the colour-blind mode tells the teams apart by brightness, not by hue.
const old=new WeakMap()
const parts=t=>{const m=/^rgba?\((\d+), (\d+), (\d+)/.exec(t);return m&&m.slice(1).map(Number)}
export function light44(hex){
 const [r,g,b]=[1,3,5].map(i=>{const v=parseInt(hex.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})
 return .2126*r+.7152*g+.0722*b
}
export const ratio44=(a,b)=>{const [x,y]=[light44(a),light44(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05)}
export function contrast44(doc,on){
 doc.body.classList.toggle('contrast44',on)
 const walk=rules=>{for(const r of rules){
  if(r.cssRules?.length&&r.type!==7)walk(r.cssRules)
  if(!r.style)continue
  if(old.has(r)){if(!on){r.style.color=old.get(r);old.delete(r)}continue}
  const c=on&&parts(r.style.color)
  if(!c)continue
  const high=Math.max(...c),low=Math.min(...c)
  // Pale blues and greys turn white; lime, orange and dark inks keep their meaning.
  if(high<120||low===255||(high-low)/high>.5)continue
  old.set(r,r.style.color);r.style.color='#fff'
 }}
 for(const s of doc.styleSheets)walk(s.cssRules)
}
// The rivals take the first shirt that is clearly lighter or darker than ours.
export function kit44(kit){
 const set=[[kit.away,kit.awayTrim],[kit.awayTrim,kit.away],['#f4f7ff','#0c1830'],['#0c1830','#f4f7ff']]
 const best=set.find(([a])=>/^#[\da-f]{6}$/i.test(a)&&ratio44(a,kit.home)>=3.2)||set.slice(2).sort((a,b)=>ratio44(b[0],kit.home)-ratio44(a[0],kit.home))[0]
 return {...kit,away:best[0],awayTrim:best[1]}
}
