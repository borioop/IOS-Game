# ONE TOUCH v69: ładna podcinka i komplet kodów reklam

## Podcinka
- Wrócił wygląd z v66: przerywana linia, jasne pole pod nią, napis „UDERZENIE” nad piłką i limonkowy znak „PODCINKA” pod nią. Zniknęły ciągła kreska i łuk pod piłką.
- Pole zostało takie jak w v68, czyli sam dół piłki od linii w dół (`UNDER67`). Uderzenie i lot piłki są bez zmian.

## Reklama między meczami
- Wersja do sklepu ma prawdziwy kod reklamy pełnoekranowej. Testerzy w TestFlight dalej widzą próbne reklamy Google, żeby nikt nie klikał prawdziwych.

## Sprawdzenie
`release69.test.mjs`, `chip66-smoke.cjs` (telefon, mały telefon i iPad, strzał i podanie).

Przeszło 566 z 566 testów automatycznych i 70 z 70 prób w przeglądarce. Pięć prób przekroczyło czas na obciążonej maszynie i przeszło w spokojnej powtórce.

W TestFlight właściciela jest wersja 0.69.0 (69.25.1). Dla znajomych czeka zgłoszenie: Apple przyjmuje najwyżej sześć zgłoszeń na dobę, a 25 grudnia poszło ich sześć. Do grupy znajomych trzeba zgłaszać tylko te wersje, które mają naprawdę dostać.
