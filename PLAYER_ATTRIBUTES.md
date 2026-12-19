# Atrybuty zawodnika

Model w `attributes.mjs` liczy parametry na żądanie. Domyślna ocena każdego atrybutu to 0,8. Wszystkie oceny, presja P, zmęczenie F oraz jakość momentu kontaktu T mieszczą się w [0,1]. T = 1 oznacza optymalny moment. Wartości są parametrami prototypu do kalibracji, nie statystykami z prawdziwych spotkań.

| Atrybut | Pole | Mierzalny efekt |
|---|---|---|
| Szybkość | speed | Limit ruchu w m/s wynosi 5 + 4 × speed × (1 − 0,45 F) |
| Przyspieszenie | acceleration | Zmiana prędkości do 8 + 12 × acceleration × (1 − 0,5 F) m/s² |
| Siła | strength | Waga 0,10 w bazie uderzenia |
| Technika | technique | Waga 0,15 w bazie i odporność na niedokładny timing |
| Wizja | vision | Horyzont przewidywania ruchu piłki przez bohatera w sekundach wynosi 0,32 + 0,43 × vision × (1 − 0,25 P) |
| Wykończenie | finishing | Specjalizacja strzału, również z rzutu wolnego |
| Podanie | passing | Specjalizacja podania, także prostopadłego |
| Drybling | dribbling | Specjalizacja wypuszczenia piłki |
| Opanowanie | composure | Zmniejsza stratę pod maksymalną presją z 32% do 8% |
| Wytrzymałość | stamina | Przyrost F po akcji wynosi 0,01 + 0,03 × (1 − stamina) |
| Gra głową | heading | Specjalizacja przy wysokiej piłce |
| Słabsza noga | weakFoot | Ogranicza karę przy zagraniu w lewo |
| Pozycjonowanie | positioning | Zasięg przyjęcia lub odbioru to 0,55 + 0,55 × positioning metra |

## Od oceny do kontaktu

Dla specjalizacji A odpowiadającej wybranej akcji i ogólnego poziomu G z pola `state.skill` obliczamy

```
B = 0.55 G + 0.20 A + 0.15 technique + 0.10 strength
L = clamp(−kąt / 0.55, 0, 1)
K = B × (1 − P × (0.32 − 0.24 composure))
      × (1 − (1 − T) × (0.55 − 0.30 technique))
      × (1 − 0.30 L × (1 − weakFoot))
```

Kąt jest w radianach. Dla główki L = 0. Model zakłada prawonożnego zawodnika skierowanego ku bramce. Lewa strona jest uproszczeniem wyboru nogi do czasu wprowadzenia orientacji ciała. Zmęczenie ogranicza także parametry uderzenia w fizyce. Przekazujemy K jako `skill` do `kick`. Przy G = 0,82, pozostałych ocenach 0,8, idealnym momencie, bez presji i strzale na wprost K wynosi 0,811. Przy T = 0 spada do około 0,560.

Ocena opisowa akcji w `game.mjs` bierze pod uwagę T, K i P. Nawet przy maksymalnym K błędnie wybrany kierunek pozostaje błędem użytkownika. „Perfekcyjne” opisuje kontakt, nie szansę zdobycia bramki.

`node --test attributes.test.mjs` sprawdza monotoniczność osobno dla 13 ocen przy wartościach 0, 0,5 i 1 oraz wpływ czasu przy maksymalnych ocenach i niezależność główki od słabszej nogi. To testy modelu. Różnice wyników meczowych wymagają osobnej kalibracji.
