# ONE TOUCH · Przegląd interfejsu v86

> To opis pierwszej propozycji PL. [Drugi audyt i aktualne zdjęcia](design-v86/przeglad/README.md) obejmują poprawione oferty, dostępność i koszulki z nazwiskiem.
**Rekomendacja** · W Klubie i Profilu warto przyjąć wzór z karty Wizerunku. Fotografia otwiera temat, liczby pokazują pozycję zawodnika, a zasady czekają pod ostatnim wierszem. Po kilku wejściach do Klubu gracz powinien już wiedzieć, gdzie szukać premii albo powodu, dla którego wciąż siedzi na ławce.

To grywalna propozycja na bazie [v86](https://github.com/borioop/IOS-Game/commit/4e2a6bb3ae1a29e724d589b5f916b3ad813973e2). Uruchom `career.html` i wybierz język polski. W każdym porównaniu **po lewej jest v86, po prawej projekt PL**. Zrzuty przedstawiają ten sam zapis kariery na ekranie 390 × 844.

![Pierwszy ekran Klubu](design-v86/club.jpg)

## Co najbardziej utrudniało grę

| Priorytet | Obserwacja w v86 | Decyzja projektowa |
|---|---|---|
| 1 | Kiedy czekało wyzwanie sezonowe, trzeba było minąć kilka ofert przed dotarciem do nawigacji. | Pasek działów zaraz za porównaniem siły drużyny. Wyzwanie po celu trenera i zadaniu dnia. Skrót w szatni otwiera od razu wybór. |
| 1 | Karta celu wyglądała jak przycisk. Pytanie pod nią wyglądało jak kolejna, niezależna karta. | Jeden obrys obejmuje zdjęcie, postęp, premię i rozwijane zasady. Plus oznacza rozwijanie, limonkowy przycisk oznacza decyzję. |
| 1 | Poziom gwiazdy nad działami i w Rozwoju powtarzał tę samą informację. Pasek pokazywał liczbę występów, choć blokowała średnia ocen. | Aktualny poziom zostaje w karcie piłkarza. W Rozwoju gracz widzi następny poziom, liczbę spełnionych warunków i brakujące wyniki. |
| 2 | Pięć opisów pozycji w hierarchii kadry zasłaniało drogę do opaski. | W pierwszej kolejności miejsce w składzie, zaufanie i dwa progi. Pełna hierarchia po rozwinięciu. |
| 2 | Opis sponsorów zajmował więcej miejsca niż warunki pierwszej umowy. Długość tekstu utrudniała porównanie. | Przy ofercie wyświetlamy stawkę i warunki. Mechanizm atrakcyjności oraz konsekwencje porażki można rozwinąć nad listą. |
| 2 | Koszulki zdobyte w trakcie kariery znajdowały się obok fryzjera i tatuaży. | Profil → Historia, zaraz po transferach. Wzory i barwy nawiązują do strojów w szatni. |
| 3 | Powtarzały się podpisy działów, m.in. „Klub z dzieciństwa” tuż nad kartą z tym samym tytułem. | Krótsze nagłówki działów. Zostają konkretne dane, np. kraj i liczba występów w kadrze. |

## Zasady wizualne

- **Zdjęcie wyznacza początek karty.** Używamy istniejących scen piłkarskich, jednego kroju tytułów i wspólnego marginesu. Na zdjęciu wystarcza nazwa i krótki status. Ciemne pole pod zdjęciem utrzymuje kontrast, gdy rosną liczby albo zmienia się fotografia.
- **Każdy kolor ma zadanie.** Kolor działu łączy aktywną zakładkę, ikonę i postęp. Limonka wyróżnia premię, spełniony warunek albo działanie. Spełnienie warunku potwierdza również znak wyboru. W klubie herb i barwy drużyny dają poczucie przynależności.
- **Pierwszy odczyt ma wystarczyć do decyzji.** Kwoty i progi stoją po prawej. Pomoc ma zawsze znak zapytania i przełącznik w obrębie karty. W zasadach zostają wyjątki i wyjaśnienia. Przed podpisaniem umowy widać jej czas, cenę lub wypłatę i efekty.
- **Wyjątki są celowe.** Pojedynczy kafelek relacji może zachować zdjęcie na całej powierzchni. Gdy karta ma kilka wierszy danych, zdjęcie kończy się nad nimi. Zostają duże akcje transferowe, dotychczasowe negocjacje, przełączniki życia prywatnego i poziome listy sklepu.

## Klub

### Cele i premie

Pierścień pokazuje konkretne asysty lub gole. Obok jest kwota i termin wypłaty. Przy zadaniu dnia oddzielne wiersze pokazują dzisiejszy wynik i tygodniową premię. Po ukończeniu celu zmienia się status.

![Cele](design-v86/cele.jpg)

### Rola i reprezentacja

Przy 35 punktach zaufania widać już na pierwszym ekranie, że rotacja zaczyna się od 45, a pierwszy skład od 65. Opaska ma osobne wymagania. W kadrze zachowujemy oddzielne zaufanie selekcjonera. Dla zawodnika od 34 lat karta pokazuje próg średniej 7,2, zgodnie z regułą selekcji.

![Miejsce w składzie i opaska](design-v86/rola.jpg)
![Reprezentacja](design-v86/kadra.jpg)

### Umowa, relacje, życie i finanse

Karta umowy dobrze łączy pieniądze, okres obowiązywania i przycisk negocjacji. Rynek transferowy pokazuje zainteresowane kluby z herbami. Oba rozwiązania warto zachować. Karta trenera rozdziela teraz portret i opis. Przy szczęściu widać najsłabszą relację. W finansach pozostaje rozwijany bilans, a po nim karta pierwszego klubu. Nie zmieniałem tabel ani działania rozgrywek.

## Profil

### Rozwój i charakter

Przykład z testu pokazuje zawodnika, który rozegrał już 76 meczów przy wymaganych 40. Kolejne same występy nie rozwiążą problemu. Potrzebuje średniej 6,00, a ma 5,45. To informacja, którą powinien odczytać przed następnym meczem. Pod spodem jest „Jak rozwija się zawodnik?”. Zdrowie i styl gry mają własne zasady. Wizerunek pozostaje wzorcem układu, a powiadomienia o nowych stylach i cieszynkach zachowują dotychczasowe działanie.

![Warunki rozwoju](design-v86/rozwoj.jpg)

### Historia, liczby, rekordy i medale

W Historii po ludziach, obietnicach i transferach pojawiają się koszulki. Numer z bieżącego sezonu mógłby błędnie trafić na dawne stroje, więc w kolekcji pokazuję wzór oraz liczbę występów z dostępnej historii. W Liczbach cztery obszary mają jeden wspólny nagłówek. Zasady nagród indywidualnych są w karcie Gabloty. Rekordy, trofea i osiągnięcia zachowują własne zestawienia.

![Historia kariery](design-v86/ludzie.jpg)

## Styl życia

**Sponsorzy.** Liczba aktywnych umów jest widoczna nad ofertami. Dostępne kontrakty mają czas trwania, stawkę, wymagania, cel i premię. Specjalna umowa obuwnicza nadal uprzedza, w której parze trzeba grać.

![Sponsorzy](design-v86/sztab.jpg)

**Sztab.** Agent pokazuje procent i minimum. Trener pokazuje wymóg wyniku w treningu, premię oraz energię przed meczem. Fizjoterapia i psycholog pokazują właściwe efekty po spotkaniu. Poziomy Pro i Ekspert zachowują swoje długości umów i warunki dostępu.

![Sztab](design-v86/staff.jpg)

**Majątek.** Przy pojazdach i nieruchomościach widać koszt utrzymania obecnej kolekcji na sezon. Zasady bonusów i utrzymania zostają dostępne po dotknięciu wiersza. Zachowane są nazwy, grafiki, ceny, blokady, przewijanie i kolejność ofert.

![Majątek](design-v86/pojazdy.jpg)

## Co sprawdzić przed akceptacją

| Pomiar dla tego zapisu | v86 | Projekt PL |
|---|---:|---:|
| Początek paska działów Klubu od góry | 1475 px | 394 px |
| Wysokość działu Rola | 1208 px | 907 px |
| Wysokość działu Majątek | 3192 px | 2863 px |
| Wysokość działu Historia | 528 px | 943 px |

Historia jest dłuższa po dodaniu koszulek. Wybór wyzwania wydłuża teraz Cele. To świadomy koszt przeniesienia go niżej. W nowej karierze bez historii i przy innym stanie wyzwań wysokości będą inne. Pomiary pokazują zmianę układu, nie mierzą czasu potrzebnego na wykonanie zadania.

**Trzy próby na telefonie**

1. Otwórz Klub i sprawdź premię oraz brakujące asysty. Przejdź do Roli i odczytaj próg pierwszego składu bez otwierania pomocy.
2. W Profilu wskaż, co blokuje kolejną gwiazdę. Znajdź koszulkę pierwszego klubu i sprawdź, czy nazwa Historia prowadzi tam intuicyjnie.
3. Porównaj dwóch sponsorów i dwóch trenerów. Sprawdź, czy ważny warunek oferty jest widoczny bez rozwijania pomocy.

**Otwarte kwestie.** Na małym ekranie siedem działów Klubu pozostaje blisko siebie. Warto sprawdzić trafianie kciukiem w środkowe zakładki. Długi warunek jednej umowy zostawia trochę pustego miejsca pod krótszymi kartami tego samego rzędu. Przy wieloletniej karierze warto ocenić, czy kolekcja powinna grupować koszulki według dekad. Te decyzje zostawiłbym do testu z graczem.

## Zakres techniczny

Propozycja działa w polskiej wersji gry. Pozostałe języki mają dotychczasowy układ. Bez zmian w obliczeniach kariery, cenach, rozgrywce i formacie zapisu. Widoki sprawdzone w Chromium w rozmiarach 320 × 568, 390 × 844 i 820 × 1180. Nie było testu na fizycznym iPhonie ani kompilacji Xcode.

Zrzuty można odtworzyć po zbudowaniu gry komendą `node audit86.cjs /tmp/one-touch 390 844` z zainstalowanymi Playwright i Chromium. Do porównania bazowego ustaw zmienną `CAREER_HTML` na ścieżkę do oryginalnego pliku i dopisz argument `original`. Zadanie dnia zależy od daty.
