# ONE TOUCH · audyt v14

Ocena względem PROMPT_2_KARIERA.md, z uwzględnieniem późniejszych zmian. Jeden poziom trudności, sześć krajów ligowych, brak kasyna i stajni. Gra jest na etapie testowania głębi kariery (etap 3 z sekcji 36). Części etapów 4 i 5 działają. Nadal brakuje odbioru na urządzeniach.

## Jak uruchomić

Do grania lokalnie wystarczy career.html w przeglądarce z włączonym JavaScriptem i pamięcią lokalną. Plik zawiera zasoby i silnik. Przeglądarki mogą traktować różne pliki jako osobne miejsca zapisu. Nie usuwaj starej wersji przed potwierdzeniem dostępu do kariery. Projekt dla Xcode i instrukcja znajdują się w ios/README.md. Po zmianach źródeł wykonaj node build.mjs oraz node build-career.mjs. sounds.mjs jest dołączony, do jego odtworzenia służy sound-design.py z NumPy i SciPy.

## Etapy i otwarte kryteria

| Zakres | Potwierdzony stan | Do domknięcia |
|---|---|---|
| Fundament, 0 | HTML offline, SwiftUI, WKWebView, lokalny zapis, ikona i projekt Xcode. Test mostu zapisu w JS. | Kompilacja w Xcode, rzeczywiste przerwania i migracje zapisów, budżety czasu klatki, dźwięku i pamięci, pełne PL/EN. |
| Mecz, 1 | Fizyka, wejście dotykowe, scenariusze, statystyki, raport, powtórne wczytanie. Testy startu i meczu w Chromium. | Pełna macierz A–X z sekcji 37, narzędzia strojenia parametrów, dostosowanie miksu akcji do pozycji, odsłuch i test dotyku na sprzęcie. Próg ławki 42, trening daje co najmniej 1 pkt. Te zasady nadal odbiegają od pierwotnych kryteriów. |
| Jeden sezon, 2 | Kreator, 6 ćwiczeń z instrukcjami, sparing, oferty, wypłaty, relacje, tabele, rankingi, odznaki. | Odbiór pełnego sezonu przez graczy. Dopasowanie ekonomii po obserwacji ich zachowań. |
| Rozgrywki, 3 | 414 klubów ligowych, 21 tabel na trzech poziomach w 6 krajach z grupami, awanse, spadki, baraże, puchary, Europa, 54 kadry do wyboru. W grze mundial ma 32 uczestników, 18 kwalifikuje się z europejskich grup, 14 to goście z innych kontynentów. | Regulaminy, kalendarz i składy są symulowane. Goście bez osobnych eliminacji i bez możliwości wyboru przy tworzeniu zawodnika. Brak pełnego światowego systemu federacji. |
| Kontrakt i transfer, 3 | Dwa okna, wypożyczenia, porównanie wynagrodzeń, negocjacje, klauzula prośby bez utraty zaufania, premia za każde 3 kolejne wygrane. Transfer do elity uwzględnia ostatnie oceny. | Więcej indywidualnych warunków umów, odmowy i kontrpropozycje klubów, kalibracja progów. Klauzula nie gwarantuje oferty od wybranego klubu. |
| Relacje, 3 | 12 powitań, 10 aktywności, spotkania prywatne, mieszkanie, zaręczyny, ślub, wpływ zaniedbania i rozstanie. Po wejściu w Klub przewiń do Życia prywatnego. | Dalsze konsekwencje transferów i przeprowadzek, rodzinne rozgałęzienia, osobne postacie i docelowa różnorodność ilustracji. |
| Historia, 3–4 | 43 dotychczasowe i 60 nowych sytuacji po meczu. Dla każdej nowej sytuacji cztery odpowiedzi dają sześć możliwych par. Łącznie 403 konfiguracje, 103 unikalne pytania. W jednym sezonie pytanie nie wróci z inną parą. | Do 250 indywidualnych sytuacji pozostaje 147, do 400 pozostaje 297. Do uzupełnienia wątki z załącznika A, łańcuchy, kontrola listy osiągnięć z B. Powitań i prywatnych aktywności nie dodaję do licznika. |
| Zdrowie, 3 | Kartki, zawieszenia według rozgrywek, urazy, fizjoterapeuta, opuszczanie meczów i status w profilu. | Bilans częstości, przebieg rehabilitacji i powroty po długich urazach wymagają szerszych testów. |
| Ekonomia, 4 | Wielosezonowa kariera, galeria, zużycie sprzętu, 20 poziomów stylu życia, pojazdy i nieruchomości, sponsorzy, agent, akademia i fundacja. Oddzielne wpływy, nagrody i opłaty za podpis. | W starych zapisach historyczne nieprawidłowe sumy nie są przeliczane. Nowe rozliczenia nie dublują nagród. Pełny katalog zakupów, zakończenia i symulacje z różnymi strategiami pozostają otwarte. |
| Wydanie, 5 | 30 cyfrowo zaprojektowanych próbek, wyciszenie, kod haptyki iOS, redukcja wstrząsów, pomoc treningowa. | Testy iPhone/iPad, dostępność, odsłuch, ocena praw do materiałów, polityka prywatności, wiek, decyzja o reklamach nagradzanych i zgodach, podpis, TestFlight, materiały i recenzja App Store. Nie dodano SDK reklam. Globalny ranking pozostaje odłożony. |

## Pomiary wersji 14

141 testów Node, bez błędów. Test pięciu sezonów z wysokimi umiejętnościami startowymi, zwycięskimi raportami, zapisem i ponownym wczytaniem potwierdził awans, transfer, powołanie i uzgodnienie salda. Nie odtwarza zachowania człowieka na ekranie dotykowym. Playwright z Chromium sprawdził start w sześciu rozmiarach, treningi, przejście przez sparing, kontrakt, klub, rynek, tabele, odczyt zapisu, obie strony rożnego i pokrycie tła po golu. Testy dotyczą przeglądarki. Brak Xcode w środowisku Linux.

| Bot | Pierwsza najwyższa liga w wieku | Poziom ligi po 20 sezonach | OVR | Saldo |
|---|---:|---:|---:|---:|
| Początkujący | 28 | 2 | 47,4 | 893 203 zł |
| Średni | 20 | 1 | 99,8 | 1 654 580 zł |
| Zaawansowany | 18 | 1 | 100 | 2 054 961 zł |

balance.mjs generuje trzy kariery, po jednej na profil. budget-stress.mjs przelicza 108 wariantów budżetu dla tych samych trzech ścieżek, z symulowaną premią i bez. Nie ma ujemnych sald w tej próbie. Maksymalna proporcja sald po dziesięciu sezonach wyniosła 1,493. Boty nie wykorzystują pełnego katalogu opcjonalnych wydatków. Średni i zaawansowany kończą z niemal identycznym OVR. Przed zamknięciem balansu potrzeba setek niezależnych przebiegów, testów wydatków na styl życia, szybkiego rozwoju i dochodów w końcówce kariery.

## Najbliższa bramka odbioru

Przejść pięć sezonów na urządzeniach, w tym przynajmniej jedno wznowienie po zamknięciu aplikacji, transfer, awans i powołanie. Równolegle sprawdzić pełną listę A–X i dokończyć fabułę. Dopiero po tych testach można wiarygodnie ocenić czas pozostały do wydania. Nie powstał podpisany plik IPA.
