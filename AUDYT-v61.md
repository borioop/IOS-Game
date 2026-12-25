# ONE TOUCH v61: dźwięk meczu bez przerw i płynne kopnięcie

Zgłoszenie z iPhone'a: po golu nie słychać siatki, zapada cisza, a potem wszystko nagle wraca. Podczas treningu obraz przycinał się przy kopnięciu.

## Przyczyny i poprawki
- **Cisza po golu.** Mecz zapisuje się przy kopnięciu i na końcu akcji, czyli także przy golu. W aplikacji zapis szedł przez `window.prompt()`, a WebKit wstrzymuje wtedy całą stronę razem z dźwiękiem. Teraz zapis idzie obok gry, a gra o nic nie pyta telefonu w trakcie meczu. Kolejność zapisów jest zachowana. Po nieudanym zapisie następny znów czeka na odpowiedź, więc gra nadal pokaże „Zapis niedostępny”.
- **Przycięcie przy pierwszym kopnięciu.** Murawa z bliska (około 120 tysięcy źdźbeł) rysowała się w chwili kopnięcia. Teraz powstaje przy otwarciu boiska.
- **Dźwięki kontaktu z piłką** są przygotowywane wcześniej, po dwa na klatkę, a nie przy pierwszym uderzeniu.
- **Dźwięk zabrany przez telefon** (rozmowa, Siri) jest od razu odzyskiwany.

## Sprawdzenie
- `ios/check.js` rozgrywa w symulatorze iPhone'a dwie akcje palcem i zgłasza błąd, jeśli dźwięk choć raz przerwie.
- `ios/bridge.test.mjs` i `release61.test.mjs` pilnują zapisu bez czekania, kolejności i zachowania przy pełnym dysku.
