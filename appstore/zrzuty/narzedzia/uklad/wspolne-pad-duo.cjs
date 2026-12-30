// The layouts of the two wide pictures: the tablet (2064 x 2752) and the open phone (2007 x 2853). pad.cjs and duo.cjs take them from here.
// The boards of the career (07-10) have another height in every language: the places are counted from the captures (their .json),
// so a new language needs only its captures (rozmiary-pad-duo.sh) and its words.
const fs=require('node:fs'),{join}=require('node:path'),CAPS=join(__dirname,'..','zrzuty'),JEZYKI=['pl','en','de','es','fr','it','pt','nl','tr','id']
module.exports=(kind,W,H)=>{
 const q=Math.min(W/1320,H/2868*1.16),top=Math.round(600*q),v=px=>(px-top)/(H-top),RISE=.078
 const line=(px,x)=>px-RISE*(x-W/2)                         // where a lying cut that crosses the middle at px stands at x
 const size=(c,lang)=>{const f=[[kind,lang],[lang]].map(d=>join(CAPS,...d,c+'.json')).find(f=>fs.existsSync(f));return f&&JSON.parse(fs.readFileSync(f,'utf8'))}
 const put=(c,s,x,y,k,o={})=>({c,okno:[0,s[3]-.5],at:[0,0],to:[x/W,v(y)],k:k*440/W,...o})  // a board: its upper left corner at x,y, k dots for a point
 const PASY=(list,{ciecia,lean,pin,...o})=>list.map((a,i)=>({...o,...a,...(i?{prawo:[ciecia[i-1],lean,pin]}:{}),...(i<list.length-1?{lewo:[ciecia[i],lean,pin]}:{})}))
 const pad=kind==='pad',L={}
 // 01 the ball on the left, large, from under the weather sign down to the word under the ball; the man from hair to boots on the right
 {const m=pad?2.75:2.82,u=.545,left=line(top,0);L['01']={calosc:{czesci:[{c:'dotyk',at:[400,105],to:[(pad?490:500)/W,v(left)],k:m*440/W,lewo:[u]},{c:'radosc',at:[220,400],to:[pad?.765:.768,v(top+112*q)],k:1.2,prawo:[u]}],nazwy:[{to:[.36,.375],wsk:[0,455,600]}]}}}
 // 04 the tablet's capture ends above the message at the foot of the game, the open phone's last cut runs between the men of the wall; the word stands under the sun
 L['04']={czesci:pad?Array(4).fill({k:.555}):[{},{},{lewo:[.744,.045,.9]},{prawo:[.744,.045,.9]}],nazwy:[{to:pad?[.11,.127]:undefined},{to:[.43,.045]},{to:[.674,.028]},{to:[.925,.011]}]}
 if(!pad)L['04'].nazwy[0]={}
 // 02 the aim on the left from the goal to the hero, the touch and the goal on the right
 L['02']={calosc:{czesci:[{c:'snieg-cel',at:[241,120],to:[.25,v(top-16)],k:.71,lewo:[.5]},{c:'snieg-dotyk',at:[238,603],to:[.755,.235],k:.767,prawo:[.5],nad:.5},{c:'snieg-gol',at:[207,400],to:[.74,.75],k:.767,prawo:[.5],pod:.5}],
  nazwy:[{to:[.06,.24]},{to:[.6,.07]},{to:[.56,.93]}]}}
 // 03 the match in the shape of the picture
 L['03']={calosc:{czesci:[{c:'wolny',at:[255,pad?539:572],to:[.5,1],k:440/510}],nazwy:[]}}
 // 05 the header across the picture, under it the dribble and the tackle
 L['05']={calosc:{czesci:[{c:'glowka',at:[384,212],to:[.48,v(top+335)],k:440/800,nad:.325},{c:'drybling',at:[214,pad?496:503],to:[.25,.61],k:.853,pod:.325,lewo:[.5,.1,.66]},{c:'obrona',at:[216,530],to:[.75,.66],k:.853,pod:.325,prawo:[.5,.1,.66]}],
  nazwy:[{to:[.15,.075]},{to:[.25,.93]},{to:[.75,.93]}]}}
 // 06 the same man twice, from the hair to the shorts
 L['06']={calosc:{czesci:['mlody','kadra'].map((c,i)=>({c:c+'-skrzyzowane',at:[220,560],to:[.5,.62],k:1.58,...(i?{prawo:[.5]}:{lewo:[.5]})})),nazwy:[{to:[.13,.8]},{to:[.87,.8]}]}}
 for(const n of ['07','08','09','10'])L[n]={calosc:{czesci:Array(6).fill({bez:true}),nazwy:[{to:[.5,.5]}]}} // the pieces come with the language
 for(const l of JEZYKI){
  const own=(n,czesci,nazwy=[])=>L[n][l]={czesci:czesci.map(a=>({...a,bez:false})),nazwy}
  // 07 four men, under them the editor of the tablet down to the beards; two rows of haircuts leave less room for the men: smaller, so that every hand stays whole
  {const s=size('edytor',l);if(s&&s[2]>600){const k=W/s[2],y=H-s[3]*k-20*q,cut=y-RISE*W/2+8*q,ciasno=(cut-top)/q<765,X=ciasno?[.116,.3735,.625,.875]:[.125,.382,.625,.875];own('07',[...PASY([220,214,220,236].map((x,i)=>({c:'styl-'+(i+1),at:[x,400],to:[X[i],v(line(top,W*X[i])+70*q)],k:ciasno?.82:.9})),{ciecia:[.25,.5,.75],lean:.1,pin:.22,nad:v(cut)}),put('edytor',s,0,y,k,{pod:v(cut)})])}}
  // 08 before the derby and after it
  {const [a,b,c,d]=['derby-przed','derby-wynik','derby-liczby','derby-zawodnik'].map(n=>size(n,l));if(a&&d&&a[2]>600){
   const k=W/a[2],y=top+RISE*W/2+4*q,e=y+a[3]*k,cut=e+RISE*W/2+3*q,f=cut+17*q,g=f+b[3]*k,h=(H-g-Math.max(c[3],d[3])*k)/2
   own('08',[put('derby-przed',a,0,y,k,{nad:v(cut)}),put('derby-wynik',b,0,f,k,{pod:v(cut)}),put('derby-liczby',c,28*k,g+h+(Math.max(c[3],d[3])-c[3])*k/2,k),put('derby-zawodnik',d,W-28*k-d[2]*k,g+h+(Math.max(c[3],d[3])-d[3])*k/2,k)],[{to:[.5,v(cut)]}])}}
  // 09 nine shirts
  {const s=size('koszulki',l);if(s&&s[2]>600){const k=W/s[2],y=top+RISE*W/2;own('09',[put('koszulki',s,0,y+Math.max(0,(H-y-s[3]*k)/2),k)])}}
  // 10 the man on the left, what he hears and what he can say on the right
  {const s=size('decyzja-trzeci-gol',l);if(s&&s[2]<400){const a=line(top,W*.72),k=Math.min(W*.54/s[2],(H-a-90*q)/s[3]);own('10',[{c:'zly',at:[220,738],to:[.22,1],k:pad?1.2:1.27,lewo:[.43,.08]},put('decyzja-trzeci-gol',s,W*.725-s[2]*k/2,(a+H-s[3]*k)/2,k,{prawo:[.43,.08]})])}}
 }
 return L
}
