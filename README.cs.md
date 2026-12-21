# Pozorovatelný vesmír 2D · v5.12.4 · Edice Ploché Země™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 6.3.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** plně offline

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivní 2D mapa pozorovatelného vesmíru v logaritmickém měřítku se 112 položkami katalogu (111 galaxií + kosmické pozadí CMB) — v satirické edici „Ploché Země“.

**Živá aplikace:** https://chiuta.github.io/Universul-Observabil-2D/

![Screenshot](screenshot.en.png)

## Co to je

Jednosouborová aplikace (`index.html`, canvas + JavaScript), která zobrazuje pozorovatelný vesmír jako plochý disk v logaritmickém měřítku se 111 galaxiemi (plus pozadí CMB = 112 položek), kosmickými horizonty a daty z JWST (katalog v aplikaci je datován květnem 2026; zobrazený rekord: MoM-z14, z=14,44, znovu ověřeno 11. října 2026). Edice „Ploché Země™“ je humorná/satirická a aplikace obsahuje také část, která vyvrací teorii ploché Země, a část o mezích simulace.

## Funkce

- Navigace: zoom (kolečko myši, +/-), posun, obnovení pohledu, zpět v navigaci (Z), boční nabídka.
- Vizuální vrstvy (popisky, mřížka, kruhy, filamenty, teplotní mapa, gravitační skupiny, spektrální režim atd.) s korekcemi pro barvoslepost (deuteranopie, protanopie, tritanopie, achromatopsie).
- Pravítko (M): galaxie A a B se vybírají kliknutím na mapu nebo podle názvu (pole se seznamem, ovladatelná z klávesnice) s tlačítkem „Kopírovat výsledek“.
- Vyhledávání galaxií, náhodná galaxie, oblíbené (s exportem do CSV), export 112 položek do CSV (111 galaxií + CMB).
- Průvodcovaná prohlídka, kosmický kvíz s místní tabulkou nejlepších, „Mocniny deseti“ (Powers of 10), srovnávač měřítek, rozdělená obrazovka, simulace Andromedy, „Věděli jste…“, měřicí nástroj, statistiky.
- Adaptivní zvukový doprovod (Web Audio) s vypínačem a hlasitostí.
- Export do PNG a tisk; trvalý odkaz s úplným stavem (`#s=...`).
- Vestavěný průvodce: Úvod, Navigace, Vizuální vrstvy, Časová osa rekordů vzdálenosti, Plochá Země, Slovníček, Často kladené otázky, Meze simulace, Historie verzí, Autoři a zdroje.
- Rozhraní v 8 jazycích (RO, EN, FR, IT, ES, PT, DE, HU).
- **Jazyky:** průvodce (10 souborů), 112 popisů galaxií, 25 faktů „Věděli jste?“, komentáře k prohlídce, Powers of Ten, značky na časové ose, učitelský režim, zpráva k události 8. května, řádky plakátu A3 a popisy v kvízu a srovnávači jsou dostupné v 8 jazycích. Ponecháno beze změny: historie verzí v5.8 a starší (zůstává v angličtině; poznámka v průvodci to uvádí), název aplikace v záhlaví, vlastní jména a zdroje. Překlady jsou automatické; doporučuje se kontrola rodilým mluvčím.
- Popisky, které by se překrývaly, se automaticky vynechají (objeví se při větším přiblížení).

## Uživatelská příručka

1. Při první návštěvě se zobrazí krátký návod; můžete jej přeskočit („Skip tutorial“).
2. Navigace: kolečkem myši přibližujete, tažením posouváte, **R** obnoví pohled, **Z** vrátí předchozí pozici.
3. Otevřete nabídku ☰ nebo použijte horní lištu pro Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG.
4. Klávesy: **/** hledání, **R** obnovení, **L** popisky, **S** zvuk, **C** srovnávač měřítek, **H** teplotní mapa, **P** export PNG, **T** prohlídka, **M** měření, **Q** kvíz, **D** náhodná galaxie, **F** oblíbené, **G** gravitační skupiny, **N** přepnutí jazyka, **O** Powers of Ten, **X** rozdělená obrazovka, **A** simulace Andromedy, **Z** zpět v navigaci, **`** boční nabídka, **?** seznam zkratek, **Esc** zavře panely.
5. Jazyk: klávesa **N** (prochází jazyky dokola) nebo jazyková nabídka na liště.
6. Barvoslepost: režim vyberte v panelu vrstev (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Ukládání: hvězdička ⭐ pro oblíbené, „⬇ Export favorites CSV“, „⬇ Export CSV (112 entries)“ nebo „📸 Export PNG“.

## Soukromí a síť

- **Místní úložiště:** `localStorage` — `universul-observabil-2d.lang` (jazyk), `universul-observabil-2d.favs` (oblíbené), `universul-observabil-2d.prefs` (předvolby: barvoslepost, vrstvy, zvuk, hlasitost), plus skóre kvízu; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Aplikace uvádí, že na server se nic neodesílá (nemá žádný backend).
- **Service worker:** v souboru existuje kód service workeru z blobu, ale prohlížeče odmítají registraci service workeru z `blob:`; v praxi je neaktivní. Aplikace funguje offline, protože je jedním místním souborem, nikoli díky mezipaměti.
- **Síť:** Nenašel jsem žádná volání `fetch` pro data na služby třetích stran. Odkazy na alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedii, ADS a ESA Sky se otevřou jen po kliknutí. Meta tagy (Open Graph, náhledový obrázek) ukazují na alexio.tf, bez vlivu za běhu.

## Poznámka: satirická edice

**Přepínač edic (v6.0):** tlačítko 🔄 na horní liště přepíná mezi satirickou edicí „Ploché Země™“ a **vědeckou edicí**, která odstraňuje Sky Dome, Ice Wall, NASA Secret HQ, Space Turtle, Flatness Index, ticker, vtipy a parodický vodoznak na exportech. Okno přepínače vysvětluje každou opravu (7 položek; úplný text v rumunštině a angličtině, názvy a jednořádkové opravy ve všech 8 jazycích). Volba se pamatuje; `?ed=sci` / `?ed=sat` v adrese ji vynutí. Astronomická data jsou v obou edicích stejná.

Edice „Ploché Země™“ je satirická. Prvky Celestial Dome, Ice Wall, „NASA Conspiracy“ a Space Turtle jsou fiktivní; galaxie a vzdálenosti jsou ty z katalogu. Kromě upozornění při otevření stránka nyní trvale zobrazuje na horní liště (i na mobilu) štítek „SATIRĂ · SATIRE“.

**Trvalý banner (6.1.0).** Pevný pruh „PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE“ je nyní v satirické edici vždy viditelný (nelze jej zavřít); Země je kulatá, plochá je jen mapa. Ve vědecké edici, kde žádný satirický prvek neexistuje, je skrytý.

## Data a zdroje
Tvrzení o „rekordu“ (MoM-z14, z = 14,44) platí **ke dni katalogu (květen 2026), znovu ověřeno 11. října 2026** a mohou být překonána. Zdroj: Naidu et al., arXiv:2505.11263 (preprint květen 2025; publikováno v Open Journal of Astrophysics, leden 2026). Položka EGS-z11-R0 (březen 2026, arXiv:2603.15841; uvádí ji také phys.org, březen 2026) nebyla podrobně nezávisle ověřena. Vzdálenosti jsou přibližné hodnoty z katalogu aplikace (ΛCDM, Planck 2018) pro vzdělávací účely. Citační odkaz již neobsahuje DOI (aplikace jej zatím nemá). Bibliografie ke galaxiím: dokončuje se.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu. Aplikace zůstává funkční bez internetu (service worker z blobu je neaktivní).

## Velikosti katalogů napříč sérií (2.0.1)

- **Počty.** Hub: 112 položek (kopie katalogu 1D, shodná). 1D: 112. 2D: 112 (111 galaxií + horizont CMB; některé texty uvádějí 111). 3D: 118 („přes 115“ v popisech). Čísla se liší, protože katalogy jsou oddělené, nikoli kvůli chybě v počítání.
- **Nesjednoceno.** 3D má vlastní katalog v jiné struktuře (RA v hodinách, jiné názvy a pravopis), takže jeho názvy se s 1D/2D shodují jen částečně. Sloučení do jednoho sdíleného souboru nebylo provedeno: každá aplikace je jediný offline soubor bez společného kroku sestavení a sloučení by změnilo data ve třech aplikacích bez možnosti je zde ověřit. Označeno pro autora.
- **Rozpor 1D ↔ 2D (vyřešen 2026-10-28; zdroje a vzorce v `docs/DISCREPANTE.md` v hubu).** 8 vzdáleností (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nyní v obou aplikacích sleduje jednu konvenci: d = lb = lookback(z), v Mly, plochý ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), se z potvrzeným alespoň 2 zdroji; 2D převzala hodnoty z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Rudý posuv Andromedy (M31) je v obou −0,001 (M31 se blíží, −301 km/s). Označení „Perseus (BCG IC 310)“ se změnilo na „IC 310 (Perseus)“: IC 310 není nejjasnější galaxie kupy (tou je NGC 1275, samostatná položka).

## Rekordy JWST znovu ověřeny (27. 10. 2026)

- **MoM-z14:** z = 14,44, stále nejvzdálenější spektroskopicky potvrzená galaxie (Naidu et al., arXiv:2505.11263; publikováno v Open Journal of Astrophysics, led. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), v souladu s ním. Katalog ponechává hodnotu NIRSpec; hodnota ALMA je uvedena v popisu.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, led. 2026): čtvrtá nejvzdálenější, nikoli rekord. Do katalogu nepřidána (její souřadnice nebyly ověřeny), pouze zmíněna v poznámce k MoM-z14.

## Poznámky k JWST v 8 jazycích a rozdíly (6.2.0)

- Poznámky k JWST znovu ověřené 27. října 2026 (ALMA [OIII] 88 µm pro JADES-GS-z14-0, z = 14,1793; PAN-z14-1 v poznámce k MoM-z14) nyní existují také v fr/it/es/pt/de/hu jako **strojové překlady označené v textu**; klíče překladů nebyly změněny (`tests/jwst-notes.test.mjs`).
- Rozdíly oproti 1D (8 vzdáleností, znaménko z Andromedy) jsou ve vygenerované tabulce: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Žádná hodnota nebyla zvolena** (NED/SIMBAD nebyly v relaci dostupné); hodnoty 2D neodpovídají lookbacku vypočtenému z vlastního z katalogu (hodnoty 1D ano) — aritmetické pozorování, **nikoli zdroj**.
- Sloučení katalogů do jednoho sdíleného souboru: neprovedeno.

## Historie / Changelog

### 6.2.2 — 2026-10-28
- Vzdálenosti v katalogu sladěny se z a se zdroji (revize 4): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)“ zaměňovala dvě kupy: nyní je to „Abell 2744 (Pandora)“ (RA 3,59°, Dec −30,4°, z 0,308, 3 620 Mly; klíče překladů přejmenovány). Stephan's Quintet, NGC 4874 a Arp 220 jsou ověřeny a beze změny; NGC 1275 zůstává nevyřešena (jediný zdroj). Podrobnosti a URL: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Katalog sladěn se z a se zdroji: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mly; z Andromedy je nyní −0,001 (modrý posuv); označení „IC 310 (Perseus)“; testy `tests/catalog.test.mjs` a `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- Poznámky k JWST strojově přeloženy do 6 jazyků; `docs/DISCREPANTE.md`.


### 6.0.0 — 2026-10-26
- Přepínač satira ⇄ vědecká edice s vysvětlením každé opravy; exporty (PNG, plakát A3) nesou značku aktivní edice.

### 5.12.10 — 2026-10-23
- Robustnost: poškozené předvolby, oblíbené a tabulka nejlepších kvízu v `localStorage` se ignorují, místo aby aplikaci rozbily; odkazy #g=… s extrémními hodnotami nebo neplatným `%` již nenarušují vykreslování (zoom/posun omezeny); verze zobrazená v titulku a v průvodci je opět skutečná.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: klíče prohlížeče nyní nesou prefix aplikace (`universul-observabil-2d.lang`, `.favs`, `.prefs`); staré (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) se při spuštění automaticky migrují, také po importu staré zálohy .fff.json. Záložní řešení „kopírovat odkaz“ již nepoužívá nativní prompt prohlížeče, ale přístupný dialog v jazyce rozhraní.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 5.12.5 — 2026-10-22
- Opravdu offline: rozbitý vložený service worker (URL blob:, který nikdy nemůže stránku uložit do mezipaměti) byl nahrazen skutečným sw.js (cache-first s revalidací na pozadí) plus webový manifest a ikony; aplikace se nyní po první návštěvě otevře bez sítě a lze ji nainstalovat. Generátor QR je také předem uložen do mezipaměti.
- Přístupnost: stránka má nyní právě jeden H1 (záhlaví); pole pro vyhledávání ve srovnání, posuvník rychlosti časové osy a dva posuvníky rozděleného zobrazení mají názvy oznamované čtečkami obrazovky (8 jazyků); posuvníky mají dotykové cíle 24 px.
- Exportované snímky PNG nyní nesou značku „PARODIE · Edice Ploché Země™ — Země není plochá“ (v jazyce rozhraní), takže snímek nelze citovat mimo kontext.
- Mobil: veškerý text rozhraní má alespoň 12 px.

- 5.12.4 — 2026-10-22: zbývající rumunské názvy galaxií (Milky Way, Triangulum, Cigar, Pinwheel, Whirlpool, Needle, Black Eye, Sunflower, Antennae, Fireworks, Bullet, Phoenix, Lens, Canis Major Dwarf, CMB Horizon a další) a popisky gravitačních skupin na mapě jsou nyní přeloženy do všech 8 jazyků; vnitřní klíče beze změny.
- 5.12.3 — 2026-10-22: dva popisky Magellanových oblaků (LMC/SMC) jsou nyní přeloženy do všech 8 jazyků (zkratky ponechány); název na horní liště (OBSERVABLE UNIVERSE · 2D) a název exportu PNG se řídí jazykem rozhraní; satirický štítek již neopakuje slovo v fr/it/es/pt/de/hu.
- 5.12.2 — 2026-10-22: rozhraní je nyní úplné i v rumunštině a angličtině (boční panel, zkratky, ticker, tooltipy a aria-labels již nemíchají oba jazyky); titulek stránky a meta popisy se řídí jazykem rozhraní.

### 5.12.1 — 2026-10-19
- Průvodce, popisy galaxií, fakta „Věděli jste?“, prohlídka, Powers of Ten, značky na časové ose, učitelský režim a plakát A3 jsou přeloženy do fr, it, es, pt, de, hu; nepravdivé tvrzení, že tyto části „zůstávají v ro/en“, bylo opraveno.

### 5.11.0 — 2026-10-19
- Tlačítko „📏 1D AXIS ↗“ v panelu galaxie (stejná galaxie, aktuální jazyk); trvalý odkaz `#g=` přijímá ochranu `gn`.

### 5.10.0 — 2026-10-14
- Zálohování a označování dat (fff-kit).

### 12. října 2026 — verze 5.9.4
- 5.9.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí průchod) — verze 5.9.3
- Pravítko: částečná shoda názvů (po Enter/opuštění pole) s jasnou zprávou, když nic nesouhlasí nebo souhlasí několik položek.
- Widget podpory se skryje, dokud je zobrazeno úvodní upozornění (při 360 px zakrýval tlačítko RO/EN). CSP: hash přepočítán.

### 11. října 2026 (druhý průchod) — verze 5.9.2
- Pravítko: výběr galaxií A/B podle názvu (bez klikání na mapu) a „Kopírovat výsledek“; texty nyní uvádějí „111 galaxií“ (+ CMB = 112 položek) místo „112 galaxií“; historie RO/EN v průvodci; CSP: hash přepočítán.

### 11. října 2026
- Verze 5.9.1 (titulek, meta, JSON-LD, `VERSION`, cache SW, vestavěný průvodce — historie RO/EN).
- Opraven komentář, který doslova obsahoval uzavření značky script: ~3 KB kódu (stav tlačítka mobilní lišty, past fokusu pro zásuvku) se zobrazilo jako text na stránce a nespustilo se; stejná vada způsobovala vodorovné posouvání při 360 px.
- Pravítko a dotyk na mobilu najdou galaxii v místě stisku; popisky bez překryvu; plovoucí tlačítko Buy Me a Coffee již nezakrývá mobilní lištu.
- Přístupnost: `<main>`, dialog pro upozornění, navigace pro zásuvku, ticker jako region; axe-core 0 porušení při 1280 a 360 px.
- Bezpečnost: 87 inline atributů `on*` bylo nahrazeno delegovanými obsluhami (`data-onclick` atd., interpretovanými bez `eval`); CSP používá hash SHA-256 pro skript, bez `'unsafe-inline'` v `script-src`.
- Zápatí uvádělo „111 galaxií“ oproti „112“ jinde: nyní „112 položek (111 galaxií + CMB)“.

**Zdroje ověřeny 11. 10. 2026:** Wikipedie — List of the most distant astronomical objects (MoM-z14, z=14,44, současný spektroskopický rekord; kandidáti s vyšším fotometrickým z zůstávají nepotvrzeni); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licence

MIT — viz soubor LICENSE

## Audit

Audit: 2026-10-10 — jediný `fetch` v souboru je v service workeru z blobu (GET cache, stejný původ; CSP `connect-src 'self'`); žádná datová volání na třetí strany neexistují. Satira je výslovně označena při prvním otevření („satirical and educational… The flat Earth is not“). Data v katalogu (včetně rekordu JWST MoM-z14, z=14,44) pocházejí z obsahu autora a nebyla v tomto auditu nezávisle ověřena. Opravy přístupnosti: viewport (zoom povolen), popisky posuvníků filtrů.

## Práva a uvedení původu
Aplikace a kód patří autorovi (licence MIT, viz `LICENSE`). Astronomická data pocházejí z veřejných publikací a katalogů; práva k materiálům třetích stran náleží jejich držitelům a licence MIT se na ně nevztahuje. Pokud jste držitelem práv nebo zmíněnou osobou a přejete si něco opravit nebo stáhnout, napište na alexio@trom.tf; odpovídáme do 7 dnů.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikace uvádí autora spolu s ARES (ares.org.ro) a Centrul StrING.

## English summary

Jednosouborová interaktivní 2D mapa pozorovatelného vesmíru v logaritmickém měřítku se 111 galaxiemi (plus pozadí CMB = 112 položek), data z JWST (katalog datován květnem 2026), prohlídka, kvíz s místní tabulkou nejlepších, Powers of Ten, rozdělená obrazovka, simulace Andromedy, režimy pro barvoslepé, export CSV/PNG a satirická „Edice Ploché Země“ s vestavěným průvodcem. 8 jazyků. Předvolby uloženy v localStorage; žádná datová volání na třetí strany. Licence MIT.

Round 3: 2026-10-11 — formulace „as of the catalogue date“, odstraněn zástupný DOI z průvodce, dvojjazyčné popisky posuvníků filtrů.
