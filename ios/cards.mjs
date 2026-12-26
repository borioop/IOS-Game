// Cards of real careers for the widget, printed as one JSON list: an ordinary round,
// a big match in English, the longest names, a tired player and no career at all.
// Used by .github/workflows/iphone.yml to draw the widget on a simulator.
import {career35,players35} from '../bot35.mjs'
import {upcoming,team} from '../world.mjs'
import {stake38} from '../stakes38.mjs'
import {resume,setup,absent,skip,settle} from '../career.mjs'
import {set44,say44} from '../lang44.mjs'
import {widget68} from '../widget68.mjs'
export function cards68(){
 const {c}=career35(players35.great,3,1),list=[],seen={}
 resume(c)
 const long=x=>x.match.teams.reduce((n,t)=>n+t.name.length,0),now=new Date()
 for(let i=0;i<60&&!(seen.big&&i>24);i++){
  const f=upcoming(c)
  if(c.stage==='report'){delete c.story;resume(c);continue}
  if(f?.opponent!=null){
   const big=stake38(c),english=!!big
   set44(english?'en':'pl',english?'USD':'PLN')
   const x=JSON.parse(JSON.stringify(widget68(c,say44,now)))
   if(big)seen.big||=x
   else{seen.first||=x;if(!seen.long||long(x)>long(seen.long))seen.long=x}
  }
  if(absent(c))skip(c)
  else{setup(c);c.seed=1+i;settle(c,{seed:c.seed,score:[1,0],goals:1,assists:0,success:5,rating:7,completedPasses:4,passes:6,shots:2,energyUsed:20,actions:[],minutes:90,timeline:[]})}
 }
 set44('pl','PLN')
 if(seen.long)seen.long={...seen.long,energy:24}
 list.push(...[seen.first,seen.big,seen.long].filter(Boolean),null)
 return list
}
if(process.argv[1]?.endsWith('cards.mjs'))console.log(JSON.stringify(cards68()))
