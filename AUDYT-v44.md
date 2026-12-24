# ONE TOUCH v44: angielski, waluty i pomoc dla oczu

To punkt v39 z pierwotnego planu: „Samouczek, lokalizacje, waluty i dostępność”. Samouczka nie ma, zgodnie z decyzją: gry uczą testy przed kontraktem.

## Język
- Cała gra działa po polsku i po angielsku: kariera, mecz, komentarz, historie, wywiady, medale i negocjacje. Słownik ma ponad 3700 kawałków tekstu.
- Pierwsze uruchomienie wybiera język telefonu. Zmienisz go w Ustawieniach, także w trakcie kariery.
- Zapis się nie zmienia, więc stare kariery działają w obu językach.
- Nazwy klubów, nazwiska i imię Twojego zawodnika zostają bez zmian. Tłumaczą się nazwy krajów.
- Angielskie liczebniki, daty, rundy pucharowe i zapis liczb mają własne reguły.

## Waluty
| Waluta | 100 zł to |
|---|---|
| zł | 100 zł |
| € | 25 € |
| $ | 25 $ |
| £ | 20 £ |

To stałe przeliczniki gry, a nie kurs z banku. Zmienia się tylko wygląd kwoty. Ekonomia jest ta sama.

## Pomoc dla oczu (Ustawienia)
- **Większe litery:** wszystko na ekranie jest o 20% większe, także w meczu.
- **Wyższy kontrast:** blade napisy stają się białe, zdjęcia pod tekstem ciemnieją, a przyciski dostają ramkę.
- **Kolory dla daltonistów:** rywale grają w stroju wyraźnie jaśniejszym albo ciemniejszym od naszego i stoją na pomarańczowym kwadracie, a nasi na jasnym kole. Strefy tabeli są niebieskie i pomarańczowe, z różnymi liniami.

## Naprawione przy okazji
- Po wczytaniu zapisu w tabeli ligi czasem pojawiało się słowo „null”. Teraz jest 0.
- Średnia ocen miała czasem trzy miejsca po przecinku. Teraz ma dwa.
- Na wąskim telefonie pogoda w relacji wychodziła poza swoje pole.

## Sprawdzone
- `release44.test.mjs`: każdy polski tekst ze źródeł ma wersję angielską, liczby się zgadzają, nazwiska i kluby zostają bez zmian.
- `release44-smoke.cjs`: cztery języki telefonu, wszystkie zakładki przy 390 i 320 px, przełączanie w obie strony, trzy tryby dla oczu, mecz.
- Przejście przez ponad 100 momentów kariery z ośmiu i osiemnastu sezonów oraz trzy pełne mecze po angielsku.

## Czego nie wiem
- Angielskich tekstów nie czytał nikt, dla kogo to język ojczysty.
- Tryb dla daltonistów opiera się na różnicy jasności. Nie sprawdzała go osoba z daltonizmem.
- VoiceOver i prawdziwy iPhone są nieprzetestowane.
