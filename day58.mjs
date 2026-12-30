// v58: after a longer break the career says where it stopped.
// v93: the task of the day is gone; old saves may still carry day58 and week58, nothing reads them.
import {upcoming,team} from './world.mjs'
import {panorama} from './panorama.mjs'
export const away58=(last,now=Date.now())=>last&&now-last>=3*864e5?Math.floor((now-last)/864e5):0
export function backPanel58(c,days,{esc,place,waits}){
 const last=c.history?.at(-1),f=upcoming(c),row=(a,b)=>'<div class="back58"><small>'+a+'</small><strong>'+b+'</strong></div>'
 return panorama('powrot',esc(c.name),'Witaj z powrotem','major')+
  (last?.against?row('Ostatni mecz · '+last.competition,last.against+' · '+(last.away50?last.score[1]+':'+last.score[0]:last.score[0]+':'+last.score[1])+(last.goals?' · Gole '+last.goals:'')):'')+
  (place?row('Tabela',place):'')+
  (f?.opponent!=null?row('Następny mecz · '+f.t.name,team(f.opponent)):'')+
  (waits.length?row('Czeka na ciebie',waits.join(' · ')):'')
}
