# Architektura ONE TOUCH

Repozytorium na starcie nie zawierało projektu, zależności ani kodu do przeniesienia. Środowisko linuksowe pozwala sprawdzać logikę w Node i renderowanie w przeglądarce. Pierwsza wersja to JavaScript w modułach ES i Canvas 2D z projekcją przestrzenną, bez dodatkowych pakietów wykonawczych. Docelową przeglądarką mobilną jest Safari na iOS. Wsparcie wymaga m.in. Pointer Events i structuredClone. Weryfikacja na urządzeniu jest osobnym etapem.

## Decyzja technologiczna

Ocena inżynierska, bez pomiarów porównawczych silników na sprzęcie Apple.

| Technologia | Dotyk, obraz, ruch i fizyka | Koszt utrzymania i rozwój | iOS oraz integracja usług |
|---|---|---|---|
| Unity | Input System, Animator, profilowanie, fizyka 3D i URP, wymagana kontrola alokacji oraz liczby materiałów | Dobry wybór przy rozbudowie animacji 3D i zespole C#, wymaga utrzymania edytora, pakietów i kontroli licencji | Eksport do Xcode, HTTP oraz SDK dostawców |
| Unreal Engine | Rozbudowana animacja postaci, Chaos i obsługa dotyku, trzeba wcześnie ograniczać koszt materiałów i oświetlenia mobilnego | Największy ciężar kompilacji i zasobów spośród rozważanych dróg dla małej sceny, potrzebna wiedza o C++ lub Blueprint | Kompilacja z narzędziami Apple, moduł HTTP, integracje natywne |
| Godot | Zdarzenia dotykowe, animacje, 2D i 3D, renderer mobilny, własny krok fizyki łatwy do wydzielenia | Licencja MIT, lekki edytor, koszt portu symulacji i testów zgodności | Eksport do Xcode, HTTPRequest, wtyczki iOS |
| Canvas i moduły ES | Pointer Events, własna piłka w trzech osiach, animacje proceduralne, konieczna kontrola kosztu rysowania na CPU | Szybkie testy bez edytora, ograniczone narzędzia do szkieletów i dużych scen | Safari, fetch, do publikacji natywnej potrzebny dodatkowy projekt Apple |

Dla obecnych kilku zawodników i krótkich akcji wybieramy Canvas. Pierwszym kandydatem do osobnej próby natywnej jest Godot, jeśli pozostaniemy przy 2.5D. Unity warto ocenić przy przejściu na pełną animację szkieletową. Decyzję o porcie uzależniamy od wyników pomiarów na iPhone oraz kosztu uzyskania tej samej reakcji na gest. Natywny build i podpisanie wersji dla urządzenia wymagają macOS i Xcode.

## Przepływ danych

- `index.html` i `main.mjs` obsługują sterowanie, zegar, automatyczną zmianę sytuacji i powtórzenie. W fazie celowania naciąg ustala kierunek i moc. Po puszczeniu następuje osobna faza kontaktu. Zegar meczu stoi, a porusza się duża piłka. Moduł `contact.mjs` oblicza pozycję i parametry uderzenia. Moduł `strikeView.mjs` rysuje strzałkę i zbliżenie. Moduł game.mjs wyznacza rodzaj zagrania z kierunku bez korekty celu. W fazie run zawodnik biegnie automatycznie, gracz steruje bocznym ruchem palca.
- `game.mjs` tworzy stan przez `create(scenario)`. W fazie `aim` polecenie `act` inicjuje zagranie. W fazie `flight` piłka i zawodnicy poruszają się razem. Wyjątkiem jest nadlatujące podanie przeciwnika, gdy gest wybiera kierunek przechwytu. Odzyskanie piłki przywraca `aim`, a rozstrzygnięcie prowadzi do `end`.
- `attributes.mjs` przelicza profil zawodnika. `physics.mjs` nadaje prędkość przez `kick` i przesuwa piłkę przez `stepBall`. Jednostki to metry i sekundy. Środek linii bramkowej ma współrzędne (0,0), atak biegnie ku malejącemu y, a z to wysokość.
- `update` wykonuje kroki co 1/120 s. Przy spadku płynności pętla ogranicza nadrabianie do 0,1 s na klatkę. To chroni przed przeskoczeniem całej akcji po przywróceniu karty. Wynik kontaktu rozstrzyga symulacja.
- `view.mjs` rysuje scenę na podstawie stanu i udostępnia projekcję do podglądu strzału. Strzałka wskazuje oś naciągu po uwzględnieniu perspektywy.
- `match.mjs` losuje kolejność dwunastu rodzajów akcji i parametry ustawienia, wiatru, czasu i ruchu. `next` obsługuje osiem stałych scen testowych. `duel.mjs` prowadzi pojedynki z drugim przeciwnikiem, a `buildup.mjs` odpowiada za wymiany na całej długości boiska. Symulacja w przerwach aktualizuje wynik, a profil i zmęczenie przechodzą do kolejnej sytuacji. Po serii rozpoczyna się nowy cykl. To skrót spotkania, bez ciągłej symulacji 22 zawodników.

## Przyszłe połączenie z karierą

Kariera ma dostarczać przed meczem kopię profilu, składów, taktyki i warunków oraz identyfikatory meczu, wersji reguł i ziarna losowania. W drugą stronę powinien trafiać strumień opisujący akcje i wynik. Brak zależności symulacji od DOM umożliwia testy w Node. Warstwa zapisu i sieci pozostanie poza krokiem ruchu.

Stan zawiera wspólne referencje do tych samych zawodników. Powtórzenie w pamięci korzysta ze structuredClone. Docelowy zapis trwały powinien użyć stabilnych identyfikatorów zawodników i odbudować referencje po odczycie. Zwykła serializacja JSON całego stanu popsułaby porównania tożsamości. Do sprawdzania powtórek należy zapisywać numer kroku oraz znormalizowane wejście, nie współrzędne ekranu. Po zmianie silnika porównujemy trajektorie w tolerancji, wraz z kolejnością zdarzeń kontaktowych.
