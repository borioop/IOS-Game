// Version 36.1: pieces that make the career look like a match broadcast
// instead of a settings page. Everything here only draws; no rules live here.
import {age55} from './count55.mjs'
import {skyIcon361} from './weather.mjs'
import {teamData,team,standings,info,overall} from './world.mjs'
import {value35,potential35} from './growth35.mjs'
import {skills} from './career.mjs'
import {turn50,ground50,where50} from './side50.mjs'
import {crest44,nth82} from './lang44.mjs'
import {keeperWord41,defenceWord41,attackWord53} from './rival41.mjs'

const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const initials361=name=>crest44(name)
export function shield361(id,cls=''){
  const [,base,alt]=teamData[id]
  return '<svg class="shield361 '+cls+'" viewBox="0 0 64 72" aria-hidden="true"><path fill="'+base+'" stroke="#fff" stroke-width="2" d="M3 9L32 2L61 9V37Q61 56 32 70Q3 56 3 37Z"/><path fill="'+alt+'" d="M20 8L32 5L44 8V58L32 66L20 58Z"/><path fill="#07142b" d="M2 23H62V46H2Z"/><text x="32" y="40" fill="white" text-anchor="middle" font-size="16">'+esc(initials361(team(id)))+'</text></svg>'
}
// One strong colour per side: the darker of the two club colours reads best
// under white text, and two similar clubs never share a colour.
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
const light=hex=>{const [r,g,b]=rgb(hex);return (r*.3+g*.59+b*.11)/255}
const apart=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]))
export function sides361(a,b){
  const pick=id=>{const own=teamData[id].slice(1,3),good=own.filter(x=>light(x)<.62&&light(x)>.09);return good.length?[...good,...own.filter(x=>!good.includes(x))]:own}
  const [one,two]=[pick(a),pick(b)]
  return [one[0],apart(one[0],two[0])>90?two[0]:apart(one[0],two[1])>90?two[1]:'#5b6f92']
}
const line=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>'
export const lock361=line('M6 11H18V21H6Z M8 11V8A4 4 0 0 1 16 8V11 M12 15V17')
export const cup361=line('M7 3H17V9A5 5 0 0 1 7 9Z M7 5H3V6A4 4 0 0 0 7 10 M17 5H21V6A4 4 0 0 1 17 10 M12 14V18 M8 21H16V18H8Z')
const venueIcon=line('M3 9Q12 3 21 9V18Q12 23 3 18Z M3 9Q12 15 21 9 M8 11.6V20 M16 11.6V20')
const gloveIcon=line('M7 12V5.5A1.5 1.5 0 0 1 10 5.5V10V4A1.5 1.5 0 0 1 13 4V10V5A1.5 1.5 0 0 1 16 5V11V8A1.5 1.5 0 0 1 19 8V15Q19 21 13 21Q8 21 6 16L4 12.5Q5 10.5 7 12Z')
const backIcon=line('M12 3L20 6V12Q20 18 12 21Q4 18 4 12V6Z M9 12L11 14L15 10')

const day=(date,short)=>date.toLocaleDateString('pl-PL',{day:'numeric',month:short?'short':'long',...(short?{}:{year:'numeric'}),timeZone:'UTC'})
// The next opponent under the shirt: who, where and in which competition.
export function next361(f,date,stake){
  if(!f||f.opponent==null)return ''
  const pair=turn50([f.me,f.opponent],!f.home)
  return '<div class="next361'+(stake?' stake39':'')+(f.t.real83||f.t.bar90?' kadra83':'')+'"><i class="pair50" role="img" aria-label="'+esc(pair.map(team).join(' – '))+'">'+pair.map(id=>shield361(id,id===f.me?'own50':'')).join('')+'</i><div><small>'+(stake&&!f.t.bar90?'<em>'+stake.title+'</em>':'')+(f.t.bar90?'':esc(f.t.name)+' · ')+esc(f.stage)+'</small><strong style="--n:'+team(f.opponent).length+'">'+esc(team(f.opponent))+'</strong></div><span><b'+(ground50(f)==='neutral'?' class="far90"':'')+'>'+where50[ground50(f)]+'</b>'+day(date,true)+'</span></div>'
}

// Two halves in club colours, the way television opens a match.
// v63: what the player brings to the match, on the first screen and in the briefing.
export const fit63=(c,energy=true)=>'<div class="fit63">'+(energy?'<span>Energia<b>'+c.energy+'%</b></span>':'')+'<span>Forma<b class="'+(c.form<0?'low':'')+'">'+(c.form>0?'+':c.form<0?'−':'')+Math.abs(c.form||0)+'</b></span><span>Morale<b class="'+(c.morale<40?'low':'')+'">'+c.morale+'</b></span></div>'
export function poster361(c,f,cfg,weather,date,cell,stake,art,brief='',speech=''){
  const a=f.home?f.me:f.opponent,b=f.home?f.opponent:f.me,power=c.world.power
  const league=f.t.kind==='league',order=league?standings(f.t):[]
  const form=id=>league?String(f.t.table[id]?.[3]||''):''
  const played=league&&[a,b].some(id=>form(id))
  const [left,right]=sides361(a,b)
  const neutral=ground50(f)==='neutral'
  const side=(id,color,where)=>'<div class="side361" style="--club:'+color+'">'+(neutral?'':'<small>'+where+'</small>')+shield361(id)+'<strong'+(f.national?' class="land95"':'')+' style="--w:'+Math.max(4,...team(id).split(' ').map(x=>x.length))+'">'+esc(team(id))+'</strong>'+(id===f.me?'<em>'+(cfg.entry?'Wchodzisz w '+cfg.entry+'′':'W składzie')+'</em>':'')+'</div>'
  const pips=id=>'<span class="pips361" role="img" aria-label="Ostatnie mecze: '+(form(id)||'brak')+'">'+[...form(id)].map(r=>'<i class="'+({Z:'won',R:'drew',P:'lost'}[r]||'')+'">'+r+'</i>').join('')+'</span>'
  const strong=100*power[a]/(power[a]+power[b])
  const versus=(x,label,y)=>'<div class="versus361"><b>'+x+'</b><small>'+label+'</small><b>'+y+'</b></div>'
  // v77: the first leg, each number on the side of today's crest, the way the scoreboard shows it.
  const leg=cfg.tie47?.legs&&(f.home?cfg.tie47.first:[...cfg.tie47.first].reverse())
  const venue=info(c.world,a)
  // A long word takes smaller letters: it stays whole on a small phone.
  const long=text=>Math.max(...String(text).split(/[\s-]+/).map(x=>x.length))
  const tile=(pic,title,text,more='')=>'<div>'+pic+'<p><small>'+title+'</small><strong'+(long(text)>10?' class="long95" style="--w:'+long(text)+'"':'')+'>'+text+'</strong>'+more+'</p></div>'
  const wind=weather.wind?Math.abs(weather.wind)+' m/s '+(weather.wind<0?'←':'→'):'bez wiatru'
  return '<div class="poster361">'+(stake?'<div class="sky361 big39 '+art+'"><small>'+day(date)+' · '+(f.t.bar90?'':esc(f.t.name)+' · ')+esc(f.stage)+'</small><h1>'+stake.title+'</h1><span>'+stake.text+'</span></div>':
    '<div class="sky361" data-hour="'+weather.hour+'" style="--pos:'+cell+'"><small>'+day(date)+'</small><h1>'+esc(f.t.name)+'</h1><span>'+esc(f.stage)+(f.t.parts90?' · po podziale tabeli':'')+'</span></div>')+
    '<div class="clash361">'+side(a,left,f.t.host83!=null?'Gospodarz turnieju':'Gospodarze')+'<i aria-hidden="true">VS</i>'+side(b,right,'Goście')+'</div>'+
    '<div class="tale361'+(leg?' leg77':'')+'">'+(leg?versus(leg[0],'Wynik pierwszego meczu',leg[1]):'')+versus(power[a],'Siła',power[b])+'<div class="scale361" style="--share:'+strong.toFixed(1)+'%;--a:'+left+';--b:'+right+'"></div>'+
      (played?versus(nth82(order.indexOf(a)+1),'Miejsce',nth82(order.indexOf(b)+1))+versus(pips(a),'Forma',pips(b)):'')+'</div>'+
    fit63(c)+speech+brief+'<div class="facts361">'+
      tile(gloveIcon,'Bramkarz rywali · '+cfg.units41.keeper,esc(cfg.units41.name.split(' ').at(-1)||'Siła '+cfg.units41.keeper),'<span>'+keeperWord41(cfg.units41.keeper)+'</span>')+
        tile(backIcon,'Obrona i atak rywali',cfg.units41.defence+' / '+(cfg.units41.attack??cfg.units41.defence),'<span>'+(c.role==='Obrońca'?attackWord53(cfg.units41.attack??50):defenceWord41(cfg.units41.defence))+'</span>')+
      tile(venueIcon,cfg.arena88?'Neutralny teren':f.hosted90?'Stadion finału':'Stadion',esc(cfg.arena88?cfg.arena88.city:venue.stadium.replace(/^Stadion · /,'')),cfg.capacity?'<span>'+cfg.attendance.toLocaleString('pl-PL')+' widzów</span>':'')+
      tile(skyIcon361(weather),weather.hour,weather.label+(weather.temp==null?'':' · '+String(weather.temp).replace('-','−')+'°C'),'<span>'+wind+'</span>')+
    '</div></div>'
}

// Overall rating, how far it can still grow and, on the profile, every skill.
export function card361(c,badge,full){
  const now=overall(c),top=potential35(c)
  return '<div class="card361'+(full?' full':'')+'"><div>'+badge+(full?'<strong>'+c.role+'</strong><em>★ '+full+' / 10</em>':'')+'</div><div><p><small>Potencjał</small><b>'+top+' / 100</b></p><div class="grow361" style="--now:'+now+'%;--top:'+top+'%"></div>'+
    (full?skills.map((name,i)=>'<p class="skill361"><small>'+name+'</small><span style="--now:'+value35(c,i)+'%"></span><b>'+Math.floor(value35(c,i))+'</b></p>').join(''):'')+'</div></div>'
}

// A save on the shelf: the shirt of the club with the number of its owner.
// `shut`: a save of a newer game, which cannot be opened here.
export function save361(i,p,active,color,shut){
  const shirt='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="'+(p?color:'none')+'" stroke="'+(p?'#ffffffb0':'#6f93c4')+'" stroke-width="1.6" '+(p?'':'stroke-dasharray="3 3"')+' d="M16 5Q24 11 32 5L44 12L39 22L35 20V44H13V20L9 22L4 12Z"/>'+(p?'<text x="24" y="33" text-anchor="middle" font-size="17" fill="#fff" stroke="#061124" stroke-width="3" paint-order="stroke">'+esc(p.number)+'</text>':'<path stroke="#dbff41" stroke-width="2.4" stroke-linecap="round" d="M24 21V33M18 27H30"/>')+'</svg>'
  const club=p?.world?team(p.world.me):null
  return shirt+'<span><small>Kariera '+i+(p?' · sezon '+p.season:'')+'</small><strong>'+(p?esc(p.name):shut?'Zapis z nowszej wersji gry':'Nowa kariera')+'</strong><em>'+(p?(club?esc(club):age55(p.age))+' · OVR '+overall(p).toLocaleString('pl-PL',{minimumFractionDigits:1}):shut?'Zaktualizuj grę':'Wolne miejsce na zapis')+'</em></span>'+(active?'<b>Grasz</b>':'')
}
