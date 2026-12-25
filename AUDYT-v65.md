# ONE TOUCH v65: jedna strzałka, żywe trybuny, osobowość do wyboru i iPad

## Strzał i podanie
- **Jedna siła i jedna strzałka.** Dawniej koniec strzałki przy strzale zależał od Siły, a przy podaniu od Wizji, więc przeskakiwał, gdy celownik mijał partnera w świetle bramki. Teraz oba zagrania liczy `force65`: Siła i zmęczenie.
- Ten sam ruch palcem daje tę samą długość strzałki, ten sam pasek i ten sam procent mocy.
- W świetle bramki strzał i podanie wyglądają tak samo. Kółko z miejscem lądowania wysokiego podania zostaje w otwartym polu.
- Drżenie nóg w końcówce ważnego meczu jest takie samo dla obu zagrań i widać je na strzałce.
- Wizja nadal decyduje, ilu partnerów widzisz i jak celne są podania. Nie skraca już strzałki.
- Lot piłki się nie zmienił: podanie leci spokojniej niż strzał z tą samą mocą, żeby partner mógł je przyjąć.

## Trybuny
- 18 nowych nagrań: derby, finał, mecz o tytuł, awans i utrzymanie, reprezentacja, sektor gości, pół pustego stadionu, wychodzenie przed końcem, przyśpiewka dla ulubieńca.
- Im ważniejszy mecz i pełniejszy stadion, tym krótsze przerwy między przyśpiewkami.
- Po golu na wyjeździe cieszy się tylko sektor gości, a reszta stadionu milknie.

## Po meczu
- **Dobry mecz nie obniża żadnego paska.** Wygrana 3:0 z trzema asystami podnosi drużynę i kibiców.
- **Reklama podwaja całą kwotę „Wpływy po meczu”**, razem z premiami, medalami i sponsorami.
- Izotonik za reklamę zniknął z gry i z listy korzyści One Touch Pro.

## Klub, profil i pieniądze
- Wybór w Klubie zostawia gracza w tym samym miejscu strony.
- Oszczędności są usunięte. Odłożone pieniądze wracają na konto.
- **Osobowość:** wszystkie osiem stylów z paskami i premią, a w tle obecny styl. Gdy co najmniej dwa mają 70 punktów, gracz wybiera, który działa.
- **Styl gry:** każdy pasek mówi, co dodaje w meczu i ile brakuje do następnego poziomu.
- **Baner osiągnięcia** ma tę samą wielkość i miejsce, ale inny wygląd: nowa gwiazda jest złota, legenda fioletowa, reszta ma kolor medalu i znak działu.
- Pierwsze oferty po testach to zawsze trzy różne kluby.
- One Touch Pro kosztuje 9,99 zł.

## iPad
- Karty stoją w dwóch albo trzech kolumnach, które kończą się na jednej linii, w pionie i w poziomie.
- Szatnia, plakat meczu, sklep, gala i puchar mają w poziomie dwie połowy.
- Po obróceniu albo zwężeniu okna układ wraca do kolejności z telefonu.

## Sprawdzenie
`release65.test.mjs` pilnuje reguł. W przeglądarce: `release65-smoke.cjs` (miejsce po wyborze, pieniądze, reklama), `pad65-smoke.cjs` (tablet, osobowość, banery) i `arrow65-smoke.cjs` (strzałka).

Wynik: 546 z 546 testów reguł i 66 z 66 testów w przeglądarce. Jeden skrypt przekroczył czas otwarcia strony przy pełnym obciążeniu i przeszedł uruchomiony ponownie.

Wersja testowa: 0.65.0 (65.18.1), wysłana do TestFlight. Reklamy są w niej próbne. Układ iPada był sprawdzany w przeglądarce i w symulatorze, nie na prawdziwym iPadzie, a nowych dźwięków nikt jeszcze nie słyszał na telefonie.
