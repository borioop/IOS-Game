# ONE TOUCH v47: mecz według specyfikacji

Źródło: `PROMPT_2_KARIERA.md`, sekcje 7a, 9, 10 i 13. Długość meczu się nie zmienia: przy średnim zaangażowaniu liczba okazji jest taka jak w v46.

## Co doszło

- **Dogrywka i rzuty karne.** Remis w meczu pucharowym rozstrzyga boisko, nie losowanie. W dogrywce gracz ma jedną akcję, a w serii sam strzela jednego karnego. Pozostałe strzały opowiada relacja, a tablica pokazuje kropki. W dwumeczu liczy się suma obu spotkań. Celny karny gracza daje wygraną w około 60% serii, pudło w około 28% (20 000 losowań).
- **Pozycja zmienia mecz.** Napastnik ma około 55% strzałów, skrzydłowy 35% dośrodkowań i 25% dryblingu, pomocnik 48% podań i 20% strzałów z dystansu, obrońca 48% odbiorów i 19% główek. Skrzydłowy to nowa pozycja w kreatorze.
- **Zaangażowanie przed meczem.** Niskie, średnie albo wysokie: dwie okazje mniej, bez zmian albo dwie więcej. Zmiana w przerwie przesuwa liczbę o jedną. Wysokie podoba się trenerowi, niskie i bierne nie.
- **Buty na mecz.** Wybór z posiadanych par w odprawie. Para „Podkręcenie” pozwala palcem podkręcić piłkę w locie.
- **Wybory na boisku.** Kluczowe i długie podania są więcej warte. Strzał obok niepilnowanego partnera, który stoi dużo lepiej, kosztuje sympatię drużyny.
- **Skąd te zmiany?** Raport podaje powód każdej zmiany relacji, energii i morale.
- **Forma** to średnia ważona pięciu ostatnich ocen. Trzy dobre mecze z rzędu to passa, trzy słabe to kryzys.
- **Pierwszy mecz w klubie** liczy się podwójnie.
- **Osiem pasków stylu gry** w profilu rośnie tylko od udanych zagrań.

## Odstępstwa

- Specyfikacja podaje 4 / 7 / 10 okazji. U nas liczba zależy też od drużyny i umiejętności, więc zaangażowanie dodaje lub odejmuje dwie.
- Po obronionym karnym w serii nie ma dobitki, tak jak w przepisach.

## Sprawdzone

- 363 testy automatyczne, w tym 12 nowych, oraz `release47-smoke.cjs` na 390 i 320 px po polsku i angielsku.
- Trzy kariery bota po 10 sezonów: 6,8–7,4 mln zł, czyli tyle co przed zmianą (7,3 mln).
- Podkręcanie palcem sprawdził test liczbowy. Odczucie na prawdziwym ekranie dotykowym oceni dopiero człowiek.
