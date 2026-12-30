// v57: what the player sees of iCloud, Game Center and the reminders.
import {panorama} from './panorama.mjs'
import {seasonLabel} from './world.mjs'
import {form55} from './count55.mjs'
import {names71} from './phone71.mjs'
const when=(at,now)=>{
 const d=new Date(at),days=Math.round((new Date(now).setHours(0,0,0,0)-new Date(at).setHours(0,0,0,0))/864e5)
 const time=d.toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})
 return days===0?'dzisiaj o '+time:days===1?'wczoraj o '+time:days+' '+form55(days,'dzień','dni','dni')+' temu'
}
const card=(title,h,esc,when)=>'<article class="copy57"><small>'+title+'</small>'+(h.gone?'<strong>Kariera zakończona</strong><span>Zawodnik jest już w galerii karier.</span>':
 '<strong>'+esc(h.name)+' · '+h.number+'</strong><span>'+(h.club?esc(h.club)+' · ':'')+seasonLabel(h.season)+'</span><b>'+h.played+' '+form55(h.played,'mecz','mecze','meczów')+' · '+h.goals+' '+form55(h.goals,'gol','gole','goli')+'</b>')+(when?'<em>'+when+'</em>':'')+'</article>'
// Two careers in one place: both stay until the player decides.
export function copies57(i,mine,theirs,free,now,{esc,btn}){
 return panorama('rekordy','Dwa zapisy kariery','Kariera '+i+' · '+names71().cloud,'major')+'<p>Na dwóch urządzeniach są różne zapisy tej kariery. Wybierz, z którym grasz dalej.</p>'+
  card('Na tym urządzeniu',mine,esc,'')+btn('copy57mine','Gram tym zapisem','primary')+
  card(names71().cloud+' · '+esc(theirs.device||names71().device),theirs,esc,'Zapisano '+when(theirs.at,now))+(theirs.gone?btn('copy57cloud','Zakończ też tutaj'):btn('copy57cloud',names71().from,'primary')+
  (free?btn('copy57both','Zachowaj oba'):''))+(free&&!theirs.gone?'<p>Drugi zapis trafi wtedy na wolne miejsce. Znajdziesz go w ustawieniach.</p>':'')
}
export function phonePanel57({cloud,center,nudge,quiet},now,{btn,toggle}){
 // On Android the copies need the same account as the achievements.
 const signin=center==='login'&&names71().signin,here=signin&&cloud&&!cloud.state.none&&cloud.on()
 let html='<h3>Twój telefon</h3>'
 if(cloud&&!cloud.state.none){
  const s=cloud.state,on=cloud.on(),asks=Object.keys(s.asks)
  html+=toggle('cloud57',names71().save,on)+'<p class="line57" role="status">'+(!on?'Kariery zostają tylko na tym urządzeniu.':signin?signin:s.works===null?'Sprawdzam kopię…':!s.works?names71().sleeps:s.full?names71().full:s.last?'Ostatnia kopia · '+when(s.last,now):'Kopia jest aktualna.')+'</p>'+(here?centerPanel57(center,btn):'')+
   asks.map(i=>btn('pick57'+i,'Kariera '+i+' · wybierz zapis','primary')).join('')+
   Object.keys(s.newer||{}).map(i=>'<p class="line57">Kariera '+i+' · '+names71().cloud+'<br>Ten zapis pochodzi z nowszej wersji gry. Zaktualizuj grę.</p>').join('')
 }
 html+=toggle('nudge57','Przypomnienia o karierze',nudge==='on'&&!quiet)+'<p class="line57">'+(nudge==='off'?'Powiadomienia są wyłączone w ustawieniach telefonu.':'Najwyżej trzy po wyjściu z gry: mecz lub zadanie dnia, sprawa do załatwienia i jedno zaproszenie. Potem cisza.')+'</p>'
 return html+(here?'':centerPanel57(center,btn))
}
export const centerPanel57=(center,btn)=>center==='on'?'<div class="center57">'+btn('center57awards','Osiągnięcia<small>'+names71().center+'</small>')+btn('center57scores','Rankingi<small>'+names71().center+'</small>')+'</div>':center==='login'?btn('center57login',names71().login):''
// Asked once, when there is something worth a reminder.
export const invite57=btn=>'<div class="invite57"><span><small>Przypomnienia</small>Dawać znać przed wielkim meczem?</span>'+btn('invite57yes','Tak')+btn('invite57no','Nie')+'</div>'
