# Prompt dla Codexa — cała dalsza praca nad One Touch

Skopiuj cały blok z ramki do Codexa jako pierwsze polecenie. Repozytorium: `borioop/IOS-Game`,
gałąź `claude/exciting-darwin-yw845j`. Codex potrzebuje pełnego dostępu do internetu.

---

```text
Przejmujesz w całości dalszą pracę nad grą „One Touch” (repozytorium borioop/IOS-Game, gałąź
claude/exciting-darwin-yw845j — pracuj bezpośrednio na niej, poprzedni programista skończył; nigdy
force-push). Jestem właścicielem, nie programistą. Masz działać samodzielnie od początku do końca,
bez pytania mnie o rzeczy techniczne. Pytaj tylko o decyzje, które naprawdę są moje (wygląd, zasady
gry, pieniądze), i wtedy krótko, po polsku, z Twoją rekomendacją.

NAJPIERW PRZECZYTAJ W CAŁOŚCI: AGENTS.md, codex/README.md, codex/dane/PLAN-LIG-strona.txt,
codex/dane/etap3/PLAN.md, codex/dane/etap2/SILNIK.md, codex/dane/raporty/RAPORT-AMERYKI.md,
codex/dane/raporty/RAPORT-EUROPA.md, codex/dane/raporty/PLAN-ZAPIS.md, a potem kod: world.mjs,
lands90.mjs, clubs90-build.mjs, save90.mjs, bot90.mjs, gala52.mjs, hub.mjs. Zasady z AGENTS.md są
obowiązkowe (realizm 100%, zmyślone nazwy, 10 języków, brak danych prywatnych, nie wysyłasz paczek).

ZADANIA, W TEJ KOLEJNOŚCI. Każde kończ: testy (bash codex/narzedzia/unit-tests.sh i
bash codex/narzedzia/league-tests.sh z zerem błędów), build (bash codex/narzedzia/build.sh), commit
z „[skip ci]”, push. Po każdym dużym zadaniu wpisz „all” do smokes/run.txt i wypchnij sam ten plik,
żeby GitHub sprawdził grę w przeglądarce; napraw, jeśli coś padnie.

0. NAJPIERW NAPRAW TESTY NA GITHUBIE: przebieg „Browser checks” dla commita 564467a (paczka 96)
   padł — 65 z 93 sprawdzeń. Prawie wszystkie to zamknięta przeglądarka przy wczytaniu career.html
   (79,2 MB; ostatni zielony przebieg 0d3e326 miał 77,3 MB), czyli brak pamięci na maszynie GitHuba,
   nie błąd gry. Zmniejsz stronę testową albo sposób jej wczytywania (np. obrazki jako osobne pliki),
   bez zmiany gry. Jedyny prawdziwy błąd: lands90-smoke.cjs — kariera seed 1, origin 7 już nie dochodzi
   do baraży szkockiej 3. ligi; zbuduj tę sytuację w teście deterministycznie (zasada z AGENTS.md),
   zamiast szukać nowego seeda. Na końcu cały przebieg „all” ma być zielony.
1. ETAP 4 — Azja z Australią: Japonia, Korea Płd., Arabia Saudyjska, Chiny, Australia, Indie
   (po trzy poziomy), puchary krajowe i superpuchary, „Wielki Puchar Wschodu” i „Puchar Siedmiu Mórz”,
   kluby gościnne z reszty Azji, nazwiska, płace, frekwencja. Dane: codex/dane/etap4/*,
   codex/dane/kraje/{JP,KR,SA,CN,AU,IN}.json, codex/dane/puchary*.json. Różnice w składach wskazane
   w etap4/WERYFIKACJA.md popraw. Fakty z oznaczeniem [NC] potwierdź w źródłach albo zostaw i opisz.
   Najpierw napisz plan w codex/ETAP-4-PLAN.md, potem buduj kraj po kraju (zacznij od Japonii
   i Arabii Saudyjskiej), na końcu oba puchary.
2. ETAP 5 — świat: „Superpuchar Planety” co roku i „Klubowy Turniej Planety” co cztery lata (od lata
   2029), kluby z Afryki i Oceanii potrzebne do nich, superpuchary krajowe tam, gdzie naprawdę istnieją,
   a w grze ich brak. Sprawdź prawdziwe formaty na 2027 i 2029 w oficjalnych źródłach.
3. RESZTA AMERYK: 2. liga Argentyny z 36 kolejkami (tylko nowe kariery), pozostałe stany Brazylii
   (BA, PE, MA, DF, AL, CE, PA, RS, AM, MT, RN) — tylko te potwierdzone dwoma źródłami, oraz otwarte
   punkty z RAPORT-AMERYKI.md i RAPORT-EUROPA.md, które da się potwierdzić.
4. ZAPIS W iCLOUD: według PLAN-ZAPIS.md przenieś treść kariery z NSUbiquitousKeyValueStore do pliku
   w iCloud Drive (ios/Cloud.swift i co trzeba), w magazynie klucz-wartość zostaje tylko krótki nagłówek,
   stare kopie przenoszą się same. Do tego odchudzenie zapisu o 10–15% bez utraty żadnej funkcji.
   Testy rozmiaru po 10 i 20 sezonach. Jeśli potrzebne jest moje kliknięcie na developer.apple.com
   (kontener iCloud.pl.borioop.Szatnia i włączenie iCloud z CloudKit dla pl.borioop.Szatnia), napisz
   mi instrukcję krok po kroku po polsku i nie blokuj się — rób resztę.
5. POGODA: temperatura i pogoda każdego meczu zgodne z miastem i porą roku we wszystkich ligach
   (półkula południowa, ligi wiosna–jesień, klimat tropikalny, śnieg tylko tam, gdzie realny).
6. TRANSFERY: kwoty i pensje zależne od siły finansowej kupującego klubu i ligi (angielskie kluby
   płacą dużo więcej niż polskie itd.), 5 ofert w oknie transferowym, raz na jakiś czas jedna oferta
   „za absurdalne pieniądze” z bogatej ligi spoza Europy (np. saudyjskiej). Żadnych prognoz zarobków —
   pensja za mecz w negocjacjach wystarcza.
7. BALANS REKLAM: test pokazał, że kariery oglądające reklamy za nagrodę trafiają do najwyższej ligi
   średnio o 0,83 sezonu szybciej (5 z 6 par). Sprawdź na większej próbie; jeśli to nie przypadek,
   osłab nagrodę tak, żeby reklama pomagała, ale nie decydowała o karierze. Przywróć próg testu
   reklam (0,75 sezonu) i sprawdzenia bramkarzy (2 powtórki) oraz finału Ligi Elity, jeśli da się to
   zrobić uczciwie.
8. RAPORT: na końcu codex/RAPORT-KONCOWY.md po polsku: co zrobione, tabela „było / jest / źródło”
   dla każdego kraju, co nadal różni się od rzeczywistości i dlaczego, rozmiar zapisu po 10 i 20
   sezonach, lista grafik trofeów do zrobienia (dopisz je też do grafiki-trofea/GRAFIKI-TROFEA.md).

NIE RUSZAJ: wyglądu ekranów, postaci, animacji, strzału, sklepu, cieszynek, logo, zdjęć — chyba że
zadanie wyżej tego wymaga. Nie wysyłaj niczego do Apple ani Google (kluczy nie ma w repozytorium);
gdy skończysz, napisz mi, że paczka jest gotowa do wysłania, z numerem commita.

Pisz do mnie krótko, po polsku, prosto, bez żargonu. Po każdym zadaniu jedno-dwa zdania, co jest
gotowe. Nie podawaj szacunków czasu.
```

---

## Dla właściciela

- Wklejasz tylko ten blok. Codex sam czyta resztę i sam testuje.
- Jedyne, czego może od Ciebie potrzebować: dwóch kliknięć na developer.apple.com przy zapisie
  w iCloud (dostaniesz instrukcję) i decyzji, jeśli coś naprawdę zależy od Ciebie.
- Wysyłka paczki do TestFlight i Google Play wymaga kluczy, których nie ma w repozytorium. Gdy Codex
  skończy, poproś Claude o wysyłkę podając numer commita.
