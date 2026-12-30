// Fixed rolls per highlight keep a restored game from rerolling the incident.
export function incident(seed,index,missed,rate,fatigue,physio,yellows,risk=1){
  let x=(seed^Math.imul(index+1,0x9e3779b1))>>>0
  const roll=()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296}
  roll()
  const effort=rate==='high'?1.6:rate==='low'?.65:1
  if(missed&&roll()<.32*effort){
    if(roll()<.48)return {foul:true}
    if(roll()<.09)return {foul:true,red:true}
    return {foul:true,yellow:true,red:!!yellows}
  }
  if(roll()<(.0016+.013*fatigue**3)*effort*(physio?.65:1)*risk){
    const severity=roll()
    const weeks=severity<.025?0:severity<.26?3+Math.floor(4*roll()):1+Math.floor(2*roll())
    return {injury:{weeks:weeks&&Math.max(1,weeks-Number(physio)),name:!weeks?'Zerwanie więzadła':weeks>2?'Uraz mięśnia':'Skręcenie stawu'}}
  }
  return {}
}
export function scope(f){return f.national?'national':f.t.kind==='league'?'league':f.t.name}
export function unavailableFor(c,f){
  if(!f)return ''
  const h=c.health
  if(h?.injury&&(h.until===null||f.date<h.until))return h.injury+' · '+(h.until===null?'do końca sezonu':Math.max(1,Math.ceil((h.until-f.date-1)/10))+' tyg.')
  const ban=h?.bans[scope(f)]
  if(ban)return 'Zawieszenie · '+(h.why92?.[scope(f)]?h.why92[scope(f)]+' · ':'')+'pozostało spotkań: '+ban
  // v49: a rest agreed with the coach, or a ban for something off the pitch.
  const off=c.ev49?.off
  return off?.n>0?(off.ban?'Zawieszenie · sprawa poza boiskiem · pozostało spotkań: ':'Odpoczynek · pozostało meczów: ')+off.n:''
}
// v92: a ban remembers where it came from.
export const why92=(h,key,why)=>{(h.why92??={})[key]=why}
export function register(c,f,r){
  const h=c.health??={bans:{},yellow:0}
  const key=scope(f)
  if(r.fouls)c.log.push('Faule · '+r.fouls)
  if(r.red){
    h.bans[key]=r.yellows===2?1:2
    why92(h,key,r.yellows===2?'druga żółta kartka w meczu':'czerwona kartka')
    c.log.push('Czerwona kartka · pauza na '+h.bans[key]+' spotk.')
  }else if(r.yellows){
    if(key==='league'&&++h.yellow===4){h.yellow=0;h.bans[key]=1;why92(h,key,'czwarta żółta kartka w lidze');c.log.push('Czwarta żółta kartka · mecz pauzy')}
    else c.log.push('Żółta kartka'+(key==='league'?' · liga '+h.yellow+'/4':''))
  }
  if(r.injury){
    delete h.rehab22
    h.injury=r.injury.name
    h.until=r.injury.weeks?f.date+10*r.injury.weeks+1:null
    c.log.push(h.injury+' · '+(r.injury.weeks?r.injury.weeks+' tyg.':'do końca sezonu'))
  }
  if(r.red||r.injury)c.morale=Math.max(0,c.morale-5)
}
