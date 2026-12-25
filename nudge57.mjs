// v57: reminders written by the career itself. At most three after the player
// leaves: the big match or the task of the day tomorrow, one of the open matters of the career after a
// few days and one goodbye after ten. Later the phone stays silent.
import {upcoming,team,seasonLabel} from './world.mjs'
import {stake38} from './stakes38.mjs'
import {talks51} from './contracts.mjs'
import {form55} from './count55.mjs'
import {kin37} from './kin37.mjs'
import {day58} from './day58.mjs'
const evening=(now,days)=>{const d=new Date(now);d.setDate(d.getDate()+days);d.setHours(18,12,0,0);return d}
export function nudges57(c,now=new Date()){
 if(!c?.world||c.name==null)return []
 const list=[],add=(days,title,body)=>list.push({title,body,after:Math.round((evening(now,days)-now)/1000)})
 const f=upcoming(c),stake=f?.opponent!=null&&stake38(c),k=kin37(c)
 const tomorrow=day58(c,evening(now,1))
 if(stake)add(1,stake.title,'Rywal: '+team(f.opponent)+'. Szatnia czeka na ciebie.')
 else if(tomorrow)add(1,'Zadanie dnia',tomorrow.goal+' · '+tomorrow.reward)
 if(c.event)add(3,'Decyzja czeka','Ktoś w klubie wciąż czeka na twoją odpowiedź.')
 else if(talks51(c))add(3,'Umowa na stole','Prezes jest gotowy do rozmowy o nowym kontrakcie.')
 else if(k.partner?.name)add(3,k.partner.name+' pyta o wieczór','Masz wolny wieczór przed następnym meczem.')
 else if(f?.opponent!=null)add(3,'Następny mecz','Rywal: '+team(f.opponent)+'. Trener ustala skład.')
 add(10,'Twoje miejsce w szatni czeka',seasonLabel(c.season)+' · '+c.goals+' '+form55(c.goals,'gol','gole','goli')+' · '+c.assists+' '+form55(c.assists,'asysta','asysty','asyst')+'. Grasz dalej tam, gdzie skończyłeś.')
 return list
}
