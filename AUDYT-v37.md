# ONE TOUCH v37: życie poza boiskiem

To zakres pierwotnego v31 („życie prywatne, rodzina, partnerka i przyjaciele”) i pierwsza połowa pierwotnego v32 („wielosezonowa fabuła, stałe postacie, pamięć i konsekwencje”). Mecz i jego sterowanie są bez zmian.

## Nowa zakładka: Klub → Życie
- **Wolny wieczór.** Między meczami masz jeden i oddajesz go jednej osobie: rodzinie, Igorowi, partnerce albo sobie.
- **Rodzina** (mama, tata i Zuza). Od 70 pkt telefon z domu oddaje 2 pkt morale po porażce.
- **Igor**, przyjaciel z podwórka. Od 70 pkt pomaga utrzymać formę po słabszym meczu.
- **Partnerka.** Od 18 lat. Osiem kobiet, każda z zawodem i jedną z czterech cech, a cecha zmienia zasady związku.
- **Dziecko.** Po ślubie, od 23 lat. Przez 8 meczów mniej śpisz, potem morale rośnie po każdym meczu.
- **Dla siebie.** Matura, prawo jazdy, studia, język kraju, w którym grasz, i kurs trenerski. Każdy ma skutek w karierze.
- **Album rodzinny.** Zapisuje każdą decyzję z wiekiem i sezonem.

Brak czasu osłabia więzi. Życie w pojedynkę nie ma żadnej kary na boisku.

## Inne życie w każdym wieku
| Wiek | Co się dzieje |
|---|---|
| 16–17 | Dom rodzinny, szkoła, pierwsza wypłata, trzy bilety dla rodziny |
| 18–22 | Matura, pierwsze klucze, prawo jazdy, miłość |
| 23–29 | Ślub, dziecko, Zuza wybiera drogę, kłopoty kuzyna, tęsknota za granicą |
| 30+ | Zdrowie taty, kurs trenerski, wnuki u dziadków, boisko twojego imienia |

30 historii i 67 scen. Trzynaście z nich ma dalszy ciąg po miesiącach albo latach i pamięta wybór. Przy emeryturze widać, kto przyszedł na ostatni mecz i co robisz od jutra.

## Zasady, które sprawdza test
- Zawodnik jest zawsze mężczyzną, a partnerka zawsze kobietą (decyzja właściciela).
- Każda scena ma własne zdjęcie i dwie odpowiedzi z zyskiem. Najwyżej jedna kosztuje pieniądze, więc nikt nie utknie bez gotówki.
- Sceny dzielą co najmniej 4 mecze. Wyjątkiem są daty, których nie da się przesunąć: urodziny, narodziny, pierwszy gol.
- 24 symulowane kariery po 20 sezonów: żadna historia się nie powtarza ani nie blokuje gry.
- Stare zapisy zachowują związek i dostają rodzinę.

## Kod
- `kin37.mjs`: osoby, wolny wieczór, kursy, sceny i album. `life.mjs` korzysta z tych samych osób.
- 93 zdjęcia w `assets/a36-*.webp`.
- `release37.test.mjs`, `release37-smoke.cjs`.

## Czego jeszcze nie ma
- Balans sprawdzały boty, a nie ludzie.
- Prawdziwy iPhone wciąż przed nami.
