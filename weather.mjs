// Fixed match fronts. A sub-action in the same minute always shares the surface.
const surfaces={
 clear:['Słońce',.53,.91,2.35],mist:['Mgła',.48,.93,2.15],
 rain:['Deszcz',.41,.96,1.88],storm:['Ulewa',.29,.83,3.35],
 snow:['Śnieg',.33,.79,4.35],wet:['Po deszczu',.45,.95,2.05]
}
const fronts=['clear clear mist','mist clear clear','clear rain wet','mist rain storm','rain storm rain','rain wet clear','snow snow snow','wet rain wet','clear clear clear']
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
// Climate of the host country. Average afternoon temperature in °C from January
// to December, chance of rain in the winter and summer half-year, chance of fog.
const zones31={
 polska:['0 2 7 13 18 22 24 24 19 13 6 2',.36,.34,.13],niemcy:['3 5 9 14 19 22 24 24 20 14 8 4',.4,.34,.11],
 anglia:['7 8 11 13 16 19 22 21 19 15 11 8',.5,.38,.09],francja:['6 8 12 15 19 23 26 26 22 16 11 7',.41,.27,.09],
 hiszpania:['12 14 17 19 23 28 32 31 27 21 16 12',.27,.1,.04],wlochy:['9 11 15 18 23 27 31 30 26 20 14 10',.34,.17,.1],
 polnoc:['-3 -2 2 8 15 19 22 20 14 8 3 -1',.4,.36,.09],wyspy:['3 3 4 7 10 13 15 14 11 8 5 3',.55,.42,.12],
 wschod:['-3 -2 4 13 20 23 26 25 19 12 4 -1',.35,.31,.12],balkany:['4 6 12 17 22 26 29 29 24 18 11 5',.33,.24,.1],
 srodziemne:['13 14 16 20 25 29 32 32 28 24 19 15',.36,.05,.03],kaukaz:['4 6 11 17 22 27 31 31 26 19 11 6',.25,.22,.08],
 tropiki:['30 30 31 31 30 30 29 29 29 30 30 30',.3,.48,.01],pustynia:['19 21 25 30 34 37 38 38 35 31 25 21',.08,.01,.03],
 poludnie:['28 27 25 22 18 15 15 17 19 22 25 27',.24,.3,.06],amerykaN:['7 9 14 19 24 29 31 30 27 21 14 9',.31,.3,.06],
 azja:['6 8 13 18 23 26 30 31 27 22 16 10',.2,.43,.04],
 // v83: cool highlands, the monsoon, the edge of the Sahara and the islands of the far south.
 wyzyna:['24 25 25 23 22 21 20 21 23 24 23 23',.24,.4,.05],monsun:['27 29 32 34 34 33 32 31 32 31 29 27',.1,.55,.03],
 sahel:['32 35 38 40 39 36 32 31 33 36 35 32',.01,.3,.02],wyspyP:['24 24 22 19 16 14 13 14 16 17 19 22',.38,.33,.06]
}
const homes31={
 polska:'Polska Czechy Słowacja Węgry Austria Szwajcaria Liechtenstein',niemcy:'Niemcy Dania Luksemburg',
 anglia:'Anglia Walia Szkocja Irlandia Irlandia_Północna Holandia Belgia',francja:'Francja Andora',hiszpania:'Hiszpania Portugalia Gibraltar',
 wlochy:'Włochy San_Marino',polnoc:'Norwegia Szwecja Finlandia Estonia Łotwa Litwa',wyspy:'Islandia Wyspy_Owcze',
 wschod:'Białoruś Ukraina Mołdawia Kazachstan',balkany:'Serbia Bułgaria Rumunia Bośnia_i_Hercegowina Kosowo Macedonia_Północna Słowenia Chorwacja',
 srodziemne:'Grecja Cypr Malta Izrael Turcja Albania Czarnogóra Tunezja Maroko Algieria',kaukaz:'Gruzja Armenia Azerbejdżan Uzbekistan Iran',
 tropiki:'Brazylia Kolumbia Ekwador Peru Kostaryka Panama Jamajka Nigeria Ghana Kamerun Senegal Wybrzeże_Kości_Słoniowej',
 pustynia:'Katar Arabia_Saudyjska Egipt',poludnie:'Argentyna Urugwaj Chile Paragwaj Australia',amerykaN:'USA Meksyk Kanada',azja:'Japonia Korea_Południowa'
}
const zoneOf31=new Map(Object.entries(homes31).flatMap(([zone,names])=>names.split(' ').map(n=>[n.replaceAll('_',' '),zone])))
// A country that is not on the list brings the name of its climate with it.
const zoneAt=place=>zones31[zoneOf31.get(place.country)||place.zone||'polska']
// Season 1 starts on 1 July 2026. v83: a step of the calendar is a day of the real season:
// the leagues begin in the middle of August, the first half ends before Christmas, the
// leagues end in May, the continents play from 9 June, the final of the world is on 21 July.
const days83=[[0,38],[10,45],[230,172],[250,191],[470,323],[508,343],[578,385]]
export function matchDay31(season,date){
 const i=Math.max(1,days83.findIndex(([d],k)=>k&&(date<=d||k===days83.length-1))),[a,from]=days83[i-1],[b,to]=days83[i]
 const day=Math.round(from+(date-a)*(to-from)/(b-a)),year=2026+season
 // The second half counts from New Year, so a leap year moves nothing after February.
 return day<184?new Date(Date.UTC(year-1,6,1+day)):new Date(Date.UTC(year,0,day-183+(year%4===0&&day>242?1:0)))
}
export function placeOf31(country,day){
 return {country,month:day.getUTCMonth(),day:day.getUTCDate()}
}
// Average for the exact day, blended between the middles of two months.
export function average31(place){
 const {month,day=15}=place,values=zoneAt(place)[0].split(' ').map(Number)
 const shift=(day-15)/30,next=(month+(shift<0?11:1))%12
 return values[month]*(1-Math.abs(shift))+values[next]*Math.abs(shift)
}
function local31(mix,place,period){
 // v49: an event announced the weather of this match.
 if(place.heat49)return {sky:'clear',hour:['Rano','Zachód','Rano'][mix(2)%3],temp:35}
 if(place.rain49)return {sky:['rain','rain','wet'][period],hour:['Rano','Zachód','Noc'][mix(2)%3],temp:Math.max(3,Math.round(average31(place)))}
 const zone=zoneAt(place),mean=average31(place)
 const summer=place.month>3&&place.month<10
 const south=zone===zones31.poludnie||zone===zones31.wyspyP
 const hour=['Rano','Zachód','Noc'][mean>27?1+mix(2)%2:mix(2)%3]
 const temp=Math.round(mean+(mix(21)%1000)/1000*8-4-(hour==='Noc'?3:hour==='Zachód'?1:0))
 const roll=(mix(1)%1000)/1000,wet=zone[summer!==south?2:1],variant=mix(22)
 let sky='clear'
 if(roll<wet){
   // Snow needs a cold day in the cold part of the year.
   if(mean<=5&&temp<=1)sky='snow'
   else{
     sky=['rain rain wet','clear rain wet','rain wet clear','wet rain rain','rain storm wet','mist rain wet'][variant%6].split(' ')[period]
     if(sky==='storm'&&temp<9)sky='rain'
     if(sky==='mist'&&mean>20)sky='clear'
   }
 }else if(roll<wet+zone[3]*(mean<14?1.6:.4))sky=period<2?'mist':'clear'
 return {sky,hour,temp}
}
export function climate(seed,minute,place=null){
 const mix=n=>{let v=(seed+Math.imul(n,0x9e3779b9))>>>0;v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b);return (v^(v>>>16))>>>0}
 const period=minute<32?0:minute<64?1:2
 const {sky,hour,temp}=place?local31(mix,place,period):{sky:fronts[mix(1)%fronts.length].split(' ')[period],hour:['Rano','Zachód','Noc'][mix(2)%3]}
 const [label,bounce,skid,friction]=surfaces[sky]
 const base=(mix(3)%11)-5, gust=(mix(4+Math.floor(minute/10))%7)-3
 const wind=clamp(base+gust+(sky==='storm'?Math.sign(base||1)*4:0),-11,11)
 return {...(temp==null?{}:{temp}),sky,hour,wind,bounce,skid,friction,label:sky==='clear'&&hour!=='Rano'?'Pogodnie':label}
}
export function skyCell(env,game){
 const row=game.theme?3:game.venue==='village'?0:game.venue==='town'?1:2
 const col=env.sky==='snow'?3:['storm','rain','wet'].includes(env.sky)?2:env.hour==='Zachód'?1:0
 return (col*33+0.5)+'% '+(row*33+0.5)+'%'
}
export function windText(w){
 return w.hour+' · '+w.label+(w.temp==null?'':' · '+String(w.temp).replace('-','−')+'°C')+(w.wind?'  '+(w.wind<0?'←':'→')+' '+Math.abs(w.wind)+' m/s':' · bez wiatru')
}
// One small sign for the sky, drawn in the style of the menu icons.
export function skyIcon361({sky,hour}){
 const moon='M19 14A8 8 0 1 1 10 4A6.5 6.5 0 0 0 19 14Z',sun='M12 8A4 4 0 1 0 12 16A4 4 0 0 0 12 8Z M12 2V4 M12 20V22 M2 12H4 M20 12H22 M5 5L6.4 6.4 M17.6 17.6L19 19 M5 19L6.4 17.6 M17.6 6.4L19 5'
 const cloud='M7 15H17A3.6 3.6 0 0 0 17.4 7.8A5.5 5.5 0 0 0 6.8 8.6A3.3 3.3 0 0 0 7 15Z '
 const d={clear:hour==='Noc'?moon:sun,mist:'M4 8H17 M7 12H20 M4 16H15 M9 20H18',rain:cloud+'M9 18L8 21 M13 18L12 21 M17 18L16 21',storm:cloud+'M13 16L10 20H14L11 23',snow:cloud+'M8 19V19.1 M12 21V21.1 M16 19V19.1',wet:cloud+'M5 20H19'}[sky]||sun
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>'
}
export function sceneLight(c,w,h,env,close=false,stamp=performance.now()){
 if(!env)return
 const {sky,hour,wind}=env,time=stamp/1000
 const snow=sky==='snow',rain=sky==='rain'||sky==='storm',wet=rain||sky==='wet'
 const dark=hour==='Noc',sunset=hour==='Zachód',fog=sky==='mist'
 c.save()
 const wash=c.createLinearGradient(0,0,0,h)
 const light=dark?'#041034':sunset?'#ff9d4a':'#ffeba0'
 wash.addColorStop(0,light+(dark?'ef':sunset?'96':'55'))
 if(sunset&&!close)wash.addColorStop(.17,light+'42')
 wash.addColorStop(.36,light+(dark?'48':sunset?'1c':'22'))
 wash.addColorStop(1,dark?'#03174056':sunset?'#2a1f5a26':'#216e5b03')
 c.fillStyle=wash;c.fillRect(-w,-2*h,3*w,4*h)
 if(!close){
  c.globalCompositeOperation='screen'
  for(const x of dark?[w*.09,w*.91]:[sunset?w*.81:w*.17]){
   const y=h*(sunset?.105:.083),d=Math.min(w,h)*.47
   const glow=c.createRadialGradient(x,y,1,x,y,d)
   glow.addColorStop(0,dark?'#ffffffee':'#fff9c7');glow.addColorStop(.14,dark?'#a7d8ff88':'#ffbf6088');glow.addColorStop(1,'#ffffff00')
   c.fillStyle=glow;c.fillRect(x-d,y-d,d*2,d*2)
   if(dark){
    c.fillStyle='#efffff'
    for(let i=0;i<5;i++)for(let j=0;j<2;j++)c.fillRect(x-16+i*7,y+j*6,5,4)
    const beam=c.createLinearGradient(0,y,0,h*.8)
    beam.addColorStop(0,'#def4ff44');beam.addColorStop(1,'#90cbff00')
    c.fillStyle=beam;c.beginPath();c.moveTo(x-15,y);c.lineTo(x+15,y);c.lineTo(w-x,h*.83);c.lineTo(w*.5,h*.85);c.fill()
   }else if(!rain&&!snow){c.fillStyle='#fff5cd';c.beginPath();c.arc(x,y,10,0,Math.PI*2);c.fill()}
  }
  c.globalCompositeOperation='source-over'
 }
 if(fog||snow||wet){
  const g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,fog?'#dceef68a':snow?'#bccfe931':'#0a1e4855')
  g.addColorStop(.55,fog?'#c5dfec44':snow?'#dfedff33':'#061b401d')
  g.addColorStop(1,snow?'#edf7ff51':'#38baff08')
  c.fillStyle=g;c.fillRect(-w,-2*h,3*w,4*h)
 }
 // Moving banks of mist and reflected light fall behind athletes.
 if(fog||sky==='storm'){
   for(let j=0;j<4;j++){
     const x=w*(.5+.62*Math.sin(time*(.07+Math.abs(wind)*.009)+j*2))
     const y=h*(.12+j*.115),radius=w*.72
     const bank=c.createRadialGradient(x,y,0,x,y,radius)
     bank.addColorStop(0,fog?'#e4f6ff56':'#03244372')
     bank.addColorStop(1,'#bcddee00')
     c.fillStyle=bank;c.fillRect(-w,-2*h,3*w,4*h)
   }
 }
 c.restore()
 if(close)precipitation(c,w,h,env,true,stamp)
}
// Cache grain and irregular frost patches. Only ripples and falling particles
// are animated, so the grass itself does not shimmer from frame to frame.
let frost
function snowCover(){
 if(frost)return frost
 frost=document.createElement('canvas')
 frost.width=512;frost.height=768
 const g=frost.getContext('2d')
 let seed=1209
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<620;i++){
   const x=rand()*512,y=rand()*768,r=rand()*55+8
   const mist=g.createRadialGradient(x,y,0,x,y,r)
   mist.addColorStop(0,i%3?'#fffaff39':'#31586733')
   mist.addColorStop(1,'#ffffff00')
   g.fillStyle=mist;g.fillRect(x-r,y-r,r*2,r*2)
 }
 for(let i=0;i<44000;i++){
   g.fillStyle=i%3?'#ffffff66':'#2746543a'
   g.fillRect(rand()*512,rand()*768,rand()*3+.6,rand()*1.5)
 }
 return frost
}
export function turf(c,w,h,env,horizon,project,duel=false,stamp=performance.now(),rings=true){
 if(!env)return
 const {sky,hour}=env
 const snow=sky==='snow',wet=['rain','storm','wet'].includes(sky)
 c.save()
 c.beginPath();c.rect(-w,horizon,3*w,2*h);c.clip()
 const tint=c.createLinearGradient(0,horizon,0,h)
 const colors=snow?['#dfeef2b8','#c4dfed90']:wet?['#00142d88','#00314c60']:hour==='Zachód'?['#2f8a3c3d','#0c3a4a38']:hour==='Noc'?['#021532a8','#0816385e']:['#fff07b39','#50740c22']
 tint.addColorStop(0,colors[0]);tint.addColorStop(1,colors[1]);c.fillStyle=tint;c.fillRect(-w,horizon,3*w,2*h)
 // The low sun rakes across the grass from the right. It gilds the pitch and
 // leaves it green, so players, lines and the ball keep their contrast.
 if(hour==='Zachód'&&!wet&&!snow){
   const sun=c.createLinearGradient(w,horizon,w*.05,h*.86)
   sun.addColorStop(0,'#ffd27052');sun.addColorStop(.42,'#ffb84a1c');sun.addColorStop(1,'#ffb84a00')
   c.fillStyle=sun;c.fillRect(-w,horizon,3*w,2*h)
 }
 if(hour==='Noc'||wet){
   for(const f of [.12,.88]){
     const x=w*f
     const pool=c.createRadialGradient(x,h*.48,1,x,h*.48,h*.51)
     pool.addColorStop(0,hour==='Noc'?'#86ffdf46':'#abdafa23');pool.addColorStop(1,'#70ffff00')
     c.fillStyle=pool;c.fillRect(0,horizon,w,h)
   }
 }
 if(snow&&typeof document!=='undefined'){
   c.drawImage(snowCover(),0,horizon,w,h-horizon)
 }
 if(wet){
   for(let i=1;i<=(duel?44:430);i++){
     const a=(i*.618034)%1,b=(i*i*.41721)%1
     const [x,y]=project?project((a-.5)*(duel?12:68),duel?6+b*20:b*105):[w*a,horizon+(h-horizon)*b]
     if(y<horizon||y>h||x<0||x>w)continue
     const shimmer=hour==='Noc'&&Math.abs(Math.abs(a-.5)-.38)<.09
     c.fillStyle=shimmer?'#c3eeff50':'#a3d8ef22'
     for(let k=0;k<4;k++){
       const r=(.2+b)*(3+4*Math.sin(i+k)+5)
       c.fillRect(x-r+4*Math.cos(k+i),y+k*1.6,2*r,.9)
     }
   }
 }
 c.restore()
 if(rings)splashes90(c,w,h,env,horizon,project,duel,stamp)
}
// Rings of the rain on the grass. They live on when the pitch under them is a copied picture.
export function splashes90(c,w,h,env,horizon,project,duel=false,stamp=performance.now()){
 const sky=env?.sky
 if(sky!=='rain'&&sky!=='storm')return
 c.save();c.lineWidth=.85
 for(let i=1;i<=(duel?44:430);i++){
   const a=(i*.618034)%1,b=(i*i*.41721)%1
   const [x,y]=project?project((a-.5)*(duel?12:68),duel?6+b*20:b*105):[w*a,horizon+(h-horizon)*b]
   if(y<horizon||y>h||x<0||x>w)continue
   const age=(stamp/1000*(sky==='storm'?2.4:1.55)+i*.473)%1
   c.strokeStyle='rgba(195,236,255,'+(.45*(1-age))+')'
   c.beginPath();c.ellipse(x,y,age*(4+7*b),age*(1+3*b),0,0,Math.PI*2);c.stroke()
 }
 c.restore()
}
const drops=Array.from({length:326},(_,i)=>{
 const frac=n=>n-Math.floor(n)
 return [frac(Math.sin(i*129.1)*4357),frac(Math.sin(i*54.9)*9283),frac(Math.sin(i*77.2)*639)]
})
// v45: the height of the cutout of the phone, drawn letters keep below it.
let top45=0
export function safe45(px){if(px!==undefined)top45=px||0;return top45}
export function precipitation(c,w,h,env,close=false,stamp=performance.now()){
 if(!env)return
 c.save()
 const {sky,wind}=env,time=stamp/1000
 const snow=sky==='snow',rain=sky==='rain'||sky==='storm'
 const count=snow?185:rain?(sky==='storm'?325:164):0
 for(let i=1;i<=count;i++){
   const [u,v,depth]=drops[i],z=.31+depth*1.21
   const drift=wind*time*(snow?26:44)*z+Math.sin(time*1.6+i)*z*(snow?13:1)
   const x=((u*(w+50)+drift)%(w+50)+w+50)%(w+50)-25
   const y=(v*(h+70)+time*(snow?58:558)*z)%(h+70)-35
   if(snow){
     c.fillStyle=i%6?'#ffffffb5':'#eaf9ff61'
     c.beginPath();c.arc(x,y,z*(i%6?1.35:2.9),0,Math.PI*2);c.fill()
   }else{
     c.strokeStyle=i%4?'#bef1ff47':'#e6faff77'
     c.lineWidth=z*.84;c.beginPath();c.moveTo(x,y);c.lineTo(x+wind*z*1.45,y+18*z);c.stroke()
   }
 }
 if(close){
   c.font='700 14px system-ui'
   const text=windText(env),half=Math.max(117,c.measureText(text).width/2+14)
   const y=Math.max(h*.07,top45+26)
   c.fillStyle='#08152dd9';c.fillRect(w/2-half,y-18,half*2,28)
   c.textAlign='center';c.fillStyle='#e5ff86';c.fillText(text,w/2,y+1)
 }
 c.restore()
}
