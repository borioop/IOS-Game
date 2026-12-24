# ONE TOUCH v32: dźwięk

Podstawą jest v31. Zmienia się tylko dźwięk: fizyka, akcje, kariera i zapisy zostają bez zmian.

## 1. Nagrania

- 93 nowe dźwięki z ElevenLabs, razem z wersjami 157 nagrań w `match32.mjs`. Opisy, długości i miejsca użycia są w `audio32/sounds.json`.
- `audio32/prepare.py` wycina ciszę i szum przed dźwiękiem i po nim, wyrównuje głośność, zamyka pętle bez szwu i odrzuca słabsze wersje na podstawie pomiarów.
- Kontakty z piłką zaczynają się najwyżej 40 ms po zdarzeniu.
- Zatwierdzone uderzenia z v19 grają dalej, na zmianę z nowymi. Tła czterech stadionów, gol, gol gości, pudło, przerwa, silny wiatr i zima zostają z v20.

## 2. Boisko

- Słupek i poprzeczka: aluminiowa rura z wybrzmieniem, a pod nią ciche dzwonienie z v31.
- Osobne dźwięki dla suchej, mokrej i zaśnieżonej murawy oraz kałuży. To samo dotyczy biegu i strzału.
- Siatka tylna, górna, boczna, dolna i mokra. Pudło kończy się w bandach, a na wsi w ogrodzeniu.
- Bramkarz: chwyt, końce palców, piąstkowanie, obrona nogą i upadek po rzucie.
- Sędzia gwiżdże na początek połów, przy faulu, kartce, rzucie wolnym, karnym i na koniec.

## 3. Trybuny

- Reakcja zależy od wielkości stadionu, gospodarza i wyniku (`cues32.mjs`). Gospodarze cieszą się z obrony swojego bramkarza, a wzdychają, gdy broni rywal.
- Gol na styku od 85. minuty ma własny wybuch radości. Po obramowaniu słychać jedną reakcję, nie dwie.
- Karny: szmer cichnie i słychać bicie serca aż do strzału.
- Przyśpiewki zależą od stadionu, wyniku i pory dnia. Ta sama nie gra dwa razy z rzędu.
- Wygrany finał kończą konfetti i fajerwerki, także gdy drużyna jest zapisana jako gość.

## 4. Pogoda i otoczenie

- Deszcz lekki, mocny i na blaszanym daszku, ulewa z grzmotami, kapanie po deszczu, bryza, flagi, mgła, świerszcze, ptaki, miasto nocą.
- Na wsi czasem pies, wrona, dzwon kościoła albo okrzyk kibica.

## 5. Działanie

- Skompresowane nagrania dekodują się dopiero wtedy, gdy są potrzebne. Długie przyśpiewki znikają z pamięci po zagraniu.
- Gdy przeglądarka nie ma dekodera, gra miks z v31.
- `career.html` urósł z 48,1 do 57,6 MB. Limit to 60 MB.

## Weryfikacja

- `node --test`
- `node release32-smoke.cjs`: dekodowanie wszystkich nagrań, trzy stadiony w deszczu, śniegu i ulewie, wyciszenie.
- `career-smoke.cjs` klikał przycisk, który gra sama chowa. Ten sam błąd zdarzał się w v31, test jest poprawiony.
- Do sprawdzenia uchem i na iPhonie: proporcje głośności, barwa słupka i poprzeczki, opóźnienie w WKWebView.
