# ONE TOUCH v64: czytelniejsza szatnia, zaufanie, firmy i pełny sklep

## Szatnia
- Forma i morale zniknęły z karty „Graj”. Nadal są w podglądzie meczu i w profilu.
- **Wszystkie czekające sprawy stoją w siatce**, nic nie chowa się za krawędzią. Doszły trzy, których brakowało: wsparcie dawnego klubu, darmowy napój i drugi trening.
- Na krótkim ekranie przycisk meczu zostaje pod ręką, a resztę można przewinąć.

## Zbuduj zaufanie
- Dwie karty tej samej budowy: **1. Bez gry, od razu** i **2. Minigra, pół minuty**. Każda mówi, co dostajesz, ile energii to kosztuje, i ma jeden przycisk.
- Zdanie nad kartami wyjaśnia, że można użyć obu, jednej albo żadnej.
- Osobę wybierasz dopiero po wejściu w minigrę. Przed wyborem nic nie płacisz.

## Styl życia
- Sześć działów z paskiem na górze: Mecz, Sztab, Majątek, Firmy, Wygląd, Sklep.
- **Firmy przeszły tu z klubu.** Klub z dzieciństwa został w klubie.

## Styl gry
Pod każdym paskiem jest teraz poziom i droga do następnego, na przykład „Poziom 0 · 3 / 10 do poziomu 1”.

## Sklep
- One Touch Pro i trzy paczki pieniędzy widać od razu: w Stylu życia, pod plusem przy pieniądzach i w ustawieniach.
- Dopóki Apple nie włączy sprzedaży, przyciski mówią „Wkrótce”. Gra pyta App Store ponownie i włącza je sama, z cenami z App Store.

## Reklamy
Prawdziwe kody AdMob są w wersji do sklepu. Testerzy dostają próbne reklamy Google, bo klikanie własnych prawdziwych reklam grozi blokadą konta.

## Sprawdzenie
`release64.test.mjs` pilnuje reguł, a `release64-smoke.cjs` przechodzi wszystkie sześć zmian na 320, 390 i 820 px, po polsku i po angielsku.

Wynik: 531 z 531 testów reguł i 63 z 63 testów w przeglądarce. Dwa skrypty przekroczyły czas przy pełnym obciążeniu i przeszły uruchomione ponownie.

Wersja testowa: 0.64.0 (64.17.1), przyjęta przez Apple 25 grudnia 2026 i zgłoszona do oceny dla testerów z zewnątrz. Reklamy są w niej próbne.
