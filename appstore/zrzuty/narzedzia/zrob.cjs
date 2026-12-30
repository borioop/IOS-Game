// The store pictures of ONE TOUCH: real screens of the game, cut by slanted lime lines, under one short caption.
//   ./run.sh zrob.cjs [pl|en|de…|all] [picture, a regexp such as 01 or 0[1-3]]
//   (nothing)  1320 x 2868  App Store, phone      -> <language>/01.jpg … 10.jpg
//   PAD=1      2064 x 2752  App Store, tablet     -> pad/<language>/
//   DUO=1      2007 x 2853  App Store, open phone -> duo/<language>/
//   PLAY=1     1080 x 1920  Google Play           -> play/<language>/     (PLAY=2: 1620 x 2880 -> play2/<language>/)
//   OUT=<folder>  another place for the pictures
// Captures: zrzuty/<name>.png, or zrzuty/<language>/<name>.png when the game shows words in them. A capture made for
// another size lies in zrzuty/pad, zrzuty/duo or zrzuty/play and is taken first. Nothing is painted over a capture
// but the white labels of the table below. A new language needs its words in the table and its captures.
const {chromium}=require('playwright'),fs=require('node:fs'),{join}=require('node:path')
const JEZYKI=['pl','en','de','es','fr','it','pt','nl','tr','id']
const env=process.env,kind=env.PAD?'pad':env.DUO?'duo':env.PLAY?'play':'tel'
const [W,H]={tel:[1320,2868],pad:[2064,2752],duo:[2007,2853],play:env.PLAY==='2'?[1620,2880]:[1080,1920]}[kind]
const langs=!process.argv[2]||process.argv[2]==='all'?JEZYKI:[process.argv[2]],only=process.argv[3]&&new RegExp(process.argv[3])
const GRA=join(__dirname,'gra'),CAPS=join(__dirname,'zrzuty')
// The words of a language: slowa/<language>.json {"01":[tag,"headline|second line",[labels]], …} (pl and en stand in the table below).
// The layout of a size: uklad/<tel|pad|duo|play>.cjs {'02':{czesci:[…],nazwy:[…],chip,de:{czesci,nazwy,chip}, …}}, merged piece by piece
// over the table; {'02':{calosc:{czesci:[…],nazwy:[…]}}} puts other pieces in place of those of the table.
const SLOWA=l=>{const f=join(__dirname,'slowa',l+'.json');return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):{}}
const UKLAD=fs.existsSync(join(__dirname,'uklad',kind+'.cjs'))?require(join(__dirname,'uklad',kind+'.cjs')):{}

// ---------------------------------------------------------------- the stage
const q=W/H>.62?Math.min(W/1320,H/2868*1.16):Math.min(W/1320,H/2868*1.1) // the size of the letters
const RISE=.078,LEAN=.12                                                  // slope of the lying cuts, lean of the standing cuts
const top=Math.round(600*q),Y=v=>top+v*(H-top)                            // v: 0 = the edge of the caption, 1 = the bottom
const lie=v=>({p:[W/2,Y(v)],n:[RISE,1]}),stand=(u,lean=LEAN,v=.5)=>({p:[u*W,Y(v)],n:[1,lean]})
// Strips side by side: ciecia = where the standing cuts go (0–1 of the width) at the height pin, lean = how much they lean
const PASY=(list,{ciecia,lean,pin,...o})=>list.map((c,i)=>({c,...o,...(i?{prawo:[ciecia[i-1],lean,pin]}:{}),...(i<list.length-1?{lewo:[ciecia[i],lean,pin]}:{})}))

// ---------------------------------------------------------------- the pictures
// slowa   for every language: [tag, headline (| = new line), [labels]]
// czesci  the pieces: c = capture, at = a point of the game's screen (points), to = its place on the stage (0–1),
//         k = zoom (1: the screen of a phone as wide as the picture), pod/nad = under/over a lying cut, prawo/lewo = right/left of a standing cut
//         okno = [from, to] only this band of the screen (points from its top), with plain navy above and under it
// nazwy   the labels in the order of the words: to = place on the stage; wsk = [piece, x, y] a thin line to a point of the game's screen
// chip    the size of the labels when it is not 70
// en, de … what differs in that language (longer names, another number of lines), pad, duo, play what differs in that size:
//         {czesci:[…], nazwy:[…]}, merged piece by piece; the size comes after the language
const OBRAZY=[
 {n:'01',slowa:{
   pl:['Kariera piłkarza','Jeden dotyk.|Cała kariera',['Tu dotykasz']],
   en:['Football career','One touch.|A whole career',['Touch here']],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'dotyk',at:[220,564],to:[.5,.21],k:1.06,nad:.405},{c:'radosc',at:[220,392],to:[.506,.45],k:1.8,pod:.405}],
  nazwy:[{to:[.8,.33],wsk:[0,254,570]}],
  // A wide picture: the ball and the man stand side by side.
  pad:{czesci:[{at:[250,82],to:[.272,0],k:.516,nad:null,lewo:[.5]},{at:[220,570],to:[.75,.481],k:.94,pod:null,prawo:[.5]}],nazwy:[{to:[.4,.36],wsk:[0,288,595]}]},
  duo:{czesci:[{at:[250,82],to:[.266,0],k:.531,nad:null,lewo:[.5]},{at:[220,570],to:[.75,.481],k:1,pod:null,prawo:[.5]}],nazwy:[{to:[.4,.355],wsk:[0,288,595]}]},
  play:{czesci:[{at:[220,564],to:[.5,.253],k:1.005,nad:.48},{at:[220,392],to:[.506,.53],k:1.62,pod:.48}],nazwy:[{to:[.8,.39]}]}},
 {n:'02',slowa:{
   pl:['Grasz jednym palcem','Celuj. Dotknij.|Gol!',['1','2','3']],
   en:['One-finger football','Aim. Touch.|Goal!',['1','2','3']],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'snieg-cel',at:[220,740],to:[.5,.31],k:1,nad:.31},{c:'snieg-dotyk',at:[220,604],to:[.5,.495],k:1,pod:.31,nad:.68},{c:'snieg-gol',at:[220,285],to:[.5,.695],k:1,pod:.68}],
  nazwy:[{to:[.1,.075]},{to:[.1,.385]},{to:[.1,.93]}]},
 {n:'03',slowa:{
   pl:['Rzuty wolne','Omiń mur.|Traf w okienko',[]],
   en:['Free kicks','Beat the wall.|Top corner',[]],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'wolny',at:[220,784],to:[.5,1.013],k:1}],nazwy:[]},
 {n:'04',slowa:{
   pl:['Pogoda na boisku','Pogoda|zmienia grę',['Słońce','Śnieg','Zachód','Ulewa']],
   en:['Match weather','Weather|changes the game',['Sun','Snow','Sunset','Rain']],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:PASY(['pogoda-slonce','pogoda-snieg','pogoda-zachod','pogoda-ulewa'],{at:[220,104],to:[.5,0],k:1,ciecia:[.222,.5,.755],lean:.045,pin:.9}),chip:62,
  nazwy:[{to:[.145,.041]},{to:[.43,.029]},{to:[.7,.017]},{to:[.925,.007]}],
  // Its own captures in the shape of the picture (rozmiary.sh): k = 440 / their width.
  pad:{czesci:[.24,.528,.742].map((u,i,l)=>({at:[400,112],k:.55,...(i?{prawo:[l[i-1],.045,.9]}:{}),lewo:[u,.045,.9]})).concat({at:[400,112],k:.55,prawo:[.742,.045,.9]})},duo:{czesci:Array(4).fill({at:[335,112],k:440/670}),nazwy:[{to:[.135,.124]}]},play:{czesci:Array(4).fill({at:[220,85]})}},
 {n:'05',slowa:{
   pl:['Cały mecz','Nie tylko|strzelasz',['Główka','Drybling','Odbiór']],
   en:['The whole match','Not just|shooting',['Header','Dribble','Tackle']],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'glowka',at:[207,258],to:[.5,.166],k:1.07,nad:.31},{c:'drybling',at:[222,350],to:[.25,.31],k:1.35,pod:.31,lewo:[.5,.08,.65]},{c:'obrona',at:[173,748],to:[.75,1],k:1.2,pod:.31,prawo:[.5,.08,.65]}],
  nazwy:[{to:[.16,.06]},{to:[.22,.93]},{to:[.75,.93]}]},
 {n:'06',slowa:{
   pl:['Kariera od 16. roku życia','Z podwórka|do kadry',['Mały klub','Kadra']],
   en:['Start at 16','From local club|to national side',['Local club','National side']],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'mlody-skrzyzowane',at:[220,560],to:[.5,.49],k:1.95,lewo:[.5]},{c:'kadra-skrzyzowane',at:[220,560],to:[.5,.49],k:1.95,prawo:[.5]}],
  nazwy:[{to:[.185,.77]},{to:[.825,.77]}]},
 {n:'07',slowa:{
   pl:['Edytor piłkarza','Twój piłkarz.|Twój styl',[]],
   en:['Player editor','Your player.|Your style',[]],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[...PASY(['styl-1','styl-2','styl-3','styl-4'],{k:1.35,ciecia:[.25,.5,.75],lean:.1,pin:.22,nad:.487}).map((p,i)=>({...p,at:[[220,220,220,240][i],460],to:[[.13,.375,.63,.885][i],.17]})),
   {c:'edytor',okno:[75,956],at:[220,92],to:[.5,.497],k:1,pod:.487}],nazwy:[]},
 {n:'08',slowa:{
   pl:['Liga · puchary · kadra','Derby|są nasze!',['90 minut później']],
   en:['League · cups · country','The derby|is ours!',['90 minutes later']],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'derby-przed',okno:[248,486],at:[220,248],to:[.5,.036],k:1.02,nad:.411},{c:'derby-po',okno:[63,239],at:[220,63],to:[.5,.4312],k:1,pod:.411},{c:'derby-po',okno:[346,437],at:[220,346],to:[.5,.664],k:1},{c:'derby-po',okno:[545,708.5],at:[220,545],to:[.5,.7844],k:1}],
  nazwy:[{to:[.5,.411]}],
  // Two lines for the names of the clubs.
  en:{czesci:[{okno:[248,512],to:[.5,.0235],k:1,nad:.404},{okno:[57,239],at:[220,57],to:[.5,.4233],pod:.404}],nazwy:[{to:[.5,.404]}]}},
 {n:'09',slowa:{
   pl:['Transfery','Nowy klub,|nowa koszulka',[]],
   en:['Transfers','New club,|new shirt',[]],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'koszulki',okno:[178,1200],at:[220,186],to:[.5,.034],k:1}],nazwy:[]},
 {n:'10',slowa:{
   pl:['Życie w szatni','Zabrał ci karnego.|Co robisz?',[]],
   en:['Dressing room life','Penalty stolen.|What now?',[]],
   de:null,es:null,fr:null,it:null,pt:null,nl:null,tr:null,id:null},
  czesci:[{c:'zly',at:[220,470],to:[.5,.21],k:1.7,nad:.438},{c:'decyzja-trzeci-gol',okno:[288,956],at:[220,288],to:[.5,.453],k:1,pod:.438}],nazwy:[],
  en:{czesci:[{to:[.5,.188],k:1.55,nad:.394},{to:[.5,.409],pod:.394}]}}
]
module.exports={OBRAZY,JEZYKI}

// ---------------------------------------------------------------- geometry
const dot=(l,x,y)=>(x-l.p[0])*l.n[0]+(y-l.p[1])*l.n[1]
const clip=(poly,l,sign)=>{const r=[];poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],da=sign*dot(l,...a),db=sign*dot(l,...b);if(da>=0)r.push(a);if(da*db<0){const t=da/(da-db);r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});return r}
const seg=(l,poly)=>{const on=poly.filter(a=>Math.abs(dot(l,...a))<.5);return on.length>1?[on[0],on[on.length-1]]:null} // a cut is drawn only between its pieces
const cutsOf=a=>[...(a.pod!=null?[[lie(a.pod),1]]:[]),...(a.nad!=null?[[lie(a.nad),-1]]:[]),...(a.prawo?[[stand(...a.prawo),1]]:[]),...(a.lewo?[[stand(...a.lewo),-1]]:[])]
const shape=a=>cutsOf(a).reduce((poly,[l,s])=>clip(poly,l,s),clip([[0,0],[W,0],[W,H],[0,H]],lie(0),1))
const find=(c,lang)=>[[kind,lang],[kind],[lang],[]].map(d=>join(CAPS,...d,c+'.png')).find(f=>fs.existsSync(f))
const merge=(list,more)=>list.map((a,i)=>({...a,...more?.[i]}))
const b64=(f,t)=>'data:'+t+';base64,'+fs.readFileSync(f).toString('base64')

;(async()=>{
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:W,height:H}}),font=f=>`url(${b64(join(GRA,'assets',f),'font/woff2')})`
 p.on('pageerror',e=>console.log(e.message))
 await p.route('http://zrob.test/**',r=>{const u=new URL(r.request().url());return u.pathname==='/'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):r.fulfill({path:decodeURIComponent(u.searchParams.get('f'))})})
 await p.goto('http://zrob.test/')
 const css=`@font-face{font-family:B;src:${font('barlow-condensed-latin-800-italic.woff2')}}@font-face{font-family:B;src:${font('barlow-condensed-latin-ext-800-italic.woff2')};unicode-range:U+0100-024F}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:#07142b;color:#fff;font-family:B}
canvas,svg{position:absolute;left:0;top:0}
.text{position:absolute;left:${72*q}px;right:${72*q}px;top:${62*q}px}
.tag{display:inline-block;padding:${17*q}px ${46*q}px ${17*q}px ${36*q}px;font-size:${62*q}px;line-height:1;letter-spacing:.4px;background:#ff5b3d;color:#07142b;clip-path:polygon(${20*q}px 0,100% 0,calc(100% - ${20*q}px) 100%,0 100%);white-space:nowrap}
.logo{position:absolute;right:${72*q}px;top:${78*q}px;height:${62*q}px}
h1{margin-top:${2*q}px;font-size:${190*q}px;line-height:.975;font-weight:400;letter-spacing:-.5px}h1 span{display:block;white-space:nowrap;width:max-content}h1 .b{color:#dfff43}
.name{position:absolute;white-space:nowrap;transform:translate(-50%,-50%);padding:${15*q}px ${38*q}px ${15*q}px;font-size:var(--chip);line-height:1;background:#fff;color:#07142b;clip-path:polygon(${17*q}px 0,100% 0,calc(100% - ${17*q}px) 100%,0 100%)}`
 for(const lang of langs)for(const d of OBRAZY){
  const words=d.slowa[lang]||SLOWA(lang)[d.n],u=UKLAD[d.n]||{};if(!words||only&&!only.test(d.n))continue
  const out=env.OUT||join(__dirname,...(kind==='tel'?[]:[kind+(env.PLAY==='2'?'2':'')]),lang),[tag,head,labels]=words,[one,two]=head.split('|');fs.mkdirSync(out,{recursive:true})
  const own=u.calosc,parts=merge(merge(own?own.czesci:merge(merge(d.czesci,d[lang]?.czesci),d[kind]?.czesci),u.czesci),u[lang]?.czesci).filter(a=>!a.bez),names=merge(merge(own?own.nazwy:merge(merge(d.nazwy,d[lang]?.nazwy),d[kind]?.nazwy),u.nazwy),u[lang]?.nazwy),cuts=[],draw=[]
  let miss=false
  for(const a of parts){
   a.f=find(a.c,lang);if(!a.f){console.log(lang,d.n,'no capture',a.c);miss=true;continue}
   let [x0,y0,w,h]=JSON.parse(fs.readFileSync(a.f.replace(/png$/,'json')));const full=[x0,y0,w,h];if(a.okno){y0=a.okno[0];h=a.okno[1]-y0}
   a.pt=W*a.k/440;a.X=a.to[0]*W-a.at[0]*a.pt;a.Y=Y(a.to[1])-a.at[1]*a.pt;a.poly=shape(a)
   const [l,t,r,u]=[a.X+x0*a.pt,a.Y+y0*a.pt,a.X+(x0+w)*a.pt,a.Y+(y0+h)*a.pt],gap=a.poly.filter(([x,y])=>x<l-1||x>r+1||y<t-1||y>u+1)
   if(gap.length&&!a.okno)console.log(lang,d.n,a.c,'does not cover',gap.map(v=>v.map(Math.round)).join(' '),'capture',[l,t,r,u].map(Math.round).join(' '))
   for(const [c,s] of cutsOf(a))if(s>0)cuts.push(seg(c,a.poly))
   // only what is seen is drawn, dot by dot at the size of the picture
   const xs=a.poly.map(v=>v[0]),ys=a.poly.map(v=>v[1]),L=Math.max(0,Math.floor(Math.max(l,Math.min(...xs)))),T=Math.max(0,Math.floor(Math.max(t,Math.min(...ys)))),R=Math.min(W,Math.ceil(Math.min(r,Math.max(...xs)))),B=Math.min(H,Math.ceil(Math.min(u,Math.max(...ys))))
   draw.push({f:a.f,poly:a.poly,box:[L,T,R-L,B-T],src:[(L-l)/(r-l),(T-(a.Y+full[1]*a.pt))/(full[3]*a.pt),(R-L)/(r-l),(B-T)/(full[3]*a.pt)]})
  }
  if(miss)continue
  const e=lie(0);cuts.push([[-40,e.p[1]+RISE*(W/2+40)],[W+40,e.p[1]-RISE*(W/2+40)]])
  let lines=cuts.filter(Boolean).map(([a,b])=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#dfff43" stroke-width="${10*q}"/>`).join(''),chips=''
  labels.forEach((text,i)=>{
   const n=names[i],x=n.to[0]*W,y=Y(n.to[1])
   if(n.wsk){const a=parts[n.wsk[0]],ax=a.X+n.wsk[1]*a.pt,ay=a.Y+n.wsk[2]*a.pt,r=(n.r||17)*q,k=Math.hypot(ax-x,ay-y),ex=ax+(x-ax)/k*r,ey=ay+(y-ay)/k*r
    for(const [s,w] of [['#07142b',15*q],['#fff',7*q]])lines+=`<path d="M${x} ${y}L${ex} ${ey}" stroke="${s}" stroke-width="${w}"/><circle cx="${ax}" cy="${ay}" r="${r}" stroke="${s}" stroke-width="${w}" fill="none"/>`}
   chips+=`<div class="name" style="left:${x}px;top:${y}px">${text}</div>`})
  await p.setContent(`<!DOCTYPE html><html lang="${lang}"><style>${css}</style><body style="--chip:${(u[lang]?.chip||u.chip||d.chip||70)*q}px"><canvas width="${W}" height="${H}"></canvas><svg width="${W}" height="${H}">${lines}</svg>${chips}<img class="logo" src="${b64(join(GRA,'assets/logo.webp'),'image/webp')}"><div class="text"><span class="tag">${tag}</span><h1><span>${one}</span><span class="b">${two}</span></h1></div></body></html>`)
  await p.evaluate(async draw=>{
   await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const c=document.querySelector('canvas').getContext('2d')
   for(const d of draw){
    const m=await createImageBitmap(await(await fetch('http://zrob.test/x?f='+encodeURIComponent(d.f))).blob()),[sx,sy,sw,sh]=[d.src[0]*m.width,d.src[1]*m.height,d.src[2]*m.width,d.src[3]*m.height].map(Math.round),s=await createImageBitmap(m,sx,sy,sw,sh,{resizeWidth:d.box[2],resizeHeight:d.box[3],resizeQuality:'high'})
    if(sw<d.box[2]*.97)console.log('soft');d.zoom=d.box[2]/sw
    c.save();c.beginPath();d.poly.forEach((v,i)=>c[i?'lineTo':'moveTo'](...v));c.clip();c.drawImage(s,d.box[0],d.box[1]);c.restore();m.close();s.close()
   }
   // Long words of another language: the headline and the tag shrink to their room.
   const fit=(e,w,room)=>{if(w>room)e.style.fontSize=Math.floor(parseFloat(getComputedStyle(e).fontSize)*room/w)+'px'},h=document.querySelector('h1'),t=document.querySelector('.tag'),l=document.querySelector('.logo')
   fit(h,Math.max(...[...h.children].map(s=>s.offsetWidth)),h.parentElement.offsetWidth);fit(t,t.offsetWidth,l.offsetLeft-h.parentElement.offsetLeft-24)
   for(const n of document.querySelectorAll('.name')){const w=n.offsetWidth/2+innerWidth*.016;n.style.left=Math.max(w,Math.min(innerWidth-w,parseFloat(n.style.left)))+'px'}
   return draw.map(d=>d.zoom.toFixed(2)).join(' ')
  },draw).then(z=>console.log('ok',lang,d.n,'enlarged x',z))
  await p.screenshot({path:join(out,d.n+'.jpg'),type:'jpeg',quality:91})
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
