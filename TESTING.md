# ONE TOUCH • uruchamianie i testy

W katalogu IOS-Game użyj Node 24 i Pythona 3. Gra nie ma zależności wykonawczych poza przeglądarką. Polecenie budowania tworzy samodzielny plik one-touch.html (jest też w repozytorium, gotowy do otwarcia; po zmianach w kodzie zbuduj wszystkie wersje ponownie przed commitem, bo test porównuje `ios/Web` ze źródłami). Serwer udostępnia też wersję modułową pod ścieżką główną.

```sh
node build.mjs
node build-career.mjs
node build-app.mjs
node --test
python3 -m http.server 8080 --bind 127.0.0.1
```

W drugiej sesji z tego samego katalogu uruchom poniższe polecenia. W chmurze są już Playwright dla Node i Chromium. Poza chmurą test wymaga tych narzędzi i ewentualnego ustawienia CHROMIUM na ścieżkę programu.

```sh
node smoke.cjs
node smoke.cjs http://127.0.0.1:8080/one-touch.html
```

## Najprostszy sposób testowania

W grze jest przycisk „☰ Akcje” (u góry boiska) oraz „☰ Wybierz akcję do przećwiczenia” (pod komentarzem). Otwiera listę wszystkich rodzajów akcji: strzał, główka, wolej, rzut wolny, karny, rożny, sam na sam, rozegranie przed polem karnym, przechwyt, drybling, obrona i oba etapy rozegrania. Wybór zaczyna nowy mecz od tej sytuacji, za każdym razem w innym losowym ustawieniu. Gra czeka, dopóki lista jest otwarta. „↻ Powtórz” odtwarza bieżącą sytuację od początku.

## Mecze i powtórki

Mecz toczy się jak w NSS: między Twoimi akcjami leci komentarz na żywo z minutami i wynikiem. Dotknięcie listy pokazuje od razu wszystkie linie, a przycisk „Twoja akcja →” albo krótka pauza uruchamia następną sytuację. Akcje rywali, które nie wymagają Twojego udziału, kończą się tylko w komentarzu.

Domyślnie każdy mecz jest losowany: dwanaście akcji z katalogu ponad 20 tysięcy ustawień. Aby od razu zagrać konkretny rodzaj akcji, dodaj do adresu `?kind=…`: `shot` (strzał), `header` (główka), `volley` (wolej), `free` (rzut wolny), `penalty` (karny), `corner` (rożny), `pass` (rozegranie przed polem karnym), `breakaway` (sam na sam), `intercept` (przechwyt), `dribble` (drybling 1 na 1), `defend` (obrona 2 na 1), `chainMid` (rozegranie od środka pola), `chainDeep` (rozegranie spod własnej bramki). Parametr `?seed=…` odtwarza cały mecz. Parametr `debug` udostępnia stan gry jako `window.game` dla testów automatycznych.

Rozegranie składa się z kilku osobnych akcji w tej samej minucie. Na pełnym boisku widać wszystkich 22 zawodników. W etapach rozegrania możliwe jest tylko podanie: naciągasz strzałkę, dotykasz piłki na ekranie kontaktu, a gdy partner przyjmie piłkę, akcja się kończy. Spod własnej bramki przechodzisz do środka pola, a stamtąd pod pole karne rywala, gdzie możesz strzelać albo podać. Partner nigdy nie odgrywa piłki w tej samej akcji: pod bramką sam strzela, dalej od bramki akcja kończy się przyjęciem. Przechwyt lub spalony przerywa łańcuch.

## Pierwszy gol w powtarzalnym teście

Parametr `?fixtures` uruchamia dziesięć ustalonych scenariuszy do testu interfejsu (strzał, podanie, drybling, główka, rzut wolny, przechwyt, rzut rożny, obrona, karny, wolej). Instrukcja poniżej odnosi się do pierwszego z nich.

Naciągnij strzałkę w przeciwnym kierunku do celu. Na ekranie 390 × 844 zacznij w punkcie (180, 490), przeciągnij o 15 pikseli w prawo i 138 w dół, po czym puść. Na osobnym ekranie dotknij ruchomej piłki nieco poniżej środka. Pozycja palca względem piłki w ostatniej wyświetlonej klatce decyduje o torze. Trafienie od dołu podbija piłkę, górna część daje niski strzał, a przy główce kieruje piłkę w dół. Trafienie z lewej podkręca w prawo i odwrotnie. Moc jest zablokowana od chwili zwolnienia naciągu.

Nie ma „pudła” przy stukaniu: dotknięcie obok piłki zostawia tylko ślad na ekranie i możesz próbować dalej, ile razy chcesz. Jeśli piłka opuści kadr bez trafienia, sytuacja kończy się jako „Brak kontaktu”. Niecelny strzał nazywa się „Obok bramki” albo „Nad poprzeczką”.

Kierunek na partnera oznacza podanie, na bramkę strzał. Przy dośrodkowaniu główka jest obowiązkowa. Gdy piłka spada w powietrzu, strzał staje się wolejem. Powtórz przywraca początek sytuacji i wynik.

## Pojedynki i stałe fragmenty

Drybling to zawsze 1 na 1. Obrona to jedyna sytuacja z dwoma rywalami: 2 na 1. Na ekranie pojedynku zawodnik idzie tam, gdzie przesuwasz palec, płynnie w każdą stronę, także do tyłu. Nic nie biegnie samo do przodu. Akcja przechodzi dalej dopiero, gdy zawodnik przekroczy świecącą linię mety albo straci lub odbierze piłkę. W ataku zwód w jedną stronę i ostre ścięcie w drugą mija obrońcę. Bieg prosto na niego kończy się wślizgiem. W obronie rywal z piłką podaje, gdy się zbliżysz, chyba że stoisz w linii podania. Zamknij linię, a po podaniu atakuj piłkę. Jeśli rywale przejdą za linię, ich wykończenie (gol, parada lub pudło) jest już tylko w komentarzu.

Na wolnym, rożnym i karnym piłka stoi aż do dotyku. Przy karnym pole karne jest puste, a bramkarz rzuca się w ciemno w lewo albo w prawo i leci aż pod słupek, a mniej więcej raz na sześć karnych zostaje na środku. Po jego paradzie możliwa jest dobitka. Przy rożnym wyceluj w partnera po lewej stronie pola karnego i naciągnij prawie do końca. Dotknij około jednej czwartej promienia poniżej środka. W otwartej grze większa moc skraca czas na trafienie piłki.

Testy w duel.test.mjs sprawdzają pojedynki, chain.test.mjs łańcuch rozegrania, squad.test.mjs przenikanie się drużyn i szukanie luk, a moments.test.mjs stałe fragmenty, komentarz po przegranej obronie, kontakt z rękawicami, bramki po odbiciu i odpowiedź siatki.

## Pokrycie scenariuszy

| Numery z briefu | Kontrola |
|---|---|
| 1–4 | physics.test.mjs i game.test.mjs sprawdzają bramkę, strzał obok, prędkość i zmianę krzywizny |
| 5–8 | game.test.mjs sprawdza wykończenie partnera bez odegrania, dalszego partnera, podanie na wybieg, karnego i woleja. chain.test.mjs sprawdza trzy akcje rozegrania w jednej minucie. physics.test.mjs sprawdza lot długiego podania |
| 9–12 | Parada, słupek i poprzeczka, główka, drybling 1 na 1 i obrona 2 na 1 sterowane palcem |
| 13–16 | Blok muru, ruch partnera, attributes.test.mjs i porównanie prędkości przy zmęczeniu. game.test.mjs sprawdza, że przed strzałem nikt się nie rusza, pressujący rywale biegną tylko przy naciąganiu strzałki, a bohater po przyjęciu piłki stoi |
| 17 | smoke.cjs emuluje dotyk w Chromium: naciąg, kilka stuknięć obok piłki bez końca akcji, brak kontaktu po wyjściu piłki z kadru, gol, podanie, drybling palcem, główkę, stały fragment, obronę zakończoną komentarzem, karnego, woleja, komentarz na żywo, etap tylko z podaniem i obrót ekranu |
| 18 | scenarios.test.mjs buduje wszystkie ustawienia katalogu (ponad 20 tysięcy) i sprawdza, że każde jest inne i poprawne (nikt na nikim, nikt za linią bramkową, partnerzy nie na spalonym, mur 9,15 m, puste pole karne przy karnym), rozgrywa po 24 ustawienia każdego rodzaju do końca i sprawdza losowanie meczu. variations.test.mjs rozgrywa 1200 akcji ze 100 losowych meczów. match.test.mjs rozgrywa 60 meczów przez wszystkie rodzaje akcji, sprawdza współrzędne, upływ minut, tę samą minutę w łańcuchu i koniec meczu w 90. minucie. Stabilność na fizycznym urządzeniu pozostaje do sprawdzenia |

Na iPhonie sprawdzić w Safari orientacje, gesty przy krawędziach, przerwanie dotyku, powrót z tła i 20 minut powtórek. Zmierzyć opóźnienie wejścia, czas klatki i pamięć. Oddzielnie przeprowadzić próby z graczami pod kątem czytelności lotu i satysfakcji z decyzji. Tych pomiarów jeszcze nie wykonano.
