# Zachowanie zawodników

W `game.mjs` przyjęto krok 1/120 s. W fazie celowania zawodnicy czekają. Po zagraniu każdy biegnie z ograniczeniem prędkości i przyspieszenia. Punkt spotkania wynika z rzutu pozycji zawodnika na linię ruchu piłki, ograniczonego horyzontem czasowym. Prognozę liczymy od nowa co krok, więc rotacja i tarcie mogą zmylić zawodnika.

- Bohater po podaniu rusza w stronę bramki. W pojedynku drybling zaczyna się po dotknięciu ekranu. Zawodnik prowadzi piłkę przez 6,4 m. Ruch palca steruje pozycją boczną. Po przejęciu lub odegraniu czas ponownie się zatrzymuje. W scenariuszu obronnym domyślnie biegnie na przechwyt. Gest zastępuje ten cel punktem oddalonym o 4 m.
- Przy każdym podaniu partner szuka piłki do 8 m od przewidywanego punktu z wyprzedzeniem do 2 s. Przy innych zagraniach są to 5 m i 1,25 s. Poza zasięgiem partner schodzi do środka. Po kontakcie powyżej 12 m od bramki może odegrać do nadbiegającego bohatera, jeśli dzieli ich ponad 3 m, a piłka jest nisko. W innych sytuacjach uderza w przeciwległy róg, także głową.
- Obrońcy kryją przypisanego napastnika od strony bramki. Przechodzą na tor piłki z wyprzedzeniem do 0,75 s. Przy dryblingu skracają ten czas do 0,2 s i naciskają bezpośrednio. Mur podskakuje do 45 cm w czasie 0,58 s. Po mocnym uderzeniu blok może otworzyć dobitkę.
- Bramkarz z umiejętnością 0,76 reaguje po 188 ms. Gdy piłka zbliży się do jego linii na mniej niż 1,2 s lotu, szacuje miejsce przecięcia z bieżącej prędkości. Przy różnicy ponad 64 cm i mniej niż 260 ms wykonuje paradę. Segmenty ciała w keeper.mjs określają położenie rąk, nóg, torsu i głowy na ekranie oraz kontakt z piłką. Próg chwytu w m/s to 10 + 5 razy umiejętność bramkarza. Chwyt przyciąga piłkę do tułowia w rękawicach. Mocniejszą piłkę bramkarz odbija przed siebie, po czym przez 630 ms nie może ponownie interweniować. Dobitki pozostają w grze.

## Zakres symulacji

Mecz składa się z dwunastu sytuacji w losowej kolejności. Przejście do następnej symuluje pominięte minuty z odtwarzalnym ziarnem. Na minutę przypada 11% szansy na okazję i warunkowo 17% na gola. To arbitralne parametry prototypu. Po ostatniej sytuacji zaczyna się nowy mecz. Bieżące ograniczenia obejmują uproszczone bryły kontaktu, brak fauli, zderzeń zawodnik–zawodnik i pełnego meczu 11 na 11. Główka startuje z przygotowanego kontaktu. Przyszłe formacje wymagają zamiany przypisania krycia według indeksu na role i wyceny przestrzeni.

Spalony jest oceniany przy zagraniu, a gwizdek następuje przy kontakcie odbiorcy z piłką. Model uwzględnia pozycję piłki, przedostatniego rywala, własną połowę i wyjątek po rożnym. Nie rozpoznaje zasłaniania widoku bramkarza i innych form wpływu bez dotknięcia piłki.
