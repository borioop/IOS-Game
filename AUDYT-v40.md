# ONE TOUCH v40: świat, który zmienia się przez dwadzieścia sezonów

Punkt „ewolucja świata piłkarskiego przez 20 sezonów” z pierwotnego planu oraz punkty 48 i 162–164 z opisu kariery: trener na wylocie, nowy właściciel, bankructwo klubu i trener, który zabiera cię ze sobą.

## Kluby mają swoje historie
- **Nowy właściciel, kryzys finansowy, złote pokolenie i upadłość** zmieniają siłę klubu na 3–6 lat. Co czwarty bogaty właściciel w końcu się wycofuje i zostawia rachunki.
- Kadry też miewają złote pokolenia.
- To samo może spotkać twój klub. Dostajesz wtedy scenę z wyborem, a po upadłości każdy piłkarz jest wolny i wybierasz nową drużynę.

## Prawdziwy rynek transferowy
- Wcześniej piłkarze zmieniali kluby losowo, więc gracz Barcelony mógł trafić do trzeciej ligi. Teraz do silniejszych klubów idą ci, którzy wyrośli ponad swój.
- Piłkarze rosną do 24. roku życia, trzymają poziom i słabną po trzydziestce. Mniej więcej jeden na osiemdziesięciu to talent pokolenia.

## Trenerzy
- Trener ma nazwisko i jeden zwyczaj, na przykład Twarda ręka daje +1 za ocenę od 7,5 i −1 za ocenę poniżej 6.
- Traci posadę po słabych wynikach, a po bardzo dobrych idzie do silniejszego klubu. Nowy zna cię słabiej, więc zaufanie wraca w stronę 50.
- Jeśli ufał ci na co najmniej 80, zimą przyśle ofertę z nowego klubu i lepszą rolą.

## Lato w futbolu
- Między sezonami pojawia się jedna strona wiadomości: historie klubów, trzy największe transfery, koniec kariery najlepszego strzelca i mistrzowie sześciu krajów.
- Najważniejsze wydarzenia zostają w kronice: Klub → Rozgrywki → Historia świata.

## Sprawdzone
- `node --test`: 313 z 313.
- `node release40-smoke.cjs [folder]`: strona lata, trener, kronika i upadłość klubu na 320, 390 i 430 px.
- Test 10 sezonów: średnia siła każdego poziomu ligowego zmienia się o mniej niż 4 pkt.
- Dwie symulacje po 20 sezonów: w Niemczech było 7 i 5 różnych mistrzów, w Polsce 8 i 6, w Anglii 3 i 5. We Francji i Hiszpanii nadal rządzi jeden gigant (13–16 tytułów).
- 40 z 40 testów w przeglądarce.
- 616 progów osiągnięć (było 610).

## Znane ograniczenia
- Jak często coś spotyka klub gracza, ustawiły symulacje, a nie ludzie.
- Zapis po 20 sezonach ma około 790 kB. Aplikacja na iPhonie trzyma go we własnym magazynie, ale w przeglądarce limit jest wspólny dla wszystkich karier.
