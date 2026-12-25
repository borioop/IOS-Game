# ONE TOUCH v66: jeden wolny wieczór, trzy jasne wybory

## Wolny wieczór
- Rodzina była w części Życie, a koledzy z drużyny w części Relacje, więc nie było widać, że to ten sam wieczór.
- **Teraz stoi tam jedno pytanie i trzy duże pola: Bliscy, Drużyna, Nauka.** Po wybraniu pola widać ludzi albo kursy i to, co daje każdy wieczór.
- Kafelek w szatni nazywa się „Wieczór” i mówi „Dom / drużyna”.
- W Relacjach został skrót „Wieczór z kolegą z drużyny”, który prowadzi prosto do pola Drużyna.
- Zadanie dnia mówi wprost, że liczy się wieczór z bliskimi, z kolegą albo na naukę. Zasady gry się nie zmieniły.

## Rozgrywki
- „Najbliższe mecze · Twój terminarz” stoi teraz tuż nad „Nasze wyniki”. „Ostatnie wyniki” całej ligi są niżej, pod tabelą.

## Sprawdzenie
`release66.test.mjs` pilnuje, że wieczór jest jeden. `release66-smoke.cjs` przechodzi wszystkie trzy pola na 320, 375, 390 i 1180 px, po polsku i po angielsku. Kolejności w Rozgrywkach pilnuje `release63-smoke.cjs`.
