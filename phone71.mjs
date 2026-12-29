// v71: one game, two kinds of phones. The Android app sets `otPhone71` before the
// page starts (bridge.js of the Android app); without it this is an iPhone
// or a browser. Only the names of the services differ, everything else is common.
const now=()=>globalThis.otPhone71
export const droid71=()=>!!now()
// Has the player set large letters in the settings of Android? Null: ask the page.
export const large71=()=>now()?.large??null
export const names71=()=>now()?
 {store:'Google Play',cloud:'Google Play',center:'Gry Google Play',login:'Zaloguj się w Grach Google Play',signin:'Zaloguj się, a kopia twoich karier trafi na twoje konto Google.',device:'Android',
  save:'Zapis w Google Play',from:'Gram zapisem z Google Play',newer:'Wczytano nowszy zapis z Google Play',away:'Zapis z Google Play jest teraz niedostępny',
  sleeps:'Google Play jest teraz niedostępne. Gra zapisuje się na urządzeniu.',full:'W Google Play zabrakło miejsca na wszystkie kariery.',
  pending:'Zakup czeka na płatność albo zgodę rodzica. Potem dopiszemy go do kariery.',none:'Na tym koncie Google nie ma zakupów do przywrócenia.',lost:'Nie udało się połączyć z Google Play.',
  soon:'Zakupy są chwilowo niedostępne. Włączą się same, gdy odpowie Google Play.'}:
 {store:'App Store',cloud:'iCloud',center:'Game Center',login:'Zaloguj się w Game Center',device:'iPhone',
  save:'Zapis w iCloud',from:'Gram zapisem z iCloud',newer:'Wczytano nowszy zapis z iCloud',away:'Zapis z iCloud jest teraz niedostępny',
  sleeps:'iCloud jest teraz niedostępny. Gra zapisuje się na urządzeniu.',full:'W iCloud zabrakło miejsca na wszystkie kariery.',
  pending:'Zakup czeka na zgodę rodzica. Po zgodzie dopiszemy go do kariery.',none:'Na tym koncie Apple nie ma zakupów do przywrócenia.',lost:'Nie udało się połączyć z App Store.',
  soon:'Zakupy są chwilowo niedostępne. Włączą się same, gdy odpowie App Store.'}
