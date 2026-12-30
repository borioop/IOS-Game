import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {fitting88,portrait,plain89,still89} from './studio88.mjs'
import {pose,drawPlayer} from './player2d.mjs'
import {wake88,spawn,createFx} from './fx.mjs'
import {cuts48,beards48,inks48,barber48,tattoo48,style48} from './look48.mjs'
import {set44,watch44,say44} from './lang44.mjs'

test('Existing looks only, private draft, permanent ink and exact cost including rounding',()=>{
 const player={cut:2,beard:1,hair:'#111111',ink:[1]}
 const c={look48:player,hair:player.hair,stage:'hub',season:1,salary:1.75,cash:100,log:[]}
 const f=fitting88(player,{cut:cuts48,hair:['#111111','#222222'],beard:beards48,ink:inks48},k=>k==='ink'?tattoo48(c):barber48(c))
 f.choose('ink',1);f.choose('skin',0);f.choose('cut',7)
 assert.deepEqual(f.changes(),[])
 f.choose('beard',2);f.choose('ink',0);f.choose('ink',0);f.choose('cut',3);f.choose('hair',1)
 assert.equal(f.total(),2.64)
 f.reset();assert.equal(f.total(),0)
 f.choose('cut',0);f.choose('ink',2);f.choose('ink',3)
 assert.deepEqual(player,{cut:2,beard:1,hair:'#111111',ink:[1]})
 const expected=c.cash-f.total()
 for(const [key,value] of f.changes())assert.ok(style48(c,key,value))
 assert.equal(c.cash,expected);assert.deepEqual(c.look48.ink,[1,2,3])
})

test('The sleeve centre follows the shoulder line from both sides of the kit',()=>{
 for(const yaw of [0,Math.PI])for(let i=0;i<80;i++){
   const p=pose('run',0,{speed:1,yaw,phase:i/80})
   for(const {shoulder} of p.arms){
     const y=(shoulder[1]-p.trunk[1])*Math.cos(p.lean)-(shoulder[0]-p.trunk[0])*Math.sin(p.lean)
     assert.ok(y>5&&y<10,String(y))
   }
 }
})

test('Shot wake is deterministic, follows the arc and stops on possession or in the net',()=>{
 const state={power:.96,kind:'shot',phase:'flight',ball:{},time:1,kickTime:.5,trail:Array.from({length:11},(_,x)=>({x,y:x*x}))}
 function paint(change,quiet=false){
   const log=[]
   const c={globalAlpha:1,save(){},restore(){},beginPath(){},lineTo(x,y){assert.ok(Number.isFinite(x+y));log.push([x,y])},fill(){log.push(this.fillStyle)},fillRect(){},createRadialGradient(){return {addColorStop(){}}}}
   wake88(c,{...state,...change},[11,121],(x,y)=>[x,y],9,quiet)
   return log
 }
 const normal=paint({})
 assert.ok(normal.length);assert.deepEqual(normal,paint({}))
 assert.ok(paint({},true).length<normal.length)
 for(const change of [{power:.7},{kind:'pass'},{kind:'rebound'},{phase:'aim'},{ball:{inNet:true}},{gone:true}])assert.deepEqual(paint(change),[])
 for(const change of [{strike:'curl',strikeSpin:.8},{strike:'loft'},{kind:'volley'}])assert.notDeepEqual(normal,paint(change))
 const fx=createFx()
 spawn(fx,{kind:'kick',contactKind:'pass',power:1,z:0})
 assert.ok(!fx.parts.some(p=>p.type==='wave'))
 spawn(fx,{kind:'kick',contactKind:'shot',power:.98,z:0})
 assert.equal(fx.parts.filter(p=>p.type==='wave').length,1)
})

// A canvas that writes down what it is asked to draw. A clip or a print under clear paint is not seen.
function sheet(){
 const log=[],state=()=>({globalAlpha:1,fillStyle:'',font:''}),stack=[],g=state()
 const gradient={addColorStop(){}}
 const ctx=new Proxy(g,{get(o,k){
   if(k in o)return o[k]
   if(k==='save')return ()=>stack.push({...o})
   if(k==='restore')return ()=>Object.assign(o,stack.pop())
   if(k==='measureText')return t=>({width:6*String(t).length})
   if(/Gradient|Pattern/.test(k))return ()=>gradient
   if(typeof k!=='string')return undefined
   return (...a)=>{for(const n of a)if(typeof n==='number')assert.ok(Number.isFinite(n),k+' '+a);if(o.globalAlpha>0)log.push(k+'|'+(/^fill/.test(k)?String(o.fillStyle):'')+'|'+a.map(n=>typeof n==='number'?n.toFixed(2):typeof n).join())}
 },set(o,k,v){o[k]=v;return true}})
 return {ctx,log}
}
test('v89: the portrait of the creator draws every haircut and beard, in a top without a print',()=>{
 globalThis.devicePixelRatio=3;globalThis.Path2D=class{constructor(d){this.d=d}}
 const seen=new Set()
 for(let cut=0;cut<cuts48.length;cut++)for(let beard=0;beard<beards48.length;beard++)for(const [skin,hair] of [['#ffdfc0','#1b1721'],['#4a2618','#f5d27a']]){
   const {ctx,log}=sheet(),cv={clientWidth:81,clientHeight:102,getContext:()=>ctx}
   portrait(cv,{cut,beard,skin,hair})
   assert.deepEqual([cv.width,cv.height],[242,306],'sharp on a phone with three pixels a point')
   assert.ok(log.length>40);assert.ok(!log.some(l=>/undefined|NaN/.test(l)));assert.ok(!log.some(l=>/^(fill|stroke)Text/.test(l)),'no number, crest or name')
   seen.add(log.join())
 }
 assert.equal(seen.size,cuts48.length*beards48.length*2,'every choice changes the picture')
 // The same shirt in a match does carry them.
 const shirt=sheet();drawPlayer(shirt.ctx,pose('idle',0,{yaw:.19}),{cut:0,beard:0,skin:'#ffdfc0',hair:'#1b1721',ink:[],number:8,shirt:'#66768d',trim:'#a9b7ca'},'day')
 assert.ok(shirt.log.some(l=>/^fillText/.test(l)))
 // From the first letter on the paint is clear, so the crest beside the number is not seen either.
 const {ctx}=sheet();plain89(ctx);ctx.save();ctx.fillText('10',0,0);assert.equal(ctx.globalAlpha,0);ctx.restore();assert.equal(ctx.globalAlpha,1)
})
test('v89: a figure that stands still has open eyes with every number and at every moment',()=>{
 const shut=(t,n)=>Math.abs((t+n*.042)%3.25-2.57)<.1
 assert.match(readFileSync(new URL('player2d.mjs',import.meta.url),'utf8'),/step\(\.0\d+,0,abs\(\(t\+o\.number\*\.042\)%3\.25-2\.57\)\)/,'the blink of the rig')
 let blinked=0
 for(let n=1;n<100;n++)for(let t=0;t<9;t+=.03){blinked+=shut(t,n);const calm=still89(t,n);assert.ok(!shut(calm,n));assert.ok(calm-t<.21)}
 assert.ok(blinked)
})
test('v89: the page stands without the file of the studio, and the shirt carries the surname',()=>{
 const hub=readFileSync(new URL('hub.mjs',import.meta.url),'utf8')
 const at=hub.indexOf('otStudio88');assert.match(hub.slice(at-40,at+60),/typeof otStudio88/)
 assert.doesNotMatch(hub,/otStudio88\./,'nobody asks the studio without the guard')
 const surname=Function('lang','return '+/const surname89=(.+)/.exec(hub)[1])
 assert.equal(surname(()=>'pl')({name:' Jan  Lato '}),'LATO');assert.equal(surname(()=>'tr')({name:'Emir Demirci'}),'DEMİRCİ');assert.equal(surname(()=>'de')({name:'Emir Demirci'}),'DEMIRCI');assert.equal(surname(()=>'en')({name:'Lato'}),'LATO')
 assert.match(hub,/playerName:c&&surname89\(c\)/)
})
test('v89: a surname or a number on a shirt is not translated, any other text of a canvas is',()=>{
 const drawn=[],proto={fillText(t){drawn.push(t)},strokeText(t){drawn.push(t)},measureText(t){drawn.push(t);return {width:1}}}
 class Watch{observe(){}takeRecords(){return []}}
 const root={nodeType:9,hasAttribute:()=>false,documentElement:{style:{setProperty(){}}},createTreeWalker:()=>({nextNode:()=>null})}
 set44('en');watch44({document:root,MutationObserver:Watch,CanvasRenderingContext2D:{prototype:proto}})
 const c=Object.create(proto)
 for(const k of ['fillText','strokeText','measureText'])c[k]('Profil',0,0)
 c.raw44=true;for(const k of ['fillText','strokeText','measureText'])c[k]('Profil',0,0)
 c.raw44=false;c.fillText('Profil',0,0);set44('pl')
 assert.deepEqual(drawn,['Profile','Profile','Profile','Profil','Profil','Profil','Profile'])
})
test('v89: a script never asks for :has(), an Android phone with an older WebView (100 to 104) stops there',()=>{
 for(const f of readdirSync(new URL('.',import.meta.url)))if(/^\w+\.mjs$/.test(f))assert.doesNotMatch(readFileSync(new URL(f,import.meta.url),'utf8'),/(querySelector(All)?|closest|matches)\([^)]*:has\(/,f)
})
test('v89: what is missing is never nothing, also in a coin that is worth more',()=>{
 for(const [lang,coin,text] of [['pl','PLN','Brakuje 1 zł'],['pl','EUR','Brakuje 1 €'],['en','GBP','£1'],['de','EUR','Fehlt noch: 1 €'],['tr','USD','1']]){
  set44(lang,coin);const t=say44('Brakuje 1 zł').replace(/[\u00a0\u202f]/g,' ');assert.ok(t.includes(text),lang+' '+t);assert.doesNotMatch(t,/(^|\D)0(\D|$)/)
 }
 // A real price is not rounded up, and a larger sum stays exact.
 set44('de','EUR');assert.match(say44('Zastosuj · 1750 zł'),/438/);assert.match(say44('Brakuje 1750 zł'),/438/);set44('pl')
})
