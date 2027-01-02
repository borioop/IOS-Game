import {tens48} from './career48.mjs'
import {sight48} from './look48.mjs'
import {units41,gloves41,sharp41} from './rival41.mjs'
import {check22} from './promises22.mjs'
import {mentorReferral} from './memory21.mjs'
import {rememberGame,chemistry,activeStyle30,earnStyle30} from './character.mjs'
import {goodbye63} from './last63.mjs'
import {privateRound} from './life.mjs'
import {roundVoice38} from './voice38.mjs'
import {scene65,stake38} from './stakes38.mjs'
import {roundJoy39} from './joy39.mjs'
import {roundStage39} from './stage39.mjs'
import {roundCoach40} from './world40.mjs'
import {brief43,roundDare43,closeDare43} from './dare43.mjs'
import {roundRoom38} from './room38.mjs'
import {mods49,round49} from './events49.mjs'
import {feats49} from './medals49.mjs'
import {round55,missed55,refuse55} from './record55.mjs'
import {round52,missed52} from './gala52.mjs'
import {rest37,round37} from './kin37.mjs'
import {register,scope,unavailableFor} from './health.mjs'
import {guests83,short83} from './nations83.mjs'
import {simulateAbsence,camp83,firstLeg83,nations,stage88} from './world.mjs'
import {board90,leagues,lands,step90} from './lands90.mjs'
import {matchDay31,placeOf31,climate} from './weather.mjs'
import {recordRound,seasonEnd} from './league.mjs'
import {storyRound,collect} from './stories.mjs'
import {cashLabel,shopRound,shopSetup,wet50,homeRest54} from './shop.mjs'
import {ground50} from './side50.mjs'
import {far50,longest50,farGoal50,farPass50} from './records27.mjs'
import {talk50,ease50} from './bond50.mjs'
import {tools40,starRating,account,info,team,teamData,upcoming,advance,complete,startWorld,division,leaders} from './world.mjs'
import {hash31} from './transfers31.mjs'
import {spirit63,second62,train35,full35,experience35,fade35} from './growth35.mjs'
import {premiums} from './contracts.mjs'
import {why47,wave47,run47,roundRun47,count47,bonus47,level47} from './form47.mjs'
import {art36} from './panorama.mjs'
import {held96,turn96} from './peak96.mjs'
import {gain95} from './legacy95.mjs'
import {level54,good65,start54,left54,patience54,extra54,minutes54,bars54,enter54,leave54,names54,armband54,caps54} from './risk54.mjs'
export const skills=['Szybkość','Siła','Technika','Wizja','Wolne']
export const clubs=['Port Gdynia','Sokół Brzeg','Fala Hel','Iskra Piła','Bór Puck','Świt Toruń']
export const costs={train:18,social:12,rest:22}
export function rookie(name,role,number){
  return {version:1,name,role,number,age:16,stage:'trial',club:null,energy:100,cash:0,
    ability:[17,15,19,18,14],ties:[54,50,35,0,0],week:0,season:1,goals:0,assists:0,
    table:clubs.map(()=>({pts:0,gf:0,ga:0})),morale:55,form:0,log:[],played:0}
}
export function offers(c){
  return [1,2,0].slice(0,1+Number(c.trial>=1)+Number(c.trial>=3))
}
export function sign(c,id){
  if(c.stage!=='offer'||!offers(c).includes(id))return
  Object.assign(c,{club:id,stage:'hub',salary:id===0?2:1,bonus:id===1?0:1,energy:100})
  if(id===1)c.ties[0]=38
  if(c.nationality!=null)startWorld(c,c.nationality)
  c.arrival=Math.floor(Math.random()*arrivals.length)
  c.event=true
  collect(c)
  c.log=['Pierwszy kontrakt · '+(c.world?team(c.world.me):clubs[id])]
}
export function fixtures(week){
  const ring=[0,1,2,3,4,5]
  for(let i=0;i<week%5;i++)ring.splice(1,0,ring.pop())
  return [0,1,2].map(i=>[ring[i],ring[5-i]])
}
export function rival(c){
  if(c.world)return upcoming(c)?.opponent??0
  return fixtures(c.week).find(p=>p.includes(c.club)).find(i=>i!==c.club)
}
export function ranking(c){
  return clubs.map((name,i)=>({name,i,...c.table[i]})).sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf)
}
// Injured, banned or resting: nobody can change that. Left out: the coach can.
export const sick54=c=>unavailableFor(c,upcoming(c))
// v92: a ban or a rest stops nobody from training, only an injury does.
export const hurt92=c=>!!c.health?.injury&&sick54(c).startsWith(c.health.injury)
export function absent(c){
  const f=upcoming(c),reason=unavailableFor(c,f)
  return reason||(f&&!f.national&&c.seed==null?camp83(c,f)||(mods49(c).start?'':left54(c)):'')
}
export function rehabCost(c){return c.shop?.staff?.physio?0:Math.max(1,Math.ceil(c.salary*.5))}
export function rehab22(c){
  const h=c.health,f=upcoming(c),cost=rehabCost(c)
  if(!f||c.stage!=='hub'||c.event||c.seed!=null||!h?.injury||h.rehab22||h.until==null||h.until<=f.date+10||c.cash<cost)return false
  h.until-=10
  h.rehab22=true
  c.cash=Math.round((c.cash-cost)*100)/100
  account(c).expenses+=cost
  c.rehabs22=(c.rehabs22||0)+1
  return true
}
export function skip(c){
  const f=upcoming(c),reason=absent(c),dropped=!!reason&&!sick54(c)&&!camp83(c,f)
  if(!reason||c.stage!=='hub'||c.event||c.seed!=null)return false
  const key=scope(f)
  if(!dropped&&c.health?.bans?.[key])c.health.bans[key]--
  if(!dropped&&c.ev49?.off&&!(--c.ev49.off.n>0))delete c.ev49.off
  c.log=[]
  const before=c.cash,worked=[c.trainingKey,c.extra62].includes(trainingKey(c))
  missed52(c,!!c.health?.injury&&!/^(Zawieszenie|Odpoczynek)/.test(reason))
  const score=simulateAbsence(c)
  closeDare43(c)
  account(c).awards+=c.cash-before
  c.energy=Math.min(100,c.energy+recovery(c))
  c.world.last=f.t.name+' · bez występu'
  c.missed=(c.missed||0)+1
  missed55(c)
  if(dropped){
    const more=patience54(worked)
    c.ties[0]=Math.min(100,c.ties[0]+more)
    c.log.push((worked?'Trener widział twój trening':'Trener widzi, że się nie poddajesz')+' · zaufanie +'+more)
    c.left54=(c.left54||0)+1
  }
  privateRound(c)
  delete c.reportStep
  c.report={skipped:true,...(dropped?{left54:true}:{}),score,reason,teams:team(f.me)+' – '+team(f.opponent),ground50:ground50(f),away50:!f.home}
  c.log.unshift('Regeneracja · energia '+c.energy+'%')
  c.stage='report'
  return true
}
export function trainingKey(c){
 return c.season+'-'+c.week
}
export function reserveTraining(c,n){
 if(c.stage!=='hub'||c.event||c.seed!=null||hurt92(c)||c.energy<costs.train||full35(c,n)||c.trainingKey===trainingKey(c))return false
 c.trainingKey=trainingKey(c)
 c.energy-=costs.train
 c.sessionResult={n,score:0,points:0,interrupted:true}
 delete c.drill63
 return true
}
// v63: a session that was broken off waits with the attempts already made. The one
// that was under way starts again, like a moment of a match. The tests of a new
// player are kept in the same way, so closing the game does not draw them again.
export function startDrill63(c,n,seed){return c.drill63={n,seed,tries:0,passed:0}}
export function tryDrill63(c,r){
 const d=c.drill63
 if(d?.seed!==r.seed||r.tries!==d.tries+1||r.tries>3||r.passed-d.passed>1||r.passed<d.passed)return false
 d.tries=r.tries;d.passed=r.passed
 return true
}
export function leftDrill63(c){
 if(c.stage==='trial')return c.drill63?.n===c.tests?.length?c.drill63:null
 if(c.stage!=='hub'||!c.sessionResult?.interrupted||c.trainingKey!==trainingKey(c))return null
 return c.drill63||null
}
export function activity(c,n,gain=2,reserved=false){
  if(!skills[n])return
  if(hurt92(c))return
  if(c.stage!=='hub'||c.seed!=null)return
  if(!reserved&&!reserveTraining(c,n))return
  if(!c.sessionResult?.interrupted||c.sessionResult.n!==n||c.trainingKey!==trainingKey(c)||full35(c,n))return
  // A session without one good rep does not stop the clock.
  c.lastTraining??={}
  if(gain>0)c.lastTraining[n]=c.played
  held96(c)
  c.sessionResult={n,score:gain,...train35(c,n,gain,c.extra62===trainingKey(c)?second62:1),exercise:c.sessionResult.exercise??n}
  c.log.unshift(skills[n]+' +'+String(c.sessionResult.points).replace('.',',')+' · trening')
  collect(c)
}
export function recovery(c){
  // v63: a happy player sleeps better: up to two points either way.
  return Math.round(2*spirit63(c))+(c.life?.home&&!c.kin37?.apart?3:0)+rest37(c)+(c.shop?.staff?.coach?1+(c.shop.rank48?.coach||0):0)+Math.max(10,costs.rest-Math.max(0,c.age-30))
}
// A substitute has to earn more trust than a regular to start the next match.
export function trustNeeded31(c){return c.world?.role31?.need??45}
export function bench(c){
  const m=mods49(c),national=upcoming(c)?.national
  if(!c.world)return c.energy<12||!m.start&&c.ties[0]<42
  return c.energy<12||!!m.bench||!m.start&&!start54(c,bars54(c,national)[0],national?45:trustNeeded31(c))
}
// Substitutions come at a different minute in every match.
export function entry31(c){
  const [from,to]=c.world?.role31?.entry||(c.ties[0]<25?[72,83]:c.ties[0]<30?[55,72]:[46,62])
  return from+Math.floor(hash31(c.previewSeed??c.seed??c.played,31)*(to-from+1))
}
export function duties(c,national=upcoming(c)?.national){
  const w=c.world
  const captain=national?w.caps>=20&&w.trust>=75:(w?.tenure??c.played)>=20&&c.ties[0]>=80&&c.ties[1]>=80
  const peers=c.league?.season===c.season?c.league.players.filter(p=>p.club===c.club&&!p.hero):[]
  // v92: a free kick asks for its own skill, a penalty for the one its drill trains.
  // The coach's own man gets the ball a little earlier than the numbers say.
  const ease=!national&&w&&c.ties[0]>=85?ease50:0
  const best=w?w.power[national?w.nation:w.me]-ease:Math.max(0,...peers.map(p=>p.level),...(peers.length?[]:[76-2*(c.club??0)]))
  return {captain,best,free:captain||c.ability[4]>=best,penalty:captain||c.ability[2]>=best}
}
// Finals are played on neutral ground, everything else at the host's home.
const finals31=['Anglia','Hiszpania','Włochy','Arabia Saudyjska','Niemcy','USA','Francja','Argentyna']
export function place31(c,game){
  const neutral=ground50(game)==='neutral'
  const at=neutral&&game.t.real83?game.t.host83??game.t.ground83:null
  const country=game.neutral88?stage88(c,game).country:at!=null?teamData[at][3]:neutral?finals31[(Math.floor(c.season/2)-1+finals31.length)%finals31.length]:teamData[game.home?game.me:game.opponent][3]
  const zone=guests83.find(g=>g.name===country)?.climate
  return {...placeOf31(country,matchDay31(c.season,game.date)),...(zone?{zone}:{})}
}
// A knockout tie that has to be decided today, with the first leg if there was one.
export function tie47(c,game){
  const {t,me,opponent}=game
  if(t.kind==='league'||t.round<t.phase||t.friendly83||firstLeg83(t))return
  const before=t.first?.find(([i,j])=>i===opponent&&j===me||i===me&&j===opponent)
  // v84: both Americas go straight to penalties before the final, matches for the third place as well.
  const short=t.losers84?!/świata/.test(t.name):!!t.short84&&t.pairs?.length>1
  // Stage 3: a level tie that goes to the better side of the season has no extra time and no penalties.
  const edge=t.bar90?.edge?.[step90(t).step]?game.home?1:-1:0
  // v96: the goals away of the cup of the north: home96 says who is at home today.
  const away=t.away96&&before?{away96:1,home96:!!game.home}:{}
  return {first:before?before[0]===me?[before[2],before[3]]:[before[3],before[2]]:[0,0],legs:!!before,...(short?{short:true}:{}),...(edge?{edge96:edge}:{}),...away}
}
// The ground and its weather, with what an agreement off the pitch has changed.
export function placeOn50(c,game){
  const m=mods49(c)
  return {...place31(c,game),...(m.rain?{rain49:true}:m.heat?{heat49:true}:{})}
}
// Is the grass wet in any part of the match?
export const wetDay50=(c,place)=>[1,40,80].some(min=>wet50(climate(c.seed??c.previewSeed,min,place).sky))
// v90: two clubs of one town on the scoreboard. In the new countries the first word that is
// not the same gives the letters: CRA and RIV, not GLA twice. The second team of a club: HAV, HA2.
export function codes90(a,b){
  const cut=s=>s.slice(0,3).toUpperCase(),x=a.split(' '),y=b.split(' '),i=x.findIndex((s,j)=>y[j]&&cut(s)!==cut(y[j]))
  if(i>=0)return [cut(x[i]),cut(y[i])]
  return [x,y].map(s=>{const code=cut(s[1]);return s.at(-1)==='II'?code.slice(0,2)+'2':code})
}
// The visitors change their shirts when the colours are too close. v90: with the same second
// colour the main ones must differ a little more. v91: the same pattern in the same two colours
// the other way round is one shirt to the eye, so the visitors play in hoops, or in stripes.
export function kit90(home,away,me,opponent){
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)),apart=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]))
  const near=apart(away.color,home.color),swap=near<(away.accent===home.accent?100:96)&&apart(away.accent,home.color)>near
  const [main,trim]=swap?[away.accent,away.color]:[away.color,away.accent],twins=me%4===opponent%4&&apart(main,home.accent)<96&&apart(trim,home.color)<96
  return {home:home.color,homeTrim:home.accent,away:main,awayTrim:trim,styles:[me%4,twins?me%4===1?0:1:opponent%4]}
}
const gloveman90=(c,id)=>team(id)+'/'+Math.floor((c.season+id%6)/6)
export function setup(c){
  const trial=c.stage==='trial'
  const [v,p,t,w,f]=c.ability.map(x=>.38+x*.006)
  const codes=['POR','SOK','FAL','ISK','BÓR','ŚWI']
  const game=upcoming(c),place=game&&placeOn50(c,game)
  const config=shopSetup(c,{away50:!!game&&(!game.home||!!game.neutral88)&&!trial,wet50:!!place&&wetDay50(c,place),academy:['AKADEMIA','ACADEMY','ACADEMIA','ACCADEMIA','AKADEMIE','ACADÉMIE','ACADEMIE','ACADEMY'][trial||!c.world?c.origin||0:leagues[division(c.world)][1]]||board90(leagues[division(c.world)][1]),skin:c.skin,hair:c.hair,...sight48(c),round:c.week,season:c.season,rights:duties(c),teams:trial?['TEST','RYW']:[codes[c.club],codes[rival(c)]],
    brief43:!trial&&c.world?brief43(c):undefined,venue:trial?'training':c.season>=3&&c.archive?.some(a=>a.place===1&&!a.half95)?'stadium':c.season>1||c.week%3===2?'town':'village',
    entry:!trial&&bench(c)?c.world?entry31(c):46:0,leftFoot:c.foot==='Lewa',workRate:c.rate||'medium',opponent:{defense:85},seed:c.seed,number:c.number,trial,limit:trial?4:bench(c)?2+Math.floor(c.ties[1]/20):Math.min(12,7+Math.floor(c.ties[1]/20)),
    fatigue:1-Math.min(100,c.energy+recovery(c))/100,skill:c.world?.59+c.form*.006+c.morale*.001:.54+c.form*.012+c.morale*.002,
    // In training you shoot at the keeper of your own club, in a trial at one of the academy.
    training90:c.world?gloveman90(c,c.world.me):'Próba '+c.name+c.number,
    keeper: .10+(trial?.62:.62+.045*(5-rival(c))),
    attrs:{speed:v,acceleration:v,strength:p,technique:t,vision:w,finishing:(t+p)/2+(c.role==='Napastnik'?.06:0),
      passing:(w+t)/2+(c.role==='Pomocnik'?.06:0),dribbling:(v+t)/2,composure:t,stamina:v,heading:p,weakFoot:t,positioning:w+(c.role==='Obrońca'?.06:0)},free:f})
  if(game){
    const {me,opponent,t,national}=game,level=c.world.power[opponent]
    const home=info(c.world,me),away=info(c.world,opponent)
    config.atHome=!!game.home
    config.neutral50=ground50(game)==='neutral'
    config.place=place
    config.arena88=config.neutral50?stage88(c,game):null
    config.capacity=config.arena88?.capacity||(game.home?home:away).capacity
    // One tie left in the bracket: this match decides the trophy.
    config.final32=!!game.neutral88||!!game.hosted90||t.kind==='national'&&t.round>=t.phase&&t.pairs?.length===1&&!t.losers84
    const draw=((c.previewSeed??c.seed??0)%997)/997
    // v54: the player's own coach, room and supporters, or those of the country.
    const [trust54,crew,love54]=bars54(c,national)
    config.attendance=Math.round((config.capacity||0)*Math.min(1,(.31+(home.level+away.level)*.003+draw*.18+(national?.13:0))*(game.home&&!config.neutral50?1+(love54-50)*.0016:1)))
    // With something at stake the ground is full and the hosts bring their colours.
    const stake=stake38(c,game)
    if(stake){
      const host=game.home||config.neutral50?home:away
      config.stake39={title:stake.title,text:stake.text}
      config.tifo39=[host.color,host.accent]
      // The capital is far away for a small club: a play-off final fills up with the size of the two.
      const full=game.neutral88&&t.kind==='playoff'?Math.min(.96,.42+(home.capacity+away.capacity)/145000):.95
      config.attendance=Math.round((config.capacity||0)*(full+draw*.04))
    }
    config.crowd65=scene65({stake,love:love54,national,neutral:config.neutral50,final:config.final32})
    config.healthEnabled=true
    config.physio=!!c.shop?.staff.physio
    config.kit=kit90(home,away,me,opponent)
    config.clubs28=[me,opponent].map(id=>({name:team(id),colors:[info(c.world,id).color,info(c.world,id).accent]}))
    config.teams=[me,opponent].map(id=>team(id).slice(0,3).toUpperCase())
    if(national){config.teams=[me,opponent].map(id=>short83[nations.indexOf(team(id))]);config.letters83=true}
    if(config.teams[0]===config.teams[1])config.teams=lands.indexOf(teamData[me][3])>5&&!national?codes90(team(me),team(opponent)):[config.teams[0],team(opponent).slice(-3).toUpperCase()]
    // v90: every club has its own keeper and changes him every few seasons.
    config.gloves90=[me,opponent].map(id=>gloveman90(c,id))
    config.venue=national?'stadium':['village','town','stadium'][3-leagues[division(c.world)][2]]
    const host=game.home?me:opponent
    const hostDivision=c.world.divisions.findIndex(ids=>ids.includes(host))
    if(hostDivision>=0)config.venue=['village','town','stadium'][3-leagues[hostDivision][2]]
    if(game.neutral88||game.hosted90)config.venue='stadium'
    config.theme=national?'nations':t.kind==='cup'?'cup':t.kind==='world'?'world':null
    const ovr=c.ability.reduce((x,y)=>x+y,0)/c.ability.length
    const edge=Math.max(-1,Math.min(1,(home.level-level)/28))
    // From ★8 every opponent prepares for the player, whatever the league table says.
    const marked=Math.max(0,Math.min(3,(c.highStar||0)-7))*.1
    const challenge=Math.max(marked,Math.min(1,(level-ovr+12)/45))
    config.marked35=marked>0
    config.rights.edge=edge
    config.challenge=challenge
    config.vision=c.ability[3]/100
    const {support}=chemistry(c,national)
    config.team={attack:Math.max(1,Math.min(99,home.level+support*8)),support}
    // v47: the more a player runs, the more often he is where the ball is.
    const rate={low:-2,high:2}[config.workRate]||0
    // v63: every ground says goodbye in the announced last season.
    config.bye63=goodbye63(c,game)||undefined
    config.limit=Math.max(3,Math.min(rate>0?12:10,minutes54(1.6+crew*.03+ovr*.049+edge*2+(c.age>=19?.6:0)+(config.entry?rate/2:rate+extra54(trust54)),config.entry)))
    // v96: the whole dressing room behind the player: one action more, above every other limit.
    if(!national&&held96(c).room)config.limit++
    config.rights.role47=c.role
    config.styles47=bonus47(c)
    config.tie47=tie47(c,game)
    config.skill=Math.max(.31,config.skill-challenge*.21)
    config.curl47=c.shop?.wear===6
    // v41: the real keeper and back four of the other side.
    const units=units41(c,opponent)
    config.keeper=gloves41(units.keeper,challenge)
    config.sharp41=sharp41(units.defence,challenge)
    config.units41=units
    // v53: our own keeper behind the player, and how well his partners play.
    const mine=units41(c,me)
    config.own53={keeper:mine.keeper,quality:Math.max(1,Math.min(99,home.level+support*8))}
    config.rights.units53=units
    config.calm53={morale:c.morale,form:c.form,focus:[1,3].includes(c.shop?.drink),skilled:level47(c.style47?.set||0)}
    const rivalStar=leaders(c,t).find(p=>p.club===opponent&&p.g>0)
    if(rivalStar)config.rivalStar={name:rivalStar.name,goals:rivalStar.g}
    config.opponent.defense=Math.min(100,units.defence+15)
    // v53: the home crowd carries, and form is felt in the feet, not only in the head.
    if(game.home&&!config.neutral50)config.skill+=.012+(love54-50)*.0002
    for(const k of ['finishing','passing','dribbling','technique','composure','heading'])config.attrs[k]=Math.min(1,config.attrs[k]*(1+.006*c.form))
    // v49: what the player agreed to off the pitch.
    const m=mods49(c)
    config.skill=Math.max(.31,config.skill+m.skill)
    config.limit=Math.max(2,config.limit+m.limit)
    if(m.hurt!==1)config.hurt49=m.hurt
    if(c.shop?.pads63)config.hurt49=(config.hurt49??1)*.8
    const safe95=gain95(c.shop?.life,'safe')
    if(safe95)config.hurt49=(config.hurt49??1)*(1+safe95/100)
    if(m.full)config.attendance=config.capacity||config.attendance
    if(m.empty){config.empty49=true;config.attendance=0;delete config.tifo39}
  }
  return config
}
export function settle(c,r){
  if(c.seed==null||r.seed!==c.seed)return false
  delete c.seed
  c.report=r
  delete c.reportStep
  if(c.stage==='trial'){
    c.trial=Math.floor((c.tests||[]).reduce((a,b)=>a+b,0)/(c.tests?.length||5))+r.goals*2+r.assists*2+r.success
    c.stage='offer'
    return true
  }
  // v96: the premiums of the relations as they stood at the kick-off.
  const had96={...(c.b96||{})}
  const land54=c.world&&upcoming(c)?.national?enter54(c):null
  if(land54)r.bars54=true
  const before={cash:c.cash,ties:c.ties.slice(),energy:c.energy,morale:c.morale,form:c.form,trust:c.world?.trust}
  const [a,b]=r.score
  const game=upcoming(c)
  const style=activeStyle30(c),stake=game&&stake38(c,game),brief=game&&c.brief43?.at===c.played?c.brief43:undefined
  delete c.brief43
  const base54=game?.national?caps54(c.salary):c.salary,captainBonus=game&&duties(c).captain?armband54(c.salary):0
  const extra=game&&!game.national?premiums(c,r):0
  c.rewardBase=base54+r.goals*c.bonus+(game&&!game.national?((c.world.terms?.assist||0)*r.assists+(a>b?c.world.terms?.win||0:0)):0)
  const terms=game&&!game.national?c.world.terms||{}:{}
  const loyalty=terms.loyalty26&&c.world.tenure===11?terms.loyalty26:0
  const run=run47(c),note=why47(c,r)
  const benefits=[
    ['Lojalność · 12. występ',loyalty],
    [game?.national?'Występ w kadrze':'Pensja za występ',base54],
    ['Gole · '+r.goals+' × '+cashLabel(c.bonus),r.goals*c.bonus],
    ['Asysty · '+r.assists+' × '+cashLabel(terms.assist||0),r.assists*(terms.assist||0)],
    ['Wygrana',a>b?terms.win||0:0],
    ['Czyste konto',!b&&c.role==='Obrońca'?terms.clean||0:0],
    ['Seria trzech zwycięstw',a>b&&game&&c.world.streak%3===2?terms.streak||0:0],
    ['Opaska kapitana',captainBonus]]
  if(game&&!game.national)c.world.streak=a>b?(c.world.streak||0)+1:0
  const pay=base54+r.goals*c.bonus+captainBonus+extra+loyalty
  if(c.world)delete c.world.talk
  c.cash=Math.round((c.cash+pay)*100)/100
  c.goals+=r.goals
  c.assists+=r.assists
  c.history??=[]
  const old=far50(c),goal50=longest50(r.actions,farGoal50),pass50=longest50(r.actions,farPass50)
  r.far50={goal:goal50?.distance,pass:pass50?.distance,topGoal:goal50?.distance>(old.goal?.distance||0),topPass:pass50?.distance>(old.pass?.distance||0)}
  c.history.push({...(game?{team:team(game.me),against:team(game.opponent),competition:game.t.name,kind:game.t.kind,ground50:ground50(game),away50:!game.home}:{}),season:c.season,week:c.week+1,club:c.club,opponent:rival(c),seed:r.seed,
    score:r.score,rating:r.rating,goals:r.goals,assists:r.assists,minutes:r.minutes,
    best:goal50,...(pass50?{pass50:{distance:pass50.distance,minute:pass50.minute}}:{})})
  if(game)rememberGame(c,r,game.national,captainBonus)
  c.played++
  c.highStar=starRating(c)
  const fans=c.ties[2]
  const change=r.goals*2+r.assists*2+r.success-2
  c.form=game?wave47(c):Math.max(-10,Math.min(10,c.form+Math.sign(change)))
  c.morale=Math.max(0,Math.min(100,c.morale+(a>b?5:a<b?-3:0)))
  note(a>b?'Wygrana':'Porażka')
  const links=Math.min(4,Math.floor((r.completedPasses||0)/2))+(r.completedPasses>=3&&r.completedPasses===r.passes?1:0)
  // The first match for a new club is the first impression: it counts double.
  const debut=game&&!game.national&&!c.world.tenure,twice=debut?2:1
  const parts=(...list)=>list.filter(([,n])=>n).map(([t,n])=>t+' '+(n>0?'+':'−')+Math.abs(n)).join(' · ')+(debut?' · pierwszy mecz w klubie × 2':'')
  const base=[[change,parts(['Gole',r.goals*2],['Asysty',r.assists*2],['Udane akcje',r.success],['Oczekiwania',-2])],
    [r.success+links,parts(['Udane akcje',r.success],['Celne podania',links])],
    [r.goals*3+r.assists+Math.floor(links/2),parts(['Gole',r.goals*3],['Asysty',r.assists],['Celne podania',Math.floor(links/2)])]]
  base.forEach(([n,text],i)=>{c.ties[i]=Math.max(0,Math.min(100,c.ties[i]+n*twice));note(text)})
  if(debut&&(change||r.success))c.log.push('Pierwszy mecz w klubie · zmiany relacji liczą się podwójnie')
  if(!game)for(const [i,j] of fixtures(c.week)){
    const [x,y]=i===c.club?[a,b]:j===c.club?[b,a]:[(i+c.week*3+j)%4,(j+c.season+i*2)%4]
    for(const [id,g,h] of [[i,x,y],[j,y,x]]){
      const team=c.table[id]
      team.pts+=g>h?3:g===h?1:0
      team.gf+=g
      team.ga+=h
    }
  }
  const promoted31=c.world?.role31&&!game?.national&&c.ties[0]>=c.world.role31.need
  if(promoted31)delete c.world.role31
  c.energy=Math.max(0,Math.min(100,c.energy+recovery(c))-(r.energyUsed||0)+(r.drinkUsed?20:0))
  c.energy=Math.min(100,c.energy)
  const rest96=had96.home?Math.min(3,100-c.energy):0
  c.energy+=rest96
  note('Mecz i odpoczynek')
  const early=c.log.filter(x=>x.startsWith('Pierwszy mecz'))
  c.log=['Wypłata +'+cashLabel(pay)+(extra?' · w tym premie dodatkowe '+cashLabel(extra):' · pensja i gole'),'Trener '+(change>=0?'+':'')+change+' · skuteczność akcji','Drużyna +'+(c.ties[1]-before.ties[1])+' · udane zagrania']
  if(debut)c.log.push(...early)
  if(rest96)c.log.push('Dom za plecami · energia +'+rest96)
  if(promoted31)c.log.push('Trener stawia na ciebie · wchodzisz do podstawowego składu')
  if(!r.injury){
    fade35(c).forEach((loss,i)=>{if(loss)c.log.push(skills[i]+' −'+loss+' · przerwa w treningu')})
    for(const i of experience35(c,r))c.log.push(skills[i]+' '+c.ability[i]+' · doświadczenie z meczów')
  }
  if(game){
    if(captainBonus)c.log.push('Opaska · w wypłacie +'+cashLabel(captainBonus))
    delete c.pressRival
    const leader=leaders(c,game.t)[0]
    if(leader?.g&&leader.club===game.opponent){
      c.pressRival=leader.name
      const gain=a>b?5:-2
      c.ties[2]=Math.max(0,Math.min(100,c.ties[2]+gain))
      c.log.push('Pojedynek z liderem strzelców · kibice '+(gain>0?'+':'−')+Math.abs(gain))
      note('Pojedynek z liderem strzelców')
    }
    if(!game.national&&a<b){
      const shield=[100,250,500].filter(n=>c.world.tenure>=n).length
      c.ties[2]=Math.max(0,c.ties[2]-3+shield)
      if(shield)c.ties[2]=Math.max(c.ties[2],fans-3+shield)
      note('Porażka')
    }
    if(had96.fans&&!game.national&&game.home&&!game.neutral88&&c.morale<100){
      const n=Math.min(3,100-c.morale)
      c.morale+=n
      c.log.push('Nazwisko na trybunach · morale +'+n)
      note('Nazwisko na trybunach')
    }
    duty47(c,r,note)
    count47(c,r)
    roundRun47(c,r,run,note)
    const stats=c.stats22??={}
    if(game.national)stats.international=(stats.international||0)+r.goals
    if(a>b){
      if(game.t.kind==='cup')stats.cups=(stats.cups||0)+1
      if(game.t.kind==='world')stats.europe=(stats.europe||0)+1
      if(terms.win)stats.wins=(stats.wins||0)+1
    }
    privateRound(c);note('Życie prywatne')
    round37(c,r,before);note('Bliscy')
    roundRoom38(c,r);note('Szatnia')
    roundVoice38(c,r);note('Wizerunek w mediach')
    roundJoy39(c,r,game);note('Cieszynka')
    roundStage39(c,r,stake,before);note(stake?.title||'Stawka meczu')
    roundDare43(c,r,game,brief,before);note('Zadanie trenera')
    if(!game.national)roundCoach40(c,r,tools40,before)
    note('Charakter trenera')
    round49(c,r,game);note('Sprawy poza boiskiem')
    const chased=game.t.kind==='league'?leaders(c,game.t).find(p=>p.id):null
    const stars=c.world.stars,sky=climate(r.seed,45,place31(c,game))
    register(c,game,r)
    if(c.support==='energy')c.energy=Math.min(100,c.energy+5)
    if(c.support==='fans')c.ties[2]=Math.max(before.ties[2],c.ties[2])
    if(c.support==='morale')c.morale=Math.max(before.morale,c.morale)
    note('Rozmowa przed meczem')
    const shield=c.support
    delete c.support
    const preSponsor=c.cash
    earnStyle30(c,r,style,game.national);if(style&&!r.style30)r.miss96={name:style.name,full:!!style.hit(r,c,game.national)};note('Styl · '+(style?.name||''))
    shopRound(c,r,pay);note('Zakupy i sponsorzy')
    const well=c.well22??={}
    if(r.injury)well.pending=true
    else if(well.pending){
      well.pending=false;well.returns=(well.returns||0)+1
      const bonus=Math.min(100-c.morale,3+Number(c.ties[3]>=70)*4)
      c.morale+=bonus
      c.log.push('Powrót po urazie · morale +'+bonus)
    }
    const fit=!r.injury&&c.energy>=40
    if(fit)well.healthy=(well.healthy||0)+1
    well.run=fit?(well.run||0)+1:0
    well.best=Math.max(well.best||0,well.run)
    if(c.age>30)well.senior=(well.senior||0)+1
    const reward=check22(c,r)
    if(reward){c.cash+=reward;benefits.push(['Dotrzymana obietnica',reward])}
    let tens=0,tensN=0
    if(!game.national)for(const [text,n] of tens48(c,r)){tensN++;c.cash=Math.round((c.cash+n)*100)/100;tens+=n;benefits.push([text,n])}
    const balance=c.cash
    note('Powrót po urazie i obietnice')
    level54(c,before,note,{national:game.national,shield,good:good65(r)})
    // A good autumn in the club is read by the national coach as well.
    if(!game.national&&c.world.trust<45&&c.form>=4)c.world.trust++
    if(!game.national){const said=talk50(c,trustNeeded31(c));if(said)r.zone50=said}
    r.captain52=!!captainBonus
    round52(c,r,{name:team(game.opponent),national:game.national})
    const tier=tools40.tier(c.world),land=tools40.country(c.world.me)
    const late55=game.t.round>=game.t.phase?game.t.losers84?2:game.t.pairs?.length||0:0,knock=game.t.kind==='world'&&late55>1
    // The bars of the country go home before anything reads the club's again.
    const bars=c.ties.slice()
    if(land54)leave54(c,land54)
    c.log.push(...turn96(c,had96))
    complete(c,r);note('Nagrody i tytuły',!!land54)
    // After the awards are given, so that the player of the match counts too.
    feats49(c,r,game,stake,before,c.world.stars>stars,{land,tier,captain:!!captainBonus,sky:sky.sky==='storm'||sky.sky==='wet'?'rain':sky.temp>=28?'heat':sky.sky})
    round55(c,r,game,{stake,before,star:c.world.stars>stars,captain:!!captainBonus,pairs:game.t.kind==='national'?late55:0,knock,tens:tensN})
    if(chased){
      const plus=(game.t.stats[chased.club+'.'+chased.id]?.[0]??chased.g)-chased.g
      if(plus>0)r.rival48={name:chased.name,plus,g:chased.g+plus}
    }
    closeDare43(c,r);note('Wyzwanie sezonu')
    const year=account(c)
    year.appearances++
    year.other=Math.round(((year.other||0)+balance-preSponsor)*100)/100
    year.wages+=pay
    year.awards+=c.cash-balance
    const sponsor=r.sponsorPay||0
    const campaigns=r.campaigns||[],campaignPay=campaigns.reduce((sum,[,n])=>sum+n,0)
    benefits.push(['Sponsorzy',sponsor],['Premia od wychowanków',c.report?.grads95||0],...campaigns,['Agent',Math.round((balance-preSponsor-sponsor-(c.report?.grads95||0)-campaignPay-reward-tens)*100)/100],['Nagrody i stypendia',Math.round((c.cash-balance)*100)/100])
    mentorReferral(c,game.national);note('Polecenie mentora',!!land54)
    r.unitOpponent=game.opponent
    r.summary={before,benefits:benefits.filter(([,v])=>v>0),total:Math.round((c.cash-before.cash)*100)/100,
      ...(land54?{names54}:{}),after:{cash:c.cash,ties:land54?bars:c.ties.slice(),energy:c.energy,morale:c.morale,form:c.form,trust:c.world.trust},
      team:team(game.me),opponent:team(game.opponent),competition:game.t.name,national:game.national}
    r.ground50=ground50(game)
    r.away50=!game.home
    c.stage='report'
    if(r.unit20){
      r.unit20.after=chemistry(c,game.national).score
      const best=game.national?'bestNation':'bestClub'
      c.character20[best]=Math.max(c.character20[best]||0,r.unit20.after)
    }
    storyRound(c,r)
    return true
  }
  recordRound(c,r,clubs)
  shopRound(c,r)
  c.week++
  c.stage='report'
  if(c.week===10)seasonEnd(c,clubs)
  storyRound(c,r)
  return true
}
// What the coach and the room think of the effort and of the choices on the pitch.
function duty47(c,r,note){
  const cap=(i,n,text)=>{const old=c.ties[i];c.ties[i]=Math.max(0,Math.min(100,old+n));if(c.ties[i]!==old)note(text)}
  if(r.workRate==='high')cap(0,1,'Wysokie zaangażowanie')
  if(r.workRate==='low'&&(r.attempts||0)>1&&r.success<r.attempts/2)cap(0,-1,'Mało zaangażowania')
  if(r.selfish47){
    cap(1,-Math.min(2,r.selfish47),'Strzał przy lepiej ustawionym partnerze')
    c.log.push('Samolubny strzał · partner był sam · drużyna −'+Math.min(2,r.selfish47))
  }
  if(r.key47)cap(2,Math.min(2,r.key47),'Kluczowe podania')
  if(r.pens47?.kick!=null){
    const ok=r.pens47.kick,old=c.morale
    cap(2,ok?3:-3,'Karny w serii');cap(1,ok?2:0,'Karny w serii')
    c.morale=Math.max(0,Math.min(100,old+(ok?4:-6)));note('Karny w serii')
    c.log.push(ok?'Seria rzutów karnych · trafiasz · kibice +3, drużyna +2':'Seria rzutów karnych · pudło · kibice −3')
  }
}
export function resume(c){
  if(c.stage!=='report')return
  delete c.scenes52
  if(c.world){
    if(c.age>=40&&c.world.end)return
    if(c.story==null){refuse55(c);if(advance(c))c.stage='hub'}
    return
  }
  delete c.story
  if(c.week===10){
    c.season++
    c.age++
    c.week=0
    c.table=rookie().table
  }
  c.stage='hub'
}

export function welcome(c,sing){
  if(!c.event)return
  c.event=false
  if(sing==='duet'){
    c.ties[1]=Math.min(100,c.ties[1]+5)
    c.morale=Math.min(100,c.morale+8)
    c.log.unshift('Duet z kapitanem · drużyna +5, morale +8')
  }else if(sing){
    c.ties[1]+=10
    c.morale+=5
    c.log.unshift('Występ w szatni · drużyna +10, morale +5')
  }else{
    c.energy=Math.min(100,c.energy+5)
    c.ties[1]+=3
    c.log.unshift('Rozmowa z kapitanem · drużyna +3')
  }
}

// Scene, question, team choice, coach choice, supporters choice.
export const arrivals=[
 [7,'Kapitan prosi o piosenkę. Cała szatnia czeka.','Zapraszam kapitana do duetu','Proszę trenera o pierwszy wers','Nagrywam refren dla kibiców'],
 [0,'Wolne są trzy szafki. Gdzie zostawiasz torbę?','Obok drugiego debiutanta','Przy tablicy taktycznej','Pod flagą kibiców'],
 [1,'Masz kwadrans do pierwszego treningu. Jak go wykorzystasz?','Gram z chłopakami w dziadka','Pytam o swoje zadania','Podpisuję koszulki przy ogrodzeniu'],
 [4,'Klub szykuje film o twoim transferze. Co pokażesz?','Pierwsze spotkanie z drużyną','Analizę taktyki ze sztabem','Spacer po sektorze rodzinnym'],
 [5,'Pierwszy trening za tobą. Ktoś zostawił worek piłek na środku boiska.','Pomagam młodszym go znieść','Ustawiam piłki do kolejnych zajęć','Zanoszę piłki na pokaz dla dzieci'],
 [3,'Na prezentacji pytają o cel na ten sezon.','Chcę ułatwić innym strzelanie goli','Chcę wywalczyć miejsce w składzie','Chcę dać trybunom powód do święta'],
 [2,'Dostajesz pierwszą koszulkę z nazwiskiem. Komu pokażesz ją najpierw?','Kolegom z szatni','Trenerowi z akademii i sztabowi','Kibicom na prezentacji'],
 [6,'Do odjazdu autokaru zostało dziesięć minut.','Pomagam załadować sprzęt','Oglądam z trenerem akcje rywala','Pozuję do zdjęć przy bramie'],
 [0,'Masz wybrać muzykę na pierwszą rozgrzewkę.','Zbieram propozycje od drużyny','Ustalam rytm ze sztabem','Wybieram hymn z trybun'],
 [1,'Pierwszy otwarty trening dobiegł końca. Na co masz jeszcze siłę?','Organizuję konkurs poprzeczek','Ćwiczę słabszą nogę z trenerem','Gram z dziećmi na małe bramki'],
 [3,'Kapitan oddaje ci głos przed wyjściem na murawę.','Dziękuję za przyjęcie do ekipy','Przypominam plan na pressing','Zaczynam przyśpiewkę z trybun'],
 [4,'Klub organizuje dzień otwarty. Którą część poprowadzisz?','Zwiedzanie szatni z kapitanem','Pokaz ćwiczeń ze sztabem','Spotkanie z fanami']
]
export const bonds=['Drużyna','Trener','Kibice']
export const bondIds=[1,0,2]
export function joinTeam(c,i){
 if(!c.event||!arrivals[c.arrival]||!Number.isInteger(i)||i<0||i>2)return
 const k=bondIds[i],gain=[8,4,6][i]
 c.ties[k]=Math.min(100,c.ties[k]+gain)
 c.morale=Math.min(100,c.morale+4)
 c.event=false
 c.log.unshift(arrivals[c.arrival][2+i]+' · '+bonds[i]+' +'+gain+' · morale +4')
}
