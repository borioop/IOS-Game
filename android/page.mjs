// The page of the game in Google Play. The texts come from ios/APP_STORE.md, chapter 1, and
// from ios/languages.mjs, so both shops say the same; what differs stands here.
import {readFileSync} from 'node:fs'
import {languages} from '../ios/languages.mjs'
import {texts} from '../ios/store.mjs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
// Pictures, purchases and news come in all the languages of the game.
export const tongues=[['en-GB','en'],['en-US','en'],['pl-PL','pl'],['es-ES','es'],['es-419','es'],['pt-BR','pt'],['de-DE','de'],['fr-FR','fr'],['it-IT','it'],['nl-NL','nl'],['tr-TR','tr'],['id','id']]
// The languages of the page. The main one is en-GB, as in the App Store: whoever has no page
// in the own language sees "Football Career"; only American English says "Soccer Career".
export const pages=[['en-US','en-US'],['pl-PL','pl'],['en-GB','en'],['de-DE','de-DE'],['fr-FR','fr-FR'],['es-ES','es-ES'],['es-419','es-MX'],['it-IT','it'],['pt-BR','pt-BR'],['nl-NL','nl-NL'],['tr-TR','tr'],['id','id']]
// The same names as in the App Store.
export const title=lang=>languages.find(l=>l.locale===lang)?.name||texts().find(l=>l.locale===({en:'en-GB'}[lang]||lang)).name
// At most 80 letters.
export const short={
  en:'Start on trial at sixteen. Aim, touch the ball and live a footballer’s career.',
  pl:'Zacznij od testów w akademii. Celuj, dotknij piłki i przeżyj karierę piłkarza.',
  'en-US':'Start on trial at sixteen. Aim, touch the ball and live a soccer player’s life.',
  'de-DE':'Mit 16 zum Probetraining. Ziele, triff den Ball und lebe eine Fußballkarriere.',
  'fr-FR':'À l’essai à seize ans. Vise, frappe le ballon et vis une carrière de foot.',
  'es-ES':'A prueba con 16 años. Apunta, toca el balón y vive la vida de un futbolista.',
  'es-MX':'A prueba a los 16 años. Apunta, toca el balón y vive la vida de un futbolista.',
  it:'In prova a sedici anni. Mira, tocca il pallone e vivi la vita di un calciatore.',
  'pt-BR':'Em teste aos 16 anos. Mire, toque na bola e viva a carreira de um jogador.',
  'nl-NL':'Op proef op je zestiende. Richt, raak de bal en beleef de carrière van een prof.',
  tr:'On altı yaşında seçmelere katıl. Nişan al, topa vur, futbolcu hayatını yaşa.',
  id:'Ikut seleksi di usia 16. Bidik, sentuh bola, dan jalani karier pesepak bola.'
}
// The paragraph about the devices of Apple gives way to this one.
const phones={
  en:['IPHONE AND IPAD','PHONE AND TABLET\nYour career moves between devices through Google Play Games, where 44 achievements and four leaderboards wait too. On a tablet and an open foldable the game uses the whole screen, upright and on its side.'],
  pl:['IPHONE I IPAD','TELEFON I TABLET\nKariera wędruje między urządzeniami przez Gry Google Play, gdzie czekają też 44 osiągnięcia i cztery rankingi. Na tablecie i rozłożonym telefonie gra wykorzystuje cały ekran, w pionie i w poziomie.'],
  'de-DE':['IPHONE UND IPAD','SMARTPHONE UND TABLET\nDeine Karriere wandert über Google Play Spiele von Gerät zu Gerät. Dort warten auch 44 Erfolge und vier Bestenlisten. Auf Tablets und aufgeklappten Geräten nutzt das Spiel den ganzen Bildschirm.'],
  'fr-FR':['IPHONE ET IPAD','TÉLÉPHONE ET TABLETTE\nTa carrière passe d’un appareil à l’autre avec Google Play Jeux, où 44 succès et quatre classements t’attendent aussi. Sur une tablette ou un téléphone déplié, le jeu occupe tout l’écran.'],
  'es-ES':['IPHONE Y IPAD','MÓVIL Y TABLET\nTu carrera pasa de un dispositivo a otro con Google Play Juegos, donde también te esperan 44 logros y cuatro clasificaciones. En una tablet o un plegable abierto, el juego usa toda la pantalla.'],
  'es-MX':['IPHONE Y IPAD','CELULAR Y TABLET\nTu carrera pasa de un dispositivo a otro con Google Play Juegos, donde también te esperan 44 logros y cuatro tablas de posiciones. En una tablet o un plegable abierto, el juego usa toda la pantalla.'],
  it:['IPHONE E IPAD','TELEFONO E TABLET\nLa carriera passa da un dispositivo all’altro con Google Play Giochi, dove ti aspettano anche 44 obiettivi e quattro classifiche. Su un tablet o un pieghevole aperto il gioco usa tutto lo schermo.'],
  'pt-BR':['IPHONE E IPAD','CELULAR E TABLET\nSua carreira passa de um aparelho para outro pelo Google Play Games, onde também esperam 44 conquistas e quatro rankings. Em um tablet ou dobrável aberto, o jogo usa a tela inteira.'],
  'nl-NL':['IPHONE EN IPAD','TELEFOON EN TABLET\nJe carrière gaat via Google Play Games mee van het ene naar het andere apparaat. Daar wachten ook 44 prestaties en vier ranglijsten. Op een tablet en een opengeklapte telefoon gebruikt het spel het hele scherm.'],
  tr:['IPHONE VE IPAD','TELEFON VE TABLET\nKariyerin Google Play Games ile bir cihazdan diğerine geçiyor. Orada seni 44 başarı ve dört sıralama da bekliyor. Tablette ve açılmış katlanabilir telefonda oyun tüm ekranı kullanıyor.'],
  id:['IPHONE DAN IPAD','PONSEL DAN TABLET\nKariermu berpindah antarperangkat lewat Google Play Game. Di sana juga menanti 44 pencapaian dan empat papan peringkat. Di tablet dan ponsel lipat yang terbuka, game ini memakai seluruh layar.']
}
phones['en-US']=phones.en
// The first package here already has the national teams of the whole world. The App Store says it with its first update.
const world={en:['the national team','210 national teams'],pl:['reprezentacja','210 reprezentacji'],'de-DE':['Nationalmannschaft','210 Nationalmannschaften'],'fr-FR':['équipe nationale','210 équipes nationales'],'es-ES':['selección','210 selecciones'],'es-MX':['selección','210 selecciones'],it:['nazionale','210 nazionali'],'pt-BR':['seleção','210 seleções'],'nl-NL':['de nationale ploeg','210 nationale ploegen'],tr:['milli takım','210 milli takım'],id:['timnas','210 timnas']}
world['en-US']=world.en
export function full(lang){
  const text=languages.find(l=>l.locale===lang)?.description||read('../ios/APP_STORE.md').split('**Opis**')[1].split(/\n(?=[^>\n])/)[0].split(/\n\n/).filter(x=>x.startsWith('>')).map(x=>x.replace(/^> ?/gm,'').trim()).find(x=>x.includes(phones[lang][0]))
  if(!text?.includes(phones[lang][0]))throw Error('Brak opisu: '+lang)
  const [one,all]=world[lang],told=text.replace(', '+one+', ',', '+all+', ')
  if(!text.includes(all)&&told===text)throw Error('Brak reprezentacji w opisie: '+lang)
  return told.split(/\n\n/).map(p=>p.startsWith(phones[lang][0])?phones[lang][1]:p).join('\n\n')
}
// The policy, the site and the address everyone may see.
export const details={defaultLanguage:'en-GB',contactEmail:'contact@one-touch-game.pl',contactWebsite:'https://one-touch-game.pl'}
// Google asks which pictures a computer painted. The page shows screens the game draws itself;
// only the icon and the shirt of the best man in picture 8 began as painted ones.
export const painted=f=>/^ikona|\/8\.jpg$/.test(f)
// kind in Google Play → files in appstore/play
export const pictures=lang=>({
  icon:['ikona.png'],featureGraphic:['baner-'+lang+'.jpg'],
  phoneScreenshots:[1,2,3,4,5,6,7,8].map(n=>lang+'/'+n+'.jpg'),
  sevenInchScreenshots:[1,2,3,4,5,6,7,8].map(n=>'tablet-'+lang+'/'+n+'.jpg'),
  tenInchScreenshots:[1,2,3,4,5,6,7,8].map(n=>'tablet-'+lang+'/'+n+'.jpg')
})
