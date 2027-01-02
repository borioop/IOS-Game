# v96, dodatki 2 — raport

Gałąź `v96-extras-2` (lokalnie, bez wypchnięcia). Zrzuty: `(plik roboczy poprzedniej sesji, niedostępny)`.

## Co się zmieniło

### 1. Cieszynka na mecze u siebie i na wyjeździe
- Jedna lista rozwijana. Każda odblokowana cieszynka ma dwa znaczniki: „U siebie” (limonka) i „Wyjazd” (pomarańcz).
- Wybrana karta świeci w swoim kolorze, a nazwa przyjmuje ten kolor. Jedna cieszynka może mieć oba znaczniki — wtedy ramka jest dwukolorowa.
- Zamknięta lista pokazuje oba wybory. Baner nad listą pokazuje cieszynkę na najbliższy mecz („Cieszynka u siebie” albo „Cieszynka na wyjazd”).
- Zablokowane cieszynki są wyszarzone i nie mają znaczników.
- Stary zapis: dotychczasowa cieszynka staje się wyborem na oba rodzaje meczów.
- W meczu gra wybiera według miejsca. Na neutralnym stadionie używa wyboru „u siebie”.
- Znaczniki mają co najmniej 44 px, VoiceOver czyta nazwę cieszynki i stan zaznaczenia.

### 2. Profil › Historia i Klub › Życie
- „Ludzie mojej kariery” i „Historia obietnic” wyglądają jak „Album rodzinny”: baner z licznikiem, wiersze z miniaturą, pomarańczową linijką i tytułem. Osoba ma pasek więzi, a po rozwinięciu swoją historię jak dotąd.
- Klub › Życie: zamiast znaczników są karty „Twoje życie poza boiskiem” ze zdjęciem i jedną linijką, co to jest i co daje (Dom, Nauka, Język).
- Przycisk „Jak działa szatnia?” miał 0 px odstępu z lewej i prawej. Teraz ma 16 px. Pozostałe przyciski pomocy sprawdzone na 320, 390, 430 i iPadzie po polsku, niemiecku i turecku — wszystkie mają co najmniej 13 px.
- Osobowość (mechanika bez zmian, tylko opis):
  - linijka nad paskami: typ to styl z najwyższym paskiem z 10 ostatnich występów,
  - blok przy obecnym typie: warunek w meczu, nagroda („tylko dla Twojego typu, za każdy taki mecz”), korzyść na stałe,
  - pod pozostałymi stylami ich warunek i zdanie, że nagradzają dopiero jako Twój typ,
  - progi medali: brąz za 1 mecz, srebro za 5, złoto za 20,
  - uwaga, gdy wskaźnik jest już na maksimum i premia nic nie doda,
  - w podsumowaniu meczu jedna linijka „Nie tym razem” z powodem, gdy premii nie było.

### 3. Trofea (Profil › Medale)
- Podpisy liczą teraz kraje i ligi: „Niemcy ×2, Anglia, Brazylia” zamiast listy bez powtórzeń i „i inne”.
- **Znaleziony błąd liczenia półek:** „Superpuchar Elity”, „Superpuchar Południa” oraz „Wielki Puchar Północy / Południa” trafiały do „Wyróżnień” z zastępczym obrazkiem klucza. Teraz są trofeami drużyny z własnymi obrazkami. Żadne trofeum nie ginęło z zapisu, źle działała tylko półka.
- Łamanie słów sprawdzone w 10 językach na 320 i 390 px na karierze z 28 trofeami, w tym pucharami obu Ameryk. Słowa nie są już cięte w dowolnym miejscu. Długie słowa niemieckie i niderlandzkie dzielą się poprawnie, z łącznikiem („Weltmeister-schaft”).

### 4. Komplet bliskich
- Partnerka wchodzi do kompletu dopiero, gdy więź z nią pierwszy raz osiągnie 70 pkt (albo po zaręczynach lub ślubie). Do tego czasu komplet to rodzina i Igor.
- Karta pokazuje to wprost: „Maja 52 / 70” i zdanie wyjaśnienia.
- Po rozstaniu nowa partnerka znów zaczyna poza kompletem.

## Co zmienił mój drugi, krytyczny przegląd
- Turecki na 320 px: napis „DEPLASMAN” łamał się w środku słowa. Na wąskich kartach znaczniki układają się teraz jeden pod drugim i nigdy się nie łamią.
- iPad: zaznaczona karta miała przesuniętą treść, bo jej klasa nazywała się tak samo jak klasa szatni. Nazwy klas zmienione.
- Ostatnia cieszynka zajmowała cały wiersz i zostawiała puste pole obok przedostatniej. Poprawione.
- Po zaznaczeniu znacznika lista się zamykała. Teraz zostaje otwarta, żeby dało się od razu wybrać drugi.
- Kafelek „Nowe” w szatni przestał przewijać do nowej cieszynki (karta nie jest już przyciskiem). Naprawione.
- Lista osób traciła ramkę albumu i przyklejała się do lewej krawędzi. Poprawione.
- Opisy warunków stylów miały odziedziczone rozstrzelenie liter. Usunięte.

## Testy
- Cały zestaw testów jednostkowych (113 plików, bez testów lig, którymi zajmuje się drugi wątek): 789 zaliczonych, 0 błędów.
- Testy w przeglądarce: release39, release86, release87, peak96, shop96, cards24 — wszystkie przechodzą.
- Nowy plik `extras96b.test.mjs` (4 testy) i jeden nowy test w `release39.test.mjs`.

## Uwagi przy łączeniu gałęzi
- `identity90.test.mjs`: odciski zapisów nagrane od nowa. Jedyna różnica to nowe pole `miss96` w raporcie meczu — z poprzednim `career.mjs` wszystkie zapisy były identyczne z wcześniejszym nagraniem. Jeśli wątek lig też zmienił te odciski, trzeba je nagrać jeszcze raz po połączeniu.
- `release34.test.mjs`: limit wagi strony podniesiony z 1,96 do 1,974 mln znaków (dodatki zajęły ok. 13 tys.).
- `words44.mjs` i `lang78/*.txt`: 17 nowych wierszy dopisanych tylko na końcu.

## Co warto sprawdzić na telefonie
1. Profil › Wygląd › „Wybierz cieszynkę”: zaznacz inną cieszynkę na wyjazd i zagraj mecz wyjazdowy.
2. Profil › Historia: rozwiń „Ludzie mojej kariery” i „Historia obietnic”.
3. Profil › Charakter: blok przy Twoim typie. Potem mecz bez spełnienia warunku — linijka w podsumowaniu.
4. Klub › Życie: karty „Twoje życie poza boiskiem” i karta kompletu bliskich z partnerką poniżej 70 pkt.
5. Profil › Medale: podpisy pod trofeami z licznikami.
