# ONE TOUCH v35: pieniądze, które coś znaczą, i zawodnik, który dojrzewa

Mecz i jego sterowanie zostają bez zmian. Od ósmej gwiazdki rośnie tylko trudność.

## 1. Naprawiony błąd, który zamykał karierę

- Gdy zdobywca europejskiego pucharu dokładał siódmy klub z jednego kraju, losowanie fazy ligowej Ligi Mistrzów mogło się nie udać. Nowy sezon wtedy nie ruszał i nie było z tego wyjścia. Błąd istniał od v27 do v33.
- W dwóch zapisach z takim układem v33 nie losowała ani razu na 60 prób. Teraz losuje za każdym razem. Wyjątkowo dopuszcza trzeciego rywala z tego samego kraju, ale nigdy meczu dwóch klubów z jednego kraju.

## 2. Pensje i wydatki

- Pełną stawkę wielkiego klubu dostaje dopiero uznana gwiazda. Nastolatek dostaje jej część (`wage35` w `money35.mjs`).
- Gdy kontrakt się kończy, a zawodnik zostaje, klub podnosi pensję do jego obecnej wartości. Nigdy jej nie obniża, także w starych zapisach.
- Sztab i buty drożeją razem z pensją.
- Domy i pojazdy kosztują 3% ceny na sezon. Niezapłacony rachunek czeka w sklepie, a do tego czasu domy i pojazdy nie dają regeneracji.

| Majątek po 10 sezonach, bez dużych zakupów | v33 | v35 |
|---|---:|---:|
| Słaby gracz | 0,16 mln zł | 0,12–0,18 mln zł |
| Dobry gracz | 59,7 mln zł | 6,5–8,5 mln zł |
| Bardzo dobry gracz | 97,1 mln zł | 13,4–16,3 mln zł |

Kolumna v33 to jedna symulacja na poziom, v35 to cztery. Bot v35 zatrudnia też trenera osobistego. Skuteczność botów jest założona, więc liczby pokazują skalę.

## 3. Na co wydawać

- **Klub z dzieciństwa** (Klub → Finanse): wybierasz jeden z trzech małych klubów ze swojego kraju. Od trzeciego sezonu finansujesz jeden projekt na sezon, od strojów za 10 000 zł po fundusz transferowy za 5 mln zł. Klub jest od tego silniejszy, ale awans musi wywalczyć. Od 30. roku życia co lato zaprasza cię do siebie.
- **Firmy**: restauracja, linia odzieżowa i szkółka. Co sezon wybierasz plan: rozwój, wypłata albo twarz firmy. Wynik widać z góry, nie ma losowania.
- **Zaplecze** (Styl życia): siłownia, gabinet odnowy, boisko i analityk wideo. Małe, stałe ułatwienia.

## 4. Rozwój zawodnika

- Trening daje części punktu, na przykład 57,8 → 58,2. Najszybciej rośnie młody i słabszy zawodnik. Powyżej 88 liczą się głównie dobre mecze.
- Dobry mecz rozwija to, czego zawodnik w nim użył.
- **Potencjał** to obecny sufit. Rośnie po dobrych sezonach i trofeach, do 30. roku życia. Wyjaśnienie jest w Profilu.
- Umiejętność słabnie po 12 meczach bez treningu, najwyżej do 85% najlepszego poziomu. Do 21. roku życia nie słabnie.
- W symulacji najlepszy bot dochodzi do OVR 90 w wieku około 21–22 lat, a nie 18. Szczyt trzyma do 29–30 lat, potem spada.
- Od ★8 każdy rywal jest przygotowany na zawodnika, nawet w słabszej lidze.
- 10 nowych progów osiągnięć, razem 562.

## 5. Stare zapisy

Gotówka, pensja, umiejętności i zakupy zostają. Potencjał jest liczony z rozegranych sezonów i nigdy nie jest niższy niż najlepsza umiejętność.

## Weryfikacja

- `node --test`: 263 testy, w tym 12 nowych w `release35.test.mjs`. Jeden z nich rozgrywa trzy kariery po 10 sezonów i pilnuje majątku, OVR i udziału meczów w dochodzie.
- `node bot35.mjs 20` wypisuje przebieg karier trzech botów.
- `node release35-smoke.cjs` przy 390×844, 320×568 i 430×932 oraz wszystkie starsze testy przeglądarkowe.
- Do oceny w grze: czy rozwój nie jest za wolny i czy ★8–★10 nie są za trudne. Bot tego nie poczuje.
