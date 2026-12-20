# ONE TOUCH · audyt wersji 10

Porównanie z PROMPT_2_KARIERA.md, z uwzględnieniem decyzji o sześciu ligowych krajach, braku hazardu i pierwszeństwie gry na boisku. To przegląd funkcji i testów repozytorium. Nie jest to certyfikacja iOS ani potwierdzenie zgodności z konkretnym wydaniem NSS.

## Najważniejsze wyniki

Grywalna jest ścieżka od testów przez kontrakt, ligę, puchary, transfery i kadrę do kolejnych sezonów. Projekt realizuje część etapu 3. Z wcześniejszych etapów pozostają otwarte pomiary na urządzeniach, lokalizacja i część wpływu kariery na mecz. Nie uznaję żadnego z tych etapów za formalnie odebrany.

| Zakres planu | Co działa i gdzie to sprawdzić | Co pozostaje |
|---|---|---|
| 0–4a · założenia | Oryginalna marka, własna grafika, brak kasyna i stajni | Zweryfikować źródła NSS oraz prawa do materiałów i nazw przed wydaniem |
| 5–7a · mecz i kariera | career.mjs, main.mjs i hub.mjs przekazują ustawienia, raport, energię i przebieg meczu. Wznowienie korzysta z zapisu | Pełna walidacja raportów i migracji, narzędzia strojenia mechanik, pomiary na iOS |
| 8–10 · umiejętności | Pięć cech, trening, zużycie, OVR, forma, morale, osobny poziom gwiazdy. Wpływ kąta i nogi w attributes.mjs | Pozycja daje bonus, ale nie steruje jeszcze proporcją okazji. Brakuje pełnych zależności pogodowych i docelowego balansu |
| 11–15 · początek i tydzień | Kreator, testy na silniku meczu, sparing, oferty, trening, napoje, mecz i wypłata | Pełna personalizacja, samouczek, szczegółowe uzasadnienia zmian po akcjach. Trudny tryb nie obniża wycen |
| 16 · relacje | Pięć wskaźników, posiłek, sponsorzy, wpływ na skład i część decyzji | Rozwój partnerstwa, konsekwencje rozłożone w czasie i zależności między postaciami |
| 17 · kontrakty | Wersja 10 dodaje argumenty, cierpliwość, budżet, agenta, aneks, długość umowy, podpis, premie za asystę, wygraną i czyste konto obrońcy | Klauzula odejścia, mikrobonusy za serie i progi, osobne kontrargumenty dla wieku i urazów, dalszy balans. Obniżka zaufania może pośrednio wpłynąć na opaskę |
| 18–19 · transfery i ligi | world.mjs i season26.mjs obsługują dwa okna, wypożyczenia, 414 klubów ligowych, 21 tabel, dwa puchary krajowe na kraj, trzy europejskie, awanse, spadki i baraże | Indywidualne regulaminy federacji, edytor, weryfikacja składów i barw. Terminarz jest generowany |
| 20 · kadra | Powołania, osobna opaska, ustawianie partnerów, 54 kadry, Liga Narodów, eliminacje i turnieje | Mundial losuje z europejskiej puli. Brakuje krajów spoza Europy, pełnego kalendarza i docelowych reguł selekcji |
| 21–21a · wyniki | Symulowane składy, nagrody, cele, forma, rankingi i historia. Testy porównują gole piłkarzy z wynikami | Dalsza kalibracja rozkładu statystyk, szczególnie po transferach. Historia zawiera podsumowania zamiast pełnego zapisu każdej minionej kolejki |
| 22–26 · sklep i wygląd | Buty, naprawa, napoje, sztab, zakupy, sponsorzy, barwy klubowe, karnacja i włosy | Dalsze przedmioty i warianty wyglądu, pełne krzywe cen i rola sztabu |
| 27–28 · fabuła | stories.mjs zawiera 43 zdarzenia, wybory i odznaki | 207 zdarzeń do progu 250, później 400+, łańcuchy i pełna lista osiągnięć. Wzmianki o kartkach i urazach nie powodują pauz |
| 29–33 · długie kariery i ekonomia | Starzenie, ręczne zakończenie, galeria, wypłaty i wydatki | Zakończenia zależne od przebiegu kariery, symulacje balansu 20 sezonów na nowych ligach, reklamy i zgody. Ranking globalny pozostaje odłożony |
| 34–39 · technologia i odbiór | Wersja HTML, lokalny zapis, projekt Swift, testy mechanik i Chromium | Lokalizacja EN, biblioteka danych balansu, dostępność, audio, haptyka, wydajność i dotyk na iPhone i iPadzie, podpis, TestFlight i App Store |

## Wybory w kreatorze

Sekcja 11 planu wymienia pozycję i lepszą nogę. Poziom trudności ma oznaczenie W, czyli odwołanie do wiki społeczności. Dostępny film nie dokumentuje tych wyborów w kreatorze. Próba odczytu App Store zakończyła się HTTP 403. Własności naszej gry wynikają z kodu, nie z potwierdzonego odtworzenia mobilnego NSS.

- Napastnik dostaje +0,06 do wykończenia, pomocnik do podań, obrońca do ustawienia na skali silnika 0–1. To nie jest sześć punktów OVR.
- Kierunek uderzenia wyznacza karę za słabszą stronę. Zmiana dominującej nogi odwraca kierunek tej kary. Główki są wyłączone.
- Na poziomie trudnym obrona rywala w rozgrywkach dostaje do 15 punktów, bramkarz +0,08. Kontrola zaniku nietrenowanych cech odbywa się co 5 zamiast 8 występów.
- OVR jest średnią arytmetyczną pięciu cech bez doraźnych bonusów. SR wynika z relacji z trenerem, drużyną i kibicami.

## Próba odbiorowa wersji 10

W nowej karierze wejdź w Klub → Kontrakt. Po wzroście SR i przy co najmniej 55 pkt zaufania trenera wybierz premię za asystę i kartę o sile minimum 1. Przed podpisem widać różnicę w stawce. Po podpisie pierwsza asysta w klubie zwiększa wypłatę o 100 zł. Na wypożyczeniu negocjacje są wyłączone. Trzy odmowy zamykają rozmowy na cztery mecze.

Testy automatyczne obejmują 124 przypadki w Node, w tym ponowne rozliczenie raportu, warunki czystego konta, zerwanie rozmów i zapis w trakcie negocjacji. Testy Chromium sprawdzają wybrane ścieżki interfejsu. Nie zastępują pięciu sezonów ręcznej gry na urządzeniu.

## Kolejność dalszych prac

1. Dokończyć kontrakty i rozdzielić warunki opaski od kary za negocjacje. Sprawdzić przejście starszych zapisów oraz bilans po wypożyczeniu.
2. Dodać kartki, urazy i absencje. Podczas pauzy zasymulować kolejkę bez występu, z poprawną energią, pensją i klasyfikacjami.
3. Połączyć rolę z generatorem okazji. Zmierzyć rozkład strzałów, odbiorów i podań na każdej pozycji i obu trudnościach.
4. Rozbudować zdarzenia i osiągnięcia. Sprawdzić pełne sezony, potem przetestować ekonomię wieloletnich karier.
5. Równolegle sprawdzić kompilację iOS i zachowanie zapisu na urządzeniu, przed pracami wydawniczymi.
