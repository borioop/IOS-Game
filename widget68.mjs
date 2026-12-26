// v68: the widget on the Home Screen of the iPhone (ios/CareerCard.swift draws it).
// The game writes one small card when the player leaves: the next match, the place in
// the table, the energy and the tasks of the coming days, so the card is right every
// morning without opening the game. All words are ready, the phone translates nothing.
import {upcoming,team,teamData,standings,division,title} from './world.mjs'
import {stake38} from './stakes38.mjs'
import {ground50,where50,turn50} from './side50.mjs'
import {crest44} from './lang44.mjs'
import {day58} from './day58.mjs'
export const date68=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
export function widget68(c,say=x=>x,now=new Date()){
 if(!c?.world||c.name==null)return null
 const w=c.world,f=upcoming(c),t=w.events[division(w)],at=standings(t).indexOf(w.me)+1,tasks=[]
 for(let i=0;i<7;i++){
  const day=new Date(now);day.setHours(12,0,0,0);day.setDate(day.getDate()+i)
  const d=day58(c,day)
  if(d)tasks.push({date:date68(day),goal:say(d.goal),reward:say(d.reward),done:d.done})
 }
 const card={
  words:{next:say('Następny mecz'),energy:say('Energia'),task:say('Zadanie dnia'),done:say('Zrobione')},
  energy:Math.max(0,Math.min(100,Math.round(c.energy))),
  place:t.round&&at?say(at+'. miejsce'):'',league:say(title(division(w))),tasks
 }
 if(f?.opponent!=null){
  const stake=stake38(c)
  card.match={
   title:say(stake?stake.title:f.stage),league:say(f.t.name),where:say(where50[ground50(f)]),
   teams:turn50([f.me,f.opponent],!f.home).map(id=>({name:say(team(id)),short:crest44(team(id)),base:teamData[id][1],trim:teamData[id][2],mine:id===f.me}))
  }
 }
 return card
}
