// Turns the running match into sound moments. Pure data: nothing here plays audio.
const rainy=['rain','storm','wet']
// Reads the action once per frame and names what just became audible.
// Contacts with the ball arrive separately, as effects of the engine.
export function watch32(s,memo){
 const out=[],match=s.practice==null
 if(memo.state!==s){
   Object.assign(memo,{state:s,phase:s.phase,down:false,behind:false,tense:false})
   if(match&&['corner','free','penalty'].includes(s.restart))out.push({kind:s.restart})
   else if(match&&s.minute>=88)out.push({kind:'late'})
 }
 const {keeper:g,ball:b}=s
 // The keeper meets the turf after the dive, not at take-off.
 if(g?.side&&g.landing>.5&&Math.abs(g.dive||0)>.3){
   if(!memo.down)out.push({kind:'dive',x:g.x})
   memo.down=true
 }else if(g&&!g.side)memo.down=false
 // A missed shot reaches the boards behind the goal a moment later.
 if(s.phase==='out'&&!memo.behind&&b.y<-6.5){
   memo.behind=true
   const speed=Math.hypot(b.vx,b.vy)
   if(b.z<3&&speed>5)out.push({kind:'boards',x:b.x,z:b.z,power:Math.min(1,speed/24)})
 }
 if(match&&s.phase==='aim'&&s.aiming&&!memo.tense&&!s.restart&&b.y<22){
   memo.tense=true;out.push({kind:'tension'})
 }
 if(memo.phase!==s.phase){
   memo.phase=s.phase
   if(match&&s.phase==='end'){
     if(s.message==='Udany odbiór!')out.push({kind:'won'})
     else if(s.chainNext){
       const p=s.pass33
       out.push({kind:'passed',streak:Math.max(s.chain?.stage||0,(p?.streak||1)-1),fine:!!p&&(p.metres>=28||p.beaten>=5||/PLECY|ULICZK/.test(p.title))})
     }
   }
 }
 return out
}
// Loops under the crowd for this weather, hour and size of the ground.
export function beds32(env,tier){
 const wind=Math.abs(env.wind||0),{sky,hour,temp=12}=env,out={},small=!tier
 if(sky==='rain'){
   if(small||wind<4)out.rainLight=.17
   else out.rainHeavy=.15
   if(small)out.rainRoof=.07
 }
 if(sky==='storm'){out.storm=.27;if(small)out.rainRoof=.1}
 if(sky==='wet')out.drip=.05
 if(sky==='mist')out.fog=.06
 if(sky==='snow')out.winter=.15
 if(wind>=6){out.wind=(wind-2)*.021;out.flags=.02+wind*.003}
 else if(wind>=3)out.breeze=.015*wind
 const dry=['clear','mist','wet'].includes(sky)
 if(hour==='Noc'&&dry){
   if(!small)out.cityNight=.035
   else if(temp>=9)out.crickets=.035
 }
 if(hour==='Rano'&&sky==='clear'&&tier<2&&temp>=4)out.birds=.05
 return out
}
// Single sounds from around the ground.
export function spots32(env,tier){
 if(env.sky==='storm')return ['thunder','thunder','thunder','thunderClose']
 if(rainy.includes(env.sky))return []
 if(tier)return ['horn']
 return ['shoutSmall','dog',...(env.sky==='snow'||env.sky==='mist'?['crow']:[]),...(env.hour==='Rano'?['churchBell']:[])]
}
// What the terraces may sing. lead: goals ahead for the host.
export function chants32(tier,lead=0,hour){
 if(!tier)return ['chantSmall','drumSmall',...(lead<0?['chantAway']:[])]
 return ['chant0','chant1','chant2','chant3','chantOle','chantDrum','chantClap',
   ...(tier===1?['drumSmall']:['chantCall','chantHuh','chantWave']),
   ...(lead>0?['chantJump','chantJump']:[]),...(lead<0?['chantAway','chantAway']:[]),
   ...(tier>1&&hour!=='Rano'?['chantScarves']:[])]
}
// The answer of the crowd. host: did the event help or hurt the home side?
// key: recording, gain: loudness, bed: level of the murmur underneath.
export function crowd32(cue,{tier,host=true,lead=0,minute=0,save,streak=0,fine=false}){
 const size=(small,big,arena=big)=>tier?tier>2?arena:big:small
 const say=(key,gain,bed=1,more)=>({key,gain,bed,...more})
 switch(cue){
   case 'roar':return say(tier&&minute>=85&&Math.abs(lead)<2?'lateGoal':size('roarSmall','roar','roarArena'),tier?1:1.6,1.18)
   case 'away':return say(size('awaySmall','away'),tier?.56:.9,.22)
   case 'miss':return host?say(size('missSmall','miss','missArena'),.79,.7):say('applause',.4,.8)
   case 'woodwork':return say(size('missSmall','woodwork'),.85,.8)
   case 'saved':
     if(host)return save==='catch'?say(null,0,.5):say(size('missSmall','miss','missArena'),.6,.6)
     return save==='catch'?say('applause',.45,.6):say(size('saveSmall','save','saveArena'),.85,.7)
   case 'skill':return host?say('skill',tier?.7:.4):null
   case 'won':return host?say('applause',.5):null
   case 'passed':return host?streak&&lead>0?say('oleShout',.75):fine?say('skill',tier?.5:.3):say('applause',.28):null
   case 'corner':return host&&tier?say('corner',.7,1.1,{bus:'build'}):null
   case 'tension':return host&&tier?say('tension',.55,1.1,{bus:'build'}):null
   case 'penalty':return host?say(size('saveSmall','penaltyWon'),.9):say('boo',.8)
   case 'foul':return null
   case 'card':return host?say('outrage',.85):say('boo',.75)
   case 'injury':return say('applause',.5,.6)
   case 'late':return lead===1?say(size('boo','impatient'),.6):null
   case 'kickoff':return say(tier?tier>1?'walkout':'kickoffRoar':'drumSmall',.8)
   case 'second':return say(tier?'kickoffRoar':'drumSmall',.7)
   case 'end':return {...(lead>0?say('victory',.95,1.1):lead<0?say('defeat',.7,.4):say('applause',.8)),delay:1.7}
 }
 return null
}
