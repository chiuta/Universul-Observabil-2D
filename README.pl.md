# Obserwowalny Wszechświat 2D · v5.12.4 · Edycja Płaskiej Ziemi™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 6.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** w pełni offline

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktywna mapa 2D obserwowalnego Wszechświata w skali logarytmicznej, ze 112 pozycjami katalogu (111 galaktyk + promieniowanie tła CMB) — w satyrycznej edycji „Płaskiej Ziemi”.

**Aplikacja online:** https://chiuta.github.io/Universul-Observabil-2D/

![Screenshot](screenshot.en.png)

## Czym jest

Aplikacja w jednym pliku (`index.html`, canvas + JavaScript), która wyświetla obserwowalny Wszechświat jako płaski dysk w skali logarytmicznej, ze 111 galaktykami (plus tło CMB = 112 pozycji), horyzontami kosmicznymi i danymi z JWST (katalog w aplikacji jest datowany na maj 2026; pokazany rekord: MoM-z14, z=14,44, ponownie sprawdzony 11 października 2026). Edycja „Płaskiej Ziemi™” jest humorystyczna/satyryczna, a aplikacja zawiera także sekcję obalającą teorię płaskiej Ziemi oraz sekcję o ograniczeniach symulacji.

## Funkcje

- Nawigacja: zoom (przewijanie, +/-), przesuwanie, reset widoku, cofnięcie nawigacji (Z), menu boczne.
- Warstwy wizualne (etykiety, siatka, pierścienie, filamenty, mapa cieplna, grupy grawitacyjne, tryb widmowy itd.) z korekcjami dla daltonizmu (deuteranopia, protanopia, tritanopia, achromatopsja).
- Linijka (M): galaktyki A i B wybiera się, klikając na mapie lub według nazwy (pola z listą, obsługiwane z klawiatury), z przyciskiem „Kopiuj wynik”.
- Wyszukiwanie galaktyk, losowa galaktyka, ulubione (z eksportem do CSV), eksport 112 pozycji do CSV (111 galaktyk + CMB).
- Wycieczka z przewodnikiem, kosmiczny quiz z lokalną tablicą wyników, „Potęgi dziesięciu” (Powers of 10), porównywarka skal, podzielony ekran, symulacja Andromedy, „Czy wiesz, że…”, narzędzie pomiarowe, statystyki.
- Adaptacyjna ścieżka dźwiękowa (Web Audio) z przełącznikiem włącz/wyłącz i głośnością.
- Eksport do PNG i drukowanie; stały odnośnik z pełnym stanem (`#s=...`).
- Wbudowany przewodnik: Wprowadzenie, Nawigacja, Warstwy wizualne, Oś czasu rekordów odległości, Płaska Ziemia, Słownik, Często zadawane pytania, Ograniczenia symulacji, Historia wersji, Autorzy i źródła.
- Interfejs w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU).
- **Języki:** przewodnik (10 plików), 112 opisów galaktyk, 25 ciekawostek „Czy wiesz?”, narracje wycieczki, Powers of Ten, znaczniki osi czasu, tryb nauczyciela, komunikat o wydarzeniu z 8 maja, linie plakatu A3 oraz opisy w quizie i porównywarce są dostępne w 8 językach. Pozostawiono bez zmian: historię wersji v5.8 i starszych (zachowaną po angielsku; informuje o tym notatka w przewodniku), nazwę aplikacji w nagłówku, nazwy własne i źródła. Tłumaczenia są automatyczne; zalecana jest weryfikacja przez native speakera.
- Etykiety, które by się nakładały, są pomijane automatycznie (pojawiają się przy większym powiększeniu).

## Instrukcja użytkownika

1. Przy pierwszej wizycie pojawia się krótki samouczek; można go pominąć („Skip tutorial”).
2. Nawigacja: przewijanie powiększa, przeciąganie przesuwa, **R** resetuje, **Z** wraca do poprzedniej pozycji.
3. Otwórz menu ☰ lub użyj górnego paska, aby przejść do Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG.
4. Klawisze: **/** wyszukiwanie, **R** reset, **L** etykiety, **S** dźwięk, **C** porównywarka skal, **H** mapa cieplna, **P** eksport PNG, **T** wycieczka, **M** pomiar, **Q** quiz, **D** losowa galaktyka, **F** ulubione, **G** grupy grawitacyjne, **N** zmiana języka, **O** Powers of Ten, **X** podzielony ekran, **A** symulacja Andromedy, **Z** cofnięcie nawigacji, **`** menu boczne, **?** lista skrótów, **Esc** zamyka panele.
5. Język: klawisz **N** (przełącza języki po kolei) lub menu języka na pasku.
6. Daltonizm: wybierz tryb w panelu warstw (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Zapisywanie: gwiazdka ⭐ dla ulubionych, „⬇ Export favorites CSV”, „⬇ Export CSV (112 entries)” lub „📸 Export PNG”.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage` — `universul-observabil-2d.lang` (język), `universul-observabil-2d.favs` (ulubione), `universul-observabil-2d.prefs` (preferencje: daltonizm, warstwy, dźwięk, głośność), a także wyniki quizu; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Aplikacja deklaruje, że nic nie jest wysyłane na serwer (nie ma backendu).
- **Service worker:** w pliku znajduje się kod service workera z bloba, ale przeglądarki odrzucają rejestrację service workera z `blob:`; w praktyce jest nieaktywny. Aplikacja działa offline, ponieważ jest pojedynczym plikiem lokalnym, a nie dzięki pamięci podręcznej.
- **Sieć:** Nie znalazłem żadnych wywołań `fetch` przesyłających dane do usług zewnętrznych. Odnośniki do alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedii, ADS i ESA Sky otwierają się tylko po kliknięciu. Metatagi (Open Graph, obraz podglądu) wskazują na alexio.tf, bez wpływu w czasie działania.

## Uwaga: edycja satyryczna

**Przełącznik edycji (v6.0):** przycisk 🔄 na górnym pasku przełącza między satyryczną edycją „Płaskiej Ziemi™” a **edycją naukową**, która usuwa Sky Dome, Ice Wall, NASA Secret HQ, Space Turtle, Flatness Index, ticker, żarty i parodystyczny znak wodny na eksportach. Okno przełącznika wyjaśnia każdą korektę (7 pozycji; pełny tekst po rumuńsku i angielsku, tytuły i jednowierszowe korekty we wszystkich 8 językach). Wybór jest zapamiętywany; `?ed=sci` / `?ed=sat` w adresie go wymusza. Dane astronomiczne są takie same w obu edycjach.

Edycja „Płaskiej Ziemi™” jest satyryczna. Elementy Celestial Dome, Ice Wall, „NASA Conspiracy” i Space Turtle są fikcyjne; galaktyki i odległości pochodzą z katalogu. Oprócz ostrzeżenia przy otwarciu strona wyświetla teraz na stałe, na górnym pasku (także na urządzeniach mobilnych), etykietę „SATIRĂ · SATIRE”.

**Stały baner (6.1.0).** Stały pasek „PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE” jest teraz zawsze widoczny w edycji satyrycznej (nie można go zamknąć); Ziemia jest okrągła, płaska jest tylko mapa. W edycji naukowej, w której nie ma żadnego elementu satyrycznego, jest ukryty.

## Dane i źródła
Twierdzenia o „rekordzie” (MoM-z14, z = 14,44) są ważne **na dzień katalogu (maj 2026), ponownie sprawdzone 11 października 2026** i mogą zostać pobite. Źródło: Naidu et al., arXiv:2505.11263 (preprint maj 2025; opublikowano w Open Journal of Astrophysics, styczeń 2026). Pozycja EGS-z11-R0 (marzec 2026, arXiv:2603.15841; podana także przez phys.org, marzec 2026) nie została szczegółowo zweryfikowana niezależnie. Odległości są przybliżonymi wartościami z katalogu aplikacji (ΛCDM, Planck 2018), w celach edukacyjnych. Odwołanie cytowania nie zawiera już DOI (aplikacja jeszcze go nie ma). Bibliografia dla poszczególnych galaktyk: w trakcie uzupełniania.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu. Aplikacja pozostaje funkcjonalna bez internetu (service worker z bloba jest nieaktywny).

## Rozmiary katalogów w całej serii (2.0.1)

- **Liczby.** Hub: 112 pozycji (kopia katalogu 1D, identyczna). 1D: 112. 2D: 112 (111 galaktyk + horyzont CMB; niektóre teksty podają 111). 3D: 118 („ponad 115” w opisach). Liczby się różnią, ponieważ katalogi są oddzielne, a nie z powodu błędu w liczeniu.
- **Niezunifikowane.** 3D ma własny katalog o innej strukturze (RA w godzinach, inne nazwy i pisownia), więc jego nazwy tylko częściowo zgadzają się z 1D/2D. Scalenie w jeden wspólny plik nie zostało wykonane: każda aplikacja to pojedynczy plik offline bez wspólnego kroku budowania, a scalenie zmieniłoby dane w trzech aplikacjach bez możliwości ich tu zwalidowania. Zgłoszone autorowi.
- **Konflikt 1D ↔ 2D (rozwiązany 2026-10-28; źródła i wzory w `docs/DISCREPANTE.md` w hubie).** 8 odległości (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) stosuje teraz w obu aplikacjach jedną konwencję: d = lb = lookback(z), w Mly, płaskie ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z z potwierdzonym przez co najmniej 2 źródła; 2D przyjęło wartości z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Przesunięcie ku czerwieni Andromedy (M31) wynosi w obu −0,001 (M31 jest przesunięta ku niebieskiemu, −301 km/s). Etykieta „Perseus (BCG IC 310)” zmieniła się na „IC 310 (Perseus)”: IC 310 nie jest najjaśniejszą galaktyką gromady (jest nią NGC 1275, osobna pozycja).

## Rekordy JWST sprawdzone ponownie (27.10.2026)

- **MoM-z14:** z = 14,44, nadal najodleglejsza galaktyka potwierdzona spektroskopowo (Naidu et al., arXiv:2505.11263; opublikowano w Open Journal of Astrophysics, sty. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), zgodne z tym wynikiem. Katalog zachowuje wartość NIRSpec; wartość ALMA jest odnotowana w opisie.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, sty. 2026): czwarta pod względem odległości, nie rekord. Niedodana do katalogu (jej współrzędne nie zostały zweryfikowane), jedynie wspomniana w notatce o MoM-z14.

## Notatki o JWST w 8 językach i rozbieżności (6.2.0)

- Notatki o JWST sprawdzone ponownie 27 października 2026 (ALMA [OIII] 88 µm dla JADES-GS-z14-0, z = 14,1793; PAN-z14-1 w notatce o MoM-z14) istnieją teraz także w fr/it/es/pt/de/hu jako **tłumaczenia maszynowe oznaczone w tekście**; klucze tłumaczeń nie zostały zmienione (`tests/jwst-notes.test.mjs`).
- Rozbieżności względem 1D (8 odległości, znak z Andromedy) znajdują się w wygenerowanej tabeli: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Nie wybrano żadnej wartości** (NED/SIMBAD były w sesji nieosiągalne); wartości 2D nie zgadzają się z lookbackiem obliczonym z własnego z katalogu (wartości 1D się zgadzają) — obserwacja arytmetyczna, **nie źródło**.
- Scalenie katalogów w jeden wspólny plik: niewykonane.

## Historia / Changelog

### 6.2.2 — 2026-10-28
- Odległości w katalogu dostosowane do z i do źródeł (przegląd 4): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)” mylił dwie gromady: teraz to „Abell 2744 (Pandora)” (RA 3,59°, Dec −30,4°, z 0,308, 3 620 Mly; klucze tłumaczeń zmieniono). Stephan's Quintet, NGC 4874 i Arp 220 są sprawdzone i bez zmian; NGC 1275 pozostaje nierozstrzygnięta (jedno źródło). Szczegóły i adresy URL: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Katalog dostosowany do z i do źródeł: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mly; z Andromedy wynosi teraz −0,001 (przesunięcie ku niebieskiemu); etykieta „IC 310 (Perseus)”; testy `tests/catalog.test.mjs` i `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- Notatki o JWST przetłumaczone maszynowo na 6 języków; `docs/DISCREPANTE.md`.


### 6.0.0 — 2026-10-26
- Przełącznik satyra ⇄ edycja naukowa z wyjaśnieniem każdej korekty; eksporty (PNG, plakat A3) noszą znak aktywnej edycji.

### 5.12.10 — 2026-10-23
- Odporność: uszkodzone preferencje, ulubione i tablica wyników quizu w `localStorage` są ignorowane zamiast psuć aplikację; odnośniki #g=… z wartościami ekstremalnymi lub nieprawidłowym `%` nie psują już renderowania (zoom/przesunięcie ograniczone); wersja pokazywana w tytule i w przewodniku jest znów prawdziwa.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: klucze przeglądarki mają teraz prefiks aplikacji (`universul-observabil-2d.lang`, `.favs`, `.prefs`); stare (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) są migrowane automatycznie przy uruchomieniu, także po zaimportowaniu starej kopii zapasowej .fff.json. Rozwiązanie awaryjne „kopiuj odnośnik” nie używa już natywnego promptu przeglądarki, lecz dostępne okno dialogowe w języku interfejsu.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; naprawiono cele dotykowe/tekst

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 5.12.5 — 2026-10-22
- Naprawdę offline: zepsuty wbudowany service worker (adres blob:, który nigdy nie może zapisać strony w pamięci podręcznej) został zastąpiony prawdziwym sw.js (cache-first z rewalidacją w tle) oraz manifestem webowym i ikonami; aplikacja otwiera się teraz bez sieci po pierwszej wizycie i można ją zainstalować. Generator QR jest również wstępnie zapisany w pamięci podręcznej.
- Dostępność: strona ma teraz dokładnie jeden H1 (pasek tytułu); pole wyszukiwania porównania, suwak prędkości osi czasu i dwa suwaki widoku podzielonego mają nazwy odczytywane przez czytniki ekranu (8 języków); suwaki zakresu mają cele dotykowe 24 px.
- Eksportowane zrzuty PNG noszą teraz znak „PARODIA · Edycja Płaskiej Ziemi™ — Ziemia nie jest płaska” (w języku interfejsu), więc zrzutu nie można zacytować wyrwanego z kontekstu.
- Urządzenia mobilne: cały tekst interfejsu ma co najmniej 12 px.

- 5.12.4 — 2026-10-22: pozostałe rumuńskie nazwy galaktyk (Milky Way, Triangulum, Cigar, Pinwheel, Whirlpool, Needle, Black Eye, Sunflower, Antennae, Fireworks, Bullet, Phoenix, Lens, Canis Major Dwarf, CMB Horizon i inne) oraz etykiety grup grawitacyjnych na mapie są teraz przetłumaczone na wszystkie 8 języków; klucze wewnętrzne bez zmian.
- 5.12.3 — 2026-10-22: dwie etykiety Obłoków Magellana (LMC/SMC) są teraz przetłumaczone na wszystkie 8 języków (akronimy zachowane); tytuł na górnym pasku (OBSERVABLE UNIVERSE · 2D) i tytuł eksportu PNG podążają za językiem interfejsu; znacznik satyry nie powtarza już słowa w fr/it/es/pt/de/hu.
- 5.12.2 — 2026-10-22: interfejs jest teraz kompletny także po rumuńsku i angielsku (panel boczny, skróty, ticker, podpowiedzi i aria-labels nie mieszają już obu języków); tytuł strony i metaopisy podążają za językiem interfejsu.

### 5.12.1 — 2026-10-19
- Przewodnik, opisy galaktyk, ciekawostki „Czy wiesz?”, wycieczka, Powers of Ten, znaczniki osi czasu, tryb nauczyciela i plakat A3 zostały przetłumaczone na fr, it, es, pt, de, hu; fałszywe stwierdzenie, że „pozostają w ro/en”, zostało poprawione.

### 5.11.0 — 2026-10-19
- Przycisk „📏 1D AXIS ↗” w panelu galaktyki (ta sama galaktyka, bieżący język); odnośnik `#g=` akceptuje zabezpieczenie `gn`.

### 5.10.0 — 2026-10-14
- Kopia zapasowa i etykietowanie danych (fff-kit).

### 12 października 2026 — wersja 5.9.4
- 5.9.4 — 2026-10-12: wersja i data ostatniej aktualizacji są pokazywane w aplikacji

### 11 października 2026 (trzecie przejście) — wersja 5.9.3
- Linijka: częściowe dopasowanie nazw (po Enter/opuszczeniu pola) z czytelnym komunikatem, gdy nic nie pasuje lub pasuje kilka pozycji.
- Widżet wsparcia chowa się, gdy wyświetlane jest początkowe ostrzeżenie (przy 360 px zasłaniał przycisk RO/EN). CSP: skrót przeliczony.

### 11 października 2026 (drugie przejście) — wersja 5.9.2
- Linijka: wybór galaktyk A/B według nazwy (bez klikania na mapie) i „Kopiuj wynik”; teksty podają teraz „111 galaktyk” (+ CMB = 112 pozycji) zamiast „112 galaktyk”; historia RO/EN w przewodniku; CSP: skrót przeliczony.

### 11 października 2026
- Wersja 5.9.1 (tytuł, meta, JSON-LD, `VERSION`, pamięć podręczna SW, wbudowany przewodnik — historia RO/EN).
- Naprawiono komentarz, który dosłownie zawierał zamknięcie znacznika script: ~3 KB kodu (stan przycisku paska mobilnego, pułapka fokusu dla szuflady) pojawiało się jako tekst na stronie i nie uruchamiało się; ta sama wada powodowała poziome przewijanie przy 360 px.
- Linijka i dotyk na urządzeniach mobilnych znajdują galaktykę w miejscu dotknięcia; etykiety bez nakładania; plakietka Buy Me a Coffee nie zasłania już paska mobilnego.
- Dostępność: `<main>`, okno dialogowe dla ostrzeżenia, nawigacja dla szuflady, ticker jako region; axe-core 0 naruszeń przy 1280 i 360 px.
- Bezpieczeństwo: 87 wbudowanych atrybutów `on*` zastąpiono delegowanymi obsługami (`data-onclick` itd., interpretowanymi bez `eval`); CSP używa skrótu SHA-256 dla skryptu, bez `'unsafe-inline'` w `script-src`.
- Stopka pokazywała „111 galaktyk” wobec „112” gdzie indziej: teraz „112 pozycji (111 galaktyk + CMB)”.

**Źródła zweryfikowane 11.10.2026:** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, obecny rekord spektroskopowy; kandydaci z wyższym z fotometrycznym pozostają niepotwierdzeni); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licencja

MIT — zob. plik LICENSE

## Audyt

Audyt: 2026-10-10 — jedyny `fetch` w pliku znajduje się w service workerze z bloba (pamięć podręczna GET, same-origin; CSP `connect-src 'self'`); nie ma wywołań z danymi do stron trzecich. Satyra jest wyraźnie oznaczona przy pierwszym otwarciu („satirical and educational… The flat Earth is not”). Dane w katalogu (w tym rekord JWST MoM-z14, z=14,44) pochodzą z treści autora i nie zostały niezależnie zweryfikowane w tym audycie. Poprawki dostępności: viewport (zoom dozwolony), etykiety suwaków filtrów.

## Prawa i uznanie autorstwa
Aplikacja i kod należą do autora (licencja MIT, zob. `LICENSE`). Dane astronomiczne pochodzą z publicznych publikacji i katalogów; prawa do materiałów stron trzecich należą do ich właścicieli, a licencja MIT ich nie obejmuje. Jeśli jesteś właścicielem praw lub osobą wymienioną i chcesz, aby coś poprawiono lub usunięto, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacja wymienia autora razem z ARES (ares.org.ro) i Centrul StrING.

## English summary

Interaktywna mapa 2D obserwowalnego Wszechświata w jednym pliku, w skali logarytmicznej, ze 111 galaktykami (plus tło CMB = 112 pozycji), danymi z JWST (katalog datowany na maj 2026), wycieczką, quizem z lokalną tablicą wyników, Powers of Ten, podzielonym ekranem, symulacją Andromedy, trybami dla daltonistów, eksportem CSV/PNG oraz satyryczną „Edycją Płaskiej Ziemi” z wbudowanym przewodnikiem. 8 języków. Preferencje zapisywane w localStorage; brak wywołań z danymi do stron trzecich. Licencja MIT.

Round 3: 2026-10-11 — sformułowanie „as of the catalogue date”, usunięto z przewodnika zastępczy DOI, dwujęzyczne etykiety suwaków filtrów.
