// v68: the widget on the Home Screen of the iPhone (ios/CareerCard.swift draws it).
// The game writes one small card when the player leaves: the next match, the place in
// the table, the energy and the last match. All words are ready, the phone translates nothing.
import {upcoming,team,teamData,standings,division,title} from './world.mjs'
import {stake38} from './stakes38.mjs'
import {ground50,where50,turn50} from './side50.mjs'
import {crest44} from './lang44.mjs'
export function widget68(c,say=x=>x){
 if(!c?.world||c.name==null)return null
 const w=c.world,f=upcoming(c),t=w.events[division(w)],at=standings(t).indexOf(w.me)+1,l=c.history?.at(-1)
 const card={
  words:{next:say('Następny mecz'),energy:say('Energia'),last:say('Ostatni mecz')},
  energy:Math.max(0,Math.min(100,Math.round(c.energy))),
  place:t.round&&at?say(at+'. miejsce'):'',league:say(title(division(w)))
 }
 // The score of the scoreboard: the home team first.
 if(l?.against)card.last={score:(l.away50?[l.score[1],l.score[0]]:l.score).join(':'),rival:l.against,note:[say(l.score[0]>l.score[1]?'Wygrana':l.score[0]<l.score[1]?'Porażka':'Remis'),l.goals?say('Gole')+' '+l.goals:'',l.assists?say('Asysty')+' '+l.assists:'',l.rating?say('Ocena')+' '+say(l.rating.toFixed(1).replace('.',',')):''].filter(Boolean).join(' · ')}
 if(f?.opponent!=null){
  const stake=stake38(c)
  card.match={
   title:say(stake?stake.title:f.stage),league:say(f.t.name),where:say(where50[ground50(f)]),
   teams:turn50([f.me,f.opponent],!f.home).map(id=>({name:say(team(id)),short:crest44(team(id)),base:teamData[id][1],trim:teamData[id][2],mine:id===f.me}))
  }
 }
 return card
}
