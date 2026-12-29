import test from 'node:test'
import assert from 'node:assert/strict'
import {fitting88} from './studio88.mjs'
import {pose} from './player2d.mjs'
import {wake88,spawn,createFx} from './fx.mjs'
import {cuts48,beards48,inks48,barber48,tattoo48,style48} from './look48.mjs'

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
