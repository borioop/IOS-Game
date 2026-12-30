const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(String(e));console.log(String(e))})
 const html=fs.readFileSync('one-touch.html','utf8').replace('function frame(now){',`
 window.live24=()=>({replayAt,score:state.score.slice(),shot:{...state.strike24},phase:state.phase})
 window.test24=()=>{
   feed=null;feedBox.hidden=true;document.body.classList.remove('feeding')
   const s=Object.assign(create(0),{matchSeed:123,index:0,limit:12,entry:0})
   s.weather=climate(123,1)
   s.venue='village'
   s.defenders=[];s.mates=[];s.players=[s.hero,s.keeper]
   s.keeper.x=-7;s.keeper.y=1
   s.hero.x=s.ball.x=0;s.hero.y=16.55;s.ball.y=16
   start(s)
   act(s,{kind:'shot',angle:.16,power:.97,lift:.08,spin:0})
   s.cooldown=4
 }
 function frame(now){`)
 await p.route('http://game.test/**',r=>r.fulfill({body:html,contentType:'text/html'}))
 await p.goto('http://game.test/')
 await p.evaluate(()=>{
   window.otCareer={venue:'town',atHome:true,seed:123}
   window.bufferLog=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...args){
     bufferLog.push({...live24(),duration:this.buffer.duration,channels:this.buffer.numberOfChannels})
     return start.apply(this,args)
   }
 })
 await p.mouse.click(180,340)
 await p.evaluate(()=>test24())
 await p.waitForFunction(()=>live24().replayAt>0,null,{timeout:12000})
 await p.waitForTimeout(140)
 await p.screenshot({path:'/tmp/replay24.png'})
 const log=await p.evaluate(()=>bufferLog)
 console.log(log.map(x=>[x.phase,x.score,x.duration,x.replayAt]))
 const goals=log.filter(x=>x.duration===11.88&&x.score[0]===1)
 assert.equal(goals.length,1)
 assert.equal(goals[0].phase,'flight')
 assert.equal(goals[0].replayAt,0)
 assert.ok(goals[0].shot.speed>0&&goals[0].shot.distance>=16)
 // v90: the finger that has just taken the shot does not skip the replay, a later one does.
 await p.waitForTimeout(450)
 await p.mouse.click(190,310)
 assert.equal(await p.evaluate(()=>live24().replayAt),0)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
