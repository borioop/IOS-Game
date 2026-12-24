# ONE TOUCH v46: dobrowolna reklama za nagrodę

Zakres: sekcja 32 specyfikacji. Dwa miejsca w grze i żadnego więcej. Zakupów za prawdziwe pieniądze nie ma.

## Co widzi gracz

- **Po meczu** pod wypłatą są dwa przyciski tej samej wielkości: „Odbierz” i „Podwój”. Oba pokazują kwotę. Wypłata jest na koncie od razu, więc kto nic nie wybierze, nic nie traci.
- Podwajają się pensja i premie za gole, asysty i wygraną. Sponsorzy, opaska, premie za podpis, nagrody i firmy nie.
- **Raz dziennie** w sklepie: darmowy izotonik do torby.
- Bez internetu albo bez reklamy przycisk jest wyłączony i mówi dlaczego. Gra działa dalej.
- W przeglądarce, gdzie reklam nie ma, tych przycisków też nie ma.

## Jak to działa

- `ads46.mjs` liczy kwotę i płaci. Numerem wypłaty jest ziarno meczu, więc jednej wypłaty nie da się podwoić dwa razy, także po zamknięciu aplikacji.
- `ios/Rewards.swift` pokazuje reklamę. Nagroda jest dopiero po potwierdzeniu z sieci reklamowej. Wyjście wcześniej albo „Anuluj” nic nie daje.
- Przed pierwszym dotknięciem „Podwój” aplikacja nie łączy się z siecią reklam i o nic nie pyta. Pytanie o zgodę pojawia się tylko tam, gdzie wymaga tego prawo. Można ją potem zmienić w Ustawieniach.
- Treść reklam: bez ograniczeń wieku. Personalizacja jest wyłączona, gra nie prosi o śledzenie.
- Projekt używa pakietu Google Mobile Ads i **testowych** numerów reklam Google. Prawdziwe wpisuje się przed premierą (`ADMOB_APP`, `ADMOB_REWARD` w ustawieniach projektu).

## Ekonomia

Osiem par karier po 10 sezonów na każdy poziom gracza. W parze jedna kariera ogląda reklamę po każdym meczu, druga żadnej.

| Gracz | Majątek bez reklam | Z reklamami | Awans do najwyższej ligi, sezon | OVR po 10 sezonach |
|---|---:|---:|---|---|
| Słaby | 0,12 mln zł | 0,34 mln zł | 10,6 → 8,6 | 48,8 → 48,6 |
| Dobry | 7,3 mln zł | 12,7 mln zł | 4,1 → 3,9 | 70,3 → 71,5 |
| Świetny | 17,6 mln zł | 26,0 mln zł | 2,5 → 2,3 | 88,8 → 87,5 |

- Reklamy nie robią z nikogo lepszego piłkarza. Dochód rośnie około 1,4–1,5×, u słabego gracza 1,6×.
- **Odstępstwo od specyfikacji:** majątek po 10 sezonach miał rosnąć najwyżej 1,5×. Mieści się w tym tylko świetny gracz. Dobry ma 1,7×, słaby 2,8×, bo wydaje prawie wszystko, co zarobi. Naprawić to można tylko limitem reklam w sezonie, a specyfikacja chce wyboru po każdym meczu.

## Sprawdzenie

- `node --test`: 6 nowych testów w `release46.test.mjs`.
- `node release46-smoke.cjs`: 390 i 320 px, po polsku i angielsku. Reklama obejrzana, przerwana, anulowana, niedostępna.
- Prawdziwej reklamy nikt jeszcze nie widział. Do tego potrzebny jest iPhone albo symulator.
