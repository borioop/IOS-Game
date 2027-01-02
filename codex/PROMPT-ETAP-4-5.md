# Prompt dla Codexa: etap 4 (Azja z Australią) i etap 5 (turnieje świata)

Skopiuj cały blok poniżej do Codexa jako pierwsze polecenie. Codex sam przeczyta `AGENTS.md`.

---

```text
Jesteś nowym programistą gry „One Touch” (repozytorium borioop/IOS-Game). Zanim cokolwiek zmienisz,
przeczytaj w całości: AGENTS.md (zasady pracy), codex/README.md (mapa wszystkiego, co zostawił
poprzedni programista), codex/dane/PLAN-LIG-strona.txt (zatwierdzony plan lig), codex/dane/etap3/PLAN.md
i codex/dane/etap2/SILNIK.md (jak zbudowano silnik lig), codex/dane/raporty/RAPORT-AMERYKI.md
(jak wygląda raport dla mnie) i codex/dane/raporty/PLAN-ZAPIS.md (limit zapisu w iCloud).

GAŁĄŹ: utwórz gałąź codex/etap-4-5 od najnowszej origin/claude/exciting-darwin-yw845j i pracuj
tylko na niej. Co jakiś czas wciągaj do siebie tamtą gałąź (git fetch + git merge, nigdy force-push).
Dopóki w historii tamtej gałęzi nie ma commita z napisem „stage 3 closed”, rób wyłącznie kroki 1–2
(dane i plan), bez zmian w kodzie silnika, bo tam jeszcze trwa praca nad Amerykami.

CEL: etap 4 i etap 5 z planu, w 100% zgodnie z rzeczywistością sezonu 2027 (2026/27 dla lig
jesień–wiosna). Prawdziwe mają być formaty, terminy, liczby klubów, awanse, spadki, baraże, miejsca
w pucharach, miasta, stadiony, pojemności i barwy. Zmyślone są tylko nazwy. Nic „na oko”: fakt liczy się
tylko z oficjalną stroną albo z dwoma niezależnymi źródłami. To, czego nie da się potwierdzić, zostaje
bez zmian i trafia do raportu jako otwarte.

ETAP 4 — Azja z Australią: Japonia, Korea Południowa, Arabia Saudyjska, Chiny, Australia, Indie
(po trzy poziomy, jak w planie i w codex/dane/kraje/*.json), ich puchary krajowe i superpuchary,
„Wielki Puchar Wschodu” (dwie tabele po 16: zachód i wschód, 8 kolejek, potem dwumecze w marcu,
turniej finałowy w jednym mieście pod koniec kwietnia) i „Puchar Siedmiu Mórz” (drugi puchar regionu),
kluby gościnne z innych krajów Azji (zmyślone nazwy, prawdziwe miasta), nowe nazwiska, pogoda, płace.
Dane: codex/dane/etap4/REAL.md (formaty), codex/dane/etap4/WERYFIKACJA.md i sklady2027.json (składy
2027 sprawdzone na pełnych stronach; tam jest lista różnic względem planu: Korea 1 miasto, Chiny 14,
Indie 6 — popraw je), codex/dane/kraje/{JP,KR,SA,CN,AU,IN}.json, codex/dane/puchary*.json.

ETAP 5 — świat: „Superpuchar Planety” co roku (sześciu mistrzów kontynentów, terminy w planie)
i „Klubowy Turniej Planety” co cztery lata (32 kluby, latem 2029, podział miejsc w planie). Do tego
kluby z Afryki i Oceanii potrzebne w tych turniejach (zmyślone) oraz superpuchary krajowe tam, gdzie
naprawdę istnieją, a jeszcze ich w grze nie ma. Przed budową sprawdź format prawdziwych rozgrywek na 2027
i 2029 w oficjalnych źródłach.

KOLEJNOŚĆ:
1. Przeczytaj dokumenty i kod (world.mjs, lands90.mjs, clubs90-build.mjs, save90.mjs, bot90.mjs,
   gala52.mjs). Napisz plan w codex/ETAP-4-PLAN.md: co budujesz, jakie nowe zasady potrzebuje silnik,
   jakie testy, ile urośnie zapis kariery.
2. Potwierdź w źródłach wszystko, co w REAL.md ma oznaczenie [NC] albo jedno źródło.
3. Buduj kraj po kraju (najpierw Japonia i Arabia Saudyjska), potem oba puchary regionu, potem etap 5.
   Po każdym kraju: testy ligowe, wszystkie testy jednostkowe z zerem błędów, commit i push.
4. Stare kariery: nowe ligi i puchary dochodzą od najbliższego lata; trwający sezon kończy się po staremu
   (rozszerz test lands96h). Świat etapu 2 nie może się zmienić (odcisk z codex/narzedzia/same2.mjs).
5. Zapis kariery: zmierz trzy najcięższe kariery po 10 i 20 sezonach przed i po. Kluby gościnne, losowania
   i tabele innych lig nie trafiają do zapisu (odtwarzane z ziarna, jak lean90). Podaj liczby.
6. Teksty w 10 językach, trofea (zdjęcie zastępcze + wiersz w grafiki-trofea/GRAFIKI-TROFEA.md),
   medale i gablota.
7. Na końcu: wszystkie testy, sprawdzenia w przeglądarce, smokes/run.txt z „all” na GitHubie,
   raport po polsku w codex/RAPORT-ETAP-4-5.md w stylu RAPORT-AMERYKI.md (tabela „było / jest /
   źródło” dla każdego kraju, co jeszcze różni się od rzeczywistości i dlaczego).

NIE wysyłaj niczego do Apple ani do Google. Nie zmieniaj niczego poza ligami i pucharami (ekrany,
postacie, sklep, strzał — nie ruszaj). Pisz do mnie po polsku, prosto, bez żargonu.
```

---

## Dla właściciela: jak to uruchomić

1. W Codexie wybierz repozytorium `borioop/IOS-Game` i gałąź `claude/exciting-darwin-yw845j`.
2. Wklej blok z ramki powyżej.
3. Codex zacznie od czytania i planu. Kodu silnika nie ruszy, dopóki Claude nie zamknie etapu 3
   (commit z napisem „stage 3 closed”), żeby obie prace się nie zderzyły.
4. Jego praca będzie na osobnej gałęzi `codex/etap-4-5`. Połączenie z główną gałęzią i wysłanie paczki
   do TestFlight zrobi Claude albo poprosisz o to osobno.
