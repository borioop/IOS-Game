// The App Store gallery, 1320 × 2868 (iPhone 6.9"): every poster in Polish and English, and
// the ten chosen for the shops in the other languages of the game.
// node appstore/galeria/posters.cjs <folder with captures> [pl|en|de,es…] [name regexp]
// PAD=1 makes them 2064 × 2752 (iPad 13″) from captures taken with PAD=1.
// DUO=1 makes them 2007 × 2853 (iPhone Duo, open) from captures taken with SIZE=669x951.
// PLAY=1 makes them 9:16 for Google Play: 1080 × 1920, or 1620 × 2880 for tablets with PAD=1.
// Captures come from match.cjs (<folder>/m) and screens.cjs (<folder>/s): each poster
// shows a real picture of the game. The photographs are in appstore/art.
const {chromium}=require('playwright'),{mkdirSync,readFileSync,readdirSync,existsSync}=require('node:fs'),{join}=require('node:path'),{pick}=require('./tongues.cjs')
const raw=process.argv[2],langs=pick(process.argv[3]),only=process.argv[4]&&new RegExp(process.argv[4]),duo=!!process.env.DUO,pad=duo||!!process.env.PAD,play=!!process.env.PLAY,[W,H]=duo?[1032,1467]:play?pad?[1080,1920]:[540,960]:pad?[1032,1376]:[440,956],dpr=Number(process.env.DPR||(duo?2007/1032:play?pad?1.5:2:pad?2:3)),out=process.env.OUT||(duo?join(__dirname,'duo'):pad?join(__dirname,'ipad'):__dirname)
// art: photograph and its place. tag, head: text, the line after | is lime.
// phone: a screen in a frame [capture, left, top, width, turn]. cut: a part of a
// screen [capture, x, y, w, h, left, top, width, turn] in points of 440 × 956.
const list=[
 {n:'00-logo',art:['dotyk','60% 60%'],logo:1,pl:['Kariera piłkarza','Jeden dotyk.|Cała kariera'],en:['Football career','One touch.|A whole career']},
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
// The ten posters of the shops in the other languages of the game: tag, then the headline.
const more={
 '01':{de:['Fußball-Karriere','Vom Bolzplatz|zur Legende'],
  es:['Carrera de fútbol','Del barrio|a la leyenda'],
  fr:['Carrière de foot','Du terrain de village|à la légende'],
  it:['Carriera nel calcio','Dal campetto|alla leggenda'],
  pt:['Carreira no futebol','Da várzea|para a história'],
  nl:['Voetbalcarrière','Van het trapveldje|tot legende'],
  tr:['Futbol kariyeri','Mahalle sahasından|efsaneliğe'],
  id:['Karier sepak bola','Dari lapangan kampung|jadi legenda']},
 '02':{de:['Ein Ballkontakt','Triff den Ball|im perfekten Moment'],
  es:['Un toque','Toca el balón|en el momento justo'],
  fr:['Une touche de balle','Touche le ballon|au moment parfait'],
  it:['Un tocco','Tocca la palla|al momento giusto'],
  pt:['Um toque','Toque na bola|na hora certa'],
  nl:['Eén balcontact','Raak de bal|op het perfecte moment'],
  tr:['Tek dokunuş','Topa tam|zamanında dokun'],
  id:['Satu sentuhan','Sentuh bola|di momen yang tepat']},
 '05':{de:['Torschüsse','Genau|in den Winkel'],
  es:['Tiros','Directo|a la escuadra'],
  fr:['Frappes','En pleine|lucarne'],
  it:['Tiri','Dritto|nel sette'],
  pt:['Chutes','Direto|na gaveta'],
  nl:['Schoten','Strak|in de kruising'],
  tr:['Şutlar','Doksana|tak'],
  id:['Tembakan','Tepat|di pojok atas']},
 '06':{de:['Sonne · Gewitter · Schnee · Nebel','Jedes Spiel,|anderes Wetter'],
  es:['Sol · tormenta · nieve · niebla','Cada partido,|un clima distinto'],
  fr:['Soleil · orage · neige · brouillard','À chaque match|sa météo'],
  it:['Sole · temporale · neve · nebbia','Ogni partita,|un meteo diverso'],
  pt:['Sol · tempestade · neve · neblina','Cada jogo,|um clima diferente'],
  nl:['Zon · onweer · sneeuw · mist','Elke wedstrijd|ander weer'],
  tr:['Güneş · fırtına · kar · sis','Her maçta|başka bir hava'],
  id:['Cerah · badai · salju · kabut','Tiap laga,|cuaca berbeda']},
 '19':{de:['Derbys · Endspiele · Abstiegskampf','Manche Spiele|vergisst du nie'],
  es:['Derbis · finales · lucha por no descender','Hay partidos|que no se olvidan'],
  fr:['Derbys · finales · lutte pour le maintien','Des matchs|qu’on n’oublie pas'],
  it:['Derby · finali · lotta salvezza','Certe partite|non si dimenticano'],
  pt:['Clássicos · finais · luta contra o rebaixamento','Alguns jogos|você nunca esquece'],
  nl:['Derby’s · finales · degradatiestrijd','Sommige wedstrijden|vergeet je nooit'],
  tr:['Derbiler · finaller · küme düşme hattı','Bazı maçlar|unutulmaz'],
  id:['Derbi · final · lolos degradasi','Ada laga|yang tak terlupakan']},
 '21':{de:['Landes- und Europapokale','Hol dir|den Pokal'],
  es:['Copas nacionales y europeas','Levanta|la copa'],
  fr:['Coupes nationales et européennes','Soulève|la coupe'],
  it:['Coppe nazionali ed europee','Alza|la coppa'],
  pt:['Copas nacionais e europeias','Levante|a taça'],
  nl:['Nationale en Europese bekers','Til de beker|omhoog'],
  tr:['Ulusal ve Avrupa kupaları','Kupayı|kaldır'],
  id:['Piala nasional dan Eropa','Angkat|trofinya']},
 '22':{de:['Kristallball','Werde der Beste|der Welt'],
  es:['Balón de Cristal','Sé el mejor|del mundo'],
  fr:['Ballon de cristal','Deviens le meilleur|du monde'],
  it:['Pallone di Cristallo','Diventa il migliore|del mondo'],
  pt:['Bola de Cristal','Seja o melhor|do mundo'],
  nl:['De Kristallen Bal','Word de beste|van de wereld'],
  tr:['Kristal Top','Dünyanın|en iyisi ol'],
  id:['Bola Kristal','Jadilah yang terbaik|di dunia']},
 '24':{de:['Titel und Auszeichnungen','Füll|deine Vitrine'],
  es:['Trofeos y premios','Llena|tu vitrina'],
  fr:['Trophées et distinctions','Remplis|ta vitrine'],
  it:['Trofei e riconoscimenti','Riempi|la bacheca'],
  pt:['Troféus e prêmios','Encha|sua vitrine'],
  nl:['Prijzen en onderscheidingen','Vul|je prijzenkast'],
  tr:['Kupalar ve ödüller','Vitrinini|doldur'],
  id:['Trofi dan penghargaan','Penuhi|lemari trofimu']},
 '31':{de:['Privatleben','Auch deine Liebsten|warten auf dich'],
  es:['Vida privada','Los tuyos|también te esperan'],
  fr:['Vie privée','Tes proches|t’attendent aussi'],
  it:['Vita privata','Anche i tuoi cari|ti aspettano'],
  pt:['Vida pessoal','Quem você ama|também te espera'],
  nl:['Privéleven','Je dierbaren|wachten ook op je'],
  tr:['Özel hayat','Sevdiklerin de|seni bekliyor'],
  id:['Kehidupan pribadi','Orang tersayang|juga menunggumu']},
 '33':{de:['Hunderte Entscheidungen','Deine Wahl|hat Folgen'],
  es:['Cientos de decisiones','Lo que eliges|tiene consecuencias'],
  fr:['Des centaines de décisions','Tes choix|ont des conséquences'],
  it:['Centinaia di decisioni','Le tue scelte|hanno conseguenze'],
  pt:['Centenas de decisões','Suas escolhas|têm consequências'],
  nl:['Honderden beslissingen','Jouw keuzes|hebben gevolgen'],
  tr:['Yüzlerce karar','Seçimlerinin|bir bedeli var'],
  id:['Ratusan keputusan','Pilihanmu|ada akibatnya']}
}
for(const d of list)Object.assign(d,more[d.n.slice(0,2)])
const b64=(f,t)=>'data:image/'+t+';base64,'+readFileSync(f).toString('base64')
const root=join(__dirname,'../..'),font=f=>b64(join(root,'assets',f),'x').replace('image/x','font/woff2')
const css=`@font-face{font-family:B;src:url(${font('barlow-condensed-latin-800-italic.woff2')})}@font-face{font-family:B;src:url(${font('barlow-condensed-latin-ext-800-italic.woff2')});unicode-range:U+0100-024F}
*{box-sizing:border-box;margin:0}body{width:440px;height:956px;overflow:hidden;position:relative;background:#050f2b;color:#fff;font-family:B}
.art,.shade,.shot{position:absolute;inset:0}.art{background-size:cover}.shot{width:440px;height:956px}
.shade{background:linear-gradient(#040c24f2 0,#040c24d9 16%,#040c2499 27%,#040c2400 42%,#040c2400 74%,#040c24a8)}.low .shade{background:linear-gradient(#040c2400 58%,#040c24d9 74%,#040c24 86%)}
.text{position:absolute;left:28px;right:20px;top:58px;text-transform:uppercase;z-index:5}.low .text{top:auto;bottom:62px}
.tag{display:inline-block;padding:7px 16px 6px 12px;font-size:17px;line-height:1;letter-spacing:.3px;background:#ff6634;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%)}
h1{margin-top:12px;font-size:66px;line-height:.93;font-weight:400;letter-spacing:-.4px;text-shadow:0 3px 22px #020818b0}h1 span{display:block;white-space:nowrap;width:max-content}h1 .b{color:#dfff43}
.phone{position:absolute;z-index:3;border-radius:13.5%/6.4%;background:linear-gradient(135deg,#46536f,#0b1226 26%,#0b1226 74%,#5a6886);padding:1.6%;box-shadow:0 34px 70px #01050fd9,0 6px 18px #01050fa6,0 0 0 1px #8ba0c840}.phone img{display:block;width:100%;border-radius:12.4%/5.8%}
.cut{position:absolute;z-index:3;overflow:hidden;border-radius:22px;box-shadow:0 34px 70px #01050fd9,0 0 0 1px #8ba0c859}.cut img{position:absolute}
.ring{position:absolute;z-index:4;width:150px;height:150px;margin:-75px;border:5px solid #dfff43;border-radius:50%;box-shadow:0 0 0 16px #dfff4326,0 0 44px #dfff4399}
.strip{position:absolute;inset:0;background-size:440px 956px}.edge{position:absolute;inset:0;z-index:2}
.tray{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);align-content:start;gap:10px 8px;padding:330px 18px 0}.tray i{aspect-ratio:1;border-radius:14px;background-size:cover;box-shadow:0 8px 20px #0109,inset 0 0 0 1px #8ba0c833}
.logo{position:absolute;z-index:6;left:28px;top:300px;width:270px}.corner{position:absolute;z-index:6;left:28px;top:26px;height:21px}.corner.under{top:auto;bottom:24px}
${pad?`body{width:1032px;height:1376px}.shot{width:1032px;height:1376px}.text{left:64px;right:40px;top:96px}.low .text{bottom:84px}
.tag{font-size:33px;padding:12px 28px 11px 22px;clip-path:polygon(13px 0,100% 0,calc(100% - 13px) 100%,0 100%)}h1{margin-top:20px;font-size:132px}
.phone{border-radius:4.6%/3.45%;padding:2.2%}.phone img{border-radius:2.6%/1.95%}.ring{width:290px;height:290px;margin:-145px;border-width:9px}
.tray{gap:20px 18px;padding:440px 90px 0}.tray i{border-radius:24px}.strip{background-size:1032px 1376px}.logo{left:64px;top:500px;width:450px}.corner{left:64px;top:44px;height:34px}`:''}${duo?`body,.shot{width:${W}px;height:${H}px}`:''}${play?`body,.shot{width:${W}px;height:${H}px}.shot{object-fit:cover}${pad?'.text{top:120px}.corner{top:58px}h1{font-size:140px}':'h1{font-size:78px}.tag{font-size:20px}.logo{width:330px}'}`:''}`
;(async()=>{
 const b=await chromium.launch(),x=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:dpr}),p=await x.newPage()
 for(const lang of langs){
  mkdirSync(join(out,lang),{recursive:true})
  const cap=s=>{const f=join(raw,s[0],lang,s.slice(2)+'.png');if(!existsSync(f))throw Error('brak '+f);return b64(f,'png')},art=n=>b64(join(root,'appstore/art',n+'.webp'),'webp')
  for(const d of list){
   if(!d[lang]||only&&!only.test(d.n))continue
   try{
    const [tag,head]=d[lang],[one,two]=head.split('|')
    let h=''
    if(d.art)h+=`<div class="art" style="background-image:url(${art(d.art[0])});background-position:${d.art[1]}"></div>`
    if(d.full)h+=`<img class="shot" src="${cap(d.full)}">`
    if(d.strips||d.photos){
     // Four skies, cut on the slant like the bars of the game.
     const parts=d.strips||d.photos,k=parts.length,w=W/k,s=pad?100:70
     parts.forEach((n,i)=>{const l=i*w,r=l+w,P=(v,t)=>`${v+(t?s:-s)/1}px`;h+=`<div class="strip" style="background-image:url(${d.photos?art(n):cap(n)});${d.photos?`background-size:auto ${H}px;`:''}background-position:${d.photos?`${l+w/2-H*.2814+(50-parseInt(d.pos[i]))*H*.005628}px`:Math.round(l+w/2-W/2)+'px'} 0;clip-path:polygon(${i?P(l,1):'0'} 0,${i<k-1?P(r,1):W+'px'} 0,${i<k-1?P(r):W+'px'} ${H}px,${i?P(l):'0'} ${H}px)"></div>`})
     h+=`<svg class="edge" viewBox="0 0 ${W} ${H}">${parts.slice(1).map((_,i)=>`<path d="M${(i+1)*w+s} 0L${(i+1)*w-s} ${H}" stroke="#dfff43" stroke-width="${pad?7:4}"/>`).join('')}</svg>`
    }
    if(d.grid)h+=`<div class="art" style="background:radial-gradient(circle at 50% 45%,#12357a,#040c24 75%)"></div><div class="tray">${readdirSync(join(root,'assets')).filter(f=>f.startsWith('t52-')).map(f=>`<i style="background-image:url(${b64(join(root,'assets',f),'webp')})"></i>`).join('')}</div>`
    h+='<div class="shade"></div>'
    const big=play?540/440:1
    // An iPad stands lower and wider than a phone: on the side the poster leaves free.
    const screens=pad?[...d.phone||[],...d.cut?.length?[[d.cut[0][0],0,0,0,d.cut[0][8]]]:[]].map(([n,l,t,w,r],i,a)=>{const wide=(a.length>1?500:r?600:640)*(play?1.42:1);return [n,a.length>1?(i?W-wide-34:34):r?(r>0?W-wide-56:56):(W-wide)/2,(a.length>1?640+i*30:r?520:480)*(play?1.32:1),wide,Math.sign(r)*Math.min(4,Math.abs(r))]}):(d.phone||[]).map(([n,l,t,w,r])=>[n,l*big,t,w*big,r])
    for(const [n,l,t,w,r] of screens)h+=`<div class="phone" style="left:${l}px;top:${t}px;width:${w}px;transform:rotate(${r}deg)"><img src="${cap(n)}"></div>`
    for(const [n,cx,cy,cw,ch,l,t,w,r] of pad?[]:(d.cut||[]).map(c=>c.map((v,i)=>i===5||i===7?v*big:v))){const z=w/cw;h+=`<div class="cut" style="left:${l}px;top:${t}px;width:${w}px;height:${ch*z}px;transform:rotate(${r}deg)"><img src="${cap(n)}" style="width:${440*z}px;left:${-cx*z}px;top:${-cy*z}px"></div>`}
    // The circle goes where the ball was when the picture was taken.
    if(d.ring){const f=join(raw,'m',lang,d.full.slice(2)+'.json'),at=existsSync(f)?JSON.parse(readFileSync(f)):{x:d.ring[0],y:d.ring[1],r:pad?136:66},wide=2*Math.round(at.r+9);h+=`<i class="ring" style="left:${at.x}px;top:${at.y}px;width:${wide}px;height:${wide}px;margin:${-wide/2}px"></i>`}
    h+=d.logo?`<img class="logo" src="${b64(join(root,'assets/logo-pion.webp'),'webp')}">`:`<img class="corner${d.full?' under':''}" src="${b64(join(root,'assets/logo.webp'),'webp')}">`
    h+=`<div class="text"><span class="tag">${tag}</span><h1><span>${one}</span><span class="b">${two}</span></h1></div>`
    await p.setContent(`<!DOCTYPE html><html lang="${lang}"><style>${css}</style><body class="${d.low?'low':''}">${h}</body></html>`)
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const h=document.querySelector('h1'),w=Math.max(...[...h.children].map(s=>s.offsetWidth)),room=innerWidth*.891;if(w>room)h.style.fontSize=Math.floor(parseFloat(getComputedStyle(h).fontSize)*room/w)+'px'})
    await p.waitForTimeout(120);await p.screenshot({path:join(out,lang,d.n+'.jpg'),type:'jpeg',quality:88});console.log('ok',lang,d.n)
   }catch(e){console.log(lang,d.n,e.message.split('\n')[0])}
  }
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
