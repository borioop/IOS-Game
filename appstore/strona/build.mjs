// The web page of the game, one-touch-game.pl, in two languages:
// node appstore/strona/build.mjs → docs/ (served by GitHub Pages).
// Screens of the game: ../galeria/screens.cjs and obrazy.py. Films of the real match: film.cjs and pogoda.cjs.
// Backgrounds from the match: kadry.cjs. Look: style.css. Life: site.js.
// `live` turns the "coming soon" buttons into links, one shop at a time.
import {names70,nets70} from '../../fans70.mjs'
import {writeFileSync,mkdirSync,readFileSync,copyFileSync,statSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {contact51,publisher51} from '../../legal51.mjs'
import {both71} from '../policy.mjs'
import {set44,say44} from '../../lang44.mjs'
export const site='https://one-touch-game.pl',live={apple:false,google:false}
export const stores=[['apple','App Store','https://apps.apple.com/app/id6852058819'],['google','Google Play','https://play.google.com/store/apps/details?id=pl.borioop.onetouch']]
const here=new URL('.',import.meta.url),out=new URL('../../docs/',import.meta.url)
const put=(path,text)=>{const f=new URL(path,out);mkdirSync(new URL('.',f),{recursive:true});writeFileSync(f,text)}
for(const f of ['style.css','site.js'])copyFileSync(new URL(f,here),new URL(f,out))
for(const f of ['app-store.svg','google-play.svg'])copyFileSync(new URL(f,here),new URL('img/'+f,out))
copyFileSync(new URL('../app-ads.txt',here),new URL('app-ads.txt',out))
const stamp=createHash('sha1').update(readFileSync(new URL('style.css',here))+readFileSync(new URL('site.js',here))).digest('hex').slice(0,8)
const wide=(n,eager)=>`<img src="/img/k-${n}.webp" alt="" width="1600" height="900" ${eager?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`
// Height of the picture above the question, set by obrazy.py.
const ask=JSON.parse(readFileSync(new URL('img/ui/pytanie.json',out))).h
const pages={home:{pl:'/pl/',en:'/'},privacy:{pl:'/prywatnosc/',en:'/en/privacy/'},help:{pl:'/pomoc/',en:'/en/support/'}}

for(const lang of ['pl','en']){
 set44(lang,lang==='pl'?'PLN':'EUR')
 const t=(pl,en)=>lang==='pl'?pl:en,other=lang==='pl'?'en':'pl'
 const mail=contact51?`<a href="mailto:${contact51}">${contact51}</a>`:''
 // One button for each shop. The small one in the bar leads to the shop of the reader's phone (site.js).
 const small=()=>{const on=stores.filter(([k])=>live[k]);return on.length?`<a class="go small" href="${on[0][2]}"${on.map(([k,,u])=>` data-${k}="${u}"`).join('')}><span>${t('Pobierz','Get the game')}</span></a>`:`<span class="go soon small"><span>${t('Wkrótce','Coming soon')}</span></span>`}
 const logo=k=>`<img src="/img/${k==='apple'?'app-store':'google-play'}.svg" alt="" width="38" height="38">`
 const button=()=>'<div class="shops">'+stores.map(([k,name,u])=>live[k]?`<a class="go" href="${u}">${logo(k)}<span><small>${k==='apple'?t('Pobierz z','Download on the'):t('Pobierz z','Get it on')}</small>${name}</span></a>`:`<span class="go soon">${logo(k)}<span><small>${k==='apple'?t('Wkrótce w','Soon on the'):t('Wkrótce w','Soon on')}</small>${name}</span></span>`).join('')+'</div>'
 const head=(title,about,page)=>`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${about}">
<link rel="canonical" href="${site+pages[page][lang]}">
<link rel="alternate" hreflang="pl" href="${site+pages[page].pl}">
<link rel="alternate" hreflang="en" href="${site+pages[page].en}">
<link rel="alternate" hreflang="x-default" href="${site+pages[page].en}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${site+pages[page][lang]}">
<meta property="og:image" content="${site}/img/og-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#040c24">
<meta name="color-scheme" content="dark">
${live.apple?`<meta name="apple-itunes-app" content="app-id=6852058819">\n`:''}<link rel="icon" href="/favicon.png" sizes="48x48">
<link rel="apple-touch-icon" href="/img/ikona-180.png">
<link rel="preload" href="/font/barlow-condensed-latin-800-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?${stamp}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">${t('Przejdź do treści','Skip to content')}</a>
<header class="bar"><a class="mark" href="${pages.home[lang]}"><img src="/img/logo.webp" alt="ONE TOUCH" width="900" height="157"></a><nav aria-label="${t('Język i sklep','Language and store')}">${page==='home'?small():''}<a class="lang" href="${pages[page][other]}" hreflang="${other}" lang="${other}">${other==='en'?'English':'Polski'}</a></nav></header>
`
 const foot=`<footer><img src="/img/logo.webp" alt="ONE TOUCH" width="900" height="157" loading="lazy">
<nav aria-label="${t('Stopka','Footer')}"><a href="${pages.privacy[lang]}">${t('Prywatność','Privacy')}</a><a href="${pages.help[lang]}">${t('Pomoc','Support')}</a><a href="${pages.home[other]}" hreflang="${other}" lang="${other}">${other==='en'?'English':'Polski'}</a>${mail}${Object.keys(nets70).filter(k=>names70[k]).map(k=>`<a href="${nets70[k].url(names70[k])}" rel="me noopener">${nets70[k].name}</a>`).join('')}</nav>
<p>${t('Kluby, rozgrywki i zawodnicy są zmyśleni. App Store, iPhone i iPad to znaki towarowe Apple Inc. Google Play i Android to znaki towarowe Google LLC.','Clubs, competitions and players are fictional. App Store, iPhone and iPad are trademarks of Apple Inc. Google Play and Android are trademarks of Google LLC.')}</p></footer>
<script src="/site.js?${stamp}" defer></script>
</body>
</html>
`
 const h=(a,b,tag='h2')=>`<${tag}><span>${a}</span> <span class="lime">${b}</span></${tag}>`
 const film=(n,cls)=>`<div class="phone ${cls}"><video data-film="/film/${n}-${lang}.mp4" poster="/film/${n}-${lang}.webp" width="720" height="1558" muted loop playsinline preload="none" aria-label="${n==='gol'?t('Nagranie z gry: strzał zza pola karnego i gol','Recording of the game: a shot from outside the box and a goal'):t('Nagranie z gry: rzut wolny w ulewie i gol od poprzeczki','Recording of the game: a free kick in a storm and a goal off the bar')}"></video></div>`
 // A real screen of the game in a phone.
 const ui=(n,alt='',cls='',eager)=>`<div class="phone ${cls}"><img src="/img/ui/${n}-${lang}.webp" alt="${alt}" width="640" height="1390" ${eager?'':'loading="lazy" decoding="async"'}></div>`
 const scenes=[
  ['wies','start',16,t('Pierwsza koszulka','The first shirt'),t('Zaczynasz od testów w akademii. Kontrakt dostajesz za to, co pokażesz na boisku.','You start with trials at an academy. What you show on the pitch earns the contract.')],
  ['miasto','rola',19,t('Miejsce w składzie','A place in the team'),t('Daje je zaufanie trenera. Bez niego siadasz na ławce.','The coach’s trust gives you one. Without it you sit on the bench.')],
  ['zachod','plakat-derby',23,t('Derby','Derby day'),t('Awans, utrzymanie, finał. Są mecze, na które czeka całe miasto.','Promotion, survival, a final. Some matches have a whole town waiting.')],
  ['burza','puchar',27,t('Puchar jest twój','The cup is yours'),t('Ligi, puchary krajowe i europejskie, mistrzostwa z reprezentacją.','Leagues, national and European cups, tournaments with your country.')],
  ['noc','galawin',31,t('Kryształowa Piłka','The Crystal Football'),t('Najlepszy na świecie. Za rok ktoś spróbuje ci to odebrać.','The best in the world. Next year somebody will try to take it from you.')]
 ]
 const life=[
  ['zycie',t('Wolny wieczór','A free evening'),t('Rodzina, partnerka, Igor z podwórka czy szatnia? Masz czas na jedno.','Family, your girlfriend, Igor from the yard or the dressing room? You have time for one.')],
  ['relacje',t('Relacje','Relationships'),t('Trener, drużyna, kibice i sponsorzy pamiętają, co robisz.','The coach, the team, the fans and the sponsors remember what you do.')],
  ['rozmowa',t('Kontrakt','The contract'),t('Negocjujesz pensję i premie. Cierpliwość klubu ma granice.','You negotiate wages and bonuses. The club’s patience has a limit.')],
  ['trening',t('Trening','Training'),t('Pięć umiejętności i jedna sesja na kolejkę.','Five skills and one session a round.')],
  ['wywiad',t('Media','The media'),t('Jedno zdanie może ucieszyć trybuny albo zdenerwować trenera.','One sentence can please the stands or annoy the coach.')],
  ['sklep',t('Styl życia','Lifestyle'),t('Buty, sztab, auta, domy i firmy. Za to, co zarobisz na boisku.','Boots, staff, cars, homes and businesses. Paid for by what you earn on the pitch.')],
  ['tabela',t('Liga','The league'),t('Sześć krajów, 21 lig i ponad 480 zmyślonych klubów.','Six countries, 21 leagues and over 480 fictional clubs.')],
  ['gablota',t('Gablota','The cabinet'),t('Puchary, nagrody i ponad 1100 medali.','Cups, awards and over 1100 medals.')]
 ]
 const skies=[
  ['wies',t('Wiejskie boisko','Village pitch'),t('Od tego się zaczyna: płot, drzewa i garstka kibiców.','This is where it starts: a fence, some trees and a handful of fans.')],
  ['slonce',t('Słońce','Sun'),t('Sucha murawa. Piłka odbija się najwyżej.','A dry pitch. The ball bounces highest.')],
  ['ulewa',t('Ulewa','Storm'),t('Kałuże zatrzymują piłkę, a wiatr znosi strzały.','Puddles stop the ball and the wind bends your shots.')],
  ['snieg',t('Śnieg','Snow'),t('Pomarańczowa piłka i murawa, która hamuje najmocniej.','An orange ball and the slowest pitch of all.')],
  ['mgla',t('Mgła','Fog'),t('Wilgotna trawa. Podania toczą się szybciej.','Damp grass. Passes run faster.')],
  ['zachod',t('Zachód słońca','Sunset'),t('Derby na pełnym stadionie, oprawa na całą trybunę.','A derby in a full stadium, with a display across the whole stand.')],
  ['noc',t('Noc','Night'),t('Finał pod reflektorami.','A final under the floodlights.')]
 ]
 const S=say44,chips=l=>`<ul class="chips">${l.map(x=>`<li class="${x.includes('+')?'up':'down'}">${S(x)}</li>`).join('')}</ul>`
 const answers=[
  ['Odejdź i od razu to zgłoś',['Kibice +4','Trener +4','Morale +2'],t('Trener i kibice stoją za tobą.','The coach and the fans stand by you.')],
  ['Odmów i nie mów o tym nikomu',['Morale −2'],t('Pięć meczów później: ','Five matches later: ')+S('Telefon dzwoni, zanim odpalisz silnik. Ktoś ma zdjęcie koperty z parku i chce pieniędzy za milczenie.')],
  ['Weź kopertę',['Kibice −25','Trener −25','Drużyna −15','Sponsorzy −20'],S('Policja czekała za rogiem. Koperta trafia do akt, a ty na trybuny')+'.']
 ]
 put(pages.home[lang].slice(1)+'index.html',head(t('One-Touch: Football Career na iPhone’a, iPada i Androida','One-Touch: Football Career for iPhone, iPad and Android'),t('Zaczynasz jako szesnastolatek na testach w akademii. Celujesz, dotykasz piłki i decydujesz, co dzieje się poza boiskiem. Kariera piłkarza na iPhone’a, iPada i Androida.','You start at sixteen, on trial at an academy. You aim, touch the ball and decide what happens off the pitch. A football career for iPhone, iPad and Android.'),'home')+`<main id="main">
<section class="hero">
 <div class="back">${wide('noc',1)}</div>
 <div class="say">
  ${h(t('Jeden dotyk.','One touch.'),t('Cała kariera.','A whole career.'),'h1')}
  <p>${t('Zaczynasz jako szesnastolatek na testach w akademii. Kończysz jako legenda albo jako ktoś, kto mógł nią zostać.','You start at sixteen, on trial at an academy. You finish as a legend, or as someone who could have been one.')}</p>
  <div class="act">${button()}<small>${t('Na iPhone’a, iPada i Androida. Bezpłatna, z reklamami i opcjonalnymi zakupami.','For iPhone, iPad and Android. Free, with adverts and optional purchases.')}</small></div>
 </div>
 <div class="trio">${ui('szatnia',t('Ekran gry: szatnia','Screen of the game: the locker room'),'left',1)}${film('gol','lead')}${ui('plakat-szczyt',t('Ekran gry: zapowiedź meczu','Screen of the game: the match poster'),'right',1)}</div>
</section>

<section class="play" id="mecz">
 ${film('wolny','tilt')}
 <div class="say">
  ${h(t('Grasz tylko','You play only'),t('swoje akcje','your own moments'))}
  <p>${t('Mecz trwa około półtorej minuty.','A match takes about a minute and a half.')}</p>
  <ol class="steps" data-marks="0,2.1,3.08,6.06">
   <li style="--i:0"><b>${t('Pociągnij','Pull')}</b><span>${t('Strzałka pokazuje kierunek i siłę. Omiń mur i obrońcę, policz się z wiatrem.','The arrow shows direction and power. Beat the wall and the defender, and mind the wind.')}</span></li>
   <li style="--i:1"><b>${t('Dotknij piłki','Touch the ball')}</b><span>${t('Miejsce, w które trafisz palcem, decyduje o wysokości i rotacji.','The spot your finger hits decides the height and the spin.')}</span></li>
   <li style="--i:2"><b>${t('Patrz, gdzie leci','Watch it fly')}</b><span>${t('Tu od poprzeczki do siatki. Kilka centymetrów niżej i broni bramkarz.','Off the bar and in, this time. A little lower and the keeper has it.')}</span></li>
  </ol>
 </div>
</section>

<section class="goals" id="pogoda">
 <div class="say">${h(t('Każdy mecz,','Every match,'),t('inna pogoda','different weather'))}</div>
 <ul class="rail" tabindex="0" aria-label="${t('Nagrania goli w różnej pogodzie','Recordings of goals in different weather')}">
 ${skies.map(([n,a,b])=>`<li><video data-film="/film/p-${n}-${lang}.mp4" poster="/film/p-${n}-${lang}.webp" width="540" height="960" muted loop playsinline preload="none" aria-label="${t('Nagranie z gry','Recording of the game')}: ${a}"></video><h3>${a}</h3><p>${b}</p></li>`).join('\n ')}
 </ul>
</section>

<section class="road" aria-label="${t('Kariera','The career')}">
 <div class="stage">
 ${scenes.map(([bg,n,age,title,text],i)=>`<article class="scene" style="--i:${i}"><div class="in">${wide(bg)}${ui(n)}<div class="cap"><b>${t(age+'<i>'+(age%10>1&&age%10<5?'lata':'lat')+'</i>','<i>age</i>'+age)}</b><h2>${title}</h2><p>${text}</p></div></div></article>`).join('\n ')}
 </div>
</section>

<section class="choice" id="wybor">
 <div class="say">
  ${h(t('Twoje wybory','Your choices'),t('mają skutki','have a price'))}
  <p>${t('Setki pytań z szatni, mediów i domu. Niektóre odpowiedzi wracają po wielu meczach. Spróbuj na jednej z nich.','Hundreds of questions from the dressing room, the media and home. Some answers come back many matches later. Try one.')}</p>
 </div>
 <div class="phone ask"><div class="card">
  <img src="/img/ui/pytanie-${lang}.webp" alt="" width="640" height="${ask}" loading="lazy" decoding="async">
  <h3>${S('Człowiek w kapturze')}</h3>
  <p>${S('W parku zaczepia cię człowiek w kapturze. Ma kopertę i jedno życzenie: żebyście nie wygrali następnego meczu.')}</p>
  ${answers.map(([a,fx,then])=>`<details name="koperta"><summary>${S(a)}</summary><div>${chips(fx)}<p>${then}</p></div></details>`).join('\n  ')}
 </div></div>
</section>

<section class="life" id="zycie">
 <div class="say">${h(t('Między meczami','Between matches'),t('też grasz','you play on'))}</div>
 <ul class="rail" tabindex="0" aria-label="${t('Ekrany gry poza meczem','Screens of the game between matches')}">
 ${life.map(([n,a,b])=>`<li>${ui(n)}<h3>${a}</h3><p>${b}</p></li>`).join('\n ')}
 </ul>
</section>

<section class="last">
 <div class="back">${wide('snieg')}</div>
 <div class="say"><img class="stack" src="/img/logo-pion.webp" alt="ONE TOUCH" width="900" height="676" loading="lazy">
 <p>${t('Masz szesnaście lat i jeden test w akademii.','You are sixteen and have one trial at an academy.')}</p>
 <div class="act">${button()}<small>${t('iOS 16.4 lub nowszy, Android 8 lub nowszy. Działa bez internetu i bez zakładania konta.','iOS 16.4 or later, Android 8 or later. Works offline and without an account.')}</small></div></div>
</section>
</main>
`+foot)
 const web=[t('Ta strona','This page'),t('Strona one-touch-game.pl nie używa plików cookie, statystyk ani reklam. Działa na serwerach GitHub, które ze względów bezpieczeństwa mogą zapisać adres IP odwiedzającego.','The page one-touch-game.pl uses no cookies, statistics or adverts. It runs on GitHub’s servers, which may log a visitor’s IP address for security.')]
 const paper=(title,about,page,body)=>put(pages[page][lang].slice(1)+'index.html',head(title+' · ONE TOUCH',about,page)+`<main id="main" class="paper"><h1>${title}</h1>${body}</main>\n`+foot)
 paper(t('Prywatność','Privacy'),t('Jak gra ONE TOUCH obchodzi się z danymi.','How the game ONE TOUCH handles data.'),'privacy',[...both71(lang,S),web,...(mail?[[S('Kontakt'),`${S('Wydawca gry i administrator danych')}<br><b>${publisher51}</b></p><p>${mail}`]]:[])].map(([a,b])=>`<h2>${a}</h2><p>${b}</p>`).join('\n'))
 const faq=[
  [t('Mam nowy telefon. Gdzie jest moja kariera?','I have a new phone. Where is my career?'),t('iPhone i iPad: zaloguj się na nim do tego samego konta iCloud, zainstaluj grę i ją otwórz. Android: zaloguj się do Gier Google Play tym samym kontem Google. Kopia musi być włączona w Ustawieniach gry na obu urządzeniach. Kariera nie przechodzi między iPhone’em a Androidem.','iPhone and iPad: sign in to the same iCloud account, install the game and open it. Android: sign in to Google Play Games with the same Google account. The copy must be switched on in the Settings of the game on both devices. A career does not move between iPhone and Android.')],
  [t('Zakup nie pojawił się w grze.','My purchase is missing.'),t('Otwórz w grze Styl życia → Sklep i wybierz przywracanie zakupów. One Touch Pro wraca na każdym urządzeniu z tym samym kontem Apple albo Google.','Open Lifestyle → Shop in the game and choose to restore purchases. One Touch Pro comes back on every device with the same Apple or Google account.')],
  [t('Chcę zwrotu pieniędzy.','I want a refund.'),t('Na iPhonie i iPadzie zwrot zgłosisz na stronie <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Na Androidzie otwórz Google Play → Płatności i subskrypcje → Budżet i historia.','On iPhone and iPad ask for a refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. On Android open Google Play → Payments and subscriptions → Budget and history.')],
  [t('Jak wyłączyć przypomnienia?','How do I turn reminders off?'),t('W Ustawieniach gry albo w Ustawieniach telefonu, w dziale Powiadomienia.','In the Settings of the game or in the Settings of the phone, under Notifications.')],
  [t('Jak zmienić zgodę na reklamy?','How do I change my consent for adverts?'),t('W Ustawieniach gry. Bez reklam gra działa w całości.','In the Settings of the game. Everything works without adverts.')],
  [t('Jak usunąć swoje dane?','How do I delete my data?'),t('Usunięcie gry kasuje kariery z urządzenia. Kopię w iCloud usuniesz w ustawieniach iCloud telefonu, a kopię w Google Play w ustawieniach Gier Google Play.','Deleting the game removes careers from the device. Delete the iCloud copy in the iCloud settings of the phone, and the Google Play copy in the settings of Google Play Games.')],
  ...(mail?[[t('Coś innego?','Something else?'),t('Napisz: ','Write to ')+mail]]:[])
 ]
 paper(t('Pomoc','Support'),t('Odpowiedzi na pytania o grę ONE TOUCH.','Answers to questions about the game ONE TOUCH.'),'help',faq.map(([a,b])=>`<h2>${a}</h2><p>${b}</p>`).join('\n'))
 if(lang==='en')put('404.html',head('ONE TOUCH','ONE TOUCH','home').replace(/<link rel="(canonical|alternate)"[^>]*>\n/g,'')+`<main id="main" class="paper lost"><h1>Off target</h1><p>This page does not exist. Tej strony nie ma.</p><p><a class="go" href="/"><span>Back to the pitch</span></a></p></main>\n`+foot)
}
// v67: English took the main address. The old one leads there.
put('en/index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>One-Touch: Football Career</title><link rel="canonical" href="${site}/"><meta http-equiv="refresh" content="0;url=/"><a href="/">One-Touch: Football Career</a></html>\n`)
put('CNAME','one-touch-game.pl\n');put('.nojekyll','');put('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`)
put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2000/svg">\n</urlset>\n`.replace('http://www.w3.org/2000/svg','http://www.sitemaps.org/schemas/sitemap/0.9').replace('\n</urlset>',Object.values(pages).flatMap(p=>[p.pl,p.en]).map(u=>`\n<url><loc>${site+u}</loc></url>`).join('')+'\n</urlset>'))
if(!contact51)console.log('Brak adresu kontaktowego: contact51 w legal51.mjs.')
console.log('docs/ gotowe,',stores.map(([k,n])=>n+': '+(live[k]?'link':'wkrótce')).join(', '))
