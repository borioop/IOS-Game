// The web page of the game, one-touch-game.pl, in two languages:
// node appstore/strona/build.mjs → docs/ (served by GitHub Pages).
// Pictures: obrazy.py. Films of the real match: film.cjs. Look: style.css. Life: site.js.
// `live` turns the "coming soon" buttons into links to the App Store.
import {writeFileSync,mkdirSync,readFileSync,copyFileSync,statSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {policy51,contact51,publisher51} from '../../legal51.mjs'
import {set44,say44} from '../../lang44.mjs'
export const live=false,site='https://one-touch-game.pl',store='https://apps.apple.com/app/id6852058819'
const here=new URL('.',import.meta.url),out=new URL('../../docs/',import.meta.url)
const put=(path,text)=>{const f=new URL(path,out);mkdirSync(new URL('.',f),{recursive:true});writeFileSync(f,text)}
for(const f of ['style.css','site.js'])copyFileSync(new URL(f,here),new URL(f,out))
copyFileSync(new URL('../app-ads.txt',here),new URL('app-ads.txt',out))
const stamp=createHash('sha1').update(readFileSync(new URL('style.css',here))+readFileSync(new URL('site.js',here))).digest('hex').slice(0,8)
const art=(n,cls='',alt='',eager)=>`<img class="${cls}" src="/img/${n}-m.webp" srcset="/img/${n}-m.webp 760w, /img/${n}.webp 1152w" sizes="100vw" alt="${alt}" width="1152" height="2048" ${eager?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`
const pages={home:{pl:'/pl/',en:'/'},privacy:{pl:'/prywatnosc/',en:'/en/privacy/'},help:{pl:'/pomoc/',en:'/en/support/'}}

for(const lang of ['pl','en']){
 set44(lang,lang==='pl'?'PLN':'EUR')
 const t=(pl,en)=>lang==='pl'?pl:en,other=lang==='pl'?'en':'pl'
 const mail=contact51?`<a href="mailto:${contact51}">${contact51}</a>`:''
 const button=(cls='')=>live?`<a class="go ${cls}" href="${store}"><span>${cls?t('Pobierz','Get the game'):t('Pobierz z App Store','Get it on the App Store')}</span></a>`:`<span class="go soon ${cls}"><span>${cls?t('Wkrótce','Coming soon'):t('Wkrótce w App Store','Soon on the App Store')}</span></span>`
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
${live?`<meta name="apple-itunes-app" content="app-id=6852058819">\n`:''}<link rel="icon" href="/favicon.png" sizes="48x48">
<link rel="apple-touch-icon" href="/img/ikona-180.png">
<link rel="preload" href="/font/barlow-condensed-latin-800-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?${stamp}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">${t('Przejdź do treści','Skip to content')}</a>
<header class="bar"><a class="mark" href="${pages.home[lang]}"><img src="/img/logo.webp" alt="ONE TOUCH" width="900" height="157"></a><nav aria-label="${t('Język i sklep','Language and store')}">${page==='home'?button('small'):''}<a class="lang" href="${pages[page][other]}" hreflang="${other}" lang="${other}">${other==='en'?'English':'Polski'}</a></nav></header>
`
 const foot=`<footer><img src="/img/logo.webp" alt="ONE TOUCH" width="900" height="157" loading="lazy">
<nav aria-label="${t('Stopka','Footer')}"><a href="${pages.privacy[lang]}">${t('Prywatność','Privacy')}</a><a href="${pages.help[lang]}">${t('Pomoc','Support')}</a><a href="${pages.home[other]}" hreflang="${other}" lang="${other}">${other==='en'?'English':'Polski'}</a>${mail}</nav>
<p>${t('Kluby, rozgrywki i zawodnicy są zmyśleni. App Store, iPhone i iPad to znaki towarowe Apple Inc.','Clubs, competitions and players are fictional. App Store, iPhone and iPad are trademarks of Apple Inc.')}</p></footer>
<script src="/site.js?${stamp}" defer></script>
</body>
</html>
`
 const h=(a,b,tag='h2')=>`<${tag}><span>${a}</span> <span class="lime">${b}</span></${tag}>`
 const film=(n,cls)=>`<div class="phone ${cls}"><video data-film="/film/${n}-${lang}.mp4" poster="/film/${n}-${lang}.webp" width="720" height="1558" muted loop playsinline preload="none" aria-label="${n==='gol'?t('Nagranie z gry: strzał zza pola karnego i gol','Recording of the game: a shot from outside the box and a goal'):t('Nagranie z gry: rzut wolny w ulewie i gol od poprzeczki','Recording of the game: a free kick in a storm and a goal off the bar')}"></video></div>`
 const scenes=[
  ['wies',16,t('Boisko za domem','The village pitch'),t('Zaczynasz od testów w akademii. Kontrakt dostajesz za to, co pokażesz na boisku.','You start with trials at an academy. What you show on the pitch earns the contract.')],
  ['tunel',19,t('Wielki stadion','The big stadium'),t('Zaufanie trenera daje miejsce w składzie. Bez niego siadasz na ławce.','The coach’s trust puts you in the team. Without it you sit on the bench.')],
  ['derby',23,t('Derby','Derby day'),t('Awans, utrzymanie, finał. Są mecze, na które czeka całe miasto.','Promotion, survival, a final. Some matches have a whole town waiting.')],
  ['puchar2',27,t('Puchar jest twój','The cup is yours'),t('Ligi, puchary krajowe i europejskie, mistrzostwa z reprezentacją.','Leagues, national and European cups, tournaments with your country.')],
  ['zlota2',31,t('Kryształowa Piłka','The Crystal Football'),t('Najlepszy na świecie. Za rok ktoś spróbuje ci to odebrać.','The best in the world. Next year somebody will try to take it from you.')]
 ]
 const life=[
  ['swieta-rodzina',t('Rodzina','Family'),t('Telefon do domu, bilety na mecz, święta przy jednym stole.','A call home, match tickets, Christmas at one table.')],
  ['kolacja',t('Partnerka','Girlfriend'),t('Poznajecie się, razem mieszkacie, zakładacie rodzinę. Albo nie masz na to czasu.','You meet, move in, start a family. Or you never have the time.')],
  ['slowo-igora',t('Igor, kumpel z podwórka','Igor, a friend from the yard'),t('Zna cię sprzed pierwszego kontraktu. Pamięta, kiedy przestajesz dzwonić.','He knew you before the first contract. He notices when you stop calling.')],
  ['analiza-z-trenerem',t('Trener','The coach'),t('Jeśli ci zaufa, kiedyś może zadzwonić z nowego klubu. Z ofertą.','If he trusts you, he may call one day from a new club. With an offer.')],
  ['glos-szatni',t('Szatnia','The dressing room'),t('Koledzy mają charaktery. Zgrany zespół gra dla ciebie.','Team-mates have characters. A close team plays for you.')],
  ['wywiad-zwyciestwo',t('Media','The media'),t('Jedno zdanie po meczu może ucieszyć trybuny albo zdenerwować trenera.','One sentence after a match can please the stands or annoy the coach.')],
  ['nieruchomosci',t('Pieniądze','Money'),t('Mieszkanie, auta, firmy i inwestycje. Kariera kończy się szybciej, niż myślisz.','A home, cars, businesses and investments. A career ends sooner than you think.')]
 ]
 const skies=[
  ['slonce',t('Słońce','Sun'),t('Sucha murawa. Piłka odbija się najwyżej.','A dry pitch. The ball bounces highest.')],
  ['burza',t('Ulewa','Storm'),t('Kałuże zatrzymują piłkę, a wiatr znosi strzały.','Puddles stop the ball and the wind bends your shots.')],
  ['snieg',t('Śnieg','Snow'),t('Pomarańczowa piłka i murawa, która hamuje najmocniej.','An orange ball and the slowest pitch of all.')],
  ['mgla',t('Mgła','Fog'),t('Wilgotna trawa. Podania toczą się szybciej.','Damp grass. Passes run faster.')]
 ]
 const S=say44,chips=l=>`<ul class="chips">${l.map(x=>`<li class="${x.includes('+')?'up':'down'}">${S(x)}</li>`).join('')}</ul>`
 const answers=[
  ['Odejdź i od razu to zgłoś',['Kibice +4','Trener +4','Morale +2'],t('Trener i kibice stoją za tobą.','The coach and the fans stand by you.')],
  ['Odmów i nie mów o tym nikomu',['Morale −2'],t('Pięć meczów później: ','Five matches later: ')+S('Telefon dzwoni, zanim odpalisz silnik. Ktoś ma zdjęcie koperty z parku i chce pieniędzy za milczenie.')],
  ['Weź kopertę',['Kibice −25','Trener −25','Drużyna −15','Sponsorzy −20'],S('Policja czekała za rogiem. Koperta trafia do akt, a ty na trybuny')+'.']
 ]
 const trophies='krysztal puchar gwiazda but globus kometa laur misa siatka szklana tarcza pierscienie strzala kwiat'.split(' ').map(n=>`<img src="/img/t-${n}.webp" alt="" width="320" height="320" loading="lazy" decoding="async">`).join('')
 put(pages.home[lang].slice(1)+'index.html',head(t('One-Touch: Football Career na iPhone’a i iPada','One-Touch: Football Career for iPhone and iPad'),t('Zaczynasz jako szesnastolatek na testach w akademii. Celujesz, dotykasz piłki i decydujesz, co dzieje się poza boiskiem. Kariera piłkarza na iPhone’a i iPada.','You start at sixteen, on trial at an academy. You aim, touch the ball and decide what happens off the pitch. A football career for iPhone and iPad.'),'home')+`<main id="main">
<section class="hero">
 <div class="back">${art('dotyk','','',1)}</div>
 <div class="say">
  ${h(t('Jeden dotyk.','One touch.'),t('Cała kariera.','A whole career.'),'h1')}
  <p>${t('Zaczynasz jako szesnastolatek na testach w akademii. Kończysz jako legenda albo jako ktoś, kto mógł nią zostać.','You start at sixteen, on trial at an academy. You finish as a legend, or as someone who could have been one.')}</p>
  <div class="act">${button()}<small>${t('Na iPhone’a i iPada. Bezpłatna, z opcjonalnymi zakupami.','For iPhone and iPad. Free, with optional purchases.')}</small></div>
 </div>
 ${film('gol','lead')}
</section>

<section class="play" id="mecz">
 ${film('wolny','tilt')}
 <div class="say">
  ${h(t('Grasz tylko','You play only'),t('swoje akcje','your own moments'))}
  <p>${t('Mecz trwa około półtorej minuty. To, co widzisz, to nagranie z gry.','A match takes about a minute and a half. This is a recording of the game.')}</p>
  <ol class="steps" data-marks="0,2.1,3.08,6.06">
   <li style="--i:0"><b>${t('Pociągnij','Pull')}</b><span>${t('Strzałka pokazuje kierunek i siłę. Omiń mur i obrońcę, policz się z wiatrem.','The arrow shows direction and power. Beat the wall and the defender, and mind the wind.')}</span></li>
   <li style="--i:1"><b>${t('Dotknij piłki','Touch the ball')}</b><span>${t('Miejsce, w które trafisz palcem, decyduje o wysokości i rotacji.','The spot your finger hits decides the height and the spin.')}</span></li>
   <li style="--i:2"><b>${t('Patrz, gdzie leci','Watch it fly')}</b><span>${t('Tu od poprzeczki do siatki. Kilka centymetrów niżej i broni bramkarz.','Off the bar and in, this time. A little lower and the keeper has it.')}</span></li>
  </ol>
 </div>
</section>

<section class="road" aria-label="${t('Kariera','The career')}">
 <div class="stage">
 ${scenes.map(([n,age,title,text],i)=>`<article class="scene" style="--i:${i}"><div class="in">${art(n)}<div class="cap"><b>${t(age+'<i>'+(age%10>1&&age%10<5?'lata':'lat')+'</i>','<i>age</i>'+age)}</b><h2>${title}</h2><p>${text}</p></div></div></article>`).join('\n ')}
 </div>
</section>

<section class="choice" id="wybor">
 <div class="face">${art('portret')}</div>
 <div class="say">
  ${h(t('Twoje wybory','Your choices'),t('mają skutki','have a price'))}
  <p>${t('Setki pytań z szatni, mediów i domu. Niektóre odpowiedzi wracają po wielu meczach. Spróbuj na jednej z nich.','Hundreds of questions from the dressing room, the media and home. Some answers come back many matches later. Try one.')}</p>
  <div class="card" data-again="${t('Wybierz inaczej','Choose again')}">
   <h3>${S('Człowiek w kapturze')}</h3>
   <p>${S('W parku zaczepia cię człowiek w kapturze. Ma kopertę i jedno życzenie: żebyście nie wygrali następnego meczu.')}</p>
   ${answers.map(([a,fx,then])=>`<details name="koperta"><summary>${S(a)}</summary><div>${chips(fx)}<p>${then}</p></div></details>`).join('\n   ')}
  </div>
 </div>
</section>

<section class="life" id="zycie">
 <div class="say">
  ${h(t('Jeden wolny wieczór.','One free evening.'),t('Komu go oddasz?','Who gets it?'))}
  <p>${t('Między meczami masz czas na jedną rzecz. Ludzie wokół ciebie pamiętają, co wybierasz.','Between matches you have time for one thing. The people around you remember what you pick.')}</p>
 </div>
 <ul class="rail" tabindex="0" aria-label="${t('Ludzie i sprawy poza boiskiem','People and matters off the pitch')}">
 ${life.map(([n,a,b])=>`<li><img src="/img/z-${n}.webp" alt="" width="762" height="334" loading="lazy" decoding="async"><h3>${a}</h3><p>${b}</p></li>`).join('\n ')}
 </ul>
</section>

<section class="sky" id="pogoda">
 <div class="say">${h(t('Każdy mecz,','Every match,'),t('inna pogoda','different weather'))}</div>
 <div class="strips">
 ${skies.map(([n,a,b],i)=>`<button type="button" class="strip${i?'':' on'}" aria-pressed="${!i}">${art(n)}<span><b>${a}</b><small>${b}</small></span></button>`).join('\n ')}
 </div>
</section>

<section class="world">
 <div class="belt" aria-hidden="true"><div>${trophies}</div><div>${trophies}</div></div>
 <div class="say">
  ${h(t('Ponad 1100 medali.','Over 1100 medals.'),t('Jedna gablota.','One cabinet.'))}
  <p>${t('Sześć krajów, 21 lig i ponad 500 zmyślonych klubów. Świat gra dalej także wtedy, gdy ciebie nie ma w składzie.','Six countries, 21 leagues and over 500 fictional clubs. The world plays on even when you are not in the team.')}</p>
 </div>
</section>

<section class="fair">
 ${h(t('Zwycięstwa','A win'),t('nie kupisz','is not for sale'))}
 <ul>
  <li>${t('Krótka reklama co pięć meczów, dopiero od drugiego sezonu.','A short advert once in five matches, only from the second season.')}</li>
  <li>${t('Gra działa bez internetu i bez zakładania konta.','The game works offline and without an account.')}</li>
  <li>${t('Kariera przechodzi między iPhone’em a iPadem przez iCloud.','Your career moves between iPhone and iPad through iCloud.')}</li>
 </ul>
</section>

<section class="last">
 <div class="back">${art('okienko')}</div>
 <div class="say"><img class="stack" src="/img/logo-pion.webp" alt="ONE TOUCH" width="900" height="676" loading="lazy">
 <p>${t('Masz szesnaście lat i jeden test w akademii.','You are sixteen and have one trial at an academy.')}</p>
 <div class="act">${button()}<small>${t('Wymaga iOS 16.4 lub nowszego.','Requires iOS 16.4 or later.')}</small></div></div>
</section>
</main>
`+foot)
 const web=[t('Ta strona','This page'),t('Strona one-touch-game.pl nie używa plików cookie, statystyk ani reklam. Działa na serwerach GitHub, które ze względów bezpieczeństwa mogą zapisać adres IP odwiedzającego.','The page one-touch-game.pl uses no cookies, statistics or adverts. It runs on GitHub’s servers, which may log a visitor’s IP address for security.')]
 const paper=(title,about,page,body)=>put(pages[page][lang].slice(1)+'index.html',head(title+' · ONE TOUCH',about,page)+`<main id="main" class="paper"><h1>${title}</h1>${body}</main>\n`+foot)
 paper(t('Prywatność','Privacy'),t('Jak gra ONE TOUCH obchodzi się z danymi.','How the game ONE TOUCH handles data.'),'privacy',[...policy51.map(([a,b])=>[S(a),S(b)]),web,...(mail?[[S('Kontakt'),`${S('Wydawca gry i administrator danych')}<br><b>${publisher51}</b></p><p>${mail}`]]:[])].map(([a,b])=>`<h2>${a}</h2><p>${b}</p>`).join('\n'))
 const faq=[
  [t('Mam nowy telefon. Gdzie jest moja kariera?','I have a new phone. Where is my career?'),t('Zaloguj się na nim do tego samego konta iCloud, zainstaluj grę i ją otwórz. Kopia w iCloud musi być włączona w Ustawieniach gry na obu urządzeniach.','Sign in to the same iCloud account, install the game and open it. The iCloud copy must be switched on in the Settings of the game on both devices.')],
  [t('Zakup nie pojawił się w grze.','My purchase is missing.'),t('Otwórz w grze Styl życia → Sklep i wybierz przywracanie zakupów. One Touch Pro wraca na każdym urządzeniu z tym samym kontem Apple.','Open Lifestyle → Shop in the game and choose to restore purchases. One Touch Pro comes back on every device with the same Apple account.')],
  [t('Chcę zwrotu pieniędzy.','I want a refund.'),t('Zakupy obsługuje Apple. Zwrot zgłosisz na stronie <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.','Apple handles purchases. Ask for a refund at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.')],
  [t('Jak wyłączyć przypomnienia?','How do I turn reminders off?'),t('W Ustawieniach gry albo w Ustawieniach telefonu, w dziale Powiadomienia.','In the Settings of the game or in the Settings of the phone, under Notifications.')],
  [t('Jak zmienić zgodę na reklamy?','How do I change my consent for adverts?'),t('W Ustawieniach gry. Bez reklam gra działa w całości.','In the Settings of the game. Everything works without adverts.')],
  [t('Jak usunąć swoje dane?','How do I delete my data?'),t('Usunięcie gry kasuje kariery z urządzenia. Kopię w iCloud usuniesz w ustawieniach iCloud telefonu.','Deleting the game removes careers from the device. Delete the iCloud copy in the iCloud settings of the phone.')],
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
console.log('docs/ gotowe, App Store:',live?'link':'wkrótce')
