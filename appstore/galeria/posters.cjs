// The App Store gallery: every poster in two languages, 1320 × 2868 (iPhone 6.9").
// node appstore/galeria/posters.cjs <folder with captures> [pl|en] [name regexp]
// Captures come from match.cjs (<folder>/m) and screens.cjs (<folder>/s): each poster
// shows a real picture of the game. The photographs are in appstore/art.
const {chromium}=require('playwright'),{mkdirSync,readFileSync,readdirSync,existsSync}=require('node:fs'),{join}=require('node:path')
const raw=process.argv[2],langs=/^(pl|en)$/.test(process.argv[3])?[process.argv[3]]:['pl','en'],only=process.argv[4]&&new RegExp(process.argv[4]),dpr=Number(process.env.DPR||3),out=process.env.OUT||__dirname
// art: photograph and its place. tag, head: text, the line after | is lime.
// phone: a screen in a frame [capture, left, top, width, turn]. cut: a part of a
// screen [capture, x, y, w, h, left, top, width, turn] in points of 440 × 956.
const list=[
 {n:'01-legenda',art:['wies','50% 70%'],pl:['Kariera piłkarza','Od boiska za domem|do legendy'],en:['Football career','From the village pitch|to legend'],phone:[['s/szatnia',98,372,300,5]]},
 {n:'02-dotyk',art:['dotyk','60% 60%'],pl:['Jeden dotyk','Dotknij piłki|w idealnym momencie'],en:['One touch','Tap the ball|at the perfect moment'],phone:[['m/dotyk',26,470,206,-7]]},
 {n:'03-dotyk-gra',full:'m/dotyk',pl:['Miejsce trafienia decyduje o locie','Jeden dotyk.|Jeden strzał'],en:['Where you hit it decides the flight','One touch.|One shot'],ring:[220,560],low:1},
 {n:'04-deszcz',art:['deszcz','50% 60%'],pl:['Prawdziwa fizyka piłki','Celuj. Dotknij.|Gol!'],en:['Real ball physics','Aim. Tap.|Goal!'],phone:[['m/deszcz',30,430,280,-6]]},
 {n:'05-okienko',art:['okienko','50% 40%'],pl:['Strzały','Prosto|w okienko'],en:['Shooting','Top|corner'],phone:[['m/gol',150,452,264,6]]},
 {n:'06-pogoda',photos:['slonce','burza','snieg','mgla'],pos:['62% 50%','44% 50%','40% 50%','46% 50%'],pl:['Słońce · burza · śnieg · mgła','Każdy mecz,|inna pogoda'],en:['Sun · storm · snow · fog','Every match,|different weather'],phone:[['m/sniegrano',112,540,216,0]]},
 {n:'07-pogoda-gra',strips:['m/slonce','m/ulewa','m/sniegrano','m/karny'],pl:['Słońce · ulewa · śnieg · noc','Pogoda gra|razem z tobą'],en:['Sun · storm · snow · night','The weather|plays too']},
 {n:'08-slonce',art:['slonce','50% 60%'],pl:['Pełne trybuny','Słońce, trawa|i twój strzał'],en:['Packed stands','Sun, grass|and your shot'],phone:[['m/slonce',150,452,264,6]]},
 {n:'09-snieg',art:['snieg','50% 60%'],pl:['Pogoda zmienia mecz','Śnieg? Czas na|pomarańczową piłkę'],en:['Weather changes the match','Snow? Bring out|the orange ball'],phone:[['m/snieg',154,380,262,5]]},
 {n:'10-burza',art:['burza','50% 40%'],pl:['Mokra murawa niesie piłkę','Ulewa zmienia|wszystko'],en:['A wet pitch speeds the ball up','A storm changes|everything'],phone:[['m/ulewa',22,410,276,-5]]},
 {n:'11-drybling',art:['mgla','40% 50%'],pl:['Drybling palcem','Mijaj rywali|jeden na jednego'],en:['Dribble with your finger','Beat them|one on one'],phone:[['m/drybling2',160,452,262,6]]},
 {n:'12-wolej',art:['wolej','40% 50%'],pl:['Woleje i półwoleje','Uderz|z powietrza'],en:['Volleys and half-volleys','Hit it|first time'],phone:[['m/wolej',166,482,250,6]]},
 {n:'13-glowa',art:['glowa','50% 20%'],pl:['Pojedynki w powietrzu','Wyskocz|najwyżej'],en:['Aerial duels','Rise above|them all'],phone:[['m/glowa',24,470,258,-6]]},
 {n:'14-wolny',art:['wolny','50% 50%'],pl:['Stałe fragmenty','Rzut wolny?|Omiń mur'],en:['Set pieces','Free kick?|Beat the wall'],phone:[['m/golwolny',150,420,270,5]]},
 {n:'15-karny',art:['karny','50% 60%'],pl:['Rzuty karne','Jedenaście metrów.|Cały stadion patrzy'],en:['Penalties','Twelve yards.|The whole ground watches'],phone:[['m/karny',86,420,268,0]]},
 {n:'16-bramkarz',art:['bramkarz','60% 40%'],pl:['Bramkarze mają swoje słabości','Pokonaj|najlepszych'],en:['Every keeper has a weakness','Beat|the best'],phone:[['m/golkarny',22,482,250,-6]]},
 {n:'17-wslizg',art:['wslizg','40% 50%'],pl:['Obrona też jest twoja','Zablokuj.|Przetnij. Odbierz'],en:['You defend too','Block. Cut out.|Win it back'],phone:[['m/blok',152,470,256,6]]},
 {n:'18-gol-gra',full:'m/lot',pl:['Rzuty wolne','Nad murem.|Do siatki'],en:['Free kicks','Over the wall.|In the net'],low:1},
 {n:'19-derby',art:['derby','50% 40%'],pl:['Derby · finały · walka o utrzymanie','Są mecze,|które się pamięta'],en:['Derbies · finals · relegation fights','Some matches|you never forget'],phone:[['s/plakat-derby',148,404,272,5]]},
 {n:'20-final',art:['tunel','50% 60%'],pl:['Finał','Jeden mecz.|Jeden puchar'],en:['The final','One match.|One cup'],phone:[['s/plakat-final',164,476,250,6]]},
 {n:'21-puchar',art:['puchar2','50% 30%'],pl:['Puchary krajowe i europejskie','Wznieś|puchar'],en:['National and European cups','Lift|the cup'],phone:[['s/puchar',24,470,256,-6]]},
 {n:'22-najlepszy',art:['zlota2','50% 60%'],pl:['Kryształowa Piłka','Zostań najlepszym|na świecie'],en:['The Crystal Football','Become the best|in the world'],phone:[['s/galawin',176,490,240,6]]},
 {n:'23-gala',art:['galawin','50% 30%'],pl:['Gala sezonu','Jedna koperta.|Jedno nazwisko'],en:['The season gala','One envelope.|One name'],phone:[['s/gala',22,460,252,-5]]},
 {n:'24-gablota',art:['gablota','50% 50%'],pl:['Trofea i wyróżnienia','Zapełnij|gablotę'],en:['Trophies and honours','Fill|the cabinet'],phone:[['s/gablota',86,360,268,0]]},
 {n:'25-trofea',grid:1,pl:['30 statuetek do zdobycia','Które będzie|twoje?'],en:['30 statuettes to win','Which one|will be yours?']},
 {n:'26-mistrz',art:['tytul','50% 60%'],pl:['Mistrzostwo','Cały sezon|na ten moment'],en:['Champions','A whole season|for this moment'],phone:[['s/mistrz',158,470,256,6]]},
 {n:'27-swiat',art:['gwiazda','50% 30%'],pl:['Reprezentacja','Zdobądź świat|dla swojego kraju'],en:['International football','Win the world|for your country'],phone:[['s/swiat',24,474,254,-5]]},
 {n:'28-kadra',art:['swiat','50% 60%'],pl:['Powołania i opaska','Zagraj|dla kraju'],en:['Call-ups and the armband','Play for|your country'],phone:[['s/kadra',24,430,262,-5]]},
 {n:'29-awans',art:['awans','50% 40%'],pl:['Sześć krajów, setki klubów','Z trzeciej ligi|na sam szczyt'],en:['Six countries, hundreds of clubs','From the third tier|to the very top'],phone:[['s/tabela',86,432,268,3]]},
 {n:'30-porazka',art:['srebro','50% 50%'],pl:['Nie każdy finał się wygrywa','Wstań|i wróć'],en:['Not every final is won','Get up|and come back'],phone:[['s/srebro',24,460,256,-6]]},
 {n:'31-rodzina',art:['rodzina','50% 40%'],pl:['Życie prywatne','Bliscy też|na ciebie czekają'],en:['Private life','The people you love|are waiting too'],phone:[['s/dom',150,448,268,5]]},
 {n:'32-szatnia',art:['szatnia','50% 50%'],pl:['Relacje w klubie','Szatnia pamięta|wszystko'],en:['Relationships at the club','The dressing room|remembers'],phone:[['s/ludzie',86,350,268,-3]]},
 {n:'33-wybory',art:['portret','50% 20%'],pl:['Setki decyzji','Twoje wybory|mają skutki'],en:['Hundreds of decisions','Your choices|have consequences'],cut:[['s/decyzja-nieznajomy',0,120,440,690,40,520,360,-3]]},
 {n:'34-wywiad',art:['wywiad','50% 40%'],pl:['Media i wizerunek','Co im|odpowiesz?'],en:['Media and image','What will|you say?'],cut:[['s/wywiad',0,350,440,440,40,540,360,-3]]},
 {n:'35-kontrakt',art:['kontrakt','50% 60%'],pl:['Pensja · premie · klauzule','Negocjuj|swój kontrakt'],en:['Wages · bonuses · clauses','Negotiate|your contract'],phone:[['s/rozmowa',90,372,262,4]]},
 {n:'36-transfer',art:['zagle','50% 40%'],pl:['Transfery i oferty','Wielkie kluby|dzwonią'],en:['Transfers and offers','The big clubs|are calling'],phone:[['s/umowa',154,440,262,5]]},
 {n:'37-majatek',art:['auto','50% 70%'],pl:['Dom · auta · firmy · sztab','Zarabiaj.|Inwestuj. Żyj'],en:['Homes · cars · businesses · staff','Earn. Invest.|Live'],phone:[['s/sklep',24,430,262,-5]]},
 {n:'38-trening',art:['trening','50% 50%'],pl:['Trening i rozwój','Lepszy|każdego dnia'],en:['Training and growth','Better|every day'],phone:[['s/trening',22,474,252,-5]]},
 {n:'39-medale',art:['kompas','50% 30%'],pl:['Brąz · srebro · złoto · platyna','Ponad 1100|medali'],en:['Bronze · silver · gold · platinum','Over 1100|medals'],phone:[['s/medale',86,446,268,0]]},
 {n:'40-rekordy',art:['elita','50% 60%'],pl:['Rekordy klubu i ligi','Zapisz się|w historii'],en:['Club and league records','Write|your history'],phone:[['s/rekordy',86,420,268,0]]},
 {n:'41-wszystko',art:['misa','50% 50%'],pl:['Boisko · relacje · życie','Cała kariera|w twoich rękach'],en:['Pitch · relationships · life','A whole career|in your hands'],phone:[['s/relacje',-14,470,214,-9],['s/zycie',240,470,214,9],['m/zachod',98,420,244,0]]},
 {n:'42-snieg-gra',full:'m/dotyksnieg',pl:['Zima na stadionie','Każda piłka|leci inaczej'],en:['Winter football','Every ball|flies differently'],ring:[219,629],low:1}
]
const b64=(f,t)=>'data:image/'+t+';base64,'+readFileSync(f).toString('base64')
const root=join(__dirname,'../..'),font=f=>b64(join(root,'assets',f),'x').replace('image/x','font/woff2')
const css=`@font-face{font-family:B;src:url(${font('barlow-condensed-latin-800-italic.woff2')})}@font-face{font-family:B;src:url(${font('barlow-condensed-latin-ext-800-italic.woff2')});unicode-range:U+0100-024F}
*{box-sizing:border-box;margin:0}body{width:440px;height:956px;overflow:hidden;position:relative;background:#050f2b;color:#fff;font-family:B}
.art,.shade,.shot{position:absolute;inset:0}.art{background-size:cover}.shot{width:440px;height:956px}
.shade{background:linear-gradient(#040c24f2 0,#040c24d9 16%,#040c2499 27%,#040c2400 42%,#040c2400 74%,#040c24a8)}.low .shade{background:linear-gradient(#040c2400 58%,#040c24d9 74%,#040c24f7)}
.text{position:absolute;left:28px;right:20px;top:58px;text-transform:uppercase;z-index:5}.low .text{top:auto;bottom:62px}
.tag{display:inline-block;padding:7px 16px 6px 12px;font-size:17px;line-height:1;letter-spacing:.3px;background:#ff6634;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%)}
h1{margin-top:12px;font-size:66px;line-height:.93;font-weight:400;letter-spacing:-.4px;text-shadow:0 3px 22px #020818b0}h1 span{display:block;white-space:nowrap;width:max-content}h1 .b{color:#dfff43}
.phone{position:absolute;z-index:3;border-radius:13.5%/6.4%;background:linear-gradient(135deg,#46536f,#0b1226 26%,#0b1226 74%,#5a6886);padding:1.6%;box-shadow:0 34px 70px #01050fd9,0 6px 18px #01050fa6,0 0 0 1px #8ba0c840}.phone img{display:block;width:100%;border-radius:12.4%/5.8%}
.cut{position:absolute;z-index:3;overflow:hidden;border-radius:22px;box-shadow:0 34px 70px #01050fd9,0 0 0 1px #8ba0c859}.cut img{position:absolute}
.ring{position:absolute;z-index:4;width:150px;height:150px;margin:-75px;border:5px solid #dfff43;border-radius:50%;box-shadow:0 0 0 16px #dfff4326,0 0 44px #dfff4399}
.strip{position:absolute;inset:0;background-size:440px 956px}.edge{position:absolute;inset:0;z-index:2}
.tray{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);align-content:start;gap:10px 8px;padding:330px 18px 0}.tray i{aspect-ratio:1;border-radius:14px;background-size:cover;box-shadow:0 8px 20px #0109,inset 0 0 0 1px #8ba0c833}
.mark{position:absolute;z-index:6;right:18px;top:20px;font-size:17px;opacity:.95}.mark b{color:#ff6634;font-weight:400}`
;(async()=>{
 const b=await chromium.launch(),x=await b.newContext({viewport:{width:440,height:956},deviceScaleFactor:dpr}),p=await x.newPage()
 for(const lang of langs){
  mkdirSync(join(out,lang),{recursive:true})
  const cap=s=>{const f=join(raw,s[0],lang,s.slice(2)+'.png');if(!existsSync(f))throw Error('brak '+f);return b64(f,'png')},art=n=>b64(join(root,'appstore/art',n+'.webp'),'webp')
  for(const d of list){
   if(only&&!only.test(d.n))continue
   try{
    const [tag,head]=d[lang],[one,two]=head.split('|')
    let h=''
    if(d.art)h+=`<div class="art" style="background-image:url(${art(d.art[0])});background-position:${d.art[1]}"></div>`
    if(d.full)h+=`<img class="shot" src="${cap(d.full)}">`
    if(d.strips||d.photos){
     // Four skies, cut on the slant like the bars of the game.
     const parts=d.strips||d.photos,k=parts.length,w=440/k,s=70
     parts.forEach((n,i)=>{const l=i*w,r=l+w,P=(v,t)=>`${v+(t?s:-s)/1}px`;h+=`<div class="strip" style="background-image:url(${d.photos?art(n):cap(n)});${d.photos?'background-size:auto 956px;':''}background-position:${d.photos?`calc(${l+w/2}px - 269px + ${(50-parseInt(d.pos[i]))*5.38}px)`:Math.round(l+w/2-220)+'px'} 0;clip-path:polygon(${i?P(l,1):'0'} 0,${i<k-1?P(r,1):'440px'} 0,${i<k-1?P(r):'440px'} 956px,${i?P(l):'0'} 956px)"></div>`})
     h+=`<svg class="edge" viewBox="0 0 440 956">${parts.slice(1).map((_,i)=>`<path d="M${(i+1)*w+s} 0L${(i+1)*w-s} 956" stroke="#dfff43" stroke-width="4"/>`).join('')}</svg>`
    }
    if(d.grid)h+=`<div class="art" style="background:radial-gradient(circle at 50% 45%,#12357a,#040c24 75%)"></div><div class="tray">${readdirSync(join(root,'assets')).filter(f=>f.startsWith('t52-')).map(f=>`<i style="background-image:url(${b64(join(root,'assets',f),'webp')})"></i>`).join('')}</div>`
    h+='<div class="shade"></div>'
    for(const [n,l,t,w,r] of d.phone||[])h+=`<div class="phone" style="left:${l}px;top:${t}px;width:${w}px;transform:rotate(${r}deg)"><img src="${cap(n)}"></div>`
    for(const [n,cx,cy,cw,ch,l,t,w,r] of d.cut||[]){const z=w/cw;h+=`<div class="cut" style="left:${l}px;top:${t}px;width:${w}px;height:${ch*z}px;transform:rotate(${r}deg)"><img src="${cap(n)}" style="width:${440*z}px;left:${-cx*z}px;top:${-cy*z}px"></div>`}
    if(d.ring)h+=`<i class="ring" style="left:${d.ring[0]}px;top:${d.ring[1]}px"></i>`
    h+=`<div class="text"><span class="tag">${tag}</span><h1><span>${one}</span><span class="b">${two}</span></h1></div>`
    await p.setContent(`<!DOCTYPE html><html lang="${lang}"><style>${css}</style><body class="${d.low?'low':''}">${h}</body></html>`)
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const h=document.querySelector('h1'),w=Math.max(...[...h.children].map(s=>s.offsetWidth));if(w>392)h.style.fontSize=Math.floor(66*392/w)+'px'})
    await p.waitForTimeout(120);await p.screenshot({path:join(out,lang,d.n+'.jpg'),type:'jpeg',quality:88});console.log('ok',lang,d.n)
   }catch(e){console.log(lang,d.n,e.message.split('\n')[0])}
  }
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
