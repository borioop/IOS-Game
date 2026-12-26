// The page of the game in Google Play, in both languages. The text comes from
// ios/APP_STORE.md, chapter 1, so both shops say the same; what differs stands here.
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
export const locales=[['en-US','en'],['pl-PL','pl']]
export const title='One-Touch: Football Career'
// At most 80 letters.
export const short={
  en:'Start on trial at sixteen. Aim, touch the ball and live a footballer’s career.',
  pl:'Zacznij od testów w akademii. Celuj, dotknij piłki i przeżyj karierę piłkarza.'
}
// The paragraph about the devices of Apple gives way to this one.
const phones={
  en:['IPHONE AND IPAD','PHONE AND TABLET\nYour career moves between devices through Google Play Games, where 44 achievements and four leaderboards wait too. On a tablet and an open foldable the game uses the whole screen, upright and on its side.'],
  pl:['IPHONE I IPAD','TELEFON I TABLET\nKariera wędruje między urządzeniami przez Gry Google Play, gdzie czekają też 44 osiągnięcia i cztery rankingi. Na tablecie i rozłożonym telefonie gra wykorzystuje cały ekran, w pionie i w poziomie.']
}
export function full(lang){
  const text=read('../ios/APP_STORE.md').split('**Opis**')[1].split(/\n(?=[^>\n])/)[0].split(/\n\n/).filter(x=>x.startsWith('>')).map(x=>x.replace(/^> ?/gm,'').trim())
  const mine=text.find(x=>x.includes(phones[lang][0]))
  if(!mine)throw Error('Brak opisu: '+lang)
  return mine.split(/\n\n/).map(p=>p.startsWith(phones[lang][0])?phones[lang][1]:p).join('\n\n')
}
// The policy, the site and the address everyone may see.
export const details={defaultLanguage:'en-US',contactEmail:'contact@one-touch-game.pl',contactWebsite:'https://one-touch-game.pl'}
// kind in Google Play → files in appstore/play
export const pictures=lang=>({
  icon:['ikona.png'],featureGraphic:['baner-'+lang+'.jpg'],
  phoneScreenshots:[1,2,3,4,5,6,7,8].map(n=>lang+'/'+n+'.jpg'),
  sevenInchScreenshots:[1,2,3,4,5,6].map(n=>'tablet-'+lang+'/'+n+'.jpg'),
  tenInchScreenshots:[1,2,3,4,5,6].map(n=>'tablet-'+lang+'/'+n+'.jpg')
})
