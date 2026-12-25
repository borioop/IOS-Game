// v51: what the App Store asks for inside the game: how data is handled and whose
// work is used. The same text becomes the public page (node appstore/build.mjs).
// `contact51` is filled by the publisher before the release (ios/APP_STORE.md).
export const contact51=''
export const policy51=[
 ['Zapis gry','Kariery, ustawienia i wyniki są zapisane tylko w tym telefonie. Gra nie ma kont i niczego o tobie nie wysyła. Zapis może trafić do kopii zapasowej telefonu, jeśli ją włączysz. Usunięcie gry usuwa kariery.'],
 ['Reklamy','Gra pokazuje reklamę tylko wtedy, gdy o nią poprosisz: żeby podwoić wypłatę albo odebrać napój. Dopiero wtedy łączy się z Google AdMob. Google może otrzymać adres IP, przybliżoną lokalizację z tego adresu, identyfikatory urządzenia i aplikacji, dane o obejrzeniu reklamy oraz dane techniczne. Bez reklam gra działa w całości i bez internetu.'],
 ['Zgoda','Reklamy nie są dopasowywane do ciebie, a gra nie śledzi cię w innych aplikacjach. Tam, gdzie wymaga tego prawo, przed pierwszą reklamą zobaczysz pytanie o zgodę. Decyzję zmienisz w Ustawieniach.'],
 ['Twoje prawa','Dane z telefonu usuniesz razem z grą. O dane przekazane przy reklamie możesz zapytać wydawcę gry albo Google.'],
 ['Licencje','Krój pisma Barlow Condensed, autorzy projektu Barlow, licencja SIL Open Font License 1.1. Reklamy obsługuje Google Mobile Ads SDK. Kluby, rozgrywki i zawodnicy są zmyśleni.']
]
export const legal51=()=>'<div class="legal51">'+policy51.map(([name,text])=>'<section><h3>'+name+'</h3><p>'+text+'</p></section>').join('')+(contact51?'<section><h3>Kontakt</h3><p>'+contact51+'</p></section>':'')+'</div>'
