# ONE TOUCH · Audyt nowego wyglądu (70a8e48) i wersja 87

**Wniosek** · Nowy wygląd jest lepszy od paczki 86 i zostaje. Zasady gry, pieniądze i zapis kariery się nie zmieniły. Przy okazji przebudowy zginęło jednak sześć drobnych rzeczy, które gracz by zauważył. Wróciły, a wygląd działa teraz we wszystkich dziesięciu językach.

## 1. Czy wszystko zostało zachowane

| Sprawdzenie | Wynik |
|---|---|
| Przyciski, ich stan i pola w 11 karierach na 5 ekranach, paczka 86 a 70a8e48 | identyczne |
| Naciśnięcie każdego przycisku w Klubie, Profilu i Stylu życia w obu wersjach i porównanie zapisu kariery | 0 różnic |
| Kwoty, progi, premie i długości umów na kartach | zgodne z zasadami gry |

### Co się zgubiło i wróciło

| Zmiana w 70a8e48 | Wersja 87 |
|---|---|
| Skrót „Zadanie dnia” w szatni otwierał Klub od góry, a karta zadania była pod dolnym paskiem | Prowadzi prosto do zadania |
| Opis, jak wykonać zadanie dnia, schowany pod pytaniem o premię tygodniową | Widoczny od razu na karcie |
| Po zakupie otwarta pomoc się zamykała albo otwierały się inne | Otwarta zostaje dokładnie ta, którą otworzył gracz, w każdym języku |
| Obrażona marka pisała tylko „Przerwa w rozmowach” | „Marka obrażona · wróci za 6 spotk.” |
| Rzuty wolne: „Wykonawca: Brakuje 12 pkt” | „Brakuje 12 pkt” oraz „twój wynik / próg” |
| Gracz w rotacji widział tylko „Pierwszy skład” | Pod progami stoi jedno zdanie o jego obecnej roli |

Rezygnacja z wyzwania sezonu nie przerzuca już na górę Klubu. Powiększony ekran nie przechodzi na kolejne zakładki.

## 2. Design Critique

**Pierwsze wrażenie.** Zdjęcie otwiera temat, liczby mówią, gdzie jest zawodnik, zasady czekają pod znakiem zapytania. Klub i Profil czyta się szybciej.

| Uwaga | Waga | Co zrobione |
|---|---|---|
| Karty sponsorów i sztabu urosły, a zdjęcie zmalało do 100 px | 🔴 | Zdjęcie bierze całe wolne miejsce, od 124 do 217 px, bez pustych pasów |
| Czarna ramka pod nazwiskiem na koszulkach | 🔴 | Usunięta, nazwisko leży na koszulce z cienkim ciemnym obrysem |
| Nagłówki działów mniejsze niż tytuły kart pod nimi | 🟡 | Jeden, większy nagłówek działu na wszystkich ekranach |
| Styl życia pominięty przy ujednoliceniu | 🟡 | Ten sam nagłówek, karty i pomoc co w Klubie |
| Puchary wypadły pod kartę gabloty | 🟡 | Zdjęcie, puchary, a potem pytania |
| Dwa razy to samo zdjęcie obok siebie | 🟢 | Każda karta ma inne |

![Koszulki przed i teraz](design-v87/koszulki.jpg)

## 3. Design System Audit

| Obszar | 70a8e48 | Wersja 87 |
|---|---|---|
| Kolory wpisane na sztywno w nowej części | 35 | Teksty, tła i linie mają wspólne nazwy, które słuchają ustawienia „Wyższy kontrast” |
| Nagłówek działu | dwa rodzaje | jeden |
| Wiersz pomocy | trzy wyglądy | jeden |
| Paski postępu | 6, 8 i 10 px | 10 px |
| Wygląd zależny od języka | tylko polski | wszystkie języki |

Do zrobienia kiedyś: starsza część gry ma nadal ponad 500 osobnych odcieni. Gracz tego nie widzi, ale każda następna zmiana trwa przez to dłużej.

## 4. UX Copy

| Miejsce | 70a8e48 | Wersja 87 | Powód |
|---|---|---|---|
| Karta gwiazdy | Warunki awansu | Warunki spełnione 2 / 4 | „Awans” znaczy w grze awans klubu do wyższej ligi |
| Rozwój | Ocena ogólna | OVR | Ta sama liczba nazywa się tak w nagłówku i w kadrze |
| Zadanie dnia | Wykonane · Następne jutro | Zrobione · Nowe zadanie czeka jutro. | Słowa, które gra już zna |
| Stałe fragmenty | dwie identyczne karty | „w klubie” i „w kadrze” | Wiadomo, której drużyny dotyczą |
| Zakładka z koszulkami | Historia | Historia | Twoja nazwa zostaje |

Nowe teksty są przetłumaczone na dziewięć języków. Pasek działów Klubu rozpychał mały telefon po niemiecku, angielsku i hiszpańsku. Teraz mieści się wszędzie.

## 5. Accessibility Audit (WCAG 2.1 AA)

| Element | Najsłabszy kontrast | Wymagane | Wynik |
|---|---:|---:|---|
| Tytuł na zdjęciu | 15,5 | 3 | ✅ |
| Podpis nad tytułem | 7,3 | 4,5 | ✅ |
| Wiersze z liczbami | 8,2 | 4,5 | ✅ |
| Pomoc | 8,3 | 4,5 | ✅ |
| Przycisk oferty | 11,1 | 4,5 | ✅ |

- Każdy przycisk ma co najmniej 44 × 44 px, także na telefonie 320 px.
- Czytnik ekranu słyszy, co kupuje dany przycisk, i nie powtarza nazwiska z ośmiu koszulek.
- Działy są nagłówkami drugiego poziomu, a karty trzeciego.
- Ramka wybranego elementu jest widoczna także na limonkowych przyciskach.
- Nie sprawdzono na prawdziwym telefonie z włączonym VoiceOver ani TalkBack.

## 6. Dwa pomysły właściciela

**Skrót do nowości w szatni · wdrożony.** Kafelek stoi w miejscu dawnej sesji zdjęciowej, na przykład „Cieszynka · Nowa”. Pojawia się tylko wtedy, gdy naprawdę coś doszło, prowadzi wprost do nowej rzeczy i znika po obejrzeniu. Nowe towary pokazuje wskaźnik „Styl życia”, więc nie ma dwóch skrótów do tego samego miejsca.

**Rozwój pod treningami · wdrożony.** Trening odpowiada na pytanie „jak rosnę”: ćwiczenia, następna gwiazda, zdrowie, styl gry. Profil odpowiada „kim jestem”: charakter, historia, liczby, rekordy, medale. Po treningu od razu widać, co się zmieniło, a Profil jest krótszy.

## 7. Co wykryły pełne testy na koniec

| Gdzie | Co było nie tak | Skąd | Teraz |
|---|---|---|---|
| Wolny wieczór i inne wybory | Po wyborze strona przesuwała się o 70–160 px w językach innych niż polski | Starsze niż nowy wygląd; dotyczyło przeglądarek, które same nie pilnują miejsca, a tak działa Safari | Strona stoi w miejscu w każdym języku |
| Wyzwanie sezonu na telefonie 320 px | Skrót z szatni zatrzymywał stronę 54 px za wcześnie, więc pierwszy przycisk uciekał poniżej ekranu | Nowy wygląd | Strona staje tuż pod paskiem działów. Od 375 px przycisk widać od razu, na 320 px trzeba lekko przesunąć, tak jak w paczce 86 |
| Klub przy bardzo dużych literach | Pasek działów wystawał za ekran o 9 px | Nowy wygląd | Mieści się |
| Kropka na „Charakter” | Gasła od razu po wejściu na Profil, bo to teraz pierwszy dział | Przeniesienie „Rozwoju” | Świeci, aż zobaczysz nową rzecz albo dotkniesz działu |
