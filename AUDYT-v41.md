# ONE TOUCH v41: rywal, który ma nazwisko

Punkt „inteligencja zawodników, bramkarze i balans” z pierwotnego planu oraz rozdział 9.1 opisu kariery: siła rywala ma być czuć w pierwszej akcji meczu.

## Co było nie tak
Między najsłabszym a najlepszym bramkarzem było 4 pkt proc. różnicy w obronionych strzałach (11% i 15%), a obrońcy z trzeciej ligi biegali tak samo jak z Ligi Mistrzów.

## Co się zmieniło
- **Bramkarz i obrona to prawdziwi piłkarze z kadry rywala.** Gdy klub sprzeda bramkarza, zagrasz przeciw komuś innemu.
- **Bramkarz:** słaby rusza później, biegnie wolniej, spóźnia się z rzutem i wypuszcza do 3 na 10 mocnych piłek, które powinien złapać. Najlepszy wypuszcza jedną na 25.
- **Obrona:** silna szybciej dobiega, wcześniej czyta podanie i wyżej skacze w murze.
- **Plakat meczu** pokazuje nazwisko i poziom bramkarza oraz poziom obrony z krótką wskazówką, na przykład „Nie zdąży do słupka”.
- Testy przed kontraktem i treningi grają na starych wartościach.

## Pomiar
Te same sytuacje i te same kopnięcia przeciw drużynom o różnej sile: 1148 strzałów i 2775 podań prosto do partnera na każdy poziom.

| Siła rywala | Gole ze strzałów | Bloki | Przechwyty |
|---|---|---|---|
| 36 | 57% | 25% | 40% |
| 55 | 50% | 30% | 45% |
| 64 | 46% | 37% | 48% |
| 78 | 45% | 39% | 49% |
| 92 | 44% | 38% | 50% |

## Sprawdzone
- `node --test`: 317 z 317.
- 41 testów w przeglądarce. `release39-smoke.cjs` raz przekroczył limit czasu na obciążonym komputerze, a powtórzony trzy razy przeszedł.
- `node release41-smoke.cjs [folder]`: plakat na 320, 390 i 844 px oraz mecz przeciw tym samym zawodnikom co na plakacie.

## Znane ograniczenia
- Od poziomu 64 w górę różnica jest mała. Najwyższe ligi utrudnia głównie presja, a nie sam bramkarz.
- Bramkarz nadal nie wychodzi daleko z bramki w sytuacji sam na sam.
- Strzelał bot, a nie ludzie.
