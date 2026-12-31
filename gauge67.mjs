// v67: three gauges in the dressing room. Each one sums up something that is spread
// over many bars, says it in one word or number, and leads to the place where it can
// be changed. They count nothing new: every figure comes from the rules of the career.
import {kin37} from './kin37.mjs'
import {part68} from './shop.mjs'
// Everyone the player has a bond with today. The partner counts when he has one.
export function bonds67(c){
 const k=kin37(c),t=c.ties
 return [['Trener',t[0],'relacje'],['Drużyna',t[1],'relacje'],['Kibice',t[2],'relacje'],['Sponsorzy',t[4]||0,'relacje'],
  ['Rodzina',k.family,'zycie'],['Przyjaciel',k.friend,'zycie'],...(c.life?.since?[['Partnerka',t[3]||0,'zycie']]:[])]
}
export function joy67(c){
 const list=bonds67(c),weak=list.reduce((a,b)=>b[1]<a[1]?b:a)
 return {value:Math.round(list.reduce((n,x)=>n+x[1],0)/list.length),weak:weak[0],low:Math.round(weak[1]),part:weak[2]}
}
export function gauges67(c){
 if(!c.world)return []
 const joy=joy67(c),style=part68(c)
 return [
  {id:'joy',name:'Relacje',value:joy.value,text:joy.value+'%',low:joy.value<40,part:joy.part},
  // v96: the place in the squad stands before the match, so morale has this tile.
  {id:'morale',name:'Morale',value:c.morale,text:Math.round(c.morale)+'%',low:c.morale<40,part:'relacje'},
  {id:'style',name:'Styl życia',value:style,text:style+'%',low:false,part:'majatek'}
 ]
}
