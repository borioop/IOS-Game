# ONE TOUCH v36.1: szlif graficzny

Przegląd objął 67 zrzutów: start, akademię, Szatnię, klub, trening, sklep, profil, ustawienia, raport i dwa całe mecze.
Styl zostaje: granat, limonka, pomarańcz, pochylone napisy i zdjęcia. Zmieniły się miejsca, które wyglądały jak ustawienia telefonu.
Zasady gry, ekonomia i zapisy są bez zmian.

## Boisko
- Zachód słońca nie zamienia już trawy w brązowe klepisko. Trawa jest zielona, a światło pada z boku.
- Ekran dotknięcia piłki pokazuje to samo otoczenie co mecz: na wsi drzewa i płot, w mieście jedną trybunę, na stadionie dwie.
- Tablica po golu wjeżdża z boku, a konfetti ma barwy klubu.
- Pod relacją na żywo widać tablicę taktyczną. Pogoda ma ikonę i mieści się w dwóch krótkich wierszach.

## Ekrany kariery
- **Przed meczem:** plakat z barwami obu klubów, porównaniem siły, a od drugiej kolejki także miejsc i formy z pięciu meczów. Dwa podobne kluby zawsze dostają różne kolory.
- **Szatnia:** pod koszulką widać następnego rywala, rozgrywki, datę i miejsce. Pionowe żółte kreski z drugiego sezonu zastąpiła poświata w barwach klubu, a po mistrzostwie złota.
- **Start:** szatnia na cały ekran i duży tytuł gry.
- **Osiągnięcie:** wąski pasek na górze. Nie zasłania nazwiska ani OVR.
- **Profil i trening:** karta zawodnika z OVR, potencjałem i pięcioma umiejętnościami.
- **Ustawienia:** kariery jako koszulki z numerem, dźwięk i wibracje jako przełączniki.
- **Kreator:** pozycja i lepsza noga jako przyciski obok siebie.
- **Tabele:** herby przy każdym klubie. Zakładka Rozgrywki ma puchar zamiast hantli.
- **Pomoc:** wąskie paski zamiast dużych ramek.
- **Przyciski:** każdy na sprawdzonych ekranach kariery ma co najmniej 44×44 px.
- **Rozgrywki:** przed pierwszą kolejką widać „Przed startem”, a nie „1. miejsce”.
- Emoji kłódki i piłki zastąpiły rysowane znaki. Małe napisy mają jeden krój.
- Przyciski reagują na dotyk, a po głównym przycisku co kilka sekund przechodzi błysk. Ustawienie „Ogranicz ruch” wyłącza te animacje.

## Kod
- `poster361.mjs`: plakat, pasek rywala, karta zawodnika, zapisy i herby. Tylko rysuje, nie zmienia zasad.
- `assets/tactics361.svg`: tablica taktyczna. `ios/SzatniaApp.swift` zna teraz typ plików SVG.
- `release361.test.mjs` i `release361-smoke.cjs`: kolory, dane na plakacie i układ na czterech wielkościach telefonu.

## Sprawdzone
- Szerokości 320, 375, 393 i 430 px: nic nie jest ucięte, a Szatnia mieści się bez przewijania.
- Tylko w przeglądarce. Prawdziwy iPhone wciąż przed nami.

## Na później
- Cieszynki i oprawa ważnych meczów: v37.
- Koszulka z nazwiskiem i numerem na żywo w kreatorze: v38.
- Jeden promień zaokrągleń zamiast pięciu i animowane liczenie pieniędzy: v38.
