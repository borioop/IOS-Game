# ONE TOUCH v61: dźwięk meczu bez przerw i płynne kopnięcie

Zgłoszenie z iPhone'a: po golu nie słychać siatki, zapada cisza, a potem wszystko nagle wraca. Podczas treningu obraz przycinał się przy kopnięciu.

## Przyczyny i poprawki
- **Cisza po golu.** Mecz zapisuje się przy kopnięciu i na końcu akcji, czyli także przy golu. W aplikacji zapis szedł przez `window.prompt()`, a WebKit wstrzymuje wtedy całą stronę razem z dźwiękiem. Teraz zapis idzie obok gry, a gra o nic nie pyta telefonu w trakcie meczu. Kolejność zapisów jest zachowana. Po nieudanym zapisie następny znów czeka na odpowiedź, więc gra nadal pokaże „Zapis niedostępny”.
- **Przycięcie przy pierwszym kopnięciu.** Murawa z bliska (około 120 tysięcy źdźbeł) rysowała się w chwili kopnięcia. Teraz powstaje przy otwarciu boiska.
- **Dźwięki kontaktu z piłką** są przygotowywane wcześniej, po dwa na klatkę, a nie przy pierwszym uderzeniu.
- **Dźwięk zabrany przez telefon** (rozmowa, Siri) jest od razu odzyskiwany.

## Wyzwanie sezonu, które widać
Zgłoszenie: kropka przy „Klub” coś zapowiada, ale trzeba szukać, co zrobić.

- Pierwszy ekran mówi to wprost: pasek „Wyzwanie sezonu · Czeka na twój wybór → Wybierz” prowadzi prosto do wyboru.
- W klubie wybór stoi na samej górze, a nie w środku długiej strony. Każda karta zaczyna się od celu, pod nim są nagroda, kara i jeden przycisk „Wybieram”.
- Można też zagrać sezon bez wyzwania. Kropka i pasek znikają po każdej z tych odpowiedzi.
- „Oceny od 8,0 · 3” to teraz „3 × mecze z oceną 8,0 lub wyższą”.

## Sprawdzenie
- `ios/check.js` rozgrywa w symulatorze iPhone'a trzy akcje palcem, prowadzi dziennik zdarzeń i zgłasza błąd, jeśli dźwięk choć raz przerwie. Dziennik pokazał, że dźwięk staje około 10 ms po zapisie przez `prompt()`, i wykrył błąd w pierwszej wersji poprawki: udany zapis odpowiadał jak nieudany.
- `ios/bridge.test.mjs` i `release61.test.mjs` pilnują zapisu bez czekania, kolejności i zachowania przy pełnym dysku.
- `release61-smoke.cjs` przechodzi drogę od paska do wyboru na 320, 390 i 834 px.
