# ONE TOUCH · v86 PL · Drugi przegląd interfejsu

[Otwórz ilustrowany audyt PDF](Audyt-PL.pdf) · [Pierwsza propozycja](../../AUDYT-DESIGN-v86-PL.md)

**Zachowałbym obecny układ Klubu i Profilu.** Największą korzyścią jest możliwość podjęcia decyzji bez otwierania pomocy. W Klubie widać od razu cel i premię. W Profilu wiadomo, który warunek blokuje gwiazdę. W sklepie można porównać zarobki z dwóch ofert, patrząc na ten sam wiersz. To ocena na podstawie ekranów i pomiarów, bez badań z graczami.

## Co się zmieniło po uwadze o wolnym miejscu

Po lewej poprzednia propozycja PL z commitu 4393f89. Po prawej aktualny układ. Pomiar od dolnej krawędzi przycisku do dolnej krawędzi sekcji w pikselach CSS, na ekranie 390 × 844.

| Sekcja | Pierwsza oferta wcześniej | Największy odstęp wcześniej | Teraz pod każdą kartą |
|---|---:|---:|---:|
| Sponsorzy | 71 | 71 | 12 |
| Sztab | 51 | 80 | 12 |
| Styl życia w Majątku | 66 | 73 | 12 |
| Pojazdy | 23 | 30 | 12 |
| Nieruchomości | 22 | 29 | 12 |
| Garderoba | 37 | 43 | 12 |
| Dla bliskich | 22 | 56 | 12 |
| Zaplecze | 26 | 63 | 12 |
| Dziedzictwo | 22 | 22 | 12 |

Najdłuższa oferta ustala wysokość całego rzędu. Wcześniej krótsze karty kończyły się zaraz po tekście. Teraz przyciski w rzędzie są na tej samej wysokości, a wiersze z warunkami wykorzystują dostępne miejsce. Zmiana dotyczy dziewięciu sekcji. Napoje i buty zachowały swój margines 22 px.

![Sztab przed i po](staff.jpg)
![Sponsorzy przed i po](sztab.jpg)
![Majątek przed i po](majatek.jpg)

## Koszulki

W Profilu w dziale Historia każdy strój ma nadruk, numer oraz opis dostępny dla czytnika ekranu. Pokazujemy dwie kolumny na telefonie. Długie nazwiska z łącznikiem mają dwa wiersze. W zapisie bez historycznego numeru na koszulce widnieje numer kariery. Przykładowy zawodnik na nowych zrzutach to Aleksander Wójcik.

![Koszulki przed i po](koszulki.jpg)

## Ocena trzech obszarów

| Kryterium | Korzyść i pozostałe ograniczenie |
|---|---|
| Dostępność | Klub, Profil i Styl życia w języku polskim pozwalają na powiększanie strony. Przyciski przewijania mają nazwy z kategorią, akcje zakupowe z produktem. Klawiatura pokazuje fokus, a tryb ograniczenia ruchu wyłącza animację przewijania ofert. Potrzebny jest fizyczny iPhone do oceny gestów i VoiceOver. |
| Czytelność | „Do końca umowy · 34 mecze” odróżnia czas pozostały od początkowych 50 spotkań. Zdjęcie i zasady pozostają w tej samej karcie. Największe zagęszczenie tekstu nadal widać w Stylu gry i Charakterze. |
| Wygląd | Wspólne krawędzie kart porządkują sklep. Kolory klubów i nazwisko personalizują historię. Ceną większych koszulek jest dłuższa sekcja przy wielu transferach. W szczególnie jasnych zdjęciach trzeba jeszcze ocenić kontrast nagłówków. |

## Ocena pozostałych zmian

| Miejsce | Co zachować | Co sprawdzić w kolejnej iteracji |
|---|---|---|
| Klub, Cele | Herb, dział przed wyzwaniami, premia obok wyniku | Czy gracz po wejściu przez Klub znajduje wyzwanie sezonowe bez podpowiedzi z szatni |
| Kontrakt, transfery i finanse | Wyróżnione negocjacje, odrębny bilans i historia umów | Jak mieszczą się stawki wielomilionowe i długie nazwy drużyn |
| Rola i Kadra | Jeden wzór opaski, progów i stałych fragmentów | Wyróżnić pierwszy blokujący warunek kadry, w tym alternatywę wysokiej formy |
| Relacje i życie prywatne | Zdjęcia osób, przełączniki i skrót nastroju | Sprawdzić, czy skrót nastroju pomaga dotrzeć do najsłabszej relacji |
| Rozwój, zdrowie i charakter | Warunki obok wyniku oraz znaki spełnienia | Najpierw pokazać aktywne efekty i najbliższy poziom, opisy zostawić do rozwinięcia |
| Historia i liczby | Pamiątki obok transferów oraz pogrupowane atrybuty | Dla dużej kolekcji porównać pełną siatkę z podglądem czterech ostatnich strojów |
| Rekordy i medale | Osobne wyniki i trofea | Pokazać zdobytą nagrodę przed objaśnieniami zasad |
| Majątek i sztab | Parametry na stałych pozycjach | Przed zakupem pokazać także zmianę kosztu na sezon po nabyciu konkretnej rzeczy |

Propozycje z ostatniej kolumny są do oceny. Nie zmieniono zasad gry, wyliczeń ekonomii ani interfejsu innych języków.

## Weryfikacja

- Chromium 320 × 568, 390 × 844 i 820 × 1180. Kontrola szerokości, otwierania pomocy, rozmieszczenia przycisków, koszulek z numerami 10 i 99, przewijania na telefonach oraz powrotu do angielskiego układu. Sprawdzone przyciski działów i strzałki oraz pola pomocy mają co najmniej 44 × 44 px.
- axe-core 4.10.3, reguły oznaczone WCAG A i AA do 2.2, w stanie początkowym Klubu, Profilu i Stylu życia. Przed poprawką blokada powiększania na każdej z trzech stron. Po poprawce zero zgłoszonych naruszeń w tym zakresie. Kontrast na zdjęciach wymaga kontroli ręcznej. To nie jest certyfikat zgodności WCAG.
- Sprawdzone dodatkowo działanie Enter i spacji w pomocy, obsługa następnej oferty klawiaturą, duży tekst i zwiększony kontrast w ustawieniach gry. Bez testu na fizycznym iPhonie i bez kompilacji Xcode.
- Powtórzenie po `node build-career.mjs` wymaga Playwright i Chromium. Uruchom `node audit86.cjs /tmp/one-touch 390 844`. Do przeglądu dostępności zainstaluj osobno axe-core 4.10.3 w ścieżce modułów Node i uruchom `node review-pl.cjs /tmp/one-touch-axe`. Opcjonalnie ustaw `CAREER_HTML` dla pomiaru porównawczego na starszym pliku.
