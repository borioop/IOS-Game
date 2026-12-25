# ONE TOUCH v60: dostępność i drobne rzeczy

- **VoiceOver w menu.** Tytuły są nagłówkami, więc można po nich skakać. Po wejściu na nową stronę czytanie zaczyna się od jej tytułu. Paski obok liczb i ozdobne strzałki są pomijane.
- **Mecz.** Komentarz jest czytany na bieżąco. Samego strzału nie da się wykonać bez patrzenia na boisko, więc gry nie można ukończyć z samym VoiceOver. W App Store trzeba to podać uczciwie.
- **Ustawienia telefonu.** Większy tekst i wyższy kontrast z iPhone'a działają od razu, dopóki gracz nie zmieni ich w grze.
- **Okno na iPadzie.** Większe litery liczą się od szerokości okna, a nie całego ekranu.
- **iPad w pionie.** Pytania i trening wypełniają wysoki ekran: większe zdjęcie, większe litery, wyższe karty ćwiczeń.
- **Trening.** Usunięty tryb „Na luzie” z wybieraniem butów. Został jeden trening, na punkty.
- **Game Center.** `ios/center.mjs` wpisuje do Apple 44 osiągnięcia z obrazkami i 4 rankingi w dwóch językach. Nazwy osiągnięć mają teraz podkreślenia zamiast kresek, bo kresek Apple nie przyjmuje.
- **TestFlight.** Gra jest w App Store Connect. `ios/send.mjs` podpisuje ją i wysyła, a `ios/testers.mjs` zaprasza właściciela konta do testów.
- **App Store.** 43 plakaty na język z nowym logo, na iPhone’a i na iPada (`appstore/galeria`, `appstore/galeria/ipad`).

Sprawdzone narzędziem axe-core na 17 ekranach i w `release60-smoke.cjs`. Prawdziwego VoiceOver jeszcze nie było.
