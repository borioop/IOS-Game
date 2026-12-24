# ONE TOUCH v31

## 1. Akcje i spalony

- Katalog ma 21 rodzajów akcji (było 13) i 42 700 ustawień (było 20 871). Nowe: dośrodkowanie, wycofanie piłki, dobitka, kontra 3 na 2, lob, ostry kąt, rzut wolny z boku i główka po rożnym.
- Rywal ma jedną z 5 formacji, a nasza drużyna jedną z 3. Formacja obowiązuje przez cały mecz. Wysokość bloku obronnego zmienia się w każdej akcji.
- W v30 ostatni obrońca był poza kadrem w 86% strzałów z gry. W 42% partner w kadrze wyglądał na spalonego, choć go nie było. W v31 oba przypadki spadły do zera na telefonach 320–430 px. Wyjątek: rozegranie od własnej bramki na najmniejszych ekranach, gdzie linia rywali jest ponad 35 m dalej.
- Kapitan widzi linię spalonego przy celowaniu i zaraz po podaniu. Linia korzysta z tego samego wzoru co sędzia. Partner przesunięty za linię dostaje czerwony znacznik.

## 2. Minuty

- Każdy mecz losuje doliczony czas: 1–5 minut w pierwszej połowie i 2–8 w drugiej.
- Minuta następnej akcji zależy od losu, liczby pozostałych akcji i wyniku. Przegrywający atakuje częściej w końcówce, wysokie prowadzenie uspokaja grę.
- Po 68. minucie wynik zmienia też rodzaj akcji. Przy remisie albo stracie jednego gola może dojść do dodatkowej ostatniej szansy.
- Próba 3000 meczów: ostatnia akcja w 87. minucie w około 4% spotkań, w doliczonym czasie w około 38%.
- Liczba akcji nadal zależy od OVR, zaufania i różnicy sił drużyn.

## 3. Ekran meczu i pogoda

- Herby, wynik i zegar są przypięte u góry. Komentarz dopisuje się pod nimi, a przyciski mają stałe miejsce. Przewija się tylko lista.
- Zegar biegnie między wpisami. Pasek meczu pokazuje połowy i gole obu drużyn.
- Pogoda korzysta z kraju gospodarza, dnia sezonu, średniej temperatury i szansy opadów. Śnieg w Polsce może spaść od listopada do marca. Finały mistrzostw odbywają się na neutralnym terenie.

## 4. Transfery i kontrakty

- Znika próg OVR. Kluby oceniają gole, asysty, noty, poziom ligi, nagrody i wiek. OVR decyduje o roli: podstawowy skład, walka o miejsce, zmiennik albo głęboka rezerwa.
- Rola określa zaufanie potrzebne do pierwszego składu oraz minutę wejścia z ławki.
- Obok silnego klubu pojawia się oferta z miejsca, w którym można grać regularnie.
- Każdy klub daje jedną ofertę ze stałą pensją. W negocjacjach można poruszyć pensję, premię, kwotę za podpis, rolę i długość umowy. Każdy temat raz, trzy odmowy kończą rozmowy.
- Prognozy zarobków na 6, 12 i 24 mecze zniknęły z ofert i negocjacji. Lista klubów pokazuje rolę i stawkę za występ.
- Strona klubu pokazuje, kto obserwuje zawodnika.

## 5. Siła drużyn

- Wszystkie kluby i reprezentacje mają siłę na jednej skali 1–99. Punktem wyjścia są wyniki i rankingi z jesieni 2026. Pełnych tabel wszystkich lig nie udało się pobrać, więc część ocen to szacunek.
- Turnieje losują koszyki według siły, a liczba goli wynika z różnicy sił.
- Zapisy z v30 dostają nowe siły przy pierwszym wczytaniu.

## Weryfikacja

- `node --test`
- `node release31-smoke.cjs 390`, a także `320 568`, `430 932` i `844 390`.
- Do sprawdzenia na urządzeniu pozostają Safari, WKWebView i opóźnienie dotyku.
