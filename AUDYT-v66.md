# ONE TOUCH v66: jedno kopnięcie i jeden wolny wieczór

## Wolny wieczór
- Rodzina była w części Życie, a koledzy z drużyny w części Relacje, więc nie było widać, że to ten sam wieczór.
- **Teraz stoi tam jedno pytanie i trzy duże pola: Bliscy, Drużyna, Nauka.** Po wybraniu pola widać ludzi albo kursy i to, co daje każdy wieczór.
- Kafelek w szatni nazywa się „Wieczór” i mówi „Dom / drużyna”.
- W Relacjach został skrót „Wieczór z kolegą z drużyny”, który prowadzi prosto do pola Drużyna.
- Zadanie dnia mówi wprost, że liczy się wieczór z bliskimi, z kolegą albo na naukę. Zasady gry się nie zmieniły.

## Rozgrywki
- „Najbliższe mecze · Twój terminarz” stoi teraz tuż nad „Nasze wyniki”. „Ostatnie wyniki” całej ligi są niżej, pod tabelą.

- W klasyfikacjach zostały strzelcy, asystenci, kanadyjska, ocena i MVP. Czyste konta, występy i rekord sezonu zniknęły.

## Strzał i podanie to jedno kopnięcie
- Ta sama strzałka i to samo miejsce dotknięcia dają zawsze ten sam lot piłki. Nazwa „Strzał” albo „Podanie” niczego już w nim nie zmienia: ani siły, ani wysokości, ani rotacji, ani celności.
- **Podcinka działa wszędzie.** Na piłce jest jedna linia: nad nią „UDERZENIE”, pod nią „PODCINKA”. Trawa tuż pod piłką też liczy się jako dotknięcie. Na rzutach wolnych linia leży niżej, żeby nad murem dało się też mocno uderzyć.
- Przy podcince siła mówi, gdzie piłka spadnie. Pokazuje to jeden pierścień na boisku: „PODCINKA 20 m” albo „PODCINKA W BRAMKĘ”.
- Bramkarz na swojej linii zdąży wrócić pod podcinkę, więc nie jest to sposób na każdą akcję. Przy idealnej sile słaby bramkarz z linii puszcza najwyżej około połowy takich strzałów, mocny około jednej trzeciej. Gdy wyjdzie daleko z bramki, wpada prawie każdy.
- Mocno uderzoną piłkę partner trudniej opanuje. Strzały od 60% mocy lecą dokładnie tak jak przedtem, słabsze trochę spokojniej, żeby krótka strzałka dawała lekkie podanie.
- Wizja pomaga teraz tak samo w celności strzałów i podań.

## Sklep
- Paczki mają 30, 120 i 360 pensji. Ceny zostały: 4,99, 14,99 i 29,99 zł. Trzy boty grały po 8 sezonów z największą paczką i bez niej: majątek rośnie nawet kilka razy, a OVR i liga prawie się nie zmieniają.

## Sprawdzenie
`release66.test.mjs` porównuje lot strzału i podania dla 90 ustawień i pilnuje podcinki, pierścienia oraz bramkarza. `chip66-smoke.cjs` robi to samo palcem na 320, 390 i 1180 px.
`release66.test.mjs` pilnuje, że wieczór jest jeden. `release66-smoke.cjs` przechodzi wszystkie trzy pola na 320, 375, 390 i 1180 px, po polsku i po angielsku. Kolejności w Rozgrywkach pilnuje `release63-smoke.cjs`.

Przeszło 555 z 555 testów automatycznych i 68 z 68 prób w przeglądarce (sześć po powtórzeniu, bo komputer był przeciążony). W TestFlight jest wersja 0.66.0 (66.22.1).
