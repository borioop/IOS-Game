# ONE TOUCH • uruchamianie i testy

W katalogu IOS-Game użyj Node 24 i Pythona 3. Gra nie ma zależności wykonawczych poza przeglądarką. Polecenie budowania tworzy samodzielny plik one-touch.html. Serwer udostępnia też wersję modułową pod ścieżką główną.

```sh
node --test
node build.mjs
python3 -m http.server 8080 --bind 127.0.0.1
```

W drugiej sesji z tego samego katalogu uruchom poniższe polecenia. W chmurze są już Playwright dla Node i Chromium. Poza chmurą test wymaga tych narzędzi i ewentualnego ustawienia CHROMIUM na ścieżkę programu.

```sh
node smoke.cjs
node smoke.cjs http://127.0.0.1:8080/one-touch.html
```

## Mecze i powtórki

Domyślnie losujemy mecz. Aby odtworzyć konkretny początek, dodaj do adresu parametr `?seed=0` dla rozegrania spod własnej bramki, `?seed=8` dla środka pola, `?seed=5` dla ataku 2 na 2, `?seed=55` dla obrony 2 na 2 lub `?seed=19` dla pressingu. W ataku 2 na 2 dotknij „Podaj i biegnij” i wyjdź na wolne pole. W obronie pilnuj faktycznego toru piłki po odegraniu.

W długiej akcji celuj w partnera po skosie, na przemian z lewej i prawej strony. Użyj około 82% mocy i traf w środek piłki. Zawodnik wychodzi do odegrania. Po dwóch wymianach ze środka lub czterech spod własnej bramki możesz znaleźć się w zasięgu strzału. Przechwyt i spalony mogą zakończyć akcję wcześniej.

## Pierwszy gol w powtarzalnym teście

Parametr `?fixtures` uruchamia osiem ustalonych scenariuszy do testu interfejsu. Instrukcja poniżej odnosi się do pierwszego z nich.

Naciągnij strzałkę w przeciwnym kierunku do celu. Na ekranie 390 × 844 zacznij w punkcie (180, 490), przeciągnij o 15 pikseli w prawo i 138 w dół, po czym puść. Na osobnym ekranie dotknij ruchomej piłki nieco poniżej środka. Pozycja palca względem piłki w ostatniej wyświetlonej klatce decyduje o torze. Trafienie od dołu podbija piłkę, górna część daje niski strzał, a przy główce kieruje piłkę w dół. Trafienie z lewej podkręca w prawo i odwrotnie. Moc jest zablokowana od chwili zwolnienia naciągu. Chybienie i przekroczenie czasu kończą sytuację.

Kierunek na partnera oznacza podanie, na bramkę strzał. Przy dośrodkowaniu główka jest obowiązkowa. Piłka przelatuje wysoko i szybciej. Podczas dryblingu zawodnik biegnie sam, a przesuwanie palca w bok zmienia tor biegu. Przy przechwycie wskaż kierunek biegu ruchem palca. Powtórz przywraca początek sytuacji i wynik. Po 2,6 s następuje kolejna sytuacja. Przycisk pozwala przyspieszyć przejście.

## Pojedynki i stałe fragmenty

Podczas dryblingu mecz zatrzymuje się na osobnym ekranie. Dotknij murawy i przesuń palec o około 15% szerokości ekranu w lewo albo prawo. Możesz puścić palec lub dalej korygować kierunek. Po minięciu obrońcy znowu zobaczysz boisko. W obronie podążaj za piłką przy nodze nadbiegającego napastnika. Uwaga na jego pierwszy zwód. Przegrany pojedynek otwiera rywalowi drogę do strzału. Przycisk Powtórz odtwarza tę samą próbę.

Na wolnym i rożnym piłka stoi aż do dotyku. Przy rożnym wyceluj w partnera po lewej stronie pola karnego i naciągnij prawie do końca. Dotknij około jednej czwartej promienia poniżej środka. W otwartej grze większa moc skraca czas na trafienie piłki.

Testy w moments.test.mjs sprawdzają oba pojedynki, obronę, gola rywali, stałe fragmenty, kontakt z rękawicami, bramki po odbiciu i odpowiedź siatki.

## Pokrycie scenariuszy

| Numery z briefu | Kontrola |
|---|---|
| 1–4 | physics.test.mjs i game.test.mjs sprawdzają bramkę, pudło, prędkość i zmianę krzywizny |
| 5–8 | game.test.mjs sprawdza odegranie, dalszego partnera, podanie na wybieg i odbiór. physics.test.mjs sprawdza lot długiego podania |
| 9–12 | Parada, słupek i poprzeczka, główka oraz skuteczny i zatrzymany drybling |
| 13–16 | Blok muru, ruch partnera, attributes.test.mjs i porównanie prędkości przy zmęczeniu |
| 17 | smoke.cjs emuluje dotyk w Chromium, sprawdza naciąg, chybienie, gol z dotknięcia ruchomej piłki, spóźnienie, przejście dalej i powtórkę. contact.test.mjs sprawdza też stałość prędkości początkowej przy zmianie kontaktu. Sprawdzamy także automatyczne przejście do dryblingu, minięcie obrońcy, główkę i obrót ekranu |
| 18 | match.test.mjs wymusza 800 sytuacji i sprawdza zakończenia, współrzędne i zerowanie wyniku. Stabilność na fizycznym urządzeniu pozostaje do sprawdzenia |

Na iPhonie sprawdzić w Safari orientacje, gesty przy krawędziach, przerwanie dotyku, powrót z tła i 20 minut powtórek. Zmierzyć opóźnienie wejścia, czas klatki i pamięć. Oddzielnie przeprowadzić próby z graczami pod kątem czytelności lotu i satysfakcji z decyzji. Tych pomiarów jeszcze nie wykonano.
