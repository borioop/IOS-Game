// v41: the rival on the pitch is the squad from the league table. Every keeper and
// every back line plays as well as the men who stand there this season.
import {athlete} from './world.mjs'

const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const mean=list=>list.reduce((sum,x)=>sum+x,0)/list.length
export function units41(c,id){
  const w=c.world,roster=w.rosters[id]
  if(!roster?.length){const n=Math.round(w.power[id]);return {defence:n,keeper:n,midfield:n,attack:n,name:''}}
  const men=roster.map(p=>athlete(c,p)),back=men.slice(6,10),last=men[10]||back[0],level=list=>Math.round(mean(list.map(p=>p.level)))
  return {defence:level(back),keeper:Math.round(last.level),midfield:level(men.slice(3,6)),attack:level(men.slice(0,3)),name:last.name}
}
// How sharp a back line is: -1 in a village, 0 in a good second league, 1 at the top.
export const sharp41=(level,challenge=0)=>Math.round(100*clamp((level-64)/28+.2*challenge,-1,1))/100
export const gloves41=(level,challenge=0)=>Math.min(.99,.53+level*.004+.1*challenge)
const words=(level,list)=>list[level>=85?0:level>=70?1:level>=55?2:3]
export const keeperWord41=level=>words(level,['Refleks światowej klasy','Pewny chwyt','Nie zdąży do słupka','Wypuszcza piłkę'])
export const attackWord53=level=>words(level,['Ukrywa strzał do końca','Strzela bez przyjęcia','Szuka miejsca do strzału','Długo składa się do strzału'])
export const defenceWord41=level=>words(level,['Dobiega natychmiast','Czyta proste podania','Zostawia miejsce','Rusza za późno'])
