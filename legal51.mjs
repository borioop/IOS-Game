import {droid71} from './phone71.mjs'
// v51: what the App Store asks for inside the game: how data is handled and whose
// work is used. The same text becomes the public page (node appstore/build.mjs).
// The name and the address are public with the owner's consent; the law asks who answers for the data.
export const publisher51='Kacper Borejsza'
export const contact51='contact@one-touch-game.pl'
export const policy51=[
 ['Zapis gry','Kariery, ustawienia i wyniki są zapisane na twoim urządzeniu. Jeśli używasz iCloud, kopia karier trafia też na twoje prywatne konto iCloud, żeby można było grać dalej na innym urządzeniu. Wydawca gry nie ma do niej dostępu. Kopię wyłączysz w Ustawieniach gry. Usunięcie gry usuwa kariery z urządzenia, a kopię usuniesz w ustawieniach iCloud.'],
 ['Game Center','Jeśli na urządzeniu działa Game Center, gra przekazuje firmie Apple zdobyte osiągnięcia i cztery liczby: gole w karierze, gole w sezonie, najdalszy gol i trofea. Kto je zobaczy, ustawiasz w Game Center. Bez niego gra działa tak samo.'],
 ['Przypomnienia','Powiadomienia włączasz samodzielnie. Układa je twoje urządzenie, bez serwera i bez internetu.'],
 ['Reklamy','Reklamę z nagrodą włączasz samodzielnie: żeby podwoić wypłatę albo potrenować drugi raz przed meczem. Od drugiego sezonu co pięć meczów pojawia się też krótka reklama między meczami. One Touch Pro usuwa obie. Dopiero przy pierwszej reklamie gra łączy się z Google AdMob. Google może otrzymać adres IP, przybliżoną lokalizację z tego adresu, identyfikatory urządzenia i aplikacji, dane o obejrzeniu reklamy oraz dane techniczne. Bez reklam gra działa w całości i bez internetu.'],
 ['Zgoda','Reklamy nie są dopasowywane do ciebie, a gra nie śledzi cię w innych aplikacjach. Tam, gdzie wymaga tego prawo, przed pierwszą reklamą zobaczysz pytanie o zgodę. Decyzję zmienisz w Ustawieniach.'],
 ['Zakupy','Zakupy w grze obsługuje Apple. Gra dostaje tylko potwierdzenie, co kupiono, a nie widzi karty ani danych konta. One Touch Pro wraca na każdym urządzeniu z tym samym kontem Apple. O zwrot pieniędzy prosi się w Apple.'],
 ['Twoje prawa','Dane z telefonu usuniesz razem z grą. O dane przekazane przy reklamie możesz zapytać wydawcę gry albo Google.'],
 ['Licencje','Krój pisma Barlow Condensed, autorzy projektu Barlow, licencja SIL Open Font License 1.1. Reklamy obsługuje Google Mobile Ads SDK. Kluby, rozgrywki i zawodnicy są zmyśleni.']
]
// v71: the same three subjects on Android, where Google stands in the place of Apple.
export const droidPolicy71={
 'Zapis gry':['Zapis gry','Kariery, ustawienia i wyniki są zapisane na twoim urządzeniu. Jeśli grasz z kontem Gier Google Play, kopia karier trafia też na twoje konto Google, żeby można było grać dalej na innym urządzeniu. Kopię może tworzyć także sam Android, jeśli masz włączoną kopię zapasową telefonu. Wydawca gry nie ma do nich dostępu. Kopię w Google Play wyłączysz w Ustawieniach gry. Usunięcie gry usuwa kariery z urządzenia, a kopię usuniesz na swoim koncie Google.'],
 'Game Center':['Gry Google Play','Jeśli jesteś w Grach Google Play, gra przekazuje firmie Google zdobyte osiągnięcia i cztery liczby: gole w karierze, gole w sezonie, najdalszy gol i trofea. Kto je zobaczy, ustawiasz w Grach Google Play. Bez nich gra działa tak samo.'],
 'Zakupy':['Zakupy','Zakupy w grze obsługuje Google Play. Gra dostaje tylko potwierdzenie, co kupiono, a nie widzi karty ani danych konta. One Touch Pro wraca na każdym urządzeniu z tym samym kontem Google. O zwrot pieniędzy prosi się w Google Play.']
}
export const policyHere71=()=>policy51.map(one=>droid71()&&droidPolicy71[one[0]]||one)
export const legal51=()=>'<div class="legal51">'+policyHere71().map(([name,text])=>'<section><h3>'+name+'</h3><p>'+text+'</p></section>').join('')+'<section><h3>Kontakt</h3><p>Wydawca gry i administrator danych<br><b>'+publisher51+'</b></p><p>'+contact51+'</p></section>'+'</div>'
