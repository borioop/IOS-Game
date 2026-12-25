# ONE TOUCH v49: brakujące decyzje i medale ze specyfikacji

Źródło: `PROMPT_2_KARIERA.md`, załączniki A (dylematy) i B (osiągnięcia).

## Co doszło

- **162 nowe wydarzenia** z kategorii A1–A12: trener, szatnia, media, kibice, kariera, zdrowie, mecz, kadra, bliscy, pieniądze, tabela i zasady. Każde ma własne zdjęcie, tekst po polsku i po angielsku oraz dwie lub trzy odpowiedzi.
- **Ryzyko widać przed wyborem.** Odpowiedź mówi, co może się nie udać i ile to kosztuje. Ten sam zapis daje zawsze ten sam wynik.
- **Obietnice na boisku.** „Strzel gola w następnym meczu” sprawdza prawdziwy mecz. Cel wisi na ekranie przed meczem i wraca w raporcie.
- **Skutki na dłużej.** Ławka, ryzyko urazu, komplet lub puste trybuny, zawieszenie, odpoczynek, dodatkowa oferta, wieści po kilku meczach.
- **283 nowe medale, razem 999.** Między innymi gole zwycięskie i otwierające wynik, asysty z rożnych, słupki, wygrane finały, sezony bez porażki, styl gry, kadra, buty, sztab, odrzucone pokusy i ukończone kariery. Ukrytych jest 28.
- **Nagroda za medal.** Od 100 zł za brąz do 1500 zł za legendę, raz na medal. Osobna linia w raporcie.

## Zasady

- Medal liczy tylko to, co zapisał mecz albo decyzja. Żaden nie wymaga hazardu, zakupu ani reklamy.
- Między wydarzeniami są co najmniej dwa mecze. Wyjątkiem są chwile, które nie czekają, na przykład pierwsze powołanie.
- Jedna odpowiedź jest zawsze dostępna, także bez pieniędzy.
- Stary zapis nie dostaje medali za to, czego nie da się w nim sprawdzić, na przykład za karierę bez napojów.

## Poprawione przy okazji

- Kolory włosów w salonie mają na wąskim telefonie pełne 44 punkty szerokości.
- Pauza z wydarzenia nie psuje zapisu, w którym nie było jeszcze kartki ani urazu.

## Czego świadomie nie ma

- Medali za lewą i prawą nogę, gole plecami lub kolanem i gole po odbiciu od sędziego. Silnik meczu tego nie rozróżnia.
- Medali za poziom trudny i ranking globalny. Decyzją właściciela gra ma jeden poziom trudności, a ranking jest odłożony.

## Sprawdzone

- 385 testów automatycznych, w tym 11 nowych, oraz `release49-smoke.cjs` na 320, 390 i 430 px w obu językach.
- Sześć karier bota po 10 sezonów: słaby gracz 0,19–0,22 mln zł, dobry 6,0–8,0 mln zł, najlepszy 16,8–22,0 mln zł. To te same przedziały co w v48, mimo nagród za medale.
- Część wydarzeń dotyczy rzeczy, których bot nie robi: związku, mieszkania, auta. Warunki sprawdzono w kodzie, nie w symulacji.
- 162 zdjęcia z ElevenLabs. 27 arkuszy kosztowało 5130 kredytów.
