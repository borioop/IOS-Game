// node audit-players88.cjs [output directory] [view.mjs]
// Render the production Canvas rig with a controlled camera and heading.
const fs=require('node:fs'),{chromium}=require('playwright')
const out=process.argv[2]||'/tmp',src=fs.readFileSync(process.argv[3]||'view.mjs','utf8')
const block=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const player=fs.readFileSync('player2d.mjs','utf8').replace(/^export /gm,'')
const rig="const {pose:bodyPose,drawPlayer,fieldBody}=(()=>{"+player+";return {pose,drawPlayer,fieldBody}})();const light2d='night',w=390,h=844;"+block('  function path(points','  function wornGrass')+block('  function athlete(p)','  function football()')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)})
 try{
 const page=await browser.newPage()
 page.on('console',m=>console.log(m.text()))
 const hub=fs.readFileSync('hub.mjs','utf8')
 const palette=key=>JSON.parse(hub.split('const '+key+'=')[1].split(']')[0].replaceAll("'",'"')+']')
 await page.evaluate(({rig,skins,hairs,player})=>{
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{willReadFrequently:true})
 const tau=2*Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),duel=false,zoom=41,magnify=()=>1,project=()=>[0,0],recorded=true
 let angle,time,hero,state
 const facing=()=>angle,pace=p=>p,b={x:1,y:0,z:1}
 const draw=eval(rig+';athlete')
 // Compare the visible crest with an identical frame painted without arms.
 // Sample in the turning shirt's local coordinate space, including chest lean.
 window.checkShirt=()=>{
   const {pose,drawPlayer}=eval('(()=>{'+player+';return {pose,drawPlayer}})()')
   const kit={captain:true,ink:[0,1],number:10,bands:true,hair:'#251d2a'}
   canvas.width=192;canvas.height=132
   const frame=p=>{
     c.resetTransform();c.clearRect(0,0,192,132)
     c.translate(96,40);c.scale(2,2)
     c.translate(-p.trunk[0],-p.trunk[1])
     drawPlayer(c,{...p,root:[0,0]},kit,'night')
     return c.getImageData(0,0,192,132).data
   }
   let total=0,bad=0,worst=0,example
   for(let deg=-50;deg<=50;deg+=5)for(let i=0;i<32;i++){
     const yaw=deg*Math.PI/180
     const p=pose('run',i/60,{yaw,speed:1,phase:i/32})
     const clean=frame({...p,arms:p.arms.map(a=>({...a,shoulder:[500,0],elbow:[500,24],hand:[500,38]}))})
     const actual=frame(p)
     const a=yaw+p.turn,sx=.59+.41*Math.abs(Math.cos(a)),sy=Math.hypot(...p.trunk)/62
     let n=0
     for(let v=7;v<=15;v++)for(let u=6;u<=15;u++){
       const x=(u+5*Math.sin(a))*sx,y=v*sy
       const col=Math.floor(96+2*(x*Math.cos(p.lean)-y*Math.sin(p.lean)))
       const row=Math.floor(40+2*(y*Math.cos(p.lean)+x*Math.sin(p.lean)))
       const k=4*(row*192+col)
       if(Math.max(...[0,1,2].map(j=>Math.abs(clean[k+j]-actual[k+j])))>8)n++
     }
     if(n)bad++
     if(n>worst){example=[deg,i];worst=n}
     total++
   }
   console.log('Crest: '+total+' frames, '+bad+' occluded'+(worst?' worst '+worst+' at '+example:''))
   if(bad)throw Error('Arm overlapping the crest')
 }
 window.sheet=(motion,sweep,detail=false)=>{
 const cols=9,rows=detail?1:motion?5:7
 canvas.width=sweep?96:cols*132;canvas.height=sweep?164:rows*196
 c.lineCap=c.lineJoin='round'
 const pose=(cut,beard,deg,row,x,y,scale,custom={})=>{
   c.save();c.translate(x,y);c.scale(scale,scale)
   angle=deg*Math.PI/180;time=.105
   hero={team:'home',number:10,vx:row===1?4:0,vy:0,x:0,y:0,slide:row===4?.65:0}
   state={phase:row===3?'end':'flight',finish:row===3,kicker:row===2?hero:null,kickTime:0,kickKind:'shot',strike:'drive',
     kit:{home:'#1b65ca',homeTrim:'#ffd227',styles:[1,0]},
     appearance:{skin:'#edab76',hair:'#301e23',cut,beard,ink:[0,1,2,3],bands:true,boots:'#dcff44',...custom}}
   draw(hero);c.restore()
 }
 if(sweep){
   // Every toggle must visibly affect a front view, even on dark skin.
   for(const skin of skins)for(const hair of hairs){
     const sample=custom=>{
       c.clearRect(0,0,96,164)
       pose(0,0,180,0,48,140,1.1,{skin,hair,ink:[],boots:null,bands:false,...custom})
       return c.getImageData(0,0,96,164).data
     }
     const plain=sample({})
     for(const change of [{bands:true},{boots:'#dcff44'},...[0,1,2,3].map(i=>({ink:[i]})),{beard:1},{beard:2},{beard:3},{cut:6}]){
       if(!sample(change).some((v,i)=>v!==plain[i]))throw Error('Invisible '+JSON.stringify({skin,hair,change}))
     }
   }
   console.log(skins.length*hairs.length,'palette combinations')
   let count=0
   for(let cut=0;cut<7;cut++)for(let beard=0;beard<4;beard++)for(let deg=0;deg<360;deg++){
     c.clearRect(0,0,96,164);pose(cut,beard,deg,deg%5,48,140,1.1)
     if(!c.getImageData(0,0,96,164).data.some(v=>v))throw Error('Blank pose '+[cut,beard,deg])
     count++
   }
   // Compare matching pairs of frames, isolating facial hair from all
   // other moving parts. A threshold pop changes many pixels in one step.
   const pixels=(beard,deg)=>{
     c.clearRect(0,0,96,164);pose(6,beard,deg,0,48,140,1.1)
     return c.getImageData(32,36,32,34).data
   }
   let peak=0
   for(const beard of [1,2,3]){
     let last=0
     for(let deg=0;deg<=360;deg++){
       const base=pixels(0,deg),styled=pixels(beard,deg)
       let area=0
       for(let i=0;i<base.length;i+=4)area+=Math.abs(base[i]-styled[i])/255
       if((deg===0||deg===360)&&area>0)throw Error('Hair on back of bald head')
       if(deg===180&&area<4)throw Error('Missing beard '+beard)
       peak=Math.max(peak,Math.abs(area-last));last=area
     }
   }
   if(peak>8)throw Error('Facial hair jumps by '+peak+' pixels')
   console.log('Maximum one-degree change (weighted pixels)',peak)
   return count
 }
 for(let r=0;r<rows;r++)for(let j=0;j<cols;j++){
   c.fillStyle=(j+r)%2?'#1e775f':'#218266';c.fillRect(j*132,r*196,132,196)
   pose(detail?6:motion?1:r,detail?2:motion?2:[2,1,3,2,0,2,2][r],detail?[0,45,56,57,65,90,120,150,180][j]:180-45*(j-4),motion?r:0,j*132+66+(motion&&r===4?33:0),r*196+179,motion?.99:1.41)
 }
 return canvas.toDataURL().split(',')[1]
 }
 },{rig,player,skins:palette("complexions"),hairs:palette("hairColors")})
 await page.evaluate(()=>checkShirt())
 for(const motion of [false,true])fs.writeFileSync(out+'/'+(motion?'motion':'looks')+'.png',Buffer.from(await page.evaluate(m=>sheet(m,false),motion),'base64'))
 fs.writeFileSync(out+'/detail.png',Buffer.from(await page.evaluate(()=>sheet(false,false,true)),'base64'))
 console.log(await page.evaluate(()=>sheet(false,true)),'frames')
 }finally{await browser.close()}
})()
