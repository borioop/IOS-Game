// The month of films: 31 days, three moments each, no moment twice.
// node appstore/filmy/wybierz.mjs <out.json> <found.json>...
import {readFileSync,writeFileSync} from 'node:fs'
import {looks} from './swiat.mjs'
const [out,...files]=process.argv.slice(2)
const all=files.flatMap(f=>JSON.parse(readFileSync(f)))
const has=(m,...l)=>l.every(x=>m.l.includes(x)),wet=['ulewa','roz','deszczwies','deszczzachod','finalwdeszczu','deszcznoc','burzamiasto'],snow=['snieg','snieznanoc','zima','sniegwies'],fog=['mgla','mglanoc','mglazachod'],village=['wies','kaluze','deszczwies','wieswieczor','sniegwies'],night=Object.keys(looks).filter(k=>looks[k][5]==='Noc'),sunset=Object.keys(looks).filter(k=>looks[k][5]==='Zachód'),derby=Object.keys(looks).filter(k=>looks[k][6]==='derby'),finals=Object.keys(looks).filter(k=>looks[k][6]==='final')
const goal=m=>m.r.finish&&!m.r.assist,assist=m=>m.r.assist,clean=m=>goal(m)&&!m.r.saved
// How good a moment looks.
export function beauty(m){
 const r=m.r,z=r.line?.[1]||0,x=Math.abs(r.line?.[0]||0);let v=0
 if(goal(m)){
  if(r.saved)v-=5
  if(has(m,'bar'))v+=5;if(has(m,'post'))v+=2.6
  if(has(m,'top'))v+=2.4+(z-1.7)*2+(x-2.7)
  if(has(m,'curl'))v+=1.4*Math.min(3,r.bend-.8);if(has(m,'chip'))v+=2.4+Math.min(2,(r.top-2.3)*.5)
  if(m.type==='free')v+=2.2;if(has(m,'volley'))v+=1.6;if(has(m,'header'))v+=.8;if(has(m,'angle'))v+=1.2;if(has(m,'olimpico'))v+=4
  v+=Math.min(2.4,Math.max(0,(r.dist-18)*.13))+Math.min(1.6,Math.max(0,((r.speed||0)-85)*.05))
  if(r.near>.8&&r.near<2.2)v+=.9
  if(r.t<1.7)v-=.6
 }else if(assist(m)){
  if(has(m,'assist-header'))v+=2.2;if(has(m,'assist-volley'))v+=3;if(has(m,'assist-chip'))v+=1.6;if(has(m,'assist-frame'))v+=2.4
  v+=Math.min(3,Math.max(0,(r.dist-18)*.09))+Math.min(1.4,r.top*.3)
  if(r.t>4)v-=1.5
 }else v+=(r.got-32)*.12+Math.min(1.5,r.top*.2)
 // The tap must be well inside the ball, where a viewer can see it.
 if(Math.hypot(m.u,m.v)>.98&&m.v<.8)v-=1.5
 return v
}
for(const m of all)m.b=beauty(m)
all.sort((a,b)=>b.b-a.b)
const used=new Set,looksUsed={},key=m=>m.seed+m.type,taken=[]
// The best moments that fit, each in another place.
function pick(n,...tests){
 const here=[],kicks=all.filter(tests[0]).every(m=>m.type==='free')||tests[0]===days[0]?.[3]
 for(let i=0;i<n;i++){
  const test=tests[i]||tests[0]
  const free=all.filter(m=>!used.has(key(m))&&test(m)&&!here.some(h=>h.look===m.look||!kicks&&h.type==='free'&&m.type==='free'||n>3&&h.type===m.type)).slice(0,60)
  if(!free.length)break
  // Places take turns over the whole month.
  const m=free.reduce((a,b)=>b.b-.55*(looksUsed[b.look]||0)>a.b-.55*(looksUsed[a.look]||0)?b:a)
  used.add(key(m));looksUsed[m.look]=(looksUsed[m.look]||0)+1;here.push(m)
 }
 return here
}
const at=(places,t)=>m=>places.includes(m.look)&&t(m)
const days=[
 ['bar','OFF THE BAR.','AND IN.',m=>clean(m)&&has(m,'bar')&&m.type==='free',m=>clean(m)&&has(m,'bar')],
 ['corner1','TOP CORNER.','NO CHANCE.',m=>clean(m)&&has(m,'top')],
 ['cross','ONE PASS.','ONE HEADER.',m=>assist(m)&&has(m,'assist-header')],
 ['chip','OVER THE KEEPER.','CHIP OF THE DAY.',m=>clean(m)&&has(m,'chip')&&!['penalty'].includes(m.type)],
 ['far','FROM DISTANCE.','WHY NOT?',m=>clean(m)&&has(m,'far')&&m.r.speed>=88],
 ['snow','SNOW DAY.','STILL SCORING.',at(snow,m=>clean(m)),at(snow,assist),at(snow,clean)],
 ['curl','BEND IT.','AROUND EVERYONE.',m=>clean(m)&&has(m,'curl')],
 ['free1','FREE KICKS.','THREE OUT OF THREE.',m=>clean(m)&&m.type==='free'],
 ['volley','DON’T LET IT DROP.','VOLLEYS.',m=>clean(m)&&has(m,'volley')],
 ['through','THE PASS','WAS BETTER THAN THE GOAL.',m=>assist(m)&&['pass','overload'].includes(m.type)],
 ['post','POST.','THEN NET.',m=>clean(m)&&has(m,'post')],
 ['storm','WORST WEATHER.','BEST GOALS.',at(wet,clean),at(wet,clean),at(wet,assist)],
 ['angle','IMPOSSIBLE ANGLE?','WATCH THIS.',m=>clean(m)&&has(m,'angle')],
 ['pen','PENALTIES.','NERVES OF STEEL.',m=>clean(m)&&m.type==='penalty'&&(has(m,'top')||has(m,'panenka')),m=>clean(m)&&m.type==='penalty'],
 ['village','VILLAGE PITCH.','WORLD-CLASS GOALS.',at(village,clean),at(village,assist),at(village,clean)],
 ['bar2','BAR DOWN.','EVERY TIME.',m=>clean(m)&&has(m,'bar')],
 ['long','FROM MIDFIELD.','STRAIGHT TO GOAL.',m=>assist(m)&&m.type==='pass'&&m.r.dist>32],
 ['night','UNDER THE LIGHTS.','NIGHT GOALS.',at(night,m=>clean(m)&&!has(m,'chip'))],
 ['header','RISE.','AND SCORE.',m=>clean(m)&&has(m,'header')],
 ['cutback','CUT IT BACK.','TAP IT IN.',m=>assist(m)&&['cutback','cross'].includes(m.type)&&!has(m,'assist-header')],
 ['fog','CAN’T SEE A THING.','SCORED ANYWAY.',at(fog,clean)],
 ['corner2','WHERE THE SPIDERS LIVE.','TOP CORNERS.',m=>clean(m)&&has(m,'top')],
 ['derby','DERBY DAY.','PICK YOUR GOAL.',at(derby,clean)],
 ['free2','OVER THE WALL.','UNDER THE BAR.',m=>clean(m)&&m.type==='free'],
 ['tips','INCHES','FROM THE GLOVES.',m=>clean(m)&&m.r.near<1.15&&m.r.line[1]>.6&&m.type!=='penalty'],
 ['wizard','ASSIST KING.','WHO NEEDS GOALS?',m=>assist(m)&&(has(m,'assist-chip')||has(m,'assist-volley'))],
 ['sunset','GOLDEN HOUR.','GOLDEN GOALS.',at(sunset,clean)],
 ['set','CORNER.','HEADER. GOAL.',m=>clean(m)&&m.type==='cornerHeader',m=>assist(m)&&m.type==='free',m=>clean(m)&&m.type==='cornerHeader'],
 ['late','LAST MINUTE.','COLD BLOOD.',m=>clean(m)&&m.minute>=87&&m.score[0]===m.score[1]],
 ['final','CUP FINAL.','THREE WINNERS.',at(finals,m=>clean(m)&&m.score[0]===m.score[1])],
 ['month','GOALS OF THE MONTH.','WHICH ONE WINS?',clean]
]
// The rarest first, so that they are not taken by the common days.
const rare=days.map((d,i)=>[i,all.filter(m=>d.slice(3).some(t=>t(m))).length]).sort((a,b)=>a[1]-b[1]),plan=[]
for(const [i,n] of rare){const [id,a,b,...t]=days[i];plan[i]={day:i+1,id,a,b,pool:n,clips:pick(id==='month'?4:3,...t)}}
// The second best moment opens the film, the best one closes it, with its replay.
for(const d of plan){const [x,y,...z]=d.clips.sort((a,b)=>b.b-a.b);d.clips=[x,...z,y].filter(Boolean);d.clips.forEach((m,i)=>{m.id=String(d.day).padStart(2,'0')+'-'+(i+1)});d.clips.reverse()}
if(process.argv[1]?.endsWith('wybierz.mjs')){
 writeFileSync(out,JSON.stringify(plan))
 for(const d of plan)console.log(String(d.day).padStart(2),d.id.padEnd(9),String(d.pool).padStart(5),d.clips.map(m=>m.look+':'+m.type+' '+m.b.toFixed(1)+' ['+m.l.join('+')+']'+(m.r.got||m.r.dist)+'m').join(' | '))
 console.log(plan.reduce((n,d)=>n+d.clips.length,0),'akcji, miejsca:',JSON.stringify(looksUsed))
}
