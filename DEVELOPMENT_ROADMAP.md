# Kolejność dalszych prac

| Etap | Rezultat | Warunek przejścia |
|---|---|---|
| 1. Audyt | Macierz źródeł i luk opisana w NSS_RESEARCH oraz NSS_FEATURE_INVENTORY | Każdy wniosek ma wersję i poziom pewności. Uzupełnić źródła niedostępne podczas pierwszego badania, przeprowadzić próby na legalnie pozyskanych wersjach |
| 2. Prototyp boiska | Sześć sytuacji, model kontaktu, lot, odbicia, ruch AI i powtórzenie | Sprawdzić scenariusze z TESTING.md. Każdy błąd odtworzyć z parametrami gestu, stanem początkowym i momentem zdarzenia |
| 3. Dotyk i czytelność | Próby na małym i dużym iPhonie, Safari, pion i poziom | Sesja 20 minut bez awarii, po zmianie orientacji i wznowieniu brak niezamierzonego strzału. Cele robocze to 60 kl./s i 95. percentyl reakcji na dotyk poniżej 80 ms |
| 4. Ocena rozgrywki | Test z początkującymi i doświadczonymi graczami bez podpowiedzi prowadzącego | Zapisać czasy pierwszej samodzielnej akcji, dobrowolne powtórki i odpowiedzi na pytanie o przyczynę chybienia. Poprawić sytuacje z jedną dominującą akcją |
| 5. Głębia boiska | Dośrodkowanie z wyborem momentu wyskoku, kontakt na jeden dotyk, rożny, karny, fizyczne przyjęcie, role i formacje | Wspólne reguły kontaktu, testy obu stron boiska, mierzalne różnice między profilami bez wymuszania wyniku |
| 6. Pełny mecz | Generator okazji z rolą zawodnika, taktyką, zmianami i wynikiem | Bilans okazji, trafień i zmęczenia według pozycji dla tych samych zestawów startowych. Powtarzalny zapis i odtworzenie |
| 7. Próba natywna | Porównanie Safari i jednej sceny eksportowanej z Godot na tym samym urządzeniu | Porównać opóźnienie, czas klatki, temperaturę, pamięć i zgodność wyników przed decyzją o migracji |
| 8. Kariera i usługi | Nabór, trening, życie prywatne, finanse, klub, reprezentacja, dziedzictwo | Dopiero po akceptacji boiska. Zapis odporny na przerwanie, testy migracji, brak podwójnego punktowania i brak przewagi z zakupów |

Pomiary i progi w tabeli to plan odbioru. Stan wykonanych prób należy sprawdzać w TESTING.md. Każda zmiana współczynników fizyki wymaga ponownego sprawdzenia typowych strzałów i zagrań przy stałych parametrach wejścia.
