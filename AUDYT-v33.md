# ONE TOUCH v33: Klub, podania, górna siatka, Złota Piłka

Podstawą jest v32. Nagrania dźwiękowe zostają bez zmian, dochodzi tylko reakcja trybun na wyjątkowo dobre podanie.

## 1. Zakładka Klub

- Sześć działów: Cele, Umowa, Rola, Kadra, Relacje, Finanse. Każdy ma własny kolor, znak, nagłówek i jedno zdanie o tym, co jest w środku.
- Pasek działów zostaje na górze ekranu, zaznacza bieżący dział i przewija do wybranego.
- Zdjęcie dostają tylko główne karty. Rzuty wolne i karne to jedna karta z dwoma wierszami, a pięć relacji tworzy siatkę zamiast listy.
- Nowa karta „Miejsce w składzie” pokazuje zaufanie trenera i próg pierwszego składu.
- Strona ma podobną długość jak w v32 (5720 i 5453 px w tej samej karierze). Czytelność poprawiają podział i pasek, nie skrócenie.

## 2. Podania

- Podanie górą to teraz podcinka: piłka wychodzi pod kątem 32–53°, a moc ustala miejsce lądowania (`carry33` w `physics.mjs`). W v32 najwyższe podanie wychodziło pod kątem około 32°.
- Pomiar w tym samym ustawieniu: rywal 1,2–3 m przed zawodnikiem, wolny partner, najlepiej dobrana moc. W v32 udawało się 0% lobów, w v33 94–100%.
- Partner biegnie w miejsce spadku. Rywal też, ale rusza chwilę później. Kto stoi bliżej, wygrywa głowę, więc lob w tłok nadal jest stratą.
- Pierścień przy celowaniu pokazuje miejsce lądowania. W próbie 2864 lobów pierścień limonkowy (partner jest pierwszy) dał 72% celnych, bursztynowy (rywal jest równie blisko) 28%.
- Na piłce jest linia: dotknięcie nad nią gra po ziemi, pod nią górą.
- 13 sytuacji zamiast dwóch ustawień (`plays33.mjs`). Od bramki: dwójka pressingu, rywal tuż przed zawodnikiem, zmiana strony, zamknięcie przy linii, gra między liniami, kontra po odbiorze. W środku: uliczka, przerzut, obieg, kontra czterech na trzech, krycie jeden na jednego, piłka za plecy obrony, trzeci partner.
- Strzałki pokazują, dokąd partner pobiegnie po podaniu. Przed kopnięciem nadal ruszają się tylko rywale w pressingu.
- Po celnym podaniu: smuga lotu, pierścienie przy partnerze, błysk przy miniętych rywalach i plakietka z nazwą zagrania, odległością, liczbą miniętych rywali i serią. Pod bramką efekt jest mniejszy, bo partner od razu strzela.
- Podanie za plecy obrony może skończyć się sytuacją sam na sam, a podanie na skrzydło dośrodkowaniem.
- Pod bramką podcinka też działa inaczej. Udział akcji z golem w v32 i v33 przy podaniu górą (lift 0,4, automat bez wyczucia): dośrodkowanie 18% i 22%, rzut wolny z boku 35% i 36%, wycofanie piłki 24% i 9%. Wycofanie warto więc grać po ziemi (28%, bez zmian). Rzuty rożne i podania po ziemi mają te same wyniki co w v32.

## 3. Górna siatka od zewnątrz

- Piłka spadająca na bramkę z góry ląduje na siatce, ugina ją, toczy się do tylnej krawędzi i spada za bramkę. Nie może już wpaść do środka.
- Od miejsca uderzenia po oczkach rozchodzi się fala światła. Kamera zostaje przy bramce, dopóki piłka jest na siatce.

## 4. Złota Piłka

- Kandydatem jest tylko ktoś, kto w danym sezonie wygrał Ligę Mistrzów, mistrzostwa świata albo mistrzostwa Europy i zagrał w tym turnieju.
- Spośród nich wygrywa najlepszy sezon: liczby z turnieju i z ligi, ważone siłą ligi.
- Przy wczytaniu starego zapisu Złota Piłka z sezonu bez takiego trofeum znika z gabloty. Wypłacone premie zostają.
- Warunek jest opisany w gablocie i w podsumowaniu sezonu.

## Weryfikacja

- `node --test`: 246 testów, w tym 12 nowych w `release33.test.mjs`.
- `node release33-smoke.cjs` przy 390×844, 320×568, 430×932 i 844×390.
- Wszystkie starsze testy przeglądarkowe.
- Do sprawdzenia na iPhonie: wyczucie mocy lobów, płynność efektu po podaniu, przyklejony pasek działów pod wycięciem ekranu.
