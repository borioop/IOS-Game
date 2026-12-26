// v68: the paper after a cup, a title or a promotion. One canvas instead of 34
// moving elements: a place is worked out from the time alone, so a lost frame never
// makes a piece jump, and an answer on the same screen does not start it again.
const count=64,rain=2.4
const hash=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}
export const life68=rain+5.4
// Where piece i is after t seconds on a screen w by h, or null when it is not there.
export function piece68(i,t,w,h){
 const own=t-rain*hash(i,1)*(i<14?.25:1),speed=h*(.2+.13*hash(i,2)),y=own*speed-24
 if(own<0||y>h)return null
 const swing=w*(.025+.05*hash(i,3)),beat=1.5+1.8*hash(i,4),phase=6.283*hash(i,5)
 const x=w*((i+.5*hash(i,6))/count*1.06-.03)+swing*Math.sin(beat*own+phase)
 // The flip of a sheet in the air: its height narrows and comes back.
 return {x,y,turn:phase+(hash(i,7)<.5?-1:1)*(1.1+1.7*hash(i,8))*own,flip:Math.cos((3.2+3.4*hash(i,9))*own+phase),
  wide:7+5*hash(i,10),tall:11+7*hash(i,11),alpha:Math.min(1,Math.max(0,(h*.94-y)/(h*.2)))}
}
const show={key:null,t:0,last:0,canvas:null}
function frame(now){
 const {canvas}=show
 if(!canvas?.isConnected){show.canvas=null;return}
 // A pause of the phone, a picture being read: the paper waits, it does not skip.
 show.t+=Math.min(.05,Math.max(0,(now-show.last)/1000));show.last=now
 if(show.t>life68){canvas.remove();show.canvas=null;return}
 const w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(2,globalThis.devicePixelRatio||1),c=canvas.getContext('2d')
 if(canvas.width!==Math.round(w*k)||canvas.height!==Math.round(h*k)){canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)}
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
 for(let i=0;i<count;i++){
  const p=piece68(i,show.t,w,h)
  if(!p||!p.alpha)continue
  const cos=Math.cos(p.turn)*k,sin=Math.sin(p.turn)*k
  c.setTransform(cos,sin,-sin*p.flip,cos*p.flip,p.x*k,p.y*k)
  c.globalAlpha=p.alpha;c.fillStyle=show.colors[i%show.colors.length]
  c.fillRect(-p.wide/2,-p.tall/2,p.wide,p.tall)
 }
 requestAnimationFrame(frame)
}
export function start68(canvas,key){
 if(show.key!==key){show.key=key;show.t=0}
 if(!canvas)return
 if(show.t>life68||matchMedia('(prefers-reduced-motion:reduce)').matches){canvas.remove();return}
 const running=show.canvas
 show.canvas=canvas;show.colors=canvas.dataset.colors.split(',')
 if(!running){show.last=performance.now();requestAnimationFrame(frame)}
}
