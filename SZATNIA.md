# ONE TOUCH · Szatnia

Plik `career.html` zawiera całą grę, grafikę i font Barlow Condensed z licencją w assets/LICENSE. Do gry użyj przeglądarki z obsługą Canvas i lokalnego zapisu. Na komputerze można podać katalog przez `python3 -m http.server 8084 --bind 127.0.0.1` i otworzyć http://127.0.0.1:8084/career.html. Zapis przeglądarki zależy od adresu i profilu. Przed usunięciem danych witryny pamiętaj, że nie ma synchronizacji z serwerem.

- **Rozpocznij karierę** otwiera kreator. W dryblingu jeden na jednego prowadź zawodnika palcem, omiń obrońcę i przekrocz linię. Testy i trening używają tych samych akcji co mecz. W próbach kopnięcia naciągnij strzałkę w kierunku przeciwnym do celu, puść i dotknij piłki. Każde ćwiczenie ma trzy próby.
- **Ustawienia** pod kołem zębatym zawierają trzy zapisy i tryb próbny z gotowym kontraktem. Wróć do ustawień i wybierz zapis, aby wyjść z trybu próbnego.
- **Portfel** otwiera zakupy, sponsorów i sztab. **Klub** pokazuje skład, pensję, relacje i regenerację. **Trening** rozwija pięć cech. **Liga** zawiera tabelę i klasyfikacje. **Profil** zawiera odznaki i historię występów.
- Po ostatniej kolejce przejrzyj oferty przed rozpoczęciem nowego sezonu. Możesz zostać w klubie lub zakończyć karierę i przenieść zapis do galerii w ustawieniach.

## Dźwięk

Wszystkie dźwięki powstają w `sound.mjs` z oscylatorów i szumu (Web Audio), bez plików i bibliotek. Kopnięcie brzmi inaczej zależnie od siły (muśnięcie, lekkie, mocne, bomba) i rodzaju (podanie, wolej, główka). Własny dźwięk mają też: odbicie od murawy, słupek, poprzeczka, siatka, boczna siatka i dach bramki, chwyt, parada, koniuszki palców, piąstkowanie i obrona nogą bramkarza, blok rywala, przechwyt, przyjęcie, drybling i wślizg. Trybuny szumią cały mecz, głośniej gdy piłka leci na bramkę, cichną przed karnym (słychać tętno), reagują na gole, pudła i odbiory, a co jakiś czas klaszczą, bębnią lub śpiewają. Sędzia gwiżdże przy stałych fragmentach, na przerwę i na koniec. W szatni nie ma muzyki. Dźwięk włącza się po pierwszym dotknięciu ekranu i można go wyłączyć w ustawieniach (w samym meczu przyciskiem 🔊). `node sound-smoke.cjs` sprawdza w Chromium, że każdy efekt gra.

## Budowanie

Node.js 22 lub nowszy. Uruchom w katalogu repozytorium.

```sh
node build-career.mjs
node --test
node engine-smoke.cjs
node career-smoke.cjs
```

Dwa ostatnie testy wymagają Playwright i Chromium. Osobna komenda `node build.mjs` generuje sam mecz bez kariery. Uruchomienie na urządzeniu opisuje [ios/README.md](ios/README.md).

## Zakres tej wersji

Pierwsza polska liga regionalna ma sześć zespołów. Rozgrywasz dziesięć kolejek. Zmiana klubu jest dostępna na koniec sezonu. Rezerwowy wchodzi w 34. minucie. Poziom trudny wzmacnia bramkarza i pressing oraz przyspiesza utratę umiejętności. Rekordy są lokalne. Zapisy treningowe powstają po ukończeniu całego ćwiczenia.

Dalszy zakres z PROMPT_2_KARIERA.md obejmuje m.in. kolejne kraje i poziomy ligowe, puchary, reprezentację, kapitana, wygląd postaci, negocjacje, rozszerzenie zdarzeń i życia prywatnego, kontuzje, pożegnalny mecz, powtórki, pełne testy ekonomii na botach i dobrowolne reklamy. Wymaga też weryfikacji na urządzeniach iOS. Brak hazardu i rankingu sieciowego.
