// v65: the crowd knows what the match is about. Who plays at home, what is at
// stake, how full the ground is, how long is left and who is winning decide what
// the terraces sing and how they answer. Pure data: nothing here plays audio.
import {chants32,crowd32} from './cues32.mjs'
const hot=['derby','klasyk'],decisive=['final','baraz','kadra','mistrz','awans','utrzymanie','polfinal','braz']
// scene65 (stakes38.mjs) is what the career tells the match page about the evening.
export function read65(game){
  const s=game.crowd65||{},kind=s.kind||(game.final32?'final':'')
  const fill=game.capacity>0&&game.attendance>=0?Math.min(1,game.attendance/game.capacity):.7
  return {kind,love:s.love??50,national:!!s.national,ours:!!game.atHome,fill,
    // Half of a final belongs to each side, whoever is written down as the host.
    shared:!!s.neutral||kind==='final',hot:hot.includes(kind),decisive:decisive.includes(kind)}
}
// 0 a quiet afternoon, 1 the loudest night of the season.
export function heat65(s,{lead=0,minute=0}={}){
  let h=.12+.4*Math.max(0,(s.fill-.35)/.65)
  if(s.hot)h+=.3
  if(s.decisive)h+=.25
  if(s.national)h+=.1
  if(minute>=75&&Math.abs(lead)<2)h+=.15
  if(lead>=3)h+=.1
  if(lead<=-3)h-=.3
  return Math.max(0,Math.min(1,h))
}
// Seconds from one song to the next. A quiet ground waits, a derby hardly breathes.
export const pause65=(tier,heat)=>(tier?19:25)-11*heat-tier
const many=(key,n)=>Array(n).fill(key)
// The songs that fit this minute. A key that stands twice is sung twice as often.
export function songs65({tier,lead=0,hour,minute=0,goals=0,...s}){
  const late=minute>=75,big=tier>0
  if(big&&late&&lead<=-3)return [...many('exodus',2),...many(s.ours?'chantAway':'ourEnd',2)]
  if(big&&s.fill<.45&&!s.hot&&!s.decisive)return [...many('halfEmpty',3),'chantClap','drumSmall','chant0',...(s.ours?[]:['ourEnd'])]
  const out=chants32(tier,lead,hour)
  if(s.hot)out.push(...many(big?'derbyDuel':'villageDerby',big?4:2))
  if(s.national&&big)out.push(...many('nationChant',4))
  if(big&&lead>=3)out.push(...many('partyChant',4))
  if(big&&late&&(s.decisive||s.hot)&&(lead===0||lead===1))out.push(...many('nervous',4))
  if(big&&late&&lead===-1)out.push(...many('urge',5))
  // The travelling end is loud when it has something to sing about.
  if(big&&!s.ours)out.push(...many('ourEnd',s.shared||lead<0?4:s.hot||s.decisive?3:1))
  // Our people sing for a player they love, and for a man with two goals.
  if(big&&(s.ours||s.shared)&&(goals>=2||s.love>=75))out.push(...many('heroChant',goals>=2?4:2))
  return out
}
// The other stand answers a song in a derby, a final or a packed ground.
export const reply65=({tier,heat,...s})=>tier&&(s.hot||s.shared||heat>=.7)?s.ours?'chantAway':'ourEnd':null
// The answer to one event. `ours` in info: did the event help our team?
export function react65(cue,s,info){
  const {tier,lead=0,minute=0,host=true}=info,big=tier>0
  const say=(key,gain,bed=1,more)=>({key,gain,bed,...more})
  const base=crowd32(cue,info)
  const loud=big&&(s.hot||s.decisive||s.fill>=.85)
  switch(cue){
    case 'roar': // the side written down as the host has scored
      if(s.shared&&!s.ours)return say('away',.6,.5)
      if(!big)return base
      if(lead<0)return say(base.key==='lateGoal'?'roar':base.key,.72,1) // still behind
      if(s.hot)return say('derbyRoar',1.1,1.2)
      if(base.key==='lateGoal')return base
      return lead===0?say('levelRoar',1.05,1.18):lead>=4?say(base.key,.85,1.1,{also:[{key:'partyChant',gain:.8,delay:4.2,bus:'chant'}]}):base
    case 'away': // the visitors have scored
      if(s.ours)return base
      if(!big)return base
      return s.shared?say('roar',1,1.1):say('ourEndGoal',s.hot||s.decisive?.95:.8,.25)
    case 'free':return host&&big?say('freeBuild',.6,1.05,{bus:'build'}):!host&&loud?say('whistleWall',.4,1,{bus:'build'}):base
    case 'corner':case 'tension':return base||(!host&&loud&&!s.shared?say('whistleWall',cue==='corner'?.4:.34,1,{bus:'build'}):null)
    case 'penalty':return !host&&loud&&!s.shared?say('whistleWall',.75):base
    case 'kickoff':
      if(!big)return base
      if(s.kind==='final')return say('finalWalkout',.95)
      return s.hot?{...base,also:[{key:'derbyDuel',gain:.8,delay:6.5,bus:'chant'}]}:s.national?{...base,also:[{key:'nationChant',gain:.8,delay:6.5,bus:'chant'}]}:base
    case 'late':
      if(!big||lead<-1||lead>1)return base
      return lead===-1?say('urge',.75):lead===0&&loud?say('nervous',.75):base
    case 'end':{
      const ourLead=s.ours?lead:-lead
      if(!big)return (s.shared?ourLead:lead)>0?say('villageWin',.95,1,{delay:1.7}):base
      // We won away: the ground empties, our corner sings on.
      if(!s.ours&&ourLead>0&&!s.shared)return {...base,also:[{key:'ourEnd',gain:.85,delay:2.6,bus:'chant'}]}
      // Hosts who beat us celebrate like champions only in a derby: the stake was ours.
      if(ourLead>0&&(s.ours||s.shared)&&(s.decisive||s.hot)||lead>0&&s.hot&&!s.shared)return say('titleWin',1.05,1.1,{delay:1.7})
      return base
    }
  }
  return base
}
