// v86: the red dot on the bottom bar. It is lit rarely and only for something the
// player has not seen yet: a new celebration in the profile, the goods of a new season in the shop. Entering the
// page puts it out. Medals never light it, there are more than five hundred of them.
import {joy39} from './joy39.mjs'
import {news68} from './shop.mjs'
import {newDeals93} from './sponsors93.mjs'

// What was open before this version, or at the start of a career, is not news.
function seen86(c){
 return c.seen86??={joys:[...joy39(c).open]}
}
export function fresh86(c){
 if(!c?.world)return {joys:[],shop:false}
 const s=seen86(c),after=(list,old)=>list.filter(x=>!old.includes(x))
 return {
  joys:after(joy39(c).open,s.joys),
  shop:s.shop!==c.season&&(news68(c).length>0||newDeals93(c).length>0)
 }
}
// The bar asks for the two pages that can be lit.
export function dot86(c,page){
 const f=fresh86(c)
 return page==='shop'?f.shop:page==='profile'&&f.joys.length>0
}
// The page was entered: gives what is new on it and remembers that it has been seen.
export function look86(c,page){
 const f=fresh86(c)
 if(!c?.world)return f
 const s=seen86(c),all=(old,list)=>[...new Set([...old,...list])]
 if(page==='shop')s.shop=c.season
 if(page==='profile'){
  s.joys=all(s.joys,joy39(c).open)
 }
 return f
}
