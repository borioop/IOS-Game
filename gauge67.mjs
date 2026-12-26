// v67: three gauges in the dressing room. Each one sums up something that is spread
// over many bars, says it in one word or number, and leads to the place where it can
// be changed. They count nothing new: every figure comes from the rules of the career.
import {bench,duties,trustNeeded31} from './career.mjs'
import {upcoming} from './world.mjs'
import {bars54,left54,top54} from './risk54.mjs'
import {kin37} from './kin37.mjs'
import {lifestyle,allStyle48} from './shop.mjs'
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
// The place in the next match, for the club or for the country.
export function spot67(c){
 const national=!!upcoming(c)?.national,trust=bars54(c,national)[0],top=top54(national?45:trustNeeded31(c))
 const word=!national&&left54(c)?'Trybuny':bench(c)?'Ławka':duties(c,national).captain?'Jako kapitan':'Od 1. minuty'
 return {value:Math.min(100,Math.round(100*trust/top)),word,trust:Math.round(trust),top,part:national?'kadra':'rola',name:national?'Kadra':'Skład'}
}
export function gauges67(c){
 if(!c.world)return []
 const joy=joy67(c),spot=spot67(c),style=Math.round(100*lifestyle(c)/allStyle48)
 return [
  {id:'joy',name:'Szczęście',value:joy.value,text:joy.value+'%',low:joy.value<40,part:joy.part},
  {id:'spot',name:spot.name,value:spot.value,text:spot.word,low:['Trybuny','Ławka'].includes(spot.word),part:spot.part},
  {id:'style',name:'Styl życia',value:style,text:style+'%',low:false,part:'majatek'}
 ]
}
