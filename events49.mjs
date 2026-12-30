// v49: the engine of the events in script49.mjs. An answer can carry a risk with
// a named loss, a goal for the next match, a change of the next matches or
// something that comes back weeks later. Every roll depends on the seed of the
// match, so a loaded save always gives the same result.
import {script49} from './script49.mjs'
import {contextArt} from './episodes.mjs'
import {art36,panorama} from './panorama.mjs'
import {hash31} from './transfers31.mjs'
import {leagues,rounds90} from './lands90.mjs'
import {lift35,value35,potential35} from './growth35.mjs'
import {matchDay31} from './weather.mjs'
import {upcoming,standings,leaders,division,team,athlete,selection,starRating,nations,tools40,replan88,moves90} from './world.mjs'
import {arcPayment} from './memory21.mjs'
import {rememberChoice} from './character.mjs'
import {derby38,stake38} from './stakes38.mjs'
import {units41} from './rival41.mjs'
import {mate38} from './room38.mjs'
import {cashLabel} from './shop.mjs'
import {kin37,foreign37,text37} from './kin37.mjs'
import {season55} from './record55.mjs'
import {form55} from './count55.mjs'
export const first49=7000
const byKey=Object.fromEntries(script49.map((e,i)=>[e.key,i]))
script49.forEach((e,i)=>contextArt[first49+i]=[e.title,e.key])
export const scene49=id=>script49[id-first49]
export const state49=c=>c.ev49??={at:-9,season:0,asked:[],book:{},tags:{},flags:{},next:[],later:[],over:[],mods:[],tips:[],seen:0}
const cap=n=>Math.max(0,Math.min(100,n))
const clubs49=()=>leagues.flatMap(l=>l[3])
// The best of the eleven beside the player.
const tenOf=c=>c.world.rosters[c.world.me].filter(id=>id).map(id=>athlete(c,id)).filter(p=>!p.retired&&p.role!=='Bramkarz').sort((a,b)=>b.level-a.level)[0]?.name
// Everything a condition may ask about: the last match, the next one and the career.
export function look49(c,r){
 const w=c.world,s=state49(c),[a,b]=r.score||[0,0],nat=!!r.summary?.national
 // On neutral ground nobody is at home.
 const f=w.end?undefined:upcoming(c),next=f?.opponent==null?undefined:f.neutral88?{...f,home:false}:f
 const d=division(w),league=w.events[d],tier=leagues[d][2],round=league?.round||0,rounds=league?rounds90(league):0
 const table=league?standings(league):[],place=table.indexOf(w.me)+1
 const actions=r.actions||[],goals=actions.filter(x=>x.goal),last=c.history?.at(-1)
 const day=f&&matchDay31(c.season,f.date),stake=next&&stake38(c,next),power=id=>w.power[id]
 const late=!w.end&&rounds&&round>=rounds*.75,top=late?leaders(c,league):[],me=top.find(p=>!p.id)
 const f55=c.feats55||{},mark=!w.end&&league?season55(c):null
 const mate=top.find(p=>p.id&&p.club===w.me),granny=((c.number||0)*7+(c.origin||0)*3)%6,other=nations[granny===c.nationality?(granny+1)%6:granny]
 return {r,c,nat,next,round,season:c.season,played:c.played,age:c.age,role:c.role,
  T:c.ties[0],D:c.ties[1],K:c.ties[2],P:c.ties[3]||0,S:c.ties[4]||0,V:w.trust,E:c.energy,
  goals:r.goals||0,assists:r.assists||0,shots:r.shots||0,rating:r.rating||0,tackles:(r.tackles||0)+(r.guards53||0),won:a>b,lost:a<b,margin:a-b,away:r.away49===true,
  duelsLost:actions.filter(x=>['dribble','duel','tackle'].includes(x.kind)&&!x.ok).length,
  penGoal:goals.some(x=>x.restart==='penalty'),lateGoal:goals.some(x=>x.minute>=85),yellow:!!r.yellows&&!r.red,red:!!r.red,
  cup:nat&&/^Mistrzostwa/.test(last?.competition||''),trophy:nat&&w.events.some(e=>e.name===last?.competition&&e.winner===w.nation),back:!r.injury&&c.played-(s.back??-99)<=2,
  nextCup:next?.t.kind==='cup',nextHard:!!next&&!next.national&&power(next.opponent)-power(w.me)>=3,
  nextGK:!!next&&!next.national&&units41(c,next.opponent).keeper>=power(next.opponent)+3,cupNext:!!next?.national&&/^Mistrzostwa/.test(next.t.name),
  stake:!!stake,stakeKind:stake?.kind,wasDerby:!nat&&r.unitOpponent!=null&&derby38(w.me,r.unitOpponent),hasDerby:clubs49().some(id=>derby38(w.me,id)),
  oldClub:!!next&&!next.national&&!!c.moves26?.some(m=>m.from===next.opponent&&m.kind!=='Wypożyczenie'),
  star:starRating(c),place,down:tier<3&&round>0&&place>table.length-(league?.rule90?moves90(w,d).risk:3),bad:round>0&&place>table.length*.7,
  moved:!!c.moves26?.length,tenure:w.tenure,caps:w.caps,left:!w.quit49&&!!selection(c),quit:!!w.quit49,other,
  love:!!c.life?.since,life:{personal:0,road:0,estate:0,...c.shop?.life,boots:!!c.shop?.deals?.[4]},deals:Object.keys(c.shop?.deals||{}).length,agent:!!c.shop?.staff?.agent,
  cash:c.cash,loan:!!w.loan,release:!!w.terms?.release,captain:w.tenure>=20&&c.ties[0]>=80&&c.ties[1]>=80,
  run:c.goalRun||0,dry:c.voice38?.dry||0,goalsAll:c.goals,inSeason:(c.history||[]).filter(h=>h.season===c.season).length,
  early:!w.end&&round<=3,winter:!!day&&day.getUTCMonth()===11&&day.getUTCDate()>=5,afterWinter:!!f&&f.date>230&&f.date<=252&&!w.market,
  justUp:!!c.archive?.at(-1)?.honors.includes('Awans')&&c.archive.at(-1).season===c.season-1,lastYear:(w.until??0)<=c.season+1,tier,abroad:foreign37(c),flag:s.flags,
  crownMate:!!mate&&mate.g>=3&&top.filter(p=>p.g>mate.g).length<3&&!(me?.g>=mate.g),crownMe:!!me&&me.g>=3&&top[0].g-me.g<=3&&top.indexOf(me)<4&&top.length>1,
  mate,lider:top.find(p=>p.id),
  // v55: what the table and the record books say right after this match.
  scored:a,led:(r.timeline||[]).some(l=>l.score?.[0]>l.score?.[1]),leak:actions.some(x=>x.own&&!x.ok),halfway:!!league&&!w.end&&round===Math.ceil(rounds/2),
  fate:!nat&&f55.fate?.season===c.season&&f55.fate.at===c.played?f55.fate.now:'',topNew:!nat&&f55.rank?.season===c.season&&f55.rank.at===c.played,leagueNew:!!r.league55,
  markLeft:mark?mark.mark+1-mark.goals:0,mark:mark?.mark,idol:tenOf(c),
  deal:w.saga40?.news.find(n=>n.kind==='transfer'&&n.id!==w.me&&league?.ids.includes(n.id))}
}
const open49=(c,s,e)=>{
 if(e.mode==='follow')return false
 const x=s.book[e.key]
 if(!x)return true
 // v55: never twice in a season and only a few times in a career.
 if(/once/.test(e.mode)||x.season===c.season||x.n>=(e.most||4))return false
 const gap=Number(/gap(\d)/.exec(e.mode)?.[1]||0)
 return gap?c.season-x.season>=gap:c.played-x.played>=15
}
// Doors that stay open only for a short time go first.
const rare55=new Set(['jak-zaczac','wspollokator','pieniadze','piekarnia','hymn','udo-kadra','ranking','zagranica','dlug-kolegi','rocznica-debiutu','numer-gwiazdy','transfer-rywala'])
// urgent: what only makes sense right after this match. The rest can wait.
export function pick49(c,r,urgent){
 const w=c.world
 if(!w||c.age>=40&&w.end)return
 const s=state49(c)
 const due=urgent&&!w.end&&s.next.find(n=>n.due<=c.played)
 if(due){s.next.splice(s.next.indexOf(due),1);return ask49(c,r,byKey[due.key])}
 // Each kind keeps its own rhythm: about seven urgent and a dozen calm ones a season.
 const early=c.played-s.at<2||c.played-(s[urgent?'fast':'calm']??-9)<(urgent?7:4)
 if(early&&!urgent)return
 const x=look49(c,r)
 if(w.end&&!x.trophy)return
 const pool=script49.map((e,i)=>[e,i]).filter(([e])=>/^now/.test(e.mode)===urgent&&(!early||/!/.test(e.mode))&&open49(c,s,e)&&e.when(x))
 if(!pool.length)return
 // A big moment, like the first call from the national team, waits for nobody.
 // Every other time first what cannot wait, then what has never happened, then the oldest.
 const rank=([e,i])=>(/!/.test(e.mode)?-9999:0)+(rare55.has(e.key)&&!s.book[e.key]?-3000:0)+(e.hot&&!s.hot?0:1000)+(s.book[e.key]?100+s.book[e.key].season:0)+hash31(r.seed|0,i,c.played)
 const [e,i]=pool.map(p=>[p,rank(p)]).sort((a,b)=>a[1]-b[1])[0][0]
 s[urgent?'fast':'calm']=c.played
 if(!urgent)s.hot=!!e.hot
 return ask49(c,r,i,x)
}
export function ask49(c,r,i,x=look49(c,r)){
 const s=state49(c),name=id=>id==null?'':team(id)
 s.at=c.played
 s.ins={nastepny:name(x.next?.opponent),rywal:name(r.unitOpponent),strzelec:x.mate?.name||'',lider:x.lider?.name||'',kraj:x.other,
  n:script49[i].key==='okragly-gol'?c.goals+1:script49[i].key==='jubileusz'?c.played+1:x.inSeason,
  gwiazda:x.idol||'',numer:c.number??'',cel:x.fate||'',rekord:x.mark?x.mark+' '+form55(x.mark,'gola','gole','goli'):'',lata:c.season===2?'rok':(c.season-1)+' lat',gracz:x.deal?.text.split(',')[0]||'',klub:name(x.deal?.id)}
 return first49+i
}
export function fill49(c,text){
 const ins=c.ev49?.ins||{}
 return text37(c,text.replace(/\{(nastepny|rywal|strzelec|lider|kraj|n|gwiazda|numer|cel|rekord|lata|gracz|klub)\}/g,(_,k)=>ins[k]??''))
}
// ---- Effects ---------------------------------------------------------------
const labels={T:'Trener',D:'Drużyna',K:'Kibice',P:'Partnerka',S:'Sponsorzy',M:'Morale',E:'Energia',R:'Rodzina',F:'Igor',V:'Selekcjoner'}
const skills49=['Szybkość','Siła','Technika','Wizja','Wolne']
const signed=n=>(n>0?'+':'−')+String(Math.abs(n)).replace('.',',')
// Sums follow the wage, so an offer means the same at sixteen and at thirty.
export const money49=(c,n)=>Math.sign(n)*Math.max(1,Math.round(Math.abs(n)*c.salary))
const cash49=v=>(v<0?'−':'+')+Math.round(Math.abs(v)*100).toLocaleString('pl-PL')+' zł'
export function effects49(c,fx,apply=false){
 const out=[]
 for(const [k,n] of Object.entries(fx||{})){
  if(k==='$'){
   const v=n<0?-Math.min(Math.max(0,c.cash),-money49(c,n)):money49(c,n)
   if(apply)arcPayment(c,v)
   if(v)out.push(cash49(v))
   continue
  }
  if(k[0]==='A'){
   const i=Number(k[1]),v=n>0?Math.min(n,Math.max(0,Math.round((potential35(c)-value35(c,i))*100)/100)):n
   if(apply)lift35(c,i,n)
   if(v)out.push(skills49[i]+' '+signed(v))
   continue
  }
  if(k==='P'&&!c.life?.since||k==='V'&&!c.world)continue
  const mate='LZWYN'.includes(k)&&mate38(c,k)
  if('LZWYN'.includes(k)&&!mate)continue
  const j='TDKPS'.indexOf(k)
  const [target,key]=mate?[mate,'tie']:k==='V'?[c.world,'trust']:k==='R'?[kin37(c),'family']:k==='F'?[kin37(c),'friend']:j>=0?[c.ties,j]:[c,k==='M'?'morale':'energy']
  const old=target[key]??0,now=cap(old+n)
  if(apply)target[key]=now
  if(now!==old)out.push((mate?.name||labels[k])+' '+signed(now-old))
 }
 return out
}
const goals49={
 goal:['Strzel gola',r=>r.goals>0],assist:['Zalicz asystę',r=>r.assists>0],win:['Wygrajcie',r=>r.score[0]>r.score[1]],
 rate7:['Zagraj na ocenę co najmniej 7',r=>r.rating>=7],rate8:['Zagraj na ocenę co najmniej 8',r=>r.rating>=8],
 pass3:['Zalicz trzy celne podania',r=>(r.completedPasses||0)>=3],duel2:['Zalicz dwa odbiory lub wygrane pojedynki',r=>(r.wonDuels||0)+(r.tackles||0)+(r.guards53||0)>=2]
}
const matches=n=>n===1?'następny mecz':'mecze: '+n
export function mod49(m){
 const on=m.n===1?'W następnym meczu':'Najbliższe mecze: '+m.n
 const list=[]
 if(m.bench)list.push('zaczynasz na ławce')
 if(m.start)list.push('grasz od pierwszej minuty')
 if(m.skill)list.push(m.skill>0?'celniejsze zagrania':'mniej celne zagrania')
 if(m.limit)list.push(m.limit>0?'jedna akcja więcej':'jedna akcja mniej')
 if(m.hurt)list.push(m.hurt>=4?'bardzo duże ryzyko urazu':m.hurt>1?'większe ryzyko urazu':'mniejsze ryzyko urazu')
 if(m.full)list.push('komplet na trybunach')
 if(m.empty)list.push('puste trybuny')
 if(m.heat)list.push('gracie w upale')
 if(m.rain)list.push('gracie w ulewie')
 return list.length?on+' · '+list.join(', '):''
}
// The new wage: twelve per cent more and never less than one step.
const raise55=c=>Math.max(c.salary+1,Math.round(c.salary*1.12))
const acts49={
 pull:()=>'Większe kluby patrzą uważniej w najbliższym oknie',release:()=>'Swoboda transferu w umowie',stay:()=>'Umowa dłuższa o sezon, stawka bez zmian',
 raise:(_,c)=>'Pensja +'+cashLabel(raise55(c)-c.salary)+' za mecz',nation:()=>'Nowa kadra na całą karierę',quitnat:()=>'Koniec gry w kadrze',
 window:kind=>kind==='late'?'Oferta od razu na stole':'Dodatkowa oferta w najbliższym oknie'
}
export const word49=p=>p<=.2?'Małe ryzyko':p<=.4?'Ryzykowne':'Bardzo ryzykowne'
const absence=(n,ban)=>(ban?'zawieszenie':'pauza')+' · '+matches(n)
const needs49={T:'Trener',D:'Drużyna'}
export function lock49(c,a){
 if(a.need==='agent'&&!c.shop?.staff?.agent)return 'Wymaga agenta'
 const m=/^([TD])(\d+)$/.exec(a.need||'')
 if(m&&c.ties['TD'.indexOf(m[1])]<Number(m[2]))return needs49[m[1]]+' · potrzeba '+m[2]
 return a.fx.$<0&&c.cash< -money49(c,a.fx.$)?'Za mało środków':''
}
// Nobody gets stuck: when every answer is out of reach, the last one is open and costs what is left.
const locks49=(c,e)=>{const l=e.answers.map(a=>lock49(c,a));if(l.every(Boolean))l[l.length-1]='';return l}
// When every bar is already full, a good answer protects the mood instead.
export const guarded55='Ochrona morale w następnym meczu'
const guard55=(c,a)=>!a.risk&&Object.values(a.fx).some(n=>n>0)&&!effects49(c,a.fx).some(t=>t.includes('+'))
// The lines under an answer: what is sure, what is at stake, what comes later.
export function lines49(c,a){
 const act=a.act&&a.act[2]!=='won'?acts49[a.act[0]](a.act[1],c):''
 const sure=[...effects49(c,a.fx),...(guard55(c,a)?[guarded55]:[]),...(a.off?[absence(a.off)]:[]),...(act?[act]:[])]
 const out=[['',sure.join(', ')||(a.goal||a.later||a.over||a.mods?'':'Bez dodatkowych kosztów')]]
 if(a.risk){
  const lost=[...effects49(c,a.bad),...(a.badoff?[absence(a.badoff,!a.ill)]:[])].join(', ')
  out.push(['risk49 r'+(a.risk<=.2?1:a.risk<=.4?2:3),'<b>'+word49(a.risk)+'</b>Gdy się nie uda · '+(lost||'bez zysku')])
 }
 if(a.goal){
  const [kind,win,lose]=a.goal
  out.push(['goal49','<b>'+goals49[kind][0]+' w następnym meczu</b>'+effects49(c,win).join(', ')+(a.act?.[2]==='won'?' · '+acts49[a.act[0]](a.act[1],c):'')+(effects49(c,lose).length?' · inaczej '+effects49(c,lose).join(', '):'')])
 }
 for(const m of a.mods||[]){const t=mod49(m);if(t)out.push(['long49',t])}
 if(a.over){
  const [n,each,end]=a.over
  out.push(['long49','Najbliższe mecze: '+n+(Object.keys(each).length?' · po każdym '+effects49(c,each).join(', '):'')+(Object.keys(end).length?' · na koniec '+effects49(c,end).join(', '):'')])
 }
 if(a.later)out.push(['long49','Reszta wróci po kilku meczach'])
 return out.filter(([,t])=>t)
}
export function panel49(c){
 const e=scene49(c.story)
 if(!e)return ''
 const locks=locks49(c,e)
 return '<div class="box"><b>'+fill49(c,e.q)+'</b>'+e.answers.map((a,i)=>{
  const locked=locks[i]
  return '<button data-id="choice'+i+'" class="answer49" '+(locked?'disabled':'')+'>'+a.text+lines49(c,a).map(([k,t])=>'<small'+(k?' class="'+k+'"':'')+'>'+t+'</small>').join('')+(locked?'<small class="lock49">'+locked+'</small>':'')+'</button>'
 }).join('')+'</div>'
}
export function choose49(c,i){
 const e=scene49(c.story),a=e?.answers[i],s=state49(c),w=c.world
 if(!a||locks49(c,e)[i])return false
 const lucky=!a.risk||hash31((c.report?.seed||0)|0,c.story,i,c.played)>=a.risk
 const safe=guard55(c,a),got=effects49(c,lucky?a.fx:a.bad,true)
 if(safe){c.support='morale';got.push(guarded55)}
 rememberChoice(c,lucky?a.fx:{...a.bad})
 const say=lucky?a.ok||a.say:a.no
 const add=(n,ban)=>{s.off={n:(s.off?.n||0)+n,...(ban?{ban:true}:{})};got.push(absence(n,ban))}
 if(a.off&&(lucky||!a.badoff))add(a.off)
 if(!lucky&&a.badoff)add(a.badoff,!a.ill)
 if(a.goal)s.goal={key:e.key,kind:a.goal[0],win:a.goal[1],lose:a.goal[2],...(a.act?.[2]==='won'?{pull:Number(a.act[1])}:{})}
 for(const m of a.mods||[])s.mods.push({...m,key:e.key})
 if(a.over)s.over.push({key:e.key,n:a.over[0],each:a.over[1],end:a.over[2]})
 if(a.later)s.later.push({key:e.key,due:c.played+a.later[0],fx:a.later[1],text:a.later[2]})
 if(a.next&&(lucky||!a.badoff))s.next.push({key:a.next[0],due:c.played+a.next[1]})
 if(a.set)s.flags[a.set]=(s.flags[a.set]||0)+1
 if(a.act&&a.act[2]!=='won'&&lucky){
  const [kind,x]=a.act,told=acts49[kind](x,c)
  if(kind==='pull')s.pull=Math.min(14,(s.pull||0)+Number(x))
  if(kind==='release')w.terms={...w.terms,release:1}
  if(kind==='stay')w.until=(w.until??c.season+1)+1
  if(kind==='raise')c.salary=raise55(c)
  if(kind==='quitnat')w.quit49=true
  if(kind==='nation'){const n=nations.indexOf(s.ins?.kraj);if(n>=0){w.nation=tools40.nations[n];c.nationality=n;replan88(c)}}
  if(kind==='window')s.tips.push({kind:x,season:c.season,...(x==='derby'?{id:clubs49().filter(id=>derby38(w.me,id)).sort((a,b)=>w.power[b]-w.power[a])[0]}:{})})
  got.push(told)
 }
 s.seen++
 s.tags[e.tag]=(s.tags[e.tag]||0)+1
 s.book[e.key]={season:c.season,played:c.played,index:i,n:(s.book[e.key]?.n||0)+1}
 if(a.risk){if(lucky)s.lucky=(s.lucky||0)+1;else s.unlucky=(s.unlucky||0)+1}
 if(say)s.said=say
 if(a.goal)got.push(goals49[a.goal[0]][0]+' w następnym meczu')
 for(const m of a.mods||[])got.push(mod49(m))
 c.log.unshift(a.text+' · '+(got.filter(Boolean).join(', ')||'Bez dodatkowych kosztów'))
 return true
}
// ---- Matches ---------------------------------------------------------------
export function mods49(c){
 const out={skill:0,limit:0,hurt:1}
 for(const m of c.ev49?.mods||[]){
  out.skill+=m.skill||0;out.limit+=m.limit||0
  if(m.hurt)out.hurt*=m.hurt
  for(const k of ['bench','start','rain','heat','full','empty'])if(m[k])out[k]=true
 }
 return out
}
// After the match: the promise, what has been going on and what comes back.
export function round49(c,r,game){
 const s=state49(c),news=[]
 r.away49=!game.home&&!game.neutral88
 const returns=(c.well22?.returns||0)+(c.well22?.pending&&!r.injury?1:0)
 if(returns>(s.returns??returns))s.back=c.played
 s.returns=returns
 if(s.goal){
  const g=s.goal,ok=!!goals49[g.kind][1](r)
  delete s.goal
  const got=effects49(c,ok?g.win:g.lose,true)
  if(ok){s.kept=(s.kept||0)+1;if(g.pull)s.pull=Math.min(14,(s.pull||0)+g.pull)}
  r.goal49={key:g.key,ok,text:goals49[g.kind][0],gain:got.join(', ')}
  c.log.push(script49[byKey[g.key]].title+' · '+(ok?'udało się':'nie tym razem')+(got.length?' · '+got.join(', '):''))
 }
 for(const o of s.over){
  effects49(c,o.each,true);o.n--
  if(!o.n&&Object.keys(o.end||{}).length)news.push({key:o.key,text:'Plan wykonany',gain:effects49(c,o.end,true).join(', ')})
 }
 s.over=s.over.filter(o=>o.n>0)
 for(const l of s.later)if(l.due<=c.played)news.push({key:l.key,text:l.text,gain:effects49(c,l.fx,true).join(', ')})
 s.later=s.later.filter(l=>l.due>c.played)
 for(const m of s.mods)m.n--
 s.mods=s.mods.filter(m=>m.n>0)
 for(const n of news)c.log.push(n.text+(n.gain?' · '+n.gain:''))
 if(news.length)r.news49=news
}
export function goalPanel49(c){
 const s=c.ev49
 if(!s)return ''
 const g=s.goal,going=[...s.mods.map(m=>[m.title||script49[byKey[m.key]].title,mod49(m)]),...s.over.map(o=>[script49[byKey[o.key]].title,'Najbliższe mecze: '+o.n+' · '+[...effects49(c,o.each)].join(', ')])].filter(([,t])=>t)
 return (g?'<div class="brief43 '+art36(g.key)+'"><small>Twoja obietnica</small><strong>'+goals49[g.kind][0]+'</strong><span>'+script49[byKey[g.key]].title+'</span><b>'+effects49(c,g.win).join(', ')+'</b></div>':'')+
  (going.length?'<div class="going49">'+going.slice(0,3).map(([title,t])=>'<p><strong>'+title+'</strong><span>'+t+'</span></p>').join('')+'</div>':'')
}
export function report49(r){
 const g=r.goal49
 return (g?panorama(g.key,g.text,g.ok?'Obietnica spełniona':'Obietnica niespełniona','cast24','<span>'+(g.gain||'Bez zmian')+'</span>'):'')+
  (r.news49||[]).map(n=>panorama(n.key,n.text,script49[byKey[n.key]].title,'cast24','<span>'+n.gain+'</span>')).join('')
}
