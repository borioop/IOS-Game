# ONE TOUCH v62: jasna wypłata, stały nagłówek i trening tylko w rękach gracza

Dwanaście uwag właściciela po grze na iPhonie.

## Po meczu
- **Wypłata to wybór, którego nie da się ominąć.** Na dole raportu stoją dwa równe przyciski: „Odbierz” i „Podwój za reklamę”. Przejście dalej pojawia się dopiero po wyborze, a wtedy stan konta na górze dolicza pieniądze. Bez internetu albo bez reklamy zostaje jeden przycisk „Odbierz”. Pieniądze są zapisane od ostatniego gwizdka, więc zamknięcie gry niczego nie zabiera.
- **Nie ma już sekcji „Skąd te zmiany?”.**

## Trening
- **Zawodnik nigdy nie trenuje sam.** Plan tygodnia został usunięty razem z regułami.
- **Drugi trening za reklamę**, raz na kolejkę. Kosztuje tyle samo energii i daje połowę zwykłego postępu. Symulacja 12 sezonów: dobry zawodnik wchodzi na najwyższy poziom w tym samym sezonie z reklamami i bez nich.

## Ekrany
- **Nagłówek z pieniędzmi i ustawieniami zostaje na górze** na każdej stronie. Powiadomienie o medalu wygląda i działa jak wcześniej.
- **Reputacja zniknęła z ekranów.** Klub pokazuje pasek OVR drużyny i średniej ligi, taki jak przed meczem. Powołanie do kadry wymaga OVR 40 zamiast punktów reputacji.
- **Gablota wypełniana ręcznie została usunięta.** Prawdziwa gablota z pucharami wypełnia się sama.
- **24 nowe zdjęcia:** każda marka ma własną sesję zdjęciową, a każdy poziom agenta, trenera, fizjoterapeuty i psychologa własną osobę.

## Zadanie dnia
- Cel jest zdaniem („Podaj celnie 3 razy”), postęp to „1 z 3”, a trzy nieopisane kreski zniknęły.
- Nagrodą jest pensja za mecz (co najmniej 500 zł) i +2 u trenera, drużyny albo kibiców. Trzecie zadanie w tygodniu daje dodatkowo trzy pensje i izotonik.

## Pierwszy ekran
Pasek „Przed meczem” pokazuje też sprawy, które czekają tylko czasami: podpisanie sponsora, sesję zdjęciową, skrócenie leczenia, zużyte buty, koniec umowy w sztabie, zaległy rachunek i odnowienie sprzętu. Każda jest widoczna tylko wtedy, gdy jej przycisk naprawdę działa, i prowadzi prosto do niego. Przy więcej niż czterech pasek przesuwa się w bok, a sprawy otwarte stoją pierwsze.

## Przypomnienia
Przychodzą o porze, o której gracz zwykle otwiera grę (między 9:30 a 20:30, na początku 18:12). Liczy to telefon z ostatnich dziesięciu wizyt.

## Style gry
Poziom „podań krótkich” i „podań długich” działał w meczu tylko w połowie. Teraz liczy się długość podania i działa w całości.

## Sprawdzenie
`release62.test.mjs` pilnuje reguł, `release62-smoke.cjs` przechodzi te ekrany na 320, 390 i 820 px po polsku i po angielsku.
- Starszy zapis bez części danych sklepu otwiera pierwszy ekran; wykrył to `release37-smoke.cjs`.
