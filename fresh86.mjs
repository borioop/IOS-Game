// v86: the red dot on the bottom bar. It is lit rarely and only for something the
// player has not seen yet: a new celebration, a new title or a new style of play to
// choose from in the profile, the goods of a new season in the shop. Entering the
// page puts it out. Medals never light it, there are more than five hundred of them.
import {joy39} from './joy39.mjs'
import {openTitles43} from './dare43.mjs'
import {character} from './character.mjs'
import {news68} from './shop.mjs'

// What was open before this version, or at the start of a career, is not news.
function seen86(c){
 return c.seen86??={joys:[...joy39(c).open],titles:[...openTitles43(c).open],styles:[...character(c).strong]}
}
export function fresh86(c){
 if(!c?.world)return {joys:[],titles:[],styles:[],shop:false}
 const s=seen86(c),{lead,strong}=character(c),after=(list,old)=>list.filter(x=>!old.includes(x))
 return {
  joys:after(joy39(c).open,s.joys),
  titles:after(openTitles43(c).open,s.titles),
  // The style that already works needs no choice.
  styles:after(strong,s.styles).filter(x=>x!==lead),
  shop:s.shop!==c.season&&news68(c).length>0
 }
}
// The bar asks for the two pages that can be lit.
export function dot86(c,page){
 const f=fresh86(c)
 return page==='shop'?f.shop:page==='profile'&&f.joys.length+f.titles.length+f.styles.length>0
}
// The page was entered: gives what is new on it and remembers that it has been seen.
export function look86(c,page){
 const f=fresh86(c)
 if(!c?.world)return f
 const s=seen86(c),all=(old,list)=>[...new Set([...old,...list])]
 if(page==='shop')s.shop=c.season
 if(page==='profile'){
  s.joys=all(s.joys,joy39(c).open)
  s.titles=all(s.titles,openTitles43(c).open)
  s.styles=all(s.styles,character(c).strong)
 }
 return f
}
