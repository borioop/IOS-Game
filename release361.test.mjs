import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {rookie,sign,setup} from './career.mjs'
import {upcoming,teamData,overall} from './world.mjs'
import {climate,skyIcon361,matchDay31} from './weather.mjs'
import {card361,next361,poster361,save361,sides361} from './poster361.mjs'
const player=()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 return c
}
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
test('the two halves of the poster always have different colours',()=>{
 for(let a=0;a<teamData.length;a++)for(let b=a%7;b<teamData.length;b+=7){
  if(a===b)continue
  const [x,y]=sides361(a,b)
  assert.match(x,/^#[0-9a-f]{6}$/i);assert.match(y,/^#[0-9a-f]{6}$/i)
  assert.ok(Math.hypot(...rgb(x).map((v,i)=>v-rgb(y)[i]))>45,teamData[a][0]+' '+x+' · '+teamData[b][0]+' '+y)
 }
})
test('the poster and the locker name the same opponent, ground and day',()=>{
 const c=player(),f=upcoming(c),cfg=setup(c),weather=climate(77,1,cfg.place),date=matchDay31(c.season,f.date)
 const poster=poster361(c,f,cfg,weather,date,'0% 0%'),strip=next361(f,date)
 const rival=teamData[f.opponent][0]
 assert.ok(poster.includes(rival)&&strip.includes(rival))
 assert.ok(strip.includes(f.home?'U siebie':'Wyjazd'))
 assert.match(poster,/W składzie|Wchodzisz w/);assert.match(poster,/widzów/);assert.match(poster,/Bramkarz rywali/);assert.match(poster,/Obrona i atak rywali/)
 // Before the first round there is no table to boast about.
 assert.doesNotMatch(poster,/Miejsce|Forma<\/th>|Forma<\/span>/)
 assert.equal(next361(undefined,date),'')
 f.t.table[f.me][3]='ZRP'
 const later=poster361(c,f,cfg,weather,date,'0% 0%')
 assert.match(later,/Miejsce/);assert.match(later,/aria-label="Ostatnie mecze: ZRP"/);assert.match(later,/aria-label="Ostatnie mecze: brak"/)
 assert.doesNotMatch(poster+later+strip,/undefined|NaN|null/)
})
test('names typed by the player never become markup',()=>{
 const c=player();c.name='<img src=x>'
 assert.doesNotMatch(save361(1,c,true,'#123456'),/<img/)
 assert.match(save361(2,null,false,'#123456'),/Nowa kariera/)
})
test('the player card shows the same numbers as the career',()=>{
 const c=player(),html=card361(c,'<b></b>',3)
 assert.ok(html.includes('--now:'+overall(c)+'%'));assert.equal(html.match(/class="skill361"/g).length,5)
 assert.equal(card361(c,'').includes('skill361'),false)
})
test('every kind of weather has its own sign and the screens hold no emoji',()=>{
 const signs=['clear','mist','rain','storm','snow','wet'].map(sky=>skyIcon361({sky,hour:'Rano'}))
 assert.equal(new Set([...signs,skyIcon361({sky:'clear',hour:'Noc'})]).size,7)
 for(const f of ['hub.mjs','hub.template','poster361.mjs','index.html','main.mjs'])assert.doesNotMatch(readFileSync(new URL(f,import.meta.url),'utf8'),/[\u{1F300}-\u{1FAFF}\u26BD]/u,f)
 assert.doesNotMatch(readFileSync(new URL('hub.template',import.meta.url),'utf8'),/font:[^;}]*(?:px|\/[\d.]+) (?:Arial|sans-serif)(?=[;}])(?<!900 20px Arial)(?<!26px Arial)(?<!10px Arial)/)
})
test('the app knows the type of every file it serves',()=>{
 const swift=readFileSync(new URL('ios/SzatniaApp.swift',import.meta.url),'utf8')
 const kotlin=readFileSync(new URL('android/app/src/main/java/pl/borioop/onetouch/MainActivity.kt',import.meta.url),'utf8')
 // The whole folder: a script beside the page is served by the same handler as a photo.
 const kinds=new Set(readdirSync(new URL('ios/Web',import.meta.url),{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).map(f=>f.name.split('.').pop()))
 for(const kind of ['svg','html','js'])assert.ok(kinds.has(kind),kind)
 const ios=/let types = \[([^\]]+)\]/.exec(swift)[1],android=/val types = mapOf\(([^)]+)\)/.exec(kotlin)[1]
 for(const kind of kinds){assert.match(ios,new RegExp('"'+kind+'": "\\w+/'),'iPhone '+kind);assert.match(android,new RegExp('"'+kind+'" to "\\w+/'),'Android '+kind)}
})
