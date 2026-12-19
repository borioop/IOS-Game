const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
;(async()=>{
 const b=await chromium.launch()
 try{
  const p=await b.newPage({viewport:{width:390,height:844}})
  const errors=[]
  p.on('pageerror',e=>{errors.push(e);console.error(e)})
  p.on('console',m=>{if(m.type()==='error')console.log('console:',m.text())})
  await p.goto('file://'+path.resolve('one-touch.html')+'?debug&fixtures')
  // First scenario: documented goal gesture.
  await p.mouse.move(180,490);await p.mouse.down()
  await p.mouse.move(195,628,{steps:8});await p.mouse.up()
  await p.waitForSelector('body.contact',{state:'attached'})
  await p.waitForFunction(()=>game.contact?.ball)
  await p.mouse.click(5,800)   // a missed touch
  // Touch the moving ball in the frame it is drawn in.
  await p.evaluate(()=>{
    const {x,y,r}=game.contact.ball
    document.querySelector('canvas').onpointerdown({isPrimary:true,button:0,clientX:x,clientY:y+r*.2})
  })
  let peak=0
  for(let i=0;i<40;i++){
    peak=Math.max(peak,await p.evaluate(()=>otSound.peak()))
    await p.waitForTimeout(100)
  }
  console.log('peak',peak,await p.evaluate(()=>[game.state.message,JSON.stringify(otSound.stats)]))
  assert.ok(peak>.05&&peak<1,'audible and not clipping')
  const heard=await p.evaluate(()=>otSound.stats)
  assert.ok(heard.tick&&heard.release&&heard.ratchet,'gesture sounds')
  assert.ok(heard.kickRocket||heard.kickFirm,'kick by power')
  assert.ok(heard.net&&heard.goal,'net and goal')
  // Every voice renders without throwing and makes noise.
  const result=await p.evaluate(async()=>{
    const names=['kickTap','kickSoft','kickFirm','kickRocket','volley','header','passShort','passLong','touch','trap','bounce','post','bar','net','sideNet','roofNet','catch','parry','fingertips','punch','footSave','block','steal','tackle','burst','goal','concede','miss','gasp','groan','cheer','applause','whistle','whistleHalf','whistleFull','ratchet','max','release','tick','click','line','feedGoal','feedAgainst','coin','win','lose']
    document.querySelector('#menu').click()   // pause the game
    const out={}
    for(const n of names){
      await new Promise(r=>setTimeout(r,60))
      const before=otSound.stats[n]||0
      otSound.play(n,.8)
      if(otSound.stats[n]!==before+1){out[n]='unknown';continue}
      let peak=0
      for(let i=0;i<6;i++){await new Promise(r=>setTimeout(r,30));peak=Math.max(peak,otSound.peak())}
      out[n]=+peak.toFixed(3)
    }
    otSound.heartbeat(true);otSound.heartbeat(false)
    otSound.scene('none');otSound.scene('match')
    return out
  })
  console.log(result)
  assert.deepEqual(errors,[])
  for(const [n,v] of Object.entries(result))assert.ok(v>0.002,n)
  // Mute
  await p.evaluate(()=>{document.querySelector('[data-close]').click();document.querySelector('#mute').click()})
  await p.waitForTimeout(400)
  await p.evaluate(()=>otSound.play('goal',1))
  await p.waitForTimeout(300)
  assert.ok(await p.evaluate(()=>otSound.peak())<.001,'muted')
  assert.equal(await p.evaluate(()=>localStorage['ot.sound']),'{"on":false}')
  console.log('sound smoke passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
