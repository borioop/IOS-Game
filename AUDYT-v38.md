# ONE TOUCH v38: szatnia, wywiady i wizerunek

Druga połowa punktu „wielosezonowa fabuła, stałe postacie, pamięć i konsekwencje” z pierwotnego planu. Mecz i sterowanie zostały bez zmian.

## Twoja szatnia (Klub → Relacje)
- Pięciu stałych kolegów: żartowniś, kolega z szatni, weteran, najmłodszy w składzie i rywal o miejsce. To prawdziwi zawodnicy z aktualnego składu klubu. Rywalem jest ten, kto siada na ławce, gdy grasz.
- Jeden wolny wieczór między meczami dzielisz teraz między bliskich i szatnię.
- Więź od 70 pkt daje mały, stały efekt po meczu. Bez kontaktu przez 14 meczów więź stygnie.
- Twój gol to dla rywala kolejny mecz na ławce, więc jego sympatia spada.
- Po transferze poznajesz nową szatnię. Przyjaźnie od 70 pkt zostają: dawny kolega czeka w tunelu po meczu z jego klubem i przychodzi na pożegnanie kariery.
- 18 historii i 29 scen, między innymi wkupne, pożyczka, buty na poprzeczce, przeciek składu, podział premii i najmłodszy, który po latach walczy o Twoją pozycję. Historia kończy się, gdy jej bohater odchodzi z klubu.

## Wywiady
- 33 pytania w ośmiu chwilach: po trofeum, po dwóch golach, po porażce, w serii bez gola, po ławce, w czasie plotek o transferze, przed meczem o stawkę i po wygranej jednym golem.
- Każde pytanie ma cztery odpowiedzi. Każda to inna postawa: pokora, pewność siebie, zespół, szczerość albo dystans. Nie ma złych odpowiedzi, ale ta sama postawa działa inaczej po wygranej i po porażce.
- Dziennikarz cytuje Twoją poprzednią odpowiedź z podobnej chwili.
- Obietnica gola albo wygranej rozlicza się w następnym meczu.
- Najwyżej jeden wywiad na siedem meczów i żadne pytanie dwa razy w sezonie.

## Wizerunek (Profil)
- Trzy podobne odpowiedzi budują wizerunek: Skromny, Pewny siebie, Głos szatni, Szczery do bólu albo Tajemniczy.
- Każdy ma jedną regułę po meczu i własną historię.

## Mecze o stawkę
`stakes38.mjs` rozpoznaje w terminarzu derby, klasyk, finał, półfinał, baraż, mecz o mistrzostwo, awans, utrzymanie i mecz na szczycie. W symulacji wypada ich około 2–6 na sezon. Na razie korzysta z tego wywiad przed meczem.

## Sprawdzone
- `node --test`: 300 z 300.
- `node release38-smoke.cjs [folder]`: szatnia, wywiad i wizerunek na 320, 390 i 430 px.
- 38 testów w przeglądarce. Pięć starszych wymagało dopasowania do nowych ekranów, a `career-smoke.cjs` raz przekroczył limit czasu na obciążonym komputerze i powtórzony przeszedł.
- 598 progów osiągnięć (było 582).

## Znane ograniczenia
- Siłę efektów ustawiały testy i symulacje, a nie ludzie.
- Gra nie była jeszcze uruchomiona na prawdziwym iPhonie.
