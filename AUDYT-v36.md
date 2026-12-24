# ONE TOUCH v36: każde miejsce ma własne zdjęcie

Zasady gry, mecz i ekonomia zostają bez zmian. Zmieniły się tylko obrazy.

## 1. Co było nie tak

- Jedno zdjęcie stołu negocjacji pojawiało się w siedmiu miejscach, a dwa inne w siedmiu lub ośmiu.
- 60 pytań fabularnych dzieliło około 25 zdjęć. Sześć wydarzeń po meczu miało to samo.
- 16 sposobów spędzania czasu z bliskimi korzystało z dwóch zdjęć.
- Dziewięć produktów, w tym siłownia, miało ikonę zamiast zdjęcia.
- Ośmiu sponsorów korzystało z czterech zdjęć innych firm.
- Część argumentów w negocjacjach nie miała żadnego obrazu.
- „Zaległe utrzymanie” pokazywało szewca.

## 2. Co jest teraz

- 246 nowych zdjęć w `assets/a36-….webp`, razem 5,0 MB.
- Każde pytanie, wydarzenie, obietnica, osobowość, produkt, sponsor, warunek umowy i dział ma własny obraz.
- To samo zdjęcie może wrócić tylko przy tej samej osobie lub rzeczy. Agent w sklepie i w negocjacjach to ten sam człowiek. Kolejne części jednej historii też trzymają jeden motyw.
- Ten sam zawodnik i ta sama para wracają na wielu zdjęciach.

## 3. Jak dodać zdjęcie

1. Zapisz plik `assets/a36-nazwa.webp`, około 760×330 px. Produkt w sklepie: 640 px szerokości.
2. Użyj nazwy w kodzie: `panorama('nazwa', …)` dla nagłówka, `art36('nazwa')` dla karty.
3. Jeśli temat zdjęcia leży nisko, dopisz nazwę do listy `low` w `bundle.mjs`.
4. Uruchom `node build.mjs`, `node build-career.mjs` i `node build-app.mjs`.

Test zgłosi zdjęcie bez miejsca w grze, nazwę bez pliku i dwa różne pytania z tym samym obrazem.

## 4. Pochodzenie zdjęć

Zdjęcia wygenerowano 24 grudnia 2026 r. w ElevenLabs (Image & Video, 44 arkusze, 5896 kredytów) na koncie właściciela gry. Nie przedstawiają prawdziwych osób. Znaki podobne do marek sportowych, alkohol i prawdziwe trofeum zostały zamalowane albo zastąpione. Przed premierą warunki użycia komercyjnego trzeba sprawdzić razem z resztą licencji (v39).

## 5. Rozmiar

| | v35 | v36 |
|---|---:|---:|
| Pliki gry w aplikacji `ios/Web` | 28,5 MB | 33,3 MB |
| `career.html` | 42 MB | 49 MB |

Aplikacja wczytuje zdjęcie dopiero wtedy, gdy ekran go potrzebuje.

## Weryfikacja

- `node --test`: 267 testów, w tym 4 nowe w `release36.test.mjs`.
- `node release36-smoke.cjs` przy 390×844, 320×568 i 430×932: 28 ekranów i 161 różnych obrazów na każdej szerokości. Wszystkie się wczytują, żaden nie powtarza się przy innej rzeczy, nic nie wystaje poza ekran.
- Starsze testy przeglądarkowe.
- Nie sprawdzono na fizycznym iPhonie.
