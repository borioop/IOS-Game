# ONE TOUCH v48: zawodnik, sklep i koniec kariery według specyfikacji

Źródło: `PROMPT_2_KARIERA.md`. Wygląd nie daje żadnej przewagi, a mecz trwa tyle samo co wcześniej.

## Co doszło

- **Wygląd.** Siedem fryzur, cztery rodzaje zarostu i kolor włosów w kreatorze i u fryzjera, cztery tatuaże u tatuażysty. Zmiany widać na portrecie i na boisku.
- **Trening.** Trener osobisty ostrzega, gdy umiejętność osłabnie w ciągu trzech meczów. Plan tygodnia ćwiczy jedną umiejętność za 6% energii, gdy opuścisz sesję. Trening „Na luzie” nic nie kosztuje, nic nie daje i pozwala wypróbować każde buty.
- **Sztab.** Trzy poziomy: Amator na 50 meczów, Pro na 100 od 4. gwiazdy, Ekspert na 150 od 7. gwiazdy. Lepszy trener daje większy przyrost, lepszy agent wyższą premię za podpis.
- **Buty.** Wersje I, II i III. Lepsze otwierają się od 4. i 7. gwiazdy, najwyższa premia to +12.
- **Sponsorzy.** Osiem marek, najwyżej cztery umowy naraz, nowe cele i sesja zdjęciowa za 15% energii.
- **Garderoba.** Sześć stopni od dresu po kolekcję projektanta. Koszulki z każdego klubu wiszą w kolekcji.
- **Nagroda od trenera** za każde 10 goli, asyst lub czystych kont w klubie: jedna pensja.
- **Zmiana pozycji** raz w sezonie, do ósmej kolejki, przy zaufaniu trenera od 60.
- **Oferty.** Siła drużyny, słowa trenera i prognoza trudności ligi.
- **Klasyfikacje.** Czyste konta, występy i rekord sezonu oraz filtr: klub, kraj, pozycja, rocznik.
- **Gablota.** Pięć przypiętych medali w profilu. Galeria porównuje skończone kariery z obecną.
- **Mecz pożegnalny** na końcu kariery, przeciw przyjaciołom. Statystyk nie zmienia.
- **Zaniedbana partnerka** krytykuje klub w prasie: trener −1, drużyna −1.

## Poprawione przy okazji

- Po zmianie pozycji cel trenera nie porównuje się już z celem z poprzedniej roli.
- Galeria nie przerywa działania ustawień, gdy skończona kariera nie ma historii sezonów.
- iPhone: gra nie dostawała od systemu wysokości wycięcia i paska Home. Wykrył to test w symulatorze. Klasa `Screen` w `ios/SzatniaApp.swift` podaje je teraz sama.

## Sprawdzone

- 374 testy automatyczne, w tym 11 nowych, oraz `release48-smoke.cjs` na 390 i 320 px po polsku i angielsku, razem z meczem pożegnalnym.
- Dziewięć karier bota po 10 sezonów, te same ziarna przed zmianą i po niej: słaby gracz 0,12–0,20 mln zł bez zmian, dobry 7,2–8,0 mln zł zamiast 6,8–7,4, najlepszy 15–22,5 mln zł zamiast 14–22.
- 15 nowych zdjęć z ElevenLabs. Trzy arkusze kosztowały około 571 kredytów.
