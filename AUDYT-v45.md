# ONE TOUCH v45: dopasowanie do iPhone'a

To pierwsza część punktu v40 z pierwotnego planu: „Optymalizacja iOS, stabilizacja i przygotowanie TestFlight”. Zasady gry, ekonomia i zapisy są bez zmian.

## Co się zmieniło
- **Cały ekran.** Gra sięga od krawędzi do krawędzi, a wcześniej miała u góry i u dołu puste pasy w innym kolorze. Pasek stanu z zegarem jest ukryty.
- **Wycięcie i pasek Home.** Przewijana treść nie wchodzi pod wycięcie. Ramka z pogodą przy uderzeniu i przycisk w raporcie po meczu odsunęły się od krawędzi.
- **Gesty.** Podczas meczu pociągnięcie strzałki do krawędzi nie zamyka gry, a ekran nie gaśnie w czasie relacji.
- **Dotyk.** Przytrzymanie palca nie zaznacza tekstu, a dwa palce nie powiększają strony. Autokorekta nie zmienia nazwiska zawodnika.
- **Mały ekran.** Zdjęcie w kreatorze zawodnika nie wystaje już o 2 px w bok.
- **Start.** Zamiast pustego ekranu widać logo gry.
- **Wibracje** są przygotowane przed meczem, więc odpowiadają szybciej.
- **Język.** Telefon ustawiony na inny język niż polski dostaje angielski.
- **Prywatność.** Apple wymaga deklaracji przy odczycie czasu od uruchomienia telefonu. Gra już go nie używa.
- **Projekt.** Wersja 0.45.0 (45), kategoria „gry sportowe”, nazwa ONE TOUCH.

## Sprawdzone
- `release45-smoke.cjs`: wszystkie zakładki na wymiarach iPhone'a 17, 13 mini i SE oraz cały mecz z wycięciem.
- `release45.test.mjs`: ustawienia aplikacji, ikona, ekran startowy i lista zakazanych funkcji.
- `ios/check.js` w symulatorze sprawdza dodatkowo, czy obie strony gry znają wymiary wycięcia.

## Czego nie wiem
- Gesty, wibracje, dźwięk, bateria i płynność na prawdziwym telefonie. Symulator tego nie pokaże.
