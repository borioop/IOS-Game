# ONE TOUCH v34: lżejsza gra i nowa paczka na iPhone'a

Rozgrywka i wygląd zostają takie same jak w v33. Zmienia się sposób, w jaki gra trafia do telefonu.

## 1. Osobne pliki zamiast jednego

- `node build-app.mjs` tworzy `ios/Web`: strona kariery (446 KB), strona meczu (302 KB), 29 grafik i 223 nagrania. Razem 29 MB.
- Aplikacja czyta obraz albo dźwięk dopiero wtedy, gdy jest potrzebny. Wcześniej cały plik (57,6 MB) i wszystkie nagrania były w pamięci od startu.
- Po meczu strona meczu jest zamykana i oddaje pamięć.
- `career.html` i `one-touch.html` nadal działają jako pojedyncze pliki w przeglądarce. `career.html` waży teraz około 44 MB, bo pięć grafik PNG zastąpiły pliki WebP.

| Pomiar w Chromium, ekran 390×844@3x | v33, jeden plik | v34, wersja do aplikacji |
|---|---:|---:|
| Start gry | 1,2 s | 0,15 s |
| Wejście w mecz | 1,66 s | 0,24–0,30 s |
| Pamięć w szatni | 455 MB | 182 MB |
| Pamięć w trakcie akcji | ok. 950 MB | ok. 300 MB |
| Najwyższe użycie pamięci | 1,9–2,0 GB | 0,29 GB |

To dwa przebiegi w przeglądarce na komputerze. iPhone może dać inne liczby.

## 2. Aplikacja iOS

- Tylko iPhone, pionowo. Układ na iPada wymaga osobnego projektu.
- Każda kariera ma własny plik w `Application Support/saves`. Zapis jednej nie przepisuje pozostałych.
- Stary wspólny plik `szatnia-v1.json` nie jest przenoszony, bo aplikacja nie była jeszcze wydana.
- Muzyka z innej aplikacji gra dalej, a przełącznik wyciszenia wycisza grę (`audioSession` typu `ambient`).
- Workflow `iphone.yml` buduje aplikację w Xcode 26, uruchamia ją dwa razy w symulatorze iPhone'a 17 i zapisuje zrzuty ekranu.

## 3. Poprawka

- Na ekranie dotknięcia piłki etykieta pogody była podwójna i ucięta. Teraz widać ją raz.

## Weryfikacja

- `node --test`, w tym 5 testów w `release34.test.mjs`.
- `node release34-smoke.cjs`, wszystkie starsze testy przeglądarkowe i jeden pełny mecz bota w wersji do aplikacji.
- Do sprawdzenia na prawdziwym iPhonie: płynność, nagrzewanie, bateria, głośność, wycięcie ekranu i powrót z tła.
