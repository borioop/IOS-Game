# ONE TOUCH v39: cieszynki, mecze o stawkę i oprawa

Punkt „cieszynki, animacje, oprawa stadionowa i grafiki” z pierwotnego planu oraz punkty 202 (derby) i 211 (mecz o wszystko) z opisu kariery. To te same mecze z terminarza, bez dodatkowych trybów.

## Cieszynki (Profil → Twoja cieszynka)
- Dziewięć cieszynek ze zdjęciem. Ślizg na kolanach masz od początku, a resztę zdobywasz w karierze: goli, hat trickiem, golem na wyjeździe, zaufaniem drużyny, kibiców albo rodziny i narodzinami dziecka.
- Każda ma jeden mały efekt raz na mecz, na przykład skok w trybuny daje kibice +4, ale w lidze kosztuje żółtą kartkę.
- Po 15 meczach z tą samą cieszynką staje się ona znakiem firmowym: kibice +1.
- Po powtórce Twojego gola pojawia się zdjęcie cieszynki z numerem gola w karierze. Trwa około półtorej sekundy i można je pominąć dotknięciem.

## Mecze o stawkę
- Derby, klasyk, finał, półfinał, baraż, mecz o mistrzostwo, awans, utrzymanie i mecz na szczycie mają własny plakat, oznaczenie w Szatni i nagłówek raportu.
- W derbach i klasykach zmiany relacji z trenerem, drużyną i kibicami liczą się podwójnie, także te na minus.
- Przed finałem, barażem i meczem o mistrzostwo, awans albo utrzymanie wybierasz przemowę w szatni. Rozlicza się po meczu.
- Trybuny są pełne w 95–100%, a gospodarze pokazują oprawę w swoich barwach i odpalają race.

## Wygląd
- Stan konta płynnie dolicza się do nowej kwoty.
- Ramki mają mniej różnych zaokrągleń: 7, 9 i 10 px zastąpiły 8 i 12 px.
- Zdjęcie finału zrobiłem od nowa, bo pierwsza wersja pucharu za bardzo przypominała puchar Ligi Mistrzów.

## Sprawdzone
- `node --test`: 307 z 307.
- Wszystkie 39 testów w przeglądarce, w tym nowy `node release39-smoke.cjs [folder]`: Szatnia, cieszynki, plakat, przemowa, oprawa, gol i raport na 320 i 390 px oraz w poziomie.
- 610 progów osiągnięć (było 598).

## Znane ograniczenia
- Siłę efektów ustawiały testy i symulacje, a nie ludzie.
- Gra nie była jeszcze uruchomiona na prawdziwym iPhonie.
