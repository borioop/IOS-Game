# ONE TOUCH v50: ostatnie braki ze specyfikacji i trzy uwagi z gry

Źródło: `PROMPT_2_KARIERA.md` (sekcje E, F, J, S, T, U, V, X) i uwagi właściciela z grania.

## Uwagi z gry

- **Gospodarz zawsze po lewej, gość po prawej.** Dotyczy karty meczu w Szatni, plakatu przed meczem, wyniku na boisku, relacji, karnych, raportu i historii. Obok herbów jest podpis „Gospodarze” i „Goście”, a własny klub ma limonkową nazwę. Dane w zapisie zostały bez zmian (`side50.mjs` obraca tylko obraz).
- **Baner cieszynki.** Zdjęcie wczytuje się przed meczem, a boisko stoi, gdy baner wjeżdża. Pokazuje się po każdym własnym golu z gry, także po szybkim „Dalej”, i zawsze przed komentarzem. Relacja rusza, gdy baner zniknie. Dotknięcie go zamyka. Asysta i seria rzutów karnych nie mają cieszynki.
- **Najdalszy gol i najdalsze podanie.** Rekord kariery i sezonu w profilu, wynik meczu w raporcie z dopiskiem „rekord kariery”, wpis w historii meczów i w porównaniu karier. Podania liczą się od tej wersji, bo wcześniejsze zapisy nie mają ich długości.

## Dokończone ze specyfikacji

- **Wizja** decyduje, ilu partnerów jest zaznaczonych w tej samej sytuacji.
- **Podania w kole.** Krótka gra na pamięć z drużyną dla trenera, kolegów, kibiców albo sponsora. Raz na mecz, kosztuje 15% energii, a wczytanie zapisu nie daje drugiej próby.
- **Trener mówi, zanim zmieni skład.** Rozmowa przychodzi przed ławką i przed powrotem do jedenastki.
- **Rzeczy wracają w życiu.** 35 przedmiotów ma własne pytanie i własne zdjęcie. Odpowiedzi są inne, gdy rzecz działa, jest zużyta albo jej brakuje.
- **Drobna korzyść z każdej rzeczy osobistej**, dopóki zestaw jest sprawny.
- **Buty z wkrętami.** Pomagają na mokrej murawie i na śniegu, na suchej nie dają nic.
- **Premia za miejsce w klasyfikacji strzelców i asystentów**, raz na sezon.
- **„Co to zmienia?”** w profilu: każda liczba mówi, jak działa teraz, według prawdziwych zasad gry.
- **Ostry kąt.** Bramkarz zasłania krótki słupek, a wycofanie piłki jest lepsze niż strzał.
- **Zmiany relacji mają powód**, a forma i morale zmieniają celność.

## Poprawione przy okazji

- Przerwany mecz otwiera się sam po powrocie do gry.
- Zdjęcia z piłką w gwiazdy, pucharem o dużych uszach i sportowym autem podobnym do prawdziwej marki dostały neutralne zamienniki.
- „Ma już 1 goli” odmienia się poprawnie.

## Sprawdzone

- Testy automatyczne, w tym `release50.test.mjs`.
- `release50-smoke.cjs` na 320, 390 i 430 px w obu językach: mecz wyjazdowy, dwa gole z rzędu (z szybkim „Dalej” i bez), przerwany mecz, rekordy, podania w kole.
- Stare testy przeglądarkowe z v15–v43 znają teraz nagrody za medale i wydarzenia z v49.
- Kariery bota po 10 sezonów: słaby gracz 0,16–0,20 mln zł, dobry około 8 mln zł, najlepszy około 17 mln zł.
- Pięć arkuszy zdjęć z ElevenLabs kosztowało 950 kredytów.

## Czego nie sprawdzono

- Płynności banera na prawdziwym iPhonie. Pomiar pochodzi z przeglądarki.
