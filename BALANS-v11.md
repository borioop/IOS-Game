# ONE TOUCH v11 · test ekonomii i absencji

## Jak grać

Pozycja, lepsza noga i poziom trudności są widoczne od razu. Listy opcji otwierają własne okno gry. Formularz używa ukrytych pól do zapisu wartości. W długich listach można wyszukiwać.

Spóźniony odbiór może zakończyć się faulem. Cztery żółte kartki w lidze oznaczają pauzę na jeden mecz ligowy. Druga żółta w meczu oznacza wykluczenie i jedną pauzę. Bezpośrednia czerwona oznacza dwie pauzy. Zawieszenie ligowe nie blokuje pucharu. Dla kadry obowiązuje wspólny licznik zawieszeń. Na koniec sezonu kasują się żółte kartki, kary do odbycia pozostają.

Kontuzje trwają 1–2 tygodnie, 3–6 tygodni lub do końca sezonu. Fizjoterapeuta obniża ryzyko o 35% i skraca terminowe urazy o tydzień, minimum do jednego tygodnia. Terminy są liczone według kalendarza gry, w którym tydzień odpowiada 10 jednostkom. Wysoka intensywność i zmęczenie zwiększają ryzyko. Uraz albo wykluczenie kończą udział gracza, a silnik symuluje resztę meczu. Nie modeluje osobnej taktyki drużyny w dziesiątkę.

W czasie leczenia trening jest niedostępny. Zawieszenie samo w sobie nie blokuje treningu. W szatni wybierz „Symuluj mecz”. Wynik trafia do rozgrywek, a zawodnik odzyskuje energię. Nie otrzymuje występu, pensji ani zużycia sprzętu. Premie końca sezonu mogą zostać wypłacone niezależnie od pauzy. Zanik cech zatrzymuje się podczas leczenia i ma dolny próg 80% zapamiętanego maksimum. Dla starych zapisów wcześniejszych maksimów nie da się odtworzyć.

## Testy 20 sezonów

Sześć karier po 20 sezonów przed zmianami progów ofert i stypendiów oraz sześć po zmianach. Każdy profil ma jedno ziarno losowania na poziom umiejętności. Symulator używa kalendarza, tabel, sklepu, energii, zdarzeń zdrowotnych i rozliczeń gry. Wyniki akcji pochodzą z modelu prawdopodobieństwa. Bot kupuje napoje, buty, sztab i sponsorów, trenuje najniższą cechę oraz przyjmuje ofertę wyższej ligi. Nie kupuje opcjonalnych inwestycji prestiżowych. Liczby są próbami balansu, nie prognozą dla każdego gracza.

| Trudność | Bot | Wiek debiutu w lidze 1 | Liga po 20 sezonach | Kontuzje | Pauzy | Saldo po 10 sezonach w zł | Saldo po 20 sezonach w zł | Mnożnik salda z premią po 10 sezonach |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Normalna | Początkujący | 27 | 1 | 14 | 153 | 439 445 | 1 063 991 | 1,400 |
| Normalna | Dobry | 21 | 1 | 14 | 76 | 755 753 | 1 700 633 | 1,463 |
| Normalna | Świetny | 18 | 1 | 20 | 72 | 1 067 389 | 2 210 441 | 1,474 |
| Trudna | Początkujący | — | 2 | 9 | 74 | 359 459 | 744 408 | 1,273 |
| Trudna | Dobry | 22 | 1 | 15 | 93 | 682 133 | 1 445 781 | 1,434 |
| Trudna | Świetny | 19 | 1 | 25 | 76 | 883 018 | 1 808 188 | 1,453 |

## Wnioski i ograniczenia

- W pierwszym przebiegu część botów przechodziła do najwyższej ligi już w wieku 16 lat. Teraz oferta klubu z ligi 1 wymaga 60 występów, 55 OVR i 60 reputacji. Zespołowy awans pozostaje możliwy niezależnie od tych progów.
- Stypendium za ligowy występ wynosi 400 zł poniżej 50 OVR i 200 zł od 50 do poniżej 70 OVR. Liczy się ocena na koniec sezonu. Stawki sponsorskie rosną z pensją. Od trzeciego sezonu można wspierać akademię i fundację. W Klubie dodano finanse sezonowe.
- Dodatkowo odtworzono 108 par budżetów na tych samych sześciu przebiegach, ze skalą rocznych wydatków 80–120%. Żaden z 216 wariantów nie miał ujemnego salda na koniec roku. Maksymalny stosunek salda po 10 sezonach wyniósł 1,490. Symulowana premia podwaja jedynie kwalifikowane wypłaty. Gra nie zawiera SDK reklam.
- Udział wypłat kwalifikowanych w dochodzie wyniósł 31,4–41,0%. Cel 40–50% spełniły dwa z sześciu profili. Nie potwierdzono równowagi wszystkich strategii ani wpływu reklam na tempo awansu. Warianty budżetu zachowują identyczne wyniki sportowe. Potrzeba kolejnych niezależnych pełnych karier, w tym testów bez treningu, z inwestycjami i z odmienną intensywnością.
- Odtworzenie wyników w Node przez `node balance.mjs`, następnie `node budget-stress.mjs`. Pliki balance-before.json i balance.json zawierają dane w jednostkach wewnętrznych po 100 zł. W budget-stress.json salda są w złotych.
