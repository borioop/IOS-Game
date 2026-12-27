// v39: what a match with something at stake changes. In a derby every relation
// counts twice. Before a decider somebody has to speak in the dressing room.
import {stake38} from './stakes38.mjs'
const cap=n=>Math.max(0,Math.min(100,Math.round(n)))
export const speeches39=[
 {text:'„Zagrajmy dla tych, którzy przyszli”',rule:'Wygrana: kibice +6 · porażka: kibice −3',tie:2,name:'kibice'},
 {text:'„Każdy biegnie za kolegę”',rule:'Wygrana: drużyna +6 · porażka: drużyna −3',tie:1,name:'drużyna'},
 {text:'„Dziś niczego się nie boimy”',rule:'Po meczu morale +4 bez względu na wynik'}
]
const deciders=['final','baraz','kadra','mistrz','awans','utrzymanie']
export const decider39=stake=>deciders.includes(stake?.kind)
export function speak39(c,i){
 if(!speeches39[i]||c.seed!=null||!decider39(stake38(c)))return false
 c.speech39={i,at:c.played}
 return true
}
export const spoken39=c=>c.speech39?.at===c.played?c.speech39.i:undefined
// Headline of the report: won, drawn, lost.
const verdicts={
 derby:['Miasto należy do was','Miasto zostaje podzielone','Ciche ulice do rana'],
 klasyk:['Cały kraj to widział','Rachunki wciąż otwarte','Rywal zgarnia nagłówki'],
 final:['Wielki wieczór','Nerwy do samego końca','Zabrakło jednego kroku'],
 baraz:['Krok do przodu','Nerwy do samego końca','Krok do tyłu'],
 kadra:['Krok do przodu','Nerwy do samego końca','Krok do tyłu'],
 mistrz:['Tytuł coraz bliżej','Walka o tytuł trwa','Rywale wracają do gry'],
 awans:['Awans coraz bliżej','Walka o awans trwa','Droga się wydłuża'],
 utrzymanie:['Jest czym oddychać','Każdy punkt się liczy','Robi się gorąco'],
 braz:['Medal na osłodę','Nerwy do samego końca','Zostaje czwarte miejsce'],
 polfinal:['Finał coraz bliżej','Nerwy do samego końca','Finał się oddala'],
 szczyt:['Szczyt jest wasz','Na szczycie bez zmian','Rywal patrzy z góry']
}
export function roundStage39(c,r,stake,before){
 const speech=c.speech39?.at===c.played-1?c.speech39.i:undefined
 delete c.speech39
 if(!stake)return
 const [a,b]=r.pens47?.tally||r.score,won=a>b
 if(['derby','klasyk'].includes(stake.kind)){
  for(let i=0;i<3;i++)c.ties[i]=cap(before.ties[i]+2*(c.ties[i]-before.ties[i]))
  c.log.push(stake.title+' · zmiany relacji liczą się podwójnie')
 }
 const s=speeches39[speech]
 if(s){
  if(s.tie==null){const old=c.morale;c.morale=cap(c.morale+4);c.log.push('Przemowa · morale +'+(c.morale-old))}
  else if(a!==b){
   const old=c.ties[s.tie];c.ties[s.tie]=cap(old+(won?6:-3))
   const d=c.ties[s.tie]-old
   if(d)c.log.push('Przemowa · '+s.name+' '+(d>0?'+':'−')+Math.abs(d))
  }
 }
 const all=c.stakes39??={},x=all[stake.kind]??={played:0,won:0}
 x.played++;if(won)x.won++
 r.stake39={...stake,verdict:verdicts[stake.kind][won?0:a===b?1:2],won}
}
export function medalsStage39(c,family){
 const s=c.stakes39||{},won=(...k)=>k.reduce((n,x)=>n+(s[x]?.won||0),0)
 family('Wygrane derby i klasyki',won('derby','klasyk'),[1,5,20])
 family('Wygrane mecze o wszystko',won(...deciders),[1,8,25])
}
