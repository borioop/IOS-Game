// Stadium sound, synthesised with Web Audio. No samples and no libraries:
// every kick, clang, swish and roar is built from oscillators and filtered
// noise. Nothing here feeds back into the simulation.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
// Headroom, so a goal on top of a roaring crowd does not clip.
const VOLUME=.6

// Which sound a ball event makes. Pure, so tests can check the mapping.
export function cue(e,info={}){
  const power=clamp(e.power??.5)
  switch(e.kind){
    case 'kick':{
      const strike=e.strike||(e.volley?'volley':'shot')
      if(strike==='header'||strike==='volley')return {name:strike,power}
      if(strike==='pass')return {name:power<.5?'passShort':'passLong',power}
      if(strike==='dribble')return {name:'touch',power}
      return {name:power<.3?'kickTap':power<.55?'kickSoft':power<.8?'kickFirm':'kickRocket',power}
    }
    case 'ground':return power<.06?null:{name:'bounce',power}
    case 'goal':return {name:info.enemy?'concede':'goal',power}
    case 'glove':return {name:{tip:'fingertips',fingertip:'fingertips',punch:'punch',foot:'footSave'}[e.save]||'parry',power}
    case 'dribble':return {name:'touch',power}
    case 'post':case 'bar':case 'net':case 'sideNet':case 'roofNet':case 'catch':
    case 'block':case 'steal':case 'trap':case 'tackle':case 'burst':
      return {name:e.kind,power}
  }
  return null
}

export function createSound(scope=globalThis){
  const AC=scope.AudioContext||scope.webkitAudioContext
  const stats={}
  const recent={}
  let ctx=null,out,verb,noise,meter,bus={},crowd=null,scene='none',on=true
  let pulse=null,stands=null,nextChant=0
  const store=()=>scope.szatniaStorage||scope.localStorage
  try{on=JSON.parse(store().getItem('ot.sound'))?.on!==false}catch{}

  const ready=()=>!!ctx&&ctx.state==='running'&&on
  function boot(){
    if(ctx||!AC)return
    ctx=new AC({latencyHint:'interactive'})
    const limit=ctx.createDynamicsCompressor()
    limit.threshold.value=-12
    limit.ratio.value=6
    limit.attack.value=.004
    limit.release.value=.2
    out=ctx.createGain()
    out.gain.value=on?VOLUME:0
    meter=ctx.createAnalyser()
    meter.fftSize=2048
    out.connect(limit)
    limit.connect(meter)
    meter.connect(ctx.destination)
    for(const [name,gain] of [['sfx',.95],['crowd',.6]]){
      bus[name]=ctx.createGain()
      bus[name].gain.value=gain
      bus[name].connect(out)
    }
    // White noise for every hiss, plus a decaying burst as the stadium echo.
    const rate=ctx.sampleRate
    noise=ctx.createBuffer(1,rate*4,rate)
    const white=noise.getChannelData(0)
    for(let i=0;i<white.length;i++)white[i]=Math.random()*2-1
    const echo=ctx.createBuffer(2,rate*2.2,rate)
    for(let c=0;c<2;c++){
      const d=echo.getChannelData(c)
      for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2.6
    }
    verb=ctx.createConvolver()
    verb.buffer=echo
    const wet=ctx.createGain()
    wet.gain.value=.42
    verb.connect(wet)
    wet.connect(out)
    ctx.onstatechange=sync
  }
  function sync(){
    if(!ctx||ctx.state!=='running')return
    if(scene==='match')startCrowd()
    else stopCrowd()
  }
  function unlock(){
    boot()
    if(!ctx)return
    if(ctx.state==='suspended')ctx.resume().then(sync,()=>{})
    else sync()
  }

  function shape(param,t,attack,peak,dur){
    param.setValueAtTime(.0001,t)
    param.exponentialRampToValueAtTime(Math.max(.0002,peak),t+attack)
    param.exponentialRampToValueAtTime(.0001,t+Math.max(dur,attack+.01))
  }
  function route(node,o){
    node.connect(bus[o.bus||'sfx'])
    if(o.send){
      const s=ctx.createGain()
      s.gain.value=o.send
      node.connect(s)
      s.connect(verb)
    }
  }
  // A pitched voice: {from,to,dur,gain} with optional type, at, attack, lp, send, bus.
  function tone(o){
    const t=ctx.currentTime+(o.at||0)
    const osc=ctx.createOscillator(),g=ctx.createGain()
    osc.type=o.type||'sine'
    osc.frequency.setValueAtTime(o.from,t)
    if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,t+o.dur)
    if(o.detune)osc.detune.value=o.detune
    shape(g.gain,t,o.attack??.003,o.gain,o.dur)
    let node=osc
    if(o.lp){
      const f=ctx.createBiquadFilter()
      f.type='lowpass'
      f.frequency.setValueAtTime(o.lp,t)
      if(o.lpTo)f.frequency.exponentialRampToValueAtTime(o.lpTo,t+o.dur)
      node.connect(f)
      node=f
    }
    node.connect(g)
    route(g,o)
    osc.start(t)
    osc.stop(t+o.dur+.05)
  }
  // Filtered noise: {from,to,dur,gain} with optional type, q, at, attack, send, bus.
  function hiss(o){
    const t=ctx.currentTime+(o.at||0)
    const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain()
    src.buffer=noise
    src.loop=true
    f.type=o.type||'bandpass'
    f.Q.value=o.q??1
    f.frequency.setValueAtTime(o.from,t)
    if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+o.dur)
    shape(g.gain,t,o.attack??.002,o.gain,o.dur)
    src.connect(f)
    f.connect(g)
    route(g,o)
    src.start(t,Math.random()*3)
    src.stop(t+o.dur+.05)
  }
  const hz=midi=>440*2**((midi-69)/12)
  function brass(midi,at,dur,gain){
    for(const detune of [-7,7])
      tone({type:'sawtooth',from:hz(midi),detune,at,dur,gain:gain/2,attack:.04,lp:700,lpTo:2400,send:.5})
  }
  function ring(base,p,stretch){
    // Hollow steel: inharmonic partials that die at different rates.
    const level=.3+.7*p
    for(const [ratio,gain,decay] of [[1,.5,1.15],[2.32,.3,.85],[3.87,.2,.55],[5.1,.13,.34],[7.35,.07,.2]])
      tone({from:base*ratio,dur:decay*stretch,gain:gain*level,attack:.001,send:.55})
    hiss({type:'highpass',from:3200,dur:.018,gain:.7*level})
    tone({from:170,to:70,dur:.08,gain:.6*level})
  }
  function whistle(at,dur,gain=.15){
    const t=ctx.currentTime+at
    const g=ctx.createGain(),trill=ctx.createOscillator(),depth=ctx.createGain()
    g.gain.setValueAtTime(.0001,t)
    g.gain.exponentialRampToValueAtTime(gain,t+.015)
    g.gain.setValueAtTime(gain,t+dur-.05)
    g.gain.exponentialRampToValueAtTime(.0001,t+dur)
    // The pea rattling inside the whistle.
    trill.frequency.value=33
    depth.gain.value=120
    trill.connect(depth)
    trill.start(t)
    trill.stop(t+dur+.05)
    for(const f of [2840,2985]){
      const o=ctx.createOscillator()
      o.frequency.value=f
      depth.connect(o.frequency)
      o.connect(g)
      o.start(t)
      o.stop(t+dur+.05)
    }
    route(g,{send:.35})
    hiss({from:2900,q:5,at,dur,gain:gain*.5,attack:.01,send:.3})
  }

  // The stands: a bed of murmur that brightens with tension, a separate roar
  // for surges, and one-shot gasps, groans and applause on top.
  function startCrowd(){
    if(crowd||!ctx)return
    const t=ctx.currentTime
    const src=ctx.createBufferSource(),bright=ctx.createBiquadFilter(),level=ctx.createGain(),surge=ctx.createGain()
    src.buffer=noise
    src.loop=true
    bright.type='lowpass'
    bright.frequency.value=1500
    level.gain.value=.0001
    surge.gain.value=0
    const lfos=[]
    for(const [f,q,gain,rate] of [[300,.7,1,.11],[680,.9,.8,.19],[1200,1.2,.42,.31],[2300,1.4,.16,.47]]){
      const band=ctx.createBiquadFilter(),g=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain()
      band.type='bandpass'
      band.frequency.value=f
      band.Q.value=q
      g.gain.value=gain
      // Slow, unrelated swells, so the murmur never sounds like a steady hiss.
      lfo.frequency.value=rate
      depth.gain.value=gain*.4
      lfo.connect(depth)
      depth.connect(g.gain)
      src.connect(band)
      band.connect(g)
      g.connect(bright)
      lfo.start(t)
      lfos.push(lfo)
    }
    for(const [f,q,gain] of [[620,1.5,1],[1150,2,.7],[2300,2.4,.34]]){
      const band=ctx.createBiquadFilter(),g=ctx.createGain()
      band.type='bandpass'
      band.frequency.value=f
      band.Q.value=q
      g.gain.value=gain
      src.connect(band)
      band.connect(g)
      g.connect(surge)
    }
    bright.connect(level)
    level.connect(bus.crowd)
    surge.connect(bus.crowd)
    const s=ctx.createGain()
    s.gain.value=.3
    surge.connect(s)
    s.connect(verb)
    src.start(t,Math.random()*3)
    level.gain.setTargetAtTime(.3,t,.5)
    crowd={src,lfos,bright,level,surge}
    nextChant=t+6+Math.random()*8
    stands=setInterval(chant,1000)
  }
  function stopCrowd(){
    clearInterval(pulse)
    pulse=null
    if(!crowd)return
    clearInterval(stands)
    const {src,lfos,level,surge}=crowd,t=ctx.currentTime
    crowd=null
    level.gain.cancelScheduledValues(t)
    level.gain.setTargetAtTime(0,t,.15)
    surge.gain.cancelScheduledValues(t)
    surge.gain.setTargetAtTime(0,t,.15)
    for(const node of [src,...lfos])node.stop(t+1)
  }
  function tension(x){
    if(!crowd||!ready())return
    const t=ctx.currentTime
    crowd.level.gain.setTargetAtTime(.14+.5*clamp(x),t,.35)
    crowd.bright.frequency.setTargetAtTime(1200+2800*clamp(x),t,.35)
  }
  function surge(amount,attack,hold,decay){
    if(!crowd)return
    const g=crowd.surge.gain,t=ctx.currentTime
    g.cancelScheduledValues(t)
    g.setTargetAtTime(amount,t,attack/3)
    g.setTargetAtTime(0,t+attack+hold,decay/3)
  }
  function claps(at,gain,spread=.03,count=7){
    for(let i=0;i<count;i++)
      hiss({from:1200+Math.random()*900,q:1.4,at:at+Math.random()*spread,dur:.03,gain:gain*(.6+.4*Math.random()),bus:'crowd',send:.3})
  }
  const drum=(at,gain)=>tone({from:98,to:52,at,dur:.28,gain,lp:320,bus:'crowd',send:.6})
  // Now and then the stands start a rhythm of their own.
  function chant(){
    if(!ready()||!crowd||ctx.currentTime<nextChant)return
    nextChant=ctx.currentTime+13+Math.random()*15
    const kind=Math.floor(Math.random()*3)
    if(kind===0)for(let i=0;i<4;i++){
      drum(i*1.3,.3)
      drum(i*1.3+.32,.3)
      claps(i*1.3+.65,.11)
    }
    else if(kind===1)for(const beat of [0,2,4,5,6,8,9,10,11,13,14])claps(beat*.2,.1)
    else{
      // A wordless terrace song: many slightly out-of-tune voices.
      for(const [i,midi] of [57,57,60,57,55,57].entries())for(let v=0;v<5;v++)
        tone({type:'sawtooth',from:hz(midi-(v%2?12:0)),detune:(Math.random()-.5)*60,at:i*.62+Math.random()*.06,
          dur:.58,gain:.03,attack:.08,lp:950,bus:'crowd',send:.7})
      for(let i=0;i<6;i++)drum(i*.62,.2)
    }
  }
  function gasp(p){
    hiss({from:920,to:520,q:2.2,dur:1.25,gain:.42*p,attack:.09,bus:'crowd',send:.4})
    hiss({from:1500,to:1000,q:3,dur:1,gain:.18*p,attack:.09,bus:'crowd',send:.4})
    surge(.3*p,.1,.15,.8)
  }
  function groan(p){
    hiss({from:540,to:290,q:2,dur:1.6,gain:.45*p,attack:.16,bus:'crowd',send:.4})
    hiss({from:980,to:640,q:3,dur:1.3,gain:.16*p,attack:.16,bus:'crowd',send:.4})
  }
  function applause(p,dur=1.6,at=0){
    const count=Math.round(34*p*dur)
    for(let i=0;i<count;i++)claps(at+dur*Math.random()**1.4,.07*(.5+p),.02,1)
  }
  function cheer(p){
    surge(.55*p,.15,.45,1.5)
    hiss({from:1500,to:2400,q:1.5,dur:1.3,gain:.2*p,attack:.15,bus:'crowd',send:.4})
    applause(p,1.4,.3)
  }

  const voices={
    // Kicks, from a tap to a rocket. More power adds body, crack and air.
    kickTap(p){
      tone({from:195,to:95,dur:.05,gain:.34+.3*p})
      hiss({type:'lowpass',from:900,dur:.03,gain:.14})
    },
    kickSoft(p){
      tone({from:172,to:70,dur:.085,gain:.4+.3*p})
      hiss({from:1400,q:.8,dur:.035,gain:.22})
    },
    kickFirm(p){
      tone({from:152,to:52,dur:.14,gain:.5+.35*p,send:.15})
      hiss({type:'lowpass',from:420,dur:.09,gain:.34})
      hiss({from:2000,q:.9,dur:.04,gain:.4})
      hiss({from:600,to:1900,q:.8,dur:.2,gain:.1,attack:.05})
    },
    kickRocket(p){
      tone({from:136,to:36,dur:.26,gain:1,send:.35})
      tone({from:58,to:30,dur:.5,gain:.55,attack:.01,send:.4})
      tone({type:'triangle',from:310,to:80,dur:.06,gain:.42})
      hiss({type:'highpass',from:2600,dur:.03,gain:.6})
      hiss({type:'lowpass',from:500,dur:.12,gain:.45})
      hiss({from:500,to:2600,q:.9,dur:.36,gain:.26,attack:.06,send:.3})
      surge(.22,.12,.1,.6)
    },
    volley(p){
      tone({from:215,to:58,dur:.12,gain:.6+.35*p,send:.25})
      hiss({type:'highpass',from:3200,dur:.025,gain:.6})
      hiss({from:1800,q:1.2,dur:.045,gain:.4})
      hiss({from:700,to:3000,q:1,dur:.24,gain:.12+.14*p,attack:.05,send:.3})
    },
    header(p){
      tone({from:255,to:128,dur:.06,gain:.4+.25*p})
      tone({type:'triangle',from:520,to:300,dur:.03,gain:.13})
      hiss({type:'lowpass',from:700,dur:.07,gain:.5})
    },
    passShort(p){
      tone({from:205,to:112,dur:.05,gain:.26+.2*p})
      hiss({from:1100,dur:.03,gain:.11})
    },
    passLong(p){
      tone({from:166,to:64,dur:.1,gain:.36+.3*p})
      hiss({from:1600,q:.9,dur:.04,gain:.24})
      hiss({from:500,to:1500,q:.8,dur:.2,gain:.08,attack:.06})
    },
    touch(p){
      tone({from:215+Math.random()*50,to:135,dur:.035,gain:.1+.12*p})
    },
    trap(p){
      tone({from:142,to:80,dur:.07,gain:.2+.2*p})
      hiss({type:'lowpass',from:520,dur:.09,gain:.16,attack:.01})
    },
    bounce(p){
      tone({from:124,to:58,dur:.09,gain:.12+.5*p})
      hiss({type:'lowpass',from:1200,dur:.05,gain:.06+.16*p})
    },
    // The frame of the goal.
    post(p){
      ring(640,p,1)
      gasp(.5+.5*p)
    },
    bar(p){
      ring(470,p,1.35)
      gasp(.5+.5*p)
    },
    // Ball into the mesh: a swish, the soft catch of the net and its rattle.
    net(p){
      hiss({from:3200,to:700,q:.7,dur:.46,gain:.3+.3*p,attack:.01,send:.2})
      hiss({type:'lowpass',from:600,dur:.18,gain:.28})
      for(let i=0;i<6;i++)hiss({type:'highpass',from:3500,at:.05+Math.random()*.32,dur:.012,gain:.07})
    },
    sideNet(p){
      hiss({from:4200,to:1500,q:.9,dur:.2,gain:.14+.14*p,attack:.005})
      hiss({type:'highpass',from:3500,at:.06,dur:.012,gain:.06})
    },
    roofNet(p){
      hiss({from:2600,to:900,q:.9,dur:.26,gain:.14+.14*p,attack:.005})
      tone({from:300,to:180,dur:.05,gain:.1})
    },
    // The keeper's gloves.
    catch(p){
      hiss({from:850,q:1.2,dur:.075,gain:.6})
      tone({from:150,to:78,dur:.09,gain:.3+.2*p})
      groan(.3+.3*p)
    },
    parry(p){
      hiss({from:1500,q:1,dur:.05,gain:.7})
      hiss({type:'highpass',from:3000,dur:.02,gain:.26})
      tone({from:225,to:90,dur:.065,gain:.35+.2*p})
      gasp(.5+.4*p)
    },
    fingertips(p){
      hiss({from:2600,q:2,dur:.035,gain:.42})
      tone({from:430,to:260,dur:.03,gain:.13})
      gasp(.7+.3*p)
    },
    punch(p){
      tone({from:180,to:62,dur:.1,gain:.6+.2*p})
      hiss({from:1100,q:1,dur:.05,gain:.6})
      gasp(.5+.4*p)
    },
    footSave(p){
      tone({from:160,to:66,dur:.09,gain:.55})
      hiss({from:1700,q:1,dur:.035,gain:.4})
      hiss({type:'lowpass',from:500,dur:.08,gain:.3})
      gasp(.5+.4*p)
    },
    // Ball against a rival's body: a dull, heavy thud and a grunt.
    block(p){
      tone({from:106,to:50,dur:.13,gain:.55+.3*p})
      hiss({type:'lowpass',from:450,dur:.1,gain:.6})
      hiss({from:1300,dur:.03,gain:.2})
      tone({type:'sawtooth',from:132,to:94,at:.015,dur:.13,gain:.12,attack:.02,lp:700})
      gasp(.3+.3*p)
    },
    steal(p){
      hiss({from:900,to:2200,q:1,dur:.12,gain:.22,attack:.03})
      tone({from:150,to:75,at:.06,dur:.07,gain:.4})
      hiss({type:'lowpass',from:500,at:.06,dur:.07,gain:.3})
    },
    tackle(){
      hiss({from:500,to:1800,q:.6,dur:.34,gain:.3,attack:.08})
      tone({from:122,to:55,at:.16,dur:.1,gain:.6})
      hiss({type:'lowpass',from:600,at:.16,dur:.08,gain:.32})
    },
    burst(){
      hiss({from:600,to:3400,q:.9,dur:.3,gain:.24,attack:.12})
      cheer(.5)
    },
    goal(p){
      surge(1,.12,3.3,3.6)
      hiss({from:1200,to:2600,q:1,dur:2.6,gain:.36,attack:.2,bus:'crowd',send:.5})
      tone({from:62,to:30,dur:.9,gain:.9,attack:.01,send:.5})
      hiss({type:'highpass',from:6000,dur:1.9,gain:.3,attack:.004,send:.5})
      for(const [i,midi] of [62,66,69,74].entries())brass(midi,.1+i*.12,.5,.3)
      for(const midi of [62,66,69,74,78])brass(midi,.6,1.5,.22)
      for(const at of [.9,1.55])for(const midi of [58,65])
        tone({type:'sawtooth',from:hz(midi),at,dur:.5,gain:.09,attack:.03,lp:1300,bus:'crowd',send:.6})
      for(let i=0;i<5;i++)drum(1.2+i*.3,.34)
      applause(1,3.6,1)
    },
    concede(p){
      groan(.7+.3*p)
      tone({from:70,to:38,dur:.7,gain:.5,attack:.01,send:.4})
      // The away end, far across the pitch.
      hiss({from:1700,to:2100,q:2.5,at:.25,dur:1.8,gain:.1,attack:.25,bus:'crowd',send:.8})
    },
    miss(p){gasp(.6+.4*p);groan(.5*p)},
    gasp,groan,cheer,
    applause(p){applause(p)},
    whistle(p){whistle(0,.2+.3*p)},
    whistleHalf(){whistle(0,.3);whistle(.42,.65)},
    whistleFull(){whistle(0,.3);whistle(.42,.3);whistle(.84,1.05);applause(.7,2.6,1)},
    // The finger on the screen.
    ratchet(p){tone({type:'triangle',from:260+520*p,dur:.03,gain:.05})},
    max(){
      tone({type:'triangle',from:880,dur:.07,gain:.1})
      tone({type:'triangle',from:1320,at:.05,dur:.11,gain:.1})
    },
    release(p){hiss({from:900,to:2600,q:1.2,dur:.16,gain:.08+.14*p,attack:.03})},
    tick(){tone({type:'triangle',from:520,to:330,dur:.04,gain:.07})},
    click(){tone({type:'triangle',from:920,to:620,dur:.045,gain:.1})},
    line(){tone({from:740,dur:.035,gain:.045})},
    feedGoal(){cheer(.45);tone({from:880,dur:.09,gain:.07});tone({from:1320,at:.08,dur:.16,gain:.07})},
    feedAgainst(){groan(.45);tone({from:330,to:220,dur:.22,gain:.07})},
    coin(){
      tone({from:1320,dur:.08,gain:.13})
      tone({from:1760,at:.07,dur:.3,gain:.13,send:.2})
    },
    win(){
      for(const [i,midi] of [62,66,69,74].entries())brass(midi,i*.13,.45,.26)
      for(const midi of [66,69,74,78])brass(midi,.55,1.3,.18)
    },
    lose(){for(const [i,midi] of [65,62,58].entries())brass(midi,i*.34,.6,.14)}
  }

  function play(name,power=.5){
    if(!voices[name])return
    stats[name]=(stats[name]||0)+1
    if(!ready())return
    // Several physics substeps can report the same contact.
    const t=ctx.currentTime
    if(t-recent[name]<.03)return
    recent[name]=t
    voices[name](clamp(power))
  }
  function heartbeat(active){
    if(!!active===!!pulse)return
    clearInterval(pulse)
    pulse=null
    if(!active)return
    const beat=()=>{
      if(!ready())return
      tone({from:64,to:40,dur:.13,gain:.55})
      tone({from:58,to:38,at:.21,dur:.12,gain:.36})
    }
    beat()
    pulse=setInterval(beat,820)
  }
  scope.document?.addEventListener('visibilitychange',()=>{
    if(!ctx)return
    if(scope.document.hidden)ctx.suspend()
    else ctx.resume().then(sync,()=>{})
  })
  return {
    unlock,play,heartbeat,stats,
    fx(e,info){
      const c=cue(e,info)
      if(c)play(c.name,c.power)
    },
    crowd:tension,
    // 'match' fills the stands; anything else empties them.
    scene(name){
      scene=name
      if(name!=='match')heartbeat(false)
      sync()
    },
    get on(){return on},
    toggle(){
      on=!on
      try{store().setItem('ot.sound',JSON.stringify({on}))}catch{}
      if(ctx)out.gain.setTargetAtTime(on?VOLUME:0,ctx.currentTime,.03)
      if(on)unlock()
      return on
    },
    // Loudest sample leaving the mixer right now, for automated checks.
    peak(){
      if(!meter)return 0
      const data=new Float32Array(meter.fftSize)
      meter.getFloatTimeDomainData(data)
      return data.reduce((m,v)=>Math.max(m,Math.abs(v)),0)
    }
  }
}

// One mixer per app. A match embedded in the career screen plays through the
// mixer of the page around it, so one touch unlocks sound everywhere.
export function shared(){
  let sound
  try{if(parent!==window)sound=parent.otSound}catch{}
  sound||=window.otSound||=createSound(window)
  for(const type of ['pointerdown','touchend','keydown'])addEventListener(type,()=>sound.unlock(),{capture:true,passive:true})
  return sound
}
