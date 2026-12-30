const otStudio88=(()=>{const modules={};
modules.player2d=(()=>{
// ONE TOUCH • match players, Canvas 2D. Coordinates in local design units.
// Ground anchor (0,0), standing height ~234. Angles in radians, time in seconds.
const {sin,cos,abs,min,max,PI,hypot}=Math,T=2*PI,D='#08162e',W='#fcffff',Y='#dfff36',S=[-1,1]
const sat=x=>max(0,min(1,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=x=>sat(x)**2*(3-2*sat(x)),step=(a,b,t)=>ease((t-a)/(b-a)),mix=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k))
const rot=([x,y],a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
const add=([x,y],[u,v])=>[x+u,y+v]
const cache=new Map(),fades90=new Map()
const shades=new Map()
function shade(hex,k){let own=shades.get(k);if(!own)shades.set(k,own=new Map());const seen=own.get(hex);if(seen)return seen;const v=parseInt(hex.slice(1),16);const color='rgb('+[16,8,0].map((n,i)=>Math.round(lerp(v>>n&255,k>0?[255,251,228][i]:[5,12,39][i],abs(k))))+')';if(own.size>=200)own.clear();own.set(hex,color);return color}
// Outline in a deep tone of the material: far away the kit keeps its colour.
const edges88=new Map()
function outline(hex,q){if(!q)return D;const tag=hex+q;let color=edges88.get(tag);if(color)return color;const v=parseInt(hex.slice(1),16);color='rgb('+[16,8,0].map((n,i)=>Math.round(lerp([11,23,46][i],(v>>n&255)*.42,q)))+')';if(edges88.size>=400)edges88.clear();edges88.set(tag,color);return color}
// A canvas that keeps only one side of a straight edge: nx*x+ny*y>=d. It cuts the shapes
// themselves, so the sleeve can come out from behind the shirt without a mask.
class Knife{
 constructor(c,nx,ny,d){this.c=c;this.edge=[nx,ny,d];this.held=[];this.runs=[]}
 save(){this.held.push(this.edge);this.c.save()}
 restore(){this.edge=this.held.pop();this.c.restore()}
 translate(x,y){const [a,b,d]=this.edge;this.edge=[a,b,d-a*x-b*y];this.c.translate(x,y)}
 rotate(r){const [a,b,d]=this.edge;this.edge=[a*cos(r)+b*sin(r),b*cos(r)-a*sin(r),d];this.c.rotate(r)}
 scale(x,y){const [a,b,d]=this.edge;this.edge=[a*x,b*y,d];this.c.scale(x,y)}
 set fillStyle(v){this.c.fillStyle=v}
 set strokeStyle(v){this.c.strokeStyle=this.ink=v}
 set lineWidth(v){this.c.lineWidth=this.wide=v}
 set lineCap(v){this.c.lineCap=v}get lineCap(){return this.c.lineCap}
 set globalAlpha(v){this.c.globalAlpha=v}get globalAlpha(){return this.c.globalAlpha}
 set font(v){this.c.font=v}set textAlign(v){this.c.textAlign=v}set raw44(v){this.c.raw44=v}
 createLinearGradient(...a){return this.c.createLinearGradient(...a)}
 out([x,y]){const [a,b,d]=this.edge;return a*x+b*y-d}
 beginPath(){this.runs=[]}
 moveTo(x,y){this.runs.push([[x,y]])}
 lineTo(x,y){this.runs.length?this.runs.at(-1).push([x,y]):this.moveTo(x,y)}
 quadraticCurveTo(a,b,x,y){const from=this.runs.at(-1).at(-1);for(let i=1;i<6;i++){const t=i/5;this.lineTo(...mix(mix(from,[a,b],t),mix([a,b],[x,y],t),t))}}
 ellipse(x,y,a,b,r,from,to){for(let i=0;i<=18;i++){const t=lerp(from,to,i/18),q=rot([a*cos(t),b*sin(t)],r);this.lineTo(x+q[0],y+q[1])}}
 closePath(){const l=this.runs.at(-1);if(l)l.push(l[0])}
 area(pts){const l=[];pts.forEach((p,i)=>{const o=pts[(i||pts.length)-1],u=this.out(o),v=this.out(p);if(u*v<0)l.push(mix(o,p,u/(u-v)));if(v>=0)l.push(p)});if(l.length>2){l.forEach(([x,y],i)=>i?this.c.lineTo(x,y):this.c.moveTo(x,y));this.c.closePath()}}
 fill(){this.c.beginPath();for(const l of this.runs)this.area(l);this.c.fill()}
 fillRect(x,y,w,h){this.c.beginPath();this.area([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);this.c.fill()}
 stroke(){const c=this.c,w=this.wide/2;c.beginPath()
  // A thick straight stroke is a body of its own: it is cut along the edge, not across the line.
  if(w>2&&this.runs.length===1&&this.runs[0].length===2){
   const [A,B]=this.runs[0],l=hypot(B[0]-A[0],B[1]-A[1]);if(l<.01)return
   const u=[(B[0]-A[0])/l*w,(B[1]-A[1])/l*w],round=c.lineCap==='round',end=([x,y],k)=>round?Array.from({length:9},(_,i)=>{const t=i/8*PI,m=cos(t),n=sin(t);return [x+k*(u[1]*m+u[0]*n),y+k*(-u[0]*m+u[1]*n)]}):[[x+k*u[1],y-k*u[0]],[x-k*u[1],y+k*u[0]]]
   this.area([...end(B,1),...end(A,-1)]);c.fillStyle=this.ink;c.fill();return
  }
  for(const l of this.runs)l.forEach((p,i)=>{const v=this.out(p);if(!i){if(v>=0)c.moveTo(...p);return}
   const o=l[i-1],u=this.out(o);if(u<0&&v<0)return;const q=u*v<0?mix(o,p,u/(u-v)):null;if(u<0)c.moveTo(...q);c.lineTo(...(v<0?q:p))})
  c.stroke()}
 strokeText(t,x,y,m){if(this.out([x,y])>0)this.c.strokeText(t,x,y,m)}
 fillText(t,x,y,m){if(this.out([x,y])>0)this.c.fillText(t,x,y,m)}
}
// On an iPhone a shape filled with a colour transition costs as much as fifty plain ones. In a
// match the same shading is laid there in plain strips, too thin for the eye to tell them apart.
const thin90=globalThis.strips90??/^Apple/.test(globalThis.navigator?.vendor||''),strips=new Map(),tones=new Map()
const rgb90=v=>v[0]==='#'?[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)):v.slice(4,-1).split(',').map(Number)
function tones90(cols,n){const tag=cols+'|'+n;let l=tones.get(tag);if(l)return l
 const stops=cols.map(rgb90);l=Array.from({length:n},(_,i)=>{const t=(i+.5)/n*(stops.length-1),k=min(stops.length-2,Math.floor(t));return 'rgb('+mix(stops[k],stops[k+1],t-k).map(Math.round)+')'})
 if(tones.size>=400)tones.clear();tones.set(tag,l);return l}
// The strip number i of a transition: everything past its start, the next one covers the rest.
function edge90([x,y,u,v],i,n){const a=u-x,b=v-y,l=hypot(a,b);return [a/l,b/l,(a*x+b*y)/l+l*i/n]}
function read90(d,k){for(const m of d.matchAll(/([MLQZ])([^MLQZ]*)/g)){const n=(m[2].match(/-?[\d.]+/g)||[]).map(Number);if(m[1]==='Z')k.closePath();for(let i=0;i<n.length;)m[1]==='Q'?(k.quadraticCurveTo(n[i],n[i+1],n[i+2],n[i+3]),i+=4):(k[m[1]==='M'&&!i?'moveTo':'lineTo'](n[i],n[i+1]),i+=2)}}
// Remembers the shape of a limb as plain numbers and cuts strips from it without making new lists.
const trace={x:[],y:[],
 beginPath(){this.x.length=this.y.length=0},closePath(){},
 moveTo(x,y){this.x.push(x);this.y.push(y)},lineTo(x,y){this.x.push(x);this.y.push(y)},
 quadraticCurveTo(a,b,x,y){const n=this.x.length-1,X=this.x[n],Y=this.y[n];for(let i=1;i<6;i++){const t=i/5,k=1-t;this.lineTo(k*k*X+2*k*t*a+t*t*x,k*k*Y+2*k*t*b+t*t*y)}},
 ellipse(x,y,a,b,r,from,to){const m=cos(r),n=sin(r);for(let i=0;i<=18;i++){const t=from+(to-from)*i/18,u=a*cos(t),v=b*sin(t);this.lineTo(x+u*m-v*n,y+u*n+v*m)}},
 fill(c,a,b,d){const {x,y}=this,n=x.length;let p=x[n-1],q=y[n-1],o=a*p+b*q-d;c.beginPath()
  for(let i=0;i<n;i++){const u=x[i],v=y[i],w=a*u+b*v-d;if(o*w<0){const t=o/(o-w);c.lineTo(p+(u-p)*t,q+(v-q)*t)}if(w>=0)c.lineTo(u,v);p=u;q=v;o=w}
  c.fill()}}
function tools(c,thin){
 function onto(other){c=other}
 // Fills the shape that draw() puts on the canvas it is given, then draws its outline.
 function shaped(draw,f,s,w){
  if(f.cols){const l=tones90(f.cols,f.n),n=f.n
   if(c instanceof Knife){
    // Under a knife the strips do not lie on each other: no outline hides the edge there.
    const own=new Knife(c,0,0,-1),k=new Knife(own,0,0,-1);draw(k)
    l.forEach((v,i)=>{if(i)k.edge=edge90(f.axis,i,n);const [a,b,d]=edge90(f.axis,i+1,n);own.edge=i<n-1?[-a,-b,-d-.4]:[0,0,-1];c.fillStyle=v;k.fill()})
   }else{
    const [a,b,d]=edge90(f.axis,0,1),wide=hypot(f.axis[2]-f.axis[0],f.axis[3]-f.axis[1]);draw(trace)
    for(let i=0;i<n;i++)if(l[i]!==l[i-1]){c.fillStyle=l[i];i?trace.fill(c,a,b,d+wide*i/n):trace.fill(c,0,0,-1)}
   }f=null}
  draw(c);inked(f,s,w)}
 // The same for a shape written as text: its strips are cut once and kept.
 function layers(d,{axis,cols,n}){let own=strips.get(d);if(!own)strips.set(d,own=[]);let l=own[n]
  if(!l){l=own[n]=[];for(let i=0;i<n;i++){const to=new Path2D,k=new Knife(to,0,0,-1);to.fill=to.beginPath=()=>{};read90(d,k);if(i)k.edge=edge90(axis,i,n);k.fill();l.push(to)}}
  const t=tones90(cols,n);for(let i=0;i<n;i++)if(t[i]!==t[i-1]){c.fillStyle=t[i];c.fill(l[i])}}
 function path(d,f,s,w=1){if(f?.cols){layers(d,f);f=null}let p=d;if(typeof d==='string'){if(!cache.has(d))cache.set(d,new Path2D(d));p=cache.get(d)}
 if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}return p}
 // Paints the path that has just been drawn on the canvas itself.
 function inked(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
 function oval(x,y,a,b,f,s,w=1,r=0){if(f?.cols)return shaped(z=>{z.beginPath();z.ellipse(x,y,a,b,r,0,T)},f,s,w);c.beginPath();c.ellipse(x,y,a,b,r,0,T);inked(f,s,w)}
 function line(pts,s,w=1,f){c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);if(f)c.closePath();inked(f,s,w)}
 // A surname is never a word to translate: raw44 tells the dictionary to leave it alone.
 function text(t,x,y,size,color,stroke,weight=2,font='B,Impact,sans-serif',limit=45){c.raw44=true;c.textAlign='center';c.font='900 '+size+'px '+font;if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.strokeText(t,x,y,limit)}c.fillStyle=color;c.fillText(t,x,y,limit);c.raw44=false}
 // Several strokes of one colour in one go.
 function lines(list,s,w){c.beginPath();for(const l of list)l.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));inked(null,s,w)}
 // n: in how many strips it is laid on an iPhone (0: never, a ragged shape would show seams).
 function grad(n,x,y,u,v,...cols){if(thin&&n)return {axis:[x,y,u,v],cols,n};const tag=x+'|'+y+'|'+u+'|'+v+cols;let g=fades90.get(tag);if(!g){if(fades90.size>=600)fades90.clear();g=c.createLinearGradient(x,y,u,v);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));fades90.set(tag,g)}return g}
 function at(x,y,r=0,s=1,t=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,t)}
 function restore(){c.restore()}
 return {inked,shaped,path,oval,line,lines,text,grad,at,restore,onto}
}
const moves=[
 ['idle','Gotowość',3.8],['run','Start i sprint',4.4],['dribble','Zwód i prowadzenie',3.2],['pass','Podanie',2.4],['drive','Mocny strzał',2.6],['curl','Strzał z rotacją',2.6],['loft','Podcięcie',2.5],['volley','Wolej',2.55],['header','Główka',2.4],['tackle','Wślizg',2.7],['miss','Po pudle',3.3],['tired','Zmęczenie',3.2],['hurt','Kontuzja',3.7],['catch','Chwyt',2.8],['parry','Parada',3.1],['tip','Nad poprzeczką',3.1],['punch','Piąstkowanie',2.8],['foot','Obrona nogą',2.55],
 ['slizg','Ślizg na kolanach'],['choragiewka','Taniec z chorągiewką'],['taniec','Taniec z drużyną'],['serce','Serce dla bliskich'],['cisza','Uciszenie trybun'],['skrzyzowane','Skrzyżowane ręce'],['skok-w-trybuny','Skok w trybuny'],['salto','Salto'],['kolyska','Kołyska']
].map(([id,name,duration=3.6],i)=>({id,name,duration,group:i<10?0:i<13?1:i<18?2:3}))
const strideKeys=[[0,21,0,0],[.22,-22,0,0],[.34,-52,-27,.79],[.47,-39,-53,1.29],[.59,-8,-57,1.06],[.72,31,-44,.35],[.86,45,-17,-.12],[1,21,0,0]]
function stride(u){
 let i=1;while(strideKeys[i][0]<u)i++
 let a=strideKeys[i-1],b=strideKeys[i],l=strideKeys[max(i-2,0)],r=strideKeys[min(i+1,7)],h=b[0]-a[0],x=(u-a[0])/h
 return [1,2,3].map(j=>{
 if(i===1)return lerp(a[j],b[j],x)
 const m=i===2?(j===1?-43/.22:0):(b[j]-l[j])/(b[0]-l[0]),n=i===7?(j===1?-43/.22:0):(r[j]-a[j])/(r[0]-a[0])
 return lerp(a[j],b[j],ease(x))+h*x*(1-x)*((1-x)*m-x*n)
 })
}
// The chin and jaw as straight edges: a full beard is cut to them.
const chin90=[-1,1].map(m=>{
 const pts=[[24,-4],[22,12]],arc=(a,b,e)=>{for(let i=1;i<6;i++){const t=i/5;pts.push(mix(mix(a,b,t),mix(b,e,t),t))}}
 arc([22,12],[20,23],[6,27]);arc([6,27],[0,29],[-6,27]);arc([-6,27],[-22,23],[-23,10]);pts.push([-24,-4])
 return pts.map(([x,y])=>[x*m,y])
})
function onFace(pts,m){
 const edge=chin90[m<0?0:1]
 for(let i=1;i<edge.length&&pts.length;i++){
  const [ax,ay]=edge[i-1],[bx,by]=edge[i],side=([x,y])=>m*((bx-ax)*(y-ay)-(by-ay)*(x-ax)),out=[]
  pts.forEach((p,j)=>{const o=pts[(j||pts.length)-1],u=side(o),v=side(p);if(u*v<0)out.push(mix(o,p,u/(u-v)));if(v>=0)out.push(p)})
  pts=out
 }
 return pts
}
const star89=[...Array(10)].map((_,i)=>[cos(i*PI/5-PI/2)*(i%2?1.5:3.5),sin(i*PI/5-PI/2)*(i%2?1.5:3.5)])
const looks={skin:'#d58e58',hair:'#251d2a',cut:1,beard:0,ink:[],shirt:'#1258d9',trim:'#ffce20',pants:'#102659',number:1,name:'',build:1}
const kicks=['pass','drive','curl','loft','volley'],saves=['catch','parry','tip','punch','foot']
// Coordinates are anatomical lateral / vertical / forward. Project once per joint.
// Body-local coordinates keep the joints anchored during a change of heading.
function plus(a,b){return a.map((n,i)=>n+b[i])}
function blend(a,b,w){return a.map((n,i)=>lerp(n,b[i],w))}
function solve(a,b,pole,len=31){
 let v=b.map((x,i)=>x-a[i]),d=hypot(...v)||1
 const dot=pole.reduce((n,x,i)=>n+x*v[i],0)/(d*d)
 let h=pole.map((x,i)=>x-dot*v[i]),gap=len*len-d*d/4,k=Math.sqrt((gap+hypot(gap,138))*.5)/hypot(...h,.09)
 return a.map((x,i)=>x+v[i]*.5+k*h[i])
}
function pose(id,t,opt={}){
 const run=id==='run',dr=id==='dribble',hurt=id==='hurt',running=run||dr||hurt,kick=kicks.includes(id),gk=saves.includes(id),dive=id==='parry'||id==='tip',tip=id==='tip',slide=id==='tackle',dance=id==='taniec'||id==='choragiewka'
 const left=opt.leftFoot?1:-1,style=opt.style||0,size=opt.height??1,power=opt.power??.9
 const env=(a,b,c,d)=>step(a,b,t)*(1-step(c,d,t))
 const f=slide?env(.16,.84,1.48,2.52):env(.1,.83,2.65,3.24),save=env(.55,1.07,1.58,2.39),ground=dive?env(1.11,1.61,1.94,2.72):0
 const contact=opt.contact??(gk?1.08:id==='header'?1.02:slide?.86:.94),q=t-contact
 const wind=kick?env(contact-.76,contact-.24,contact-.23,contact+.01):0,impact=kick?env(contact-.245,contact+.103,contact+.25,contact+.96):0
 const w=sin(t*3.1),beat=sin(9*t),b=cos(9*t),jump=id==='skok-w-trybuny',flip=id==='salto',u=sat((t-.72)/.98),air=4*u*(1-u)
 let pitch=0,bank=0,turn=0,look=0,tilt=0,mood='focus',lift=0,squat=0,shift=0,roll=0,dx=0,distance=0,speed=0,phase=0,lung=w*1.2,exert=0
 let yaw=opt.yaw??(kick||run||hurt?1.19:dr?.86:jump?PI:slide?.94:flip?1.28:gk||['serce','cisza'].includes(id)?0:.26)
 if(running){
   const total=run?4.4:dr?3.2:3.7,ramp=.59,v=min(t,total-t),gain=run?1:dr?.79:.46
   const integ=x=>x<ramp?ramp*((x/ramp)**3-.5*(x/ramp)**4):x-ramp*.5
   speed=opt.speed??step(0,ramp,v)
   phase=opt.phase??(t>total/2?2*integ(total/2)-integ(total-t):integ(t))*(1.72+style*.105)*gain
   distance=phase*43/.22*sin(yaw)*(hurt?.47:1)*(1-style*.085)
   pitch=speed*(.18+style*.034)+(opt.speed==null?.1*sin(PI*speed)*(t>total/2?-1:1):0)
   turn=.12*cos(phase*T+.58)*speed
   squat=speed*(3+3.45*cos(phase*2*T-1.42))
   bank=.044*sin(phase*T)*speed
   tilt=-pitch*.64
   if(dr){const feint=env(.8,1.23,1.23,1.66),cut=env(1.22,1.65,1.65,2.14);shift=-18*feint+17*cut;bank+=-.37*feint+.23*cut;turn+=.41*(cut-feint);squat+=10*(cut+feint)}
   if(hurt){pitch+=.23;tilt=.2;mood='pain';squat+=9*max(0,cos(T*phase));exert=1}
 }else if(kick){
   turn=left*(.41*wind-.48*impact)
   shift=-left*(5*wind+3*impact);bank=-left*(.085*wind+.12*impact)
   pitch=.12*wind-({pass:.04,drive:.13,curl:.08,volley:.38,loft:.25}[id])*impact
   tilt=.16*wind-.06*impact;look=-.17*impact*left;squat=7*wind+5*impact
 }else if(gk){
   const load=env(.06,.53,.53,.81)
   squat=11+10*load+ground*55+14*(dive?env(1.91,2.37,2.4,2.68):0)
   if(dive){
      roll=(tip?.85:1.04)*env(.59,1.1,1.83,2.68)+ground*(tip?.65:.46)
      dx=81*env(.55,1.42,2,2.98)-7*load
      lift=(tip?59:27)*env(.61,1.04,1.06,1.59)
      bank=-.11*load;look=.19*save;tilt=-.17*save
   }else if(id==='punch')lift=40*env(.61,1.05,1.06,1.53)
   else if(id==='foot')bank=-.28*save
   else pitch=.16*save
 }else if(id==='header'){
   lift=54*env(.45,1.01,1.04,1.58);squat=16*(env(.1,.38,.38,.57)+env(1.35,1.6,1.6,1.98))
   pitch=.34*env(.76,1.05,1.05,1.61)-.15*lift/54;tilt=.21*sin(8*t)*lift/54
 }else if(slide||id==='slizg'){
   squat=(slide?67:44)*f;pitch=(slide?-.72:-.27)*f;bank=slide?-.14*f:.09*beat*f;look=.31*f;tilt=-pitch*.57;distance=440*(1-(1-sat(t/2.5))**2);if(!slide)mood='cheer'
 }else if(id==='tired'){pitch=.56;tilt=.21;lung=3*sin(6*t);squat=16+.7*lung;mood='pain';exert=1}
 else if(id==='miss'){tilt=-.34*f;pitch=-.11*f;look=.19*beat*f;mood='pain'}
 else if(jump||flip){
    lift=air*(jump?94:126)
    squat=26*(env(.14,.55,.55,.78)+env(1.45,1.72,1.72,2.13))
    pitch=squat*.016
    if(flip){roll=-T*ease(u);if(u>=1)mood='cheer'}else mood='cheer'
 }else if(dance){shift=13*beat*f;squat=(8+6*b)*f;bank=.14*beat*f;turn=.3*b*f;tilt=-.13*beat*f;mood='cheer'}
 else if(id==='kolyska'){bank=.19*sin(4*t)*f;tilt=.16*f;look=-.21*f;shift=8*sin(4*t)*f;mood='happy'}
 else if(id==='cisza'||id==='serce'){pitch=-.05*f;if(id==='serce')mood='happy'}
 else if(id==='skrzyzowane'){turn=.16*f;tilt=-.15*f;look=-.17*f}
 else {look=.105*sin(t*1.7);bank=.018*w;tilt=.03*sin(2*t)}
 const dir=sin(yaw),front=cos(yaw),project=([x,y,z])=>[x*front+z*dir,y*size+.085*(z*front-x*dir)]
 const root=[dx+shift*front,(-99+squat-lift)*size]
 const chest=[sin(bank)*62,-cos(bank)*cos(pitch)*(62-lung),sin(pitch)*62]
 const neck3=plus(chest,[sin(bank)*10,-10,10*sin(pitch)]),face3=plus(neck3,[sin(bank)*6,-26,sin(pitch+tilt)*12])
 const trunk=project(chest),neck=project(neck3),face=project(face3),lean=Math.atan2(trunk[0],-trunk[1])
 const arms=[],legs=[]
 for(const s of S){
   const cycle=((phase+(s<0?.5:0))%1+1)%1,legPower=hurt?.47:1
   const hip=[s*10,-1,0]
   let ankle=[s*19-shift,89-squat,s*6],shoeAngle=0
   if(running){
      const r=stride(cycle)
      ankle=blend(ankle,[s*13-shift*.4,89-squat+min(0,r[1])*legPower,r[0]*legPower*(1-style*.085)],speed)
      shoeAngle=r[2]*speed
   }else if(kick){
      if(s===left){
         const vol=id==='volley',follow=env(contact,contact+.21,contact+.25,contact+.84)
         ankle[2]=lerp(lerp(s*6,-60,wind),42,env(contact-.29,contact,contact+.31,contact+.98))+(id==='curl'?14:23)*env(contact,contact+.18,contact+.24,contact+.74)
         ankle[1]-=wind*40*power+(vol?52*env(contact-.23,contact,contact,contact+.29):0)+({pass:19,drive:55,curl:46,loft:36,volley:89}[id])*(.62+.38*power)*follow
         ankle[0]=s*(18-12*impact-(id==='curl'?18*follow:0))+s*abs(front)*(34*wind+(id==='pass'?16:id==='curl'?46:34)*follow)
         shoeAngle=.95*wind-.42*impact
      }
   }else if(id==='header'){ankle[1]-=lift*(s>0?.3:.12);ankle[2]-=lift*.43}
   else if(slide){ankle=blend(ankle,[s*18,19,s>0?84:15],f);shoeAngle=-.64*f}
   else if(id==='slizg'){ankle=blend(ankle,[s*17,44,-42],f);shoeAngle=1.5*f}
   else if(dance){ankle[1]-=22*max(0,-s*beat)*f;ankle[0]+=s*10*b*f}
   else if(flip||jump){ankle[1]-=air*(flip?70:31+s*10);ankle[2]+=air*(flip?20:s*17);shoeAngle=.47*air}
   else if(gk){
     ankle=[s*(32+save*8),89-squat,0]
     if(id==='foot'&&s>0)ankle=blend(ankle,[84,26,10],save)
     if(dive){
        ankle=blend(ankle,[s*16,76+12*s,0],save)
        ankle=blend(ankle,[s*17-6,64+14*s,0],ground)
        shoeAngle=save*.64
     }
   }
   let knee=solve(hip,ankle,[s*.18,0,1],46)
   if(running){
      // A forward arc stabilises the knee when the heel folds under the hip.

      const flex=sin(T*(cycle-.485))*.72+.29
      const angle=flex*(hurt?.46:1)
      knee=blend(knee,[s*13,45*cos(angle)-1,45*sin(angle)],speed*step(.19,.42,cycle)*(1-step(.72,.93,cycle)))
      ankle[1]+=speed*abs(front)*max(0,knee[1]+13-ankle[1])
   }
   if(id==='slizg')knee=blend(knee,[s*20,47,3],f)
   if(flip)knee=blend(knee,[s*13,-24,34],air)
   if(dive){
     const load=env(1.48,1.8,2.42,2.77),tuck=load*(1-step(1.83,2.5,t))
     const local=(x,y)=>[...rot([x,-root[1]/size-y],-roll),0]
     ankle=blend(ankle,local(lerp(s*28,-85+11*s,tuck),s<0?14:10),load)
     knee=blend(knee,local(lerp(s*26,-37+13*s,tuck),lerp(49,s===1?10:29,tuck)),load)
   }
   legs.push({s,hip:project(hip),knee:project(knee),ankle:project(ankle),shoeAngle:shoeAngle*dir-(dive?roll*ground:0)})
   const shoulder=plus(chest,[s*21*cos(turn),5+s*bank*16,-s*21*sin(turn)])
   let elbow=plus(shoulder,[s*9,29,-5]),hand=plus(elbow,[s*3,24+sin(3*t+s),10]),gesture='open'
   function reach(x,y,z,k=f,kind='open',pole=[s*.68,.56,-1]){
      const target=[x,y,z]
      const e=solve(shoulder,target,pole,32)
      hand=blend(hand,target,k);elbow=blend(elbow,e,k)
      if(k>.44)gesture=kind
   }
   if(running){
      // The trailing foot and forward hand move together, with the forearm lagging the upper arm.
      const a=cycle*T+.56,drive=(hurt?.46:1)*(1+style*.07)
      const pump=-cos(a),upper=-.38+.79*drive*pump,lower=upper+1.52+.22*pump+.12*sin(a-.33)
      const e=plus(shoulder,[s*(10-1.6*pump),28*cos(upper),28*sin(upper)])
      const palm=plus(e,[-s*(4+2*pump),26*cos(lower),26*sin(lower)])
      hand=blend(hand,palm,speed);elbow=blend(elbow,e,speed)
      gesture='fist'
      if(hurt&&s===1)reach(13,13,28,.77)
   }
   if(kick){
      reach(s*55,-46+s*left*16,s*left*31,wind)
      reach(s*(id==='pass'?44:id==='curl'?70:62),-48-s*left*(id==='volley'?27:13),-s*left*27,impact)
   }
   if(id==='header')reach(s*63,-48,19,lift/54,'fist')
   if(id==='miss')reach(s*27,-105,16,f,'open',[s,.35,.2])
   if(id==='tired')reach(s*21,18,31,1)
   if(id==='slizg')reach(s*76,-68+sin(t*5+s)*9,11,f,'fist')
   if(slide)reach(s*48,s===1?-30:22,s===1?19:-58)
   if(dance){
     reach(s*50+13*b,-61+s*beat*29,23+7*s*b,f,'fist')
     if(s>0&&id==='choragiewka')reach(58-shift,-47+8*beat,8,f,'fist')
   }
   if(id==='serce')reach(s*13,-57,37)
   if(id==='cisza'){if(s===1)reach(0,face3[1]+24,face3[2]+30,f,'finger');else reach(-51,-32,7)}
   if(id==='skrzyzowane'){
     // Folded arms: both forearms lie flat across the chest, one above the other.
     reach(-s*13,-37+s*5,25-s*3)
     elbow=blend(elbow,[s*27,-32+s*3,13],f)
   }
   if(id==='kolyska'){
     // A cradle: elbows at the ribs, the forearms lie one over the other below
     // the lettering and rock as one piece with the trunk.
     const sway=sin(t*4),rock=x=>x*.2*sway,x=-s*12+4*sway
     reach(x,-18+s*4+rock(x),29-s*3)
     elbow=blend(elbow,[s*28+3*sway,-24+rock(s*28),12],f)
   }
   if(jump||flip){reach(s*48,-108,10,f,'fist');if(flip)reach(s*21,-12,38,air*air,'fist')}
   if(gk){
     reach(s*48,-21,23,1)
     if(id==='catch'){
        reach(s*12,-51,45,save)
        elbow=blend(elbow,[s*32,-31,22],save)
     }else if(id==='punch')reach(s*13,-128,30,save,'glove',[s,0,.2])
     else if(id==='foot')reach(s*70,-59,19,save)
     else{
        reach(s*29-(tip?10:0),-112+s*8,32,save,'glove',[s,0,.35])
        reach(s*13,-66+s*15,37,ground)
        if(s===1){
           const pivot=rot([48,-root[1]/size-13],-roll)
           reach(...pivot,18,env(1.26,1.66,2.08,2.41))
           const v=rot(elbow,roll);v[1]=min(v[1],-root[1]/size-9);elbow=[...rot(v,-roll),elbow[2]]
        }
     }
     gesture='glove'
   }
   const arm={s,shoulder:project(shoulder),elbow:project(elbow),hand:project(hand),gesture,over:forearmOver(chest,elbow,hand,yaw+turn)}
   // A straight projection collapses the forearm to a point as it passes
   // the camera. Shape the frontal stroke in the moving chest frame, then
   // release it into the side view. Preserve reaches, saves and celebrations.
   if((run||dr||id==='idle')&&front>0){
     const weight=step(.3,.63,front) // near a profile the real swing is clearer than the frontal arc
     const forward=-cos(cycle*T+.56)*speed
     const swing=-cos(cycle*T+.35)*speed
     const width=.59+.41*abs(cos(yaw+turn))
     const offset=(x,y)=>add(trunk,rot([s*x,y*size],lean))
     const spread=s*dir
     const jointX=23*width+1
     const elbowX=jointX+9-1.6*forward+spread*(3+6*forward)
     // The wrist describes an arc inside the elbow at mid-swing.
     const arc=speed*(1-swing*swing)
     const handX=jointX+9-4*speed-2.4*swing+spread*(4+.55*swing)-3.4*arc
     arm.shoulder=mix(arm.shoulder,offset(jointX,7.5),weight)
     arm.elbow=mix(arm.elbow,offset(elbowX,31-5*speed+3*forward),weight)
     arm.hand=mix(arm.hand,offset(handX,55-26*speed-14*swing),weight)
   }
   if((run||dr||id==='idle')&&front<0){
     // From the back the shoulder blade stays at the jersey seam, even
     // when an elbow is pulled towards the camera in a three-quarter view.
     const weight=.78*step(.12,.83,-front)
     const width=.59+.41*abs(cos(yaw+turn))
     const offset=(x,y)=>add(trunk,rot([-s*x,y*size],lean))
     const jointX=21*width
     const pump=-cos(cycle*T+.56)*speed
     arm.shoulder=mix(arm.shoulder,offset(jointX,7.5),weight)
     arm.elbow=mix(arm.elbow,offset(jointX+8-2*pump,31-speed*6+5*pump),weight)
     arm.hand=mix(arm.hand,offset(jointX+10-speed*7-3*pump,55-28*speed-15*pump),weight)
   }
   arms.push(arm)
 }
 return {id,t,height:size,root,roll,lean,neck,face,trunk,legs,arms,yaw,turn,look,tilt:tilt*dir-.52*bank*front,mood,lift,gk,speed,phase,distance,contact,impact,exert,f,save,ground}
}
function anchor(p,pt){return add(p.root,rot(pt,p.roll))}
// Layer ownership depends on the camera heading, never the gait or
// shoulder twist. Only the near sleeve wraps around the shirt in profile.
function armFront(yaw,side,sleeve=false){
 const near=-side*sin(yaw)
 if(cos(yaw)<0)return step(.56,.96,near)
 if(sleeve)return step(.71,.99,near)
 return max(step(.12,.62,cos(yaw)),step(.6,.97,near))
}
// Is a forearm in front of the shirt? Compare it with the surface of the
// chest (an ellipse 22 wide, 12 deep) along the same line of sight.
function forearmOver(chest,elbow,hand,angle){
 const a=cos(angle),b=sin(angle),A=b*b/484+a*a/144
 let over=0
 for(const k of [.15,.35,.55,.75,1]){
   const x=lerp(elbow[0],hand[0],k)-chest[0],z=lerp(elbow[2],hand[2],k)-chest[2]
   const X=x*a+z*b,B=2*X*a*b*(1/144-1/484),C=X*X*(a*a/484+b*b/144)-1,D=B*B-4*A*C
   if(D>0)over+=(z*a-x*b)>(Math.sqrt(D)-B)/(2*A)?1:-1
 }
 return over
}
// The hair turns with the head. From the front every cut keeps its own shape;
// only the lower edge travels: temple, sideburn, round the ear, nape.
// top: the silhouette from the left end to the right end, one curve per row.
// front, side, back: the lower edge from right to left (a player facing right),
// [end point] or [control, end point]. The seven steps of an edge match.
const Q=(...n)=>n.length===2?[n]:[[n[0],n[1]],[n[2],n[3]]]
const napes=[Q(24.6,-2),Q(24.5,0),Q(24.3,2),Q(24,5),Q(23,8),Q(21,12,15,13),Q(0,17,-15,13),Q(-23,12,-24,5)]
const cuts=[
 {top:[Q(-30,-18,-23,-25),Q(-29,-27),Q(-17,-33,-9,-33),Q(-13,-38),Q(4,-36,10,-31),Q(28,-31,25,-11)],
  front:[Q(22,-2),Q(16,-15),Q(3,-9,-16,-14),Q(-23,-3)],
  side:[Q(25,-9),Q(23,-15),Q(17,-11,10,-13),Q(9,-6,8,4),Q(2,4),Q(-2,-8,-8,3),Q(-8,12,-14,13),Q(-19,14,-24.5,12)],back:napes},
 {top:[Q(-25,-24),Q(-19,-23),Q(-22,-31),Q(-12,-29),Q(-12,-35),Q(-1,-32),Q(22,-38,25,-19)],
  front:[Q(21,-12),Q(13,-16),Q(-2,-11,-22,-13),Q(-22,-13)],
  side:[Q(24,-14),Q(20,-16),Q(15,-13,9,-14),Q(5,-11),Q(0,-9),Q(-6,-8,-10,-3),Q(-14,5,-19,6),Q(-22,7,-24.2,5)],
  back:[Q(24.6,-9),Q(24.6,-7),Q(24.5,-5),Q(24.4,-2),Q(24,1),Q(21,5,15,6),Q(0,10,-15,6),Q(-22,5,-24.4,-2)]},
 {top:[],front:[Q(20,-14),Q(16,-15),Q(0,-13,-16,-15),Q(-20,-14)],
  side:[Q(23,-14),Q(20,-14),Q(15,-12,10,-13),Q(9,-6,8,3),Q(2,3),Q(-2,-8,-8,3),Q(-8,10,-14,12),Q(-19,14,-25.5,9)],
  back:[Q(26,-3),Q(26,-1),Q(26,1),Q(26,4),Q(25,8),Q(21,12,15,12),Q(0,15,-15,12),Q(-25,12,-26,4)]},
 {top:[Q(-35,-22,-19,-29),Q(5,-41,22,-24)],
  front:[Q(25,10),Q(15,-14),Q(7,-19,-10,-10),Q(-17,-4),Q(-23,16)],
  side:[Q(26,-6),Q(22,-14),Q(17,-15,12,-13),Q(5,-3,6,12),Q(5,24,-1,34),Q(-5,38,-9,37),Q(-17,40,-22,37),Q(-26,36,-28,30)],
  back:[Q(27,4),Q(27.4,10),Q(28,18),Q(28,24),Q(27,32),Q(25,38,17,38),Q(0,42,-17,38),Q(-27,38,-28,24)]},
 {top:[Q(-28,-29,0,-30),Q(26,-29,23.6,-9)],
  front:[Q(23,-4),Q(14,-15),Q(0,-22,-15,-15),Q(-23,-4)],
  side:[Q(24,-12),Q(20,-17),Q(16,-17,11,-15),Q(8,-8,7,1),Q(3,1),Q(-1,-9,-8,0),Q(-9,8,-15,9),Q(-20,10,-24,7)],
  back:[Q(24.2,-4),Q(24.2,-2),Q(24.2,0),Q(24,2),Q(23,5),Q(20,9,14,9),Q(0,12,-14,9),Q(-22,9,-24,2)]}]
const full=e=>{const r=[...e];while(r.length<8)r.push([r[r.length-1].at(-1)]);return r}
const twin=(r,flip=false)=>r.map(q=>q.map(([x,y])=>[flip?-x:x,y]))
// The same edge walked from the other end, in mirrored coordinates.
function turned(e){const pts=e.map(q=>q.at(-1)).reverse(),r=[[pts[0]]];for(let i=1;i<pts.length;i++){const q=e[e.length-i];r.push(q.length>1?[q[0],pts[i]]:[pts[i]])}return twin(r,true)}
const edges=cuts.map(k=>({top:k.top,right:full(k.front),left:full(turned(k.front)),side:full(k.side),back:full(k.back)}))
function hairEdge(cut,az){
 const k=edges[cut],m=az<0?-1:1,u=min(2,abs(az)/(PI/2)),a=u<1?(m<0?k.left:k.right):k.side,b=u<1?k.side:k.back,w=u<1?u:u-1
 return a.map((q,i)=>{const r=b[i],from=i?a[i-1].at(-1):q.at(-1),to=i?b[i-1].at(-1):r.at(-1),end=mix(q.at(-1),r.at(-1),w)
  const c=mix(q.length>1?q[0]:mix(from,q.at(-1),.5),r.length>1?r[0]:mix(to,r.at(-1),.5),w)
  return [c[0]*m,c[1],end[0]*m,end[1]]})
}
function hairShape(z,cut,az){
 const e=hairEdge(cut,az),last=e[e.length-1],m=az<0
 const leftEnd=m?e[0].slice(2):last.slice(2),rightEnd=m?last.slice(2):e[0].slice(2)
 z.beginPath();z.moveTo(...leftEnd)
 if(cut===2)z.lineTo(m?-22:-23,-24),z.lineTo(m?23:22,-24)
 else for(const q of edges[cut].top)q.length>1?z.quadraticCurveTo(...q[0],...q[1]):z.lineTo(...q[0])
 z.lineTo(...rightEnd)
 if(m)for(let i=e.length-1;i>0;i--)z.quadraticCurveTo(e[i][0],e[i][1],e[i-1][2],e[i-1][3])
 else for(let i=1;i<e.length;i++)z.quadraticCurveTo(...e[i])
 z.closePath()
}
// The mohawk: one outline, five headings (0, 45, 90, 135, 180 degrees, facing
// right), the same eighteen corners from the forehead over the crown to the nape.
const crown=n=>{const [r,l]=n?[[[10,-16],[12,-33],[5,-30],[1,-40],[-4,-32],[-11,-35]],[-9,-16]]:[[[9,-16],[11,-35],[4,-32],[-1,-40],[-5,-30],[-12,-33]],[-10,-16]]
 return [...r,...Array.from({length:10},(_,i)=>mix(r[5],l,(i+1)/10)),[l[0]+1,-16],[0,-16]]}
const pairs=t=>t.split(' ').map(q=>q.split(',').map(Number))
const crest=[null,
 pairs('13,-16 17,-34 9,-32 5,-41 -1,-34 -9,-40 -12,-32 -22,-32 -20,-24 -30,-19 -24,-13 -29,-6 -24.5,-5 -24.5,-6 -24,-10 -21,-20 -11,-26 -4,-16'),
 pairs('14,-17 21,-31 12,-32 9,-41 0,-35 -8,-41 -12,-32 -24,-33 -21,-23 -34,-18 -26,-11 -35,-2 -25,1 -26,10 -17,5 -17,-10 -9,-19 2,-21'),
 pairs('10,-26 14,-34 7,-33 4,-41 -2,-35 -9,-41 -12,-33 -21,-34 -20,-24 -30,-19 -25,-11 -30,-3 -23,0 -20,11 -14,5 -7,8 -5,-14 2,-25'),
 pairs('10,-18 12,-33 5,-31 0,-40 -5,-31 -12,-33 -10,-18 -9.5,-12 -9.5,-6 -9,-2 -9,2 -9,5 -5,2 0,10 5,2 9,5 9.5,-6 10,-12')]
const crowns=[crown(0),crown(1)]
function crestShape(z,az){
 const m=az<0?-1:1,u=min(3.999,abs(az)/(PI/4)),i=Math.floor(u),a=i?crest[i]:crowns[m<0?1:0]
 z.beginPath()
 a.forEach((q,j)=>{const [x,y]=mix(q,crest[i+1][j],u-i);z.lineTo(x*m,y)})
 z.closePath()
}
function drawPlayer(c,p,appearance={},light='day',heldBall=null){
 const o={...looks,...appearance}, {inked,shaped,path,oval,line,lines,grad,text,at,restore,onto}=tools(c,thin90&&o.compact!=null)
 const {yaw,turn,neck,trunk,face,lean,roll,root,t,gk,mood}=p
 const fc=cos(yaw+turn),dir=sin(yaw+turn),sx=.59+.41*abs(fc),a=yaw+p.look,fx=sin(a),fz=cos(a)
 const shirt=gk?o.gkShirt||'#ff7339':o.shirt,trim=gk?'#302951':o.trim,kitDark=shade(shirt,-.55),pants=o.pants,skin=o.skin,shadow=shade(skin,-.34),highlight=shade(skin,.33),hair=o.hair
 const rim=light==='sunset'?'#ffcf70':light==='night'?'#78e9ff':'#ffedab',dark='#0b172e'
 // q: 0 close to the camera, 1 far away. Far players are fuller, keep the colour of
 // the kit in their outlines and leave out marks thinner than a dot of the screen.
 const ink=o.ink||[],q=+o.compact||0,far=q>.5,thick=o.build*(1+(gk?.34:.12)*q)
 at(...root,roll);if(!gk)c.scale(1+.18*q,1);c.lineJoin='round';c.lineCap='round';c.textBaseline='alphabetic'
 function tube(A,B,r,R,base,detail,bright=true,mark=0){
   const x=B[0]-A[0],y=B[1]-A[1],l=hypot(x,y)
   if(l<1)return
   if(far){
      const wide=(r+R)*thick
      line([A,B],outline(base,q),wide+2.6)
      if(r===7.5){
         // The thigh comes over the knee, so the skin needs no round end.
         line([mix(A,B,.32),B],shirt,wide)
         c.lineCap='butt';line([A,mix(A,B,.32)],skin,wide);line([mix(A,B,.32),mix(A,B,.42)],trim,wide);c.lineCap='round'
      }else{
         line([A,B],bright?base:shade(base,-.12),wide)
         if(r===10.4){c.lineCap='butt';line([B,mix(A,B,1.32)],trim,wide);if(mark)line([mix(A,B,.45),B],Y,wide);c.lineCap='round'}
         if(r===6.35&&mark){c.lineCap='butt';line([mix(A,B,mark<2?.1:0),mix(A,B,.62)],'#22344c',wide*.86);c.lineCap='round'}
      }
      return
   }
   at(...A,-Math.atan2(x,y))
   c.scale(thick,1)
   limb=[l,r,R]
   const tone=bright?base:shade(base,-.2)
   shaped(whole,grad(12,-r,0,r,0,shade(base,.19),tone,shade(base,-.26)),dark,1.9)
   // The shaded side keeps to the edge of the limb. No mask: on an iPhone masks cost more than all the rest.
   const w=.5+.5/R
   c.beginPath();c.moveTo(r*.39,-min(5,r*.78));c.lineTo(r*.96,-2.4);c.lineTo(r,0);c.quadraticCurveTo(r*1.04,l*.44,R,l)
   c.quadraticCurveTo(R*(1-w),l+R*1.55*w,-1,l+R*.77);c.lineTo(r*.57,l*.55);inked('#0616383b')
   line([[-r+.5,.4],[-r+.35,l*.34],[-R+.3,l*.85]],rim,1.1)
   detail?.(l,r);restore()
 }
 // The outline of the limb being drawn, and a stripe across it that ends exactly at its edges.
 let limb
 function whole(z=c){
   const [l,r,R]=limb
   z.beginPath()
   z.moveTo(-r,0);z.quadraticCurveTo(-r*1.12,-r*1.42,0,-r*.87);z.quadraticCurveTo(r,-r*.85,r,0)
   z.quadraticCurveTo(r*1.04,l*.44,R,l);z.quadraticCurveTo(0,l+R*1.55,-R,l);z.quadraticCurveTo(-r*1.14,l*.43,-r,0)
 }
 function band(from,to,color){
   const [l,r,R]=limb,end=min(to,l)
   const at=(h,y)=>(Math.sqrt(h*h+(1-2*h)*y/l)-h)/(1-2*h)
   const spot=(k,h,u,v)=>{const m=u+v-2*u*v;return [(1-u)*(1-v)*r+m*k*r+u*v*R,m*h*l+u*v*l]}
   const u=at(.44,from),v=at(.44,end),m=at(.43,from),n=at(.43,end),left=(a,b)=>{const q=spot(1.14,.43,a,b);return [-q[0],q[1]]}
   c.beginPath();c.moveTo(...spot(1.04,.44,u,u));c.quadraticCurveTo(...spot(1.04,.44,u,v),...spot(1.04,.44,v,v))
   if(to>l){
     const d=min(1,(to-l)/(.775*R)),x=Math.sqrt(1-d),w=(1-x)/2,low=l+.775*R*d,mid=l+1.55*R*w
     c.quadraticCurveTo(R*(1-w),mid,R*x,low);c.lineTo(-R*x,low);c.quadraticCurveTo(-R*(1-w),mid,-R,l)
   }else c.lineTo(...left(n,n))
   c.quadraticCurveTo(...left(m,n),...left(m,m));inked(color)
 }
 function tattoo(l,r,from,to){
   if(to)band(from,to,'#18273ad6');else{whole();inked('#18273ad6')}
   for(let i=0;i<3;i++){
     const y=i*10-4,e=r-.8
     if(to&&i!==1)continue
     line([[-e,y+.5],[0,y+7],[e,y-.4]],shade(skin,-.17),1.6);line([[-r,y+3],[0,y+11],[r,y+3]],skin,.8)
   }
   oval(-2,l*.46,3.8,3.8,skin);oval(-1,l*.46,2.7,2.7,dark)
 }
 function leg({s,hip,knee,ankle,shoeAngle}){
   const near=s*sin(yaw)<.45,kneel=p.id==='slizg'&&cos(yaw)>.35&&ankle[1]-knee[1]<14
   if(kneel)shoe()
   tube(knee,ankle,7.5,5.1,skin,(l,r)=>{
     if(s>0&&ink.includes(3))tattoo(l,r)
     band(l*.31,l*2,shade(shirt,near?-.09:-.29))
     for(const [k,v,w]of [[.32,trim,3],[.42,trim,1],[.85,'#08215566',2],[.93,W,2]])band(l*k-w/2,l*k+w/2,v)
     line([[-5,l*.47],[-4,l*.77]],'#ffffff4a',2)
   },near)
   tube(hip,knee,10,7.5,skin,(l,r)=>{line([[-9,l*.65],[7,l*.59],[4,l*.69]],null,0,'#3f10222e')},near)
   tube(hip,mix(hip,knee,.54),11.9,11.4,pants,(l,r)=>{
     line([[s*9,-5],[s*9,l-2]],shirt,4);line([[s*10,-5],[s*10,l-5]],trim,1.6)
     line([[-10.2,l-1],[0,l+1],[10.2,l-1]],shade(shirt,.14),2.6)
     line([[-7,l*.25],[5,l*.5],[-5,l*.47]],null,0,'#91bbff30')
   },near)
   if(!kneel)shoe()
   function shoe(){
   const side=sin(yaw)+s*.39*cos(yaw),boot=o.boots||'#192944'
   at(...ankle,shoeAngle,side<0?-1:1,1)
   const profile=step(0,.64,abs(side))
   // One boot, never two half-seen on each other: the sock and the grass showed through.
   if(profile<.5){
      oval(0,3,7.4,6.35,grad(far?4:8,0,-4,0,9,boot,shade(boot,-.32)),D,1.55)
      line([[-4,6],[4,6]],D,1.4)
      if(!far)lines([0,2].map(y=>[[-3,y],[3,y]]),D,.9)
      restore();return
   }
   c.scale(.49+.51*min(1,abs(side)),1)
   if(!far){c.beginPath();for(const x of [-4,1,11,16]){c.moveTo(x+1.65,8.1);c.ellipse(x,8.1,1.65,1.75,0,0,T)}inked(D)}
   path('M-6 -4 Q-1 -1 5 -4 L10 0 Q22 1 21 6 Q19 10 -6 8 Q-9 5 -6 -4Z',grad(far?4:10,0,-4,0,9,shade(boot,.34),boot,shade(boot,-.32)),dark,1.8)
   path('M-7 4 Q2 7 21 5 L20 8 L-6 8Z',D)
   if(!far)path('M-5 -2 L-2 -1 L-3 3 L-6 3Z',kitDark)
   if(!far)lines([5,8,11].map(x=>[[x,-2+(x-5)*.49],[x-3,2+(x-5)*.23]]),D,1)
   restore()
   }
 }
 function arm({s,shoulder,elbow,hand,gesture},part){
   const near=gk||-s*sin(yaw)>-.45
   if(part===0){
     tube(shoulder,elbow,8.6,6.6,skin,null,near)
     tube(shoulder,mix(shoulder,elbow,.62),10.4,8.75,shirt,(l,r)=>{
       line([[s*5,-7],[s*7,5],[s*6,10]],trim,2.7)
       band(l-1.6,l+1.6,trim)
       if(s===1&&o.captain&&!gk){
         band(l-10,l,Y);text('C',0,l-1.6,9,D,null,1,'Arial')
       }
     },near,s===1&&o.captain&&!gk)
   return
   }
   if(part===1){
   tube(elbow,hand,6.35,4.35,gk?shirt:skin,(l,r)=>{
     if(!gk&&ink.includes(s===1?1:0)){
       if(s<0)tattoo(l,r,6,6+l*.42)
       else tattoo(l,r)
     }
   },near,!gk&&ink.includes(s===1?1:0)?(s<0?2:1):0)
   if(o.bands||gk){
     const len=hypot(hand[0]-elbow[0],hand[1]-elbow[1])
     if(len>8){
       at(...mix(elbow,hand,1-7.5/len),Math.atan2(elbow[0]-hand[0],hand[1]-elbow[1]))
       c.globalAlpha*=step(8,15,len)
       c.fillStyle=gk?W:'#ff8a1f';c.fillRect(-4.9,-2.5,9.8,5)
       restore()
     }
   }
   return
   }
   if(p.id==='serce'&&p.f>.94&&fc>.75)return
   const r=gk?(p.id==='catch'?s*.31:p.id==='punch'?s*.18:s*.44):0
   at(...hand,r,s*(cos(yaw)<-.15?-1:1),1)
   if(gesture==='glove'){
     c.translate(0,4)
     path('M-7 4 L-12 -4 Q-12 -9 -7 -6 L-6 -12 Q-6 -15 -3 -13 Q-1 -18 2 -14 Q5 -16 6 -12 Q10 -12 9 -7 L8 2 Q5 8 -7 4Z',W,D,1.9)
     path('M-5 -4 L5 -6 L4 1 L-3 2Z',Y)
     lines([-3,1,5].map(i=>[[i,-12],[i,-8]]),'#71879f',.78)
     line([[-6,4],[6,4]],dark,3)
   }else{
     if(gesture==='finger') {line([[0,1],[0,-17]],dark,6.6);line([[0,1],[0,-17]],skin,4)}
     oval(0,0,6.1,gesture==='open'?8:6.4,far?skin:grad(10,-4,-4,4,4,highlight,skin,shadow),outline(skin,q),1.55+q)
     if(!far){oval(-4,1,2.4,3.45,skin,shadow,.8,-.4);lines([[[0,3],[0,6]],[[3,2],[3,5]]],shadow,.93)}
   }
   restore()
 }
 function torso(){
   at(...trunk,lean,sx*thick,hypot(...trunk)/62)
   const out='M-10 -6 Q-25 -5 -27 4 L-21 25 L-20 47 L-23 56 Q0 63 23 56 L20 48 L21 25 L27 4 Q23 -5 10 -6Z'
   path(out,grad(far?10:26,-24,0,29,25,shade(shirt,.24),shirt,shade(shirt,-.37+.25*q)),outline(shirt,q),2.1+.7*q)
   // Every mark is cut to the shape of the shirt, so no mask is needed.
   let fl=sin(12*t)*p.speed*2
   if(!q)lines([-25,-18,-11,-4,3,10,17,24].map(x=>abs(x+.5)>20?[[x,1],[x+fl*.1,11]]:[[x,-4.4],[x+fl,56.4]]),'#061d5924',2)
   path('M8 -6 L10 -6 Q23 -5 27 4 L26.6 3 L21.4 2 L8.3 -3.1 Q7 -4 8 -6Z M-8 -6 L-10 -6 Q-25 -5 -27 4 L-26.6 3 L-21.4 2 L-8.3 -3.1 Q-7 -4 -8 -6Z',trim)
   if(!far){
     path('M23 10 L15 34 L19 55 L21.4 56.5 L23 56 L20 48 L21 25 L24.9 11.5Z M-23 10 L-15 34 L-19 55 L-21.4 56.5 L-23 56 L-20 47 L-21 25 L-24.9 11.5Z','#02143655')
     lines(S.map(s=>[[s*22.6,16.6],[s*18,37],[s*19,51]]),trim,1.6)
   }
   if(o.pattern===0)path('M11 -6 L17 -4.6 L17 57.6 Q14 58.4 11 58.7Z M-3 -6 L3 -6 L3 59.4 Q0 59.6 -3 59.4Z M-11 -6 L-17 -4.8 L-17 57.6 Q-14 58.4 -11 58.7Z',trim)
   if(o.pattern===3)path('M0 -6 L10 -6 Q23 -5 27 4 L21 25 L20 48 L23 56 Q11.5 59.5 0 59.5Z',trim)
   if(o.pattern===1)path('M-22.1 21 L22.1 21 L21 25 L20.65 33 L-20.65 33 L-21 25Z',trim)
   if(o.pattern===2)path('M21.4 -2.6 Q25.2 -.1 27 4 L26.4 6.3 L-20 46.8 L-20.6 34Z',trim)
   if(!far){
     path('M-20.2 43.9 L-9 48 L-20 46.4Z M-23 56 L-7 58 L12 50 L6 49 L20.2 44.3 L20 48 L23 56 Q0 63 -23 56Z','#06143756')
     path('M-19 31 L2 39 L-15 36Z M-18 25 L-13 9 L-19 13Z M14 41 L-4 49 L10 46Z','#ffffff21')
   }
   path('M-21.9 55.8 Q0 61.9 21.9 55.8',null,trim,2)
   if(abs(fc)>.15){
     c.translate((fc>0?5:7)*dir*Math.sign(fc),0)
     c.globalAlpha*=step(.17,.4,abs(fc))
     c.scale(min(1,abs(fc)/sx),1) // the print turns with the cloth
     if(fc<0){
       if(o.name&&q<.8)text(o.name,0,13,min(8,64/o.name.length),W,D,1.5,undefined,40)
       text(o.number,0,48,41+5*q,W,D,2.3+2*q)
     }else if(q<.8){
       c.globalAlpha*=1-step(.3,.8,q)
       text(o.number,-10,15,12,W,D,1.6)
       path('M5 6 L16 6 L15 14 L10.5 17 L6 14Z',trim,D,.9)
       path('M8 8 L13 8 L10 12 L13 12 L9 15 L10 11 L8 11Z',D)
       text('ONE TOUCH',-2*dir,31,9.6,W,D,1.4,undefined,36)
     }
   }
   restore()
   at(...neck,lean)
   const collar=lerp(4,16,step(-.8,.7,fc))
   line([[-9,-6],[-10,collar*.56],[0,collar],[10,collar*.56],[9,-6]],D,1.8,skin)
   // A star on one side and three short strokes on the other: a V in the middle read as a collar.
   if(ink.includes(2)){
     const x=lerp(-1,-5.4,fc),y=collar-9.4
     line(star89.map(([a,b])=>[x+a,y+b]),null,0,D)
     for(let i=0;i<3;i++)line([[3+i*2.1,collar-7-i*.9],[4.4+i*2.1,collar-11.4-i*.6]],D,1.1)
   }
   line([[-12,collar*.5],[0,collar],[12,collar*.5]],trim,4)
   restore()
 }
 function head(){
   const cut=o.cut,be=o.beard,jump=p.speed*1.6*sin(p.phase*2*T)
   at(...face,lean+p.tilt)
   // Long hair falls on both shoulders; under the chin the neck stays open.
   if(cut===3&&fz>-.3){at(-fx*4,jump*.8,0,1-.12*abs(fx),1-.2*abs(fx));path('M-26 -10 Q-32 18 -26 35 Q-18 38 -13 21 L13 21 Q18 38 26 35 Q32 18 26 -10Z',grad(far?5:12,0,-10,0,34,hair,shade(hair,-.25)),D,2.2);restore()}
   if(cut===4&&fz>-.12)oval(-fx*25,-23+jump,12,11,hair,D,2)
   const skull='M-24 -4 Q-25 -28 0 -28 Q26 -27 24 -4 L22 12 Q20 23 6 27 Q0 29 -6 27 Q-22 23 -23 10Z'
   const az=Math.atan2(fx,fz),proj=(v,r=23)=>r*sin(max(-PI/2,min(PI/2,az+v)))
   const nearEar=s=>cut===3?0:step(.1,.36,cos(az+s*1.62)) // it slides from the edge onto the side of the head
   for(let s of S){let g=nearEar(s)<1?step(.93,.18,s*fx):0
     if(g>0){oval(s*22,5,6*g,7.6*g,skin,D,1.9);if(!far)line([[s*24,4],[s*23,6]],D,.98)}
   }
   path(skull,skin,outline(skin,q*.7),2.6)

   const blink=far?1:1-.94*step(.065,0,abs((t+o.number*.042)%3.25-2.57))
   if(fz>-.5){
     for(let s of S){
       let v=cos(az+s*.44);if(v<=0)continue
       at(proj(s*.44,20),1,0,-s*min(1,v*1.65),1)
       c.globalAlpha*=step(0,.24,v)

       at(0,0,0,1,mood==='pain'||mood==='cheer'?.14:blink)
       path('M-6 -1 Q-2 -3 5 .4 Q5 6 -2 5 Q-5 5 -6 -1Z',W,D,1)
       oval(1,1.95,3.05,3.18,D);oval(2,.8,1,1,W)
       restore()
       if(mood==='pain')path('M-6 -3 L0 -4 L5 -7',null,hair,2.5)
       else if(mood==='happy'||mood==='cheer')path('M-6 -5 Q-2 -10 5 -6',null,hair,2.4)
       else path('M-8 -7 Q-4 -9 6 -5 L6 -2 L-4 -5Z',hair)
       restore()
     }
     at(proj(0),0,0,max(.01,fz+.22),1)
     path('M0 5 L-1 8 L1 8',null,D,1.1)
     restore()
   }
   if((be===1||be===2)&&abs(az)<2.13){
      // A low jawline, clipped at both sideburns. Never wrap onto the nape.
      at(0,0,0,fx<0?-1:1,1)
      const across=.54*step(0,1.57,abs(az))+.46*step(1.57,2.13,abs(az))
      const edge=lerp(-23,23,across)
      const far=22,span=far-edge
      if(be===2){
        const pts=[],from=[edge,12],to=[far,12+8*across],a=[edge+span*.23,21],b=[far-span*.19,20],low=[edge+span*.12,32],in90=[edge-3,20]
        for(let i=0;i<9;i++){const t=i/8,m=mix(a,b,t);pts.push(mix(mix(mix(from,a,t),m,t),mix(m,mix(b,to,t),t),t))}
        pts.push([24,30]);for(let i=0;i<5;i++){const t=i/5;pts.push(mix(mix(low,in90,t),mix(in90,from,t),t))}
        c.beginPath();for(const [x,y]of onFace(pts,fx<0?-1:1))c.lineTo(x,y);c.closePath()
        inked(hair)
      }else{
        for(let i=0;i<14;i++){
          let x=-21+i*3.2,y=21-(x*x)*.015+i%2*2
          if(x>edge)oval(x,y,1.04*step(0,3,x-edge),1.48,hair)
        }
      }
      restore()
   }
   if(fz>-.22){
     at(proj(0,20),0,0,sat(fz+.22),1)
     if(be===3||be===2)path('M-10 16 Q-6 10 0 12 Q7 10 10 16 L1 14 L0 13 L-1 14Z',hair)
     if(mood==='cheer'||mood==='pain'||mood==='happy'){
       at(0,15,0,1,mood==='happy'?.55:1)
       path('M-7 0 Q0 1 7 0 Q6 8 0 8 Q-6 8 -7 0',D);path('M-6 .4 L6 .4 L5 3 L-5 3Z',W);oval(0,6,3.5,1.45,'#ff7461');restore()
     }else path('M-5 16 L0 15.6 L5 16',null,D,1.24)
     restore()
   }

   if(cut!==6){
     at(-fx*2,jump*.65)

     if(cut===2){
       if(abs(az)>.05){hairShape(c,2,az);inked(hair)}
       // curls round the back of the head, hidden behind it from the front
       if(abs(az)>.3)for(const [v,y,r]of [[1.95,-5,7],[2.45,-6,7.4],[3.14,-6,7.4],[2.05,4,6.4],[2.4,8,6.2],[2.85,9,6.2],[3.43,9,6.2]])for(const s of S){
         const g=step(-.12,.35,cos(az+s*v));if(g>0){const x=24*sin(az+s*v);oval(x,y,r*g,r*g,hair);if(g>.9)pathRipple(x-1,y-2)}
       }
       oval(0,-22,24,12,hair)
       for(let i=-3;i<=3;i++){let x=i*7.4,y=-29+i*i*1.93;oval(x,y,7.8,8.7,hair);pathRipple(x-2,y-5)}
     }else{
       shaped(z=>cut===5?crestShape(z,az):hairShape(z,cut,az),far?hair:grad(cut===5?0:12,0,-36,8,-9,shade(hair,.19),hair,shade(hair,-.25)),D,2)
       if(cut===5){const e=-lerp(9,az<0?15:21,abs(sin(az)));line([[e,-23.6],[-4,-30],[-6.4,-26],[8,-30],[4,-24.4],[-7,-22.4]],null,0,'#fff2')}
       else path('M-19 -23.5 L-5 -29.8 L-8 -25.7 L11.5 -30.4 Q6 -23 -12 -22 L-9.3 -25.7Z','#fff2')
       if(!far&&cut===3&&abs(az)>.8)for(const v of [2,2.6,3.2,-2,-2.6]){const g=cos(az+v);if(g>.1){const x=23*sin(az+v);line([[x*.8,-18],[x,4],[x*1.05,30]],'#ffffff1c',1.6*g)}}
     }
     restore()
   }
   for(const s of S){const g=nearEar(s);if(g>0){
     // While it slides out from behind the hair only its outer part is drawn.
     const x=23*sin(az+s*1.62),w=5.6,m=x<0?PI:0,k=25-15*g-abs(x),part=v=>g<1?Math.acos(max(-1,min(1,k/v))):PI
     c.beginPath();c.ellipse(x,4,w,7.4,0,m-part(w),m+part(w));inked(skin,outline(skin,q*.7),1.8)
     if(!far){const v=part(w*.42),u=x<0?T:0,from=max(u-2.3,m-v),to=min(u+1.2,m+v);if(from<to){c.beginPath();c.ellipse(x,4,w*.42,3.3,0,from,to);inked(null,shadow,1.3)}}
   }}
   if(cut===4&&fz<=-.12){oval(-fx*25,-23+jump,12,11,hair,D,2);oval(-fx*25-3,-26+jump,6,4.4,shade(hair,.16))}

   if(p.exert){oval(18,9+wobble(),1.7,3,'#b3f4ff');oval(-20,5,1.1,2,'#b3f4ff')}
   function wobble(){return sin(t*5)*3}
   function pathRipple(x,y){if(!far)oval(x,y,3,1.3,'#ffffff26',null,0,-.43)}
   restore()
 }
 const order=sin(yaw)>0?[1,0]:[0,1]
 for(const i of order)leg(p.legs[i])
 if(gk){
   for(const l of p.arms)arm(l,0) // sleeves start behind the seam: the number and the crest stay visible
   torso()
   // Gloves above the eyes: the forearms rise behind the head, so the face stays visible.
   const high=l=>l.hand[1]<face[1]-6
   for(const l of p.arms)if(high(l))arm(l,1)
   head()
   for(const l of p.arms)if(!high(l))arm(l,1)
   heldBall?.()
   for(const l of p.arms)arm(l,2)
 }else{
   const reverse=cos(yaw)<0
   // Reveal the near sleeve along the shoulder seam. Fading the layer
   // would let the shirt number bleed through a solid armband.
   function reveal(coverage,draw){
     if(coverage<=0)return
     if(coverage>=1)return draw()
     const sign=sin(yaw)>0?-1:1,edge=trunk[0]+sign*(26*sx-75*coverage),sheet=c
     c=new Knife(sheet,sign,.03,sign*edge+.03*(trunk[1]+22));onto(c)
     draw()
     onto(c=sheet)
   }
   function paint(l,over){
     const cuff=armFront(yaw,l.s,true)
     // Running keeps the rule of the heading at the full front and back, where its arms are drawn
     // beside the shirt. Everywhere else the arm's own depth decides.
     const gait=['run','dribble','idle'].includes(p.id)||p.back>.5
     const palm=gait&&(reverse||cos(yaw)>.8)||!l.over?armFront(yaw,l.s):l.over>0?1:0
     const upper=()=>arm(l,0)
     const lower=()=>{arm(l,1);arm(l,2)}
     if(!over){
       if(!reverse&&cuff<1)upper()
       if(palm<1){
         if(reverse){arm(l,2);arm(l,1)}else lower()
       }
       if(reverse&&cuff<1)upper()
     }else{
       reveal(cuff,upper)
       reveal(palm,lower)
     }
   }
   for(const i of order)paint(p.arms[i],false)
   torso()
   const raised=p.id==='cisza'||p.id==='miss'
   if(raised)head()
   for(const i of order)paint(p.arms[i],true)
   if(!raised)head()
 }
 if(p.id==='serce'&&p.f>.94&&fc>.75)for(const s of S){
   const mid=mix(p.arms[0].hand,p.arms[1].hand,.5)
   at(...mid,0,s*fc,1)
   path('M0 -3 Q6 -12 12 -5 L15 1 L10 6 L0 12',null,D,6.4);path('M0 -3 Q6 -12 12 -5 L15 1 L10 6 L0 12',null,skin,4.5)
   restore()
 }

 restore()
}

// Invert the dive transform once. Glove centres, knees and feet come from the
// very same landmarks used by keeper.touches(), including the landing.
function keeperBody(t,rig,project,scale,save){
  const p=pose('parry',0,{yaw:0})
  const base=project(rig.hip),chest=project(rig.chest)
  const angle=Math.atan2(chest[0]-base[0],base[1]-chest[1])
  const local=point=>rot(project(point).map((v,i)=>(v-base[i])/scale),-angle)
  p.root=[0,0]
  p.roll=angle
  p.t=t
  p.tilt=-.08*angle
  p.id=save||'parry'
  p.trunk=local(rig.chest)
  p.face=local(rig.head)
  p.neck=mix(p.trunk,p.face,.3)
  rig.limbs.forEach(({knee,foot,shoulder,elbow,glove},i)=>{
    Object.assign(p.legs[i],{knee:local(knee),ankle:local(foot),shoeAngle:-angle*.27})
    Object.assign(p.arms[i],{shoulder:local(shoulder),elbow:local(elbow),hand:local(glove)})
  })
  return {base,body:p}
}

// A side volley opens the hip towards the camera, with the opposite
// foot planted. Lead with the knee, whip the boot through and recover.
function sideKick88(p,age,leftFoot){
  const sign=leftFoot?-1:1,load=step(-.19,-.045,age),hit=step(-.105,.005,age),follow=step(0,.19,age)
  const leg=p.legs.find(l=>l.s===(leftFoot?1:-1)),plant=p.legs.find(l=>l!==leg)
  const lean=sign*(-.14-.42*load+.28*follow)
  for(const key of ['trunk','face','neck'])p[key]=rot(p[key],lean-p.lean)
  p.lean=lean
  p.tilt=-lean*.63
  p.root=[-sign*(12*load-20*follow),-94-9*load+7*follow]
  const foot=[sign*(32+24*load+38*hit-102*follow),56-52*load-16*hit+5*follow]
  leg.ankle=foot
  leg.knee=[sign*(33+18*load-34*follow),18-31*load+7*hit-20*follow]
  leg.shoeAngle=sign*(1.15*(1-hit)-.31-.7*follow)
  plant.ankle=[-sign*12-p.root[0],-p.root[1]-10]
  plant.knee=[-sign*18+sign*11*follow,39]
  for(const arm of p.arms){
    const side=-arm.s,raised=side===-sign
    arm.shoulder=add(p.trunk,rot([side*20,6],lean))
    arm.elbow=add(arm.shoulder,[side*26,raised?-12:2-15*follow])
    arm.hand=add(arm.elbow,[side*(raised?19:23),raised?-19:-12-7*follow])
  }
}

// Match time starts at impact. Return to the *current* stride after the follow-through.
function fieldBody(t,options,action,age){
  const run=pose('run',t,options)
  const side=action==='sideVolley',end=side?.57:.41
  if(!action||age>=end)return run
  const head=action==='header'
  const p=pose(side?'volley':action,(head?1.02:.94)+age,side?{...options,yaw:PI+(options.leftFoot?1:-1)*(.51-.83*step(-.12,.21,age))}:options)
  if(side)sideKick88(p,age,options.leftFoot)
  if(head)p.root[1]+=p.lift // Jump height already belongs to the match engine.
  const u=step(side?.19:.13,end,age)
  if(side)p.yaw+=Math.atan2(sin(run.yaw-p.yaw),cos(run.yaw-p.yaw))*u
  for(const k of ['root','trunk','neck','face'])p[k]=mix(p[k],run[k],u)
  for(const k of ['lean','tilt','turn','look'])p[k]=lerp(p[k],run[k],u)
  for(const group of ['arms','legs'])p[group].forEach((a,i)=>{
    const target=run[group][i]
    for(const key in a){
      if(Array.isArray(a[key]))a[key]=mix(a[key],target[key],u)
      else if(typeof a[key]==='number')a[key]=lerp(a[key],target[key],u)
    }
  })
  p.t=t
  p.back=u
  p.speed=run.speed*u
  p.phase=run.phase
  return p
}

return {moves,pose,anchor,armFront,hairEdge,drawPlayer,keeperBody,fieldBody}
})();
modules.studio88=(()=>{
const {pose,drawPlayer} = modules.player2d;

// Work on a private fitting. Pricing and ownership remain in look48.
function fitting88(player,choices,price){
 const draft={...player,ink:[...player.ink]}
 const changes=()=>Object.keys(choices).flatMap(k=>k==='ink'
   ? draft.ink.filter(i=>!player.ink.includes(i)).map(i=>[k,i])
   : draft[k]===player[k]?[]:[[k,draft[k]]])
 function choose(key,i){
   if(!Array.isArray(choices[key])||!Number.isInteger(i)||!choices[key][i])return
   if(key==='ink'){
     if(!player.ink.includes(i))draft.ink=draft.ink.includes(i)?draft.ink.filter(j=>j!==i):[...draft.ink,i]
   }else draft[key]=key==='hair'?choices.hair[i]:i
 }
 return {draft,choose,changes,total:()=>changes().reduce((sum,[k])=>sum+Math.round(100*price(k)),0)/100,
   reset:()=>Object.assign(draft,player,{ink:[...player.ink]})}
}
const names={cut:'Fryzura',hair:'Kolor',beard:'Zarost',ink:'Tatuaże'}
const colors=['Czarne','Brązowe','Rude','Jasnobrązowe','Blond','Platynowe']
const icon=path=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
const tools=(k,name,path)=>'<button type="button" aria-label="'+name+'" data-tool="'+k+'">'+icon(path)+'</button>'
const zoomed=close=>'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L21 21M7 10H13'+(close?'':'M10 7V13')
// He blinks every 3.25 s, each shirt number at its own moment. A picture that stands still
// is taken with open eyes.
const shut=(t,number)=>Math.abs((t+number*.042)%3.25-2.57)<.1
const still89=(t,number)=>shut(t,number)?t+.2:t
// A shirt without a print. The rig puts the number, the crest and the name of the game on the
// front one after another, so from the first letter on the paint is clear, until the rig gives
// the canvas back after the shirt.
function plain89(g){g.fillText=g.strokeText=()=>{g.globalAlpha=0};return g}
// The portrait of the creator: head and shoulders in a plain grey training top.
function portrait(cv,look){
 const k=Math.min(cv.clientWidth/90,cv.clientHeight/114)*Math.min(3,devicePixelRatio)||3
 cv.width=Math.round(90*k);cv.height=Math.round(114*k)
 const g=plain89(cv.getContext('2d'))
 g.scale(k,k)
 g.beginPath();g.arc(45,58,44,0,7);g.fillStyle='#204879';g.fill()
 g.translate(45,58);g.scale(1.2,1.2);g.translate(0,190)
 drawPlayer(g,pose('idle',0,{yaw:.19}),{...look,ink:[],number:0,shirt:'#66768d',trim:'#a9b7ca'},'day')
}
// memo keeps what must outlive a redraw of the page: the draft, the tab, the turn, the zoom
// and the place of the row.
function mount(el,{player,choices,price,cashLabel,apply,balance,available,memo={}}){
 const fit=fitting88(player,choices,price),model=fit.draft
 for(const [k,v] of memo.changes||[])fit.choose(k,k==='hair'?choices.hair.indexOf(v):v)
 let key=memo.key||'cut',yaw=memo.yaw??.12,target=yaw,close=!!memo.close,drag,frame=0,visible=true,last=0,clock=0,awake=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const get=s=>el.querySelector(s)
 const identity=el.firstElementChild
 el.innerHTML='<div class="field88 a-pusty-stadion"><b aria-hidden="true">#'+Number(player.number)+'</b>'+
 '<canvas role="img" aria-label="Podgląd zawodnika"></canvas>'+
 tools('prev','Obróć w lewo','M15 5L8 12L15 19')+tools('next','Obróć w prawo','M9 5L16 12L9 19')+
 tools('zoom',close?'Cała sylwetka':'Zbliżenie',zoomed(close))+'</div>'+
 '<div class="controls88"><div class="tabs88" role="group" aria-label="Wygląd">'+Object.entries(names).map(([k,label])=>'<button type="button" data-id="fit89'+k+'" data-kind="'+k+'">'+label+'</button>').join('')+'</div>'+
 '<div class="picks88" role="group"></div><div class="bill88"><span role="status"></span>'+
 tools('reset','Cofnij zmiany','M3 5V11H9M3 11A9 9 0 1 1 6 19')+'<button type="button" data-tool="apply"></button></div>'+
 '<small>Zmiany widać na boisku. Wygląd nie daje przewagi, a tatuaż zostaje na zawsze.</small></div>'
 get('.field88').prepend(identity)
 const cv=get('canvas'),ctx=cv.getContext('2d'),picks=get('.picks88'),ok=get('[data-tool=apply]'),reset=get('[data-tool=reset]')
 function render(){
   const w=cv.width,h=cv.height
   ctx.clearRect(0,0,w,h)
   ctx.save()
   const scale=h/(close?114:263)
   ctx.translate(w/2,h*(close?2.08:.93))
   ctx.scale(scale,scale)
   if(!close){
     ctx.beginPath();ctx.ellipse(0,0,66,9,0,0,7);ctx.fillStyle='#06112777';ctx.fill()
     ctx.strokeStyle='#c8fffa99';ctx.lineWidth=1;ctx.stroke()
   }
   drawPlayer(ctx,pose('idle',reduced.matches?still89(0,model.number):clock,{yaw}),model,'night')
   ctx.restore()
 }
 // He breathes for a few seconds after the last touch, slows down and stands still with open
 // eyes, so a Profile that is only being read costs no battery. Under a dialog he stops at once.
 function paint(time){
   frame=0
   if(!visible||document.hidden||!el.isConnected)return
   const calm=reduced.matches||!!document.querySelector('dialog[open]'),turning=!drag&&Math.abs(target-yaw)>.001
   const gap=Math.max(0,time-last),dt=Math.min(gap,50),left=awake-time,blink=shut(clock,model.number)
   if(!drag&&!turning&&!calm&&gap<32){frame=requestAnimationFrame(paint);return}
   last=time
   yaw=turning&&!calm?yaw+(target-yaw)*(1-Math.exp(-dt/75)):target
   clock+=dt/1000*(blink?1:Math.max(0,Math.min(1,left/1200)))
   const more=!calm&&(turning||blink||left>0)
   if(!more)clock=still89(clock,model.number)
   render()
   if(more)frame=requestAnimationFrame(paint)
 }
 const stop=()=>{cancelAnimationFrame(frame);frame=0}
 function refresh(){memo.yaw=target;awake=performance.now()+8000;if(!frame&&visible)frame=requestAnimationFrame(paint)}
 const resize=new ResizeObserver(()=>{
   const d=Math.min(3,devicePixelRatio)
   if(!cv.clientWidth)return
   cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);render();refresh()
 })
 resize.observe(cv)
 const observer=new IntersectionObserver(all=>{visible=all.at(-1).isIntersecting;visible?refresh():stop()})
 observer.observe(cv)
 const wake=()=>document.hidden?stop():refresh()
 reduced.addEventListener('change',refresh)
 document.addEventListener('visibilitychange',wake)
 document.addEventListener('close',wake,true) // a dialog over the page was closed
 cv.onpointerdown=e=>{
   if(!e.isPrimary)return
   cv.setPointerCapture(e.pointerId);drag={x:e.clientX,yaw};target=yaw;refresh()
 }
 cv.onpointermove=e=>{if(drag&&e.isPrimary){target=drag.yaw+(e.clientX-drag.x)*Math.PI*2/cv.clientWidth;refresh()}}
 cv.onlostpointercapture=()=>{drag=null}
 const free=box=>{for(const old of box.querySelectorAll('canvas'))old.width=old.height=0}
 function list(){
   const backdrop=key==='ink'?'tatuaz':'fryzjer'
   get('.tabs88').className='tabs88 a-'+backdrop
   for(const b of el.querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',b.dataset.kind===key)
   picks.dataset.list=key;picks.setAttribute('aria-label',names[key])
   free(picks)
   picks.innerHTML=choices[key].map((v,i)=>{
     const hair=key==='hair',owned=key==='ink'&&player.ink.includes(i)
     const tile=hair?'<i style="background:'+v+'"></i>':'<canvas width="192" height="144" aria-hidden="true"></canvas><span>'+v+'</span>'
     return '<button type="button" data-id="style48'+key+i+'" data-pick="'+i+'"'+(hair?' aria-label="'+colors[i]+'"':'')+(owned?' disabled':'')+'>'+tile+'</button>'
   }).join('')
   for(const [i,tile] of [...picks.children].entries()){
     if(key==='hair')break
     const g=plain89(tile.querySelector('canvas').getContext('2d')),ink=key==='ink'
     const [x,y,size]=ink?[[-33,117,43],[33,118,46],[0,161,30],[3,45,54]][i]:[0,199,78]
     const opt=ink?{...model,ink:[i]}:{...model,[key]:i,shirt:'#66768d',trim:'#66768d',pattern:0}
     g.translate(96,72);g.scale(144/size,144/size);g.translate(-x,y)
     drawPlayer(g,pose('idle',still89(0,model.number),{yaw:ink?0:.19}),opt,'night')
   }
   sync()
   // On a small phone the row slides: what he has now must be in sight.
   picks.scrollLeft=memo.at||0
   const on=picks.querySelector('[aria-pressed=true]')?.getBoundingClientRect(),row=picks.getBoundingClientRect()
   if(on&&(on.left<row.left-1||on.right>row.right+1))picks.scrollLeft+=(on.left+on.right-row.left-row.right)/2
 }
 function sync(){
   const changes=memo.changes=fit.changes(),cost=fit.total(),newInk=changes.some(([k])=>k==='ink')
   for(const [i,tile] of [...picks.children].entries()){
     const on=key==='ink'?model.ink.includes(i):key==='hair'?model.hair===choices.hair[i]:model[key]===i
     tile.setAttribute('aria-pressed',on)
   }
   const due=cost>balance()
   ok.disabled=!changes.length||due||!available()
   reset.hidden=!changes.length
   ok.textContent=changes.length?'Zastosuj · '+cashLabel(cost):'Zmiana · '+cashLabel(price(key))
   get('[role=status]').textContent=!available()?'Zmiany poza meczem':due?'Brakuje '+cashLabel(cost-balance()):newInk||key==='ink'&&!changes.length?'Tatuaż na stałe':changes.length?'Zmiany · '+changes.length:key==='hair'?colors[choices.hair.indexOf(model.hair)]||'Kolor włosów':choices[key][model[key]]
   refresh()
 }
 picks.onscroll=()=>{memo.at=picks.scrollLeft}
 el.onclick=e=>{
   const b=e.target.closest('button')
   if(!b||b.disabled)return
   e.stopPropagation()
   const {tool,kind,pick}=b.dataset
   if(kind){
     if(kind==='ink'&&close)get('[data-tool=zoom]').click()
     if(kind!==key)memo.at=0
     memo.key=key=kind;list()
   }
   if(pick!=null){fit.choose(key,+pick);sync()}
   if(tool==='prev'||tool==='next'){target=Math.round(target/(Math.PI/4)+(tool==='prev'?-1:1))*Math.PI/4;refresh()}
   if(tool==='zoom'){
     memo.close=close=!close
     b.setAttribute('aria-label',close?'Cała sylwetka':'Zbliżenie')
     b.querySelector('path').setAttribute('d',zoomed(close))
     refresh()
   }
   if(tool==='reset'){fit.reset();list();get('[data-kind="'+key+'"]').focus({preventScroll:true})}
   if(tool==='apply'&&available()&&fit.total()<=balance()&&fit.changes().length){
     const list=fit.changes()
     ok.disabled=true;memo.changes=[];apply(list)
   }
 }
 list()
 return ()=>{
   stop();observer.disconnect();resize.disconnect();el.onclick=null
   reduced.removeEventListener('change',refresh)
   document.removeEventListener('visibilitychange',wake)
   document.removeEventListener('close',wake,true)
   free(el) // the phone has little room for canvases, so it does not wait for the garbage collector
 }
}

return {fitting88,still89,plain89,portrait,mount}
})();
return modules.studio88})();