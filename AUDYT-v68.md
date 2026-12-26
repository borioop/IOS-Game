# ONE TOUCH v68: podcinka od linii w dół, pełniejszy sklep i widżet

## Podcinka
- Podcinka zaczyna się wyżej: od zielonej linii w dół, tam, gdzie wskazała ją czerwona kreska. Wcześniej działała tylko na samym spodzie piłki.
- Powyżej linii strzał i podanie są bez żadnej zmiany.

## Koniec sezonu
- **Konfetti** rysuje się teraz na jednym płótnie zamiast 34 osobnych animacji. Dotknięcie odpowiedzi nie uruchamia już wszystkiego od początku, a po ośmiu sekundach konfetti znika na dobre.
- **Lato w futbolu**: przy transferach i mistrzach stoją herby klubów.

## Sklep
- 49 nowych rzeczy, w całym sklepie jest teraz 118 kart. W każdym sezonie od drugiego do dwudziestego odblokowują się co najmniej trzy.
- Nowa półka **Dla bliskich**: prezenty dla rodziny, partnerki i przyjaciół.
- Nowości sezonu stoją na początku półki i mają napis „NOWE”.
- Gwiazda ligi, która kupuje wszystko, na co ją stać, ma po 5 sezonach 30 z 31 rzeczy, po 10 sezonach 49 z 50, a po 20 sezonach 71 z 84.
- Styl życia w szatni liczy tylko to, co już się odblokowało. Trzy nowe medale za jego poziom, razem 1167.

## Widżet
- Mały i średni na ekran początkowy oraz jeden wiersz na ekran blokady.
- Pokazuje następny mecz (gospodarz po lewej), energię, miejsce w tabeli i zadanie dnia. Zadanie zmienia się samo o północy.
- Zapisuje go gra w chwili wyjścia z niej. Dane zostają w telefonie, w pęku kluczy wspólnym tylko dla gry i jej widżetu.

## Sprawdzenie
`release68.test.mjs`, `release68-smoke.cjs`, `widget68.test.mjs` i `ios/send.test.mjs`. Widżet rysuje symulator iPhone'a na kartach z prawdziwych karier (`ios/cards.mjs`).

Przeszło 565 z 565 testów automatycznych i 70 z 70 prób w przeglądarce, dwie dopiero po powtórzeniu. Symulator iPhone'a i iPada przeszedł na obu Macach, na starszym (Intel) za drugim razem: za pierwszym oba próbne mecze się udały, a test skończył się błędem po zamknięciu gry.

W TestFlight jest wersja 0.68.0 (68.24.1).

Zacięcia konfetti nie udało się odtworzyć na komputerze, więc płynność trzeba potwierdzić na iPhonie.
