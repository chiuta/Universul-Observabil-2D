# Observable Universe 2D · v5.12.4 · Flat Earth Edition™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 6.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** plne offline

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktívna 2D mapa pozorovateľného vesmíru v logaritmickej mierke so 112 položkami katalógu (111 galaxií + kozmické mikrovlnné pozadie CMB) — v satirickej edícii „Plochá Zem“.

**Živá aplikácia:** https://chiuta.github.io/Universul-Observabil-2D/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Jednosúborová aplikácia (`index.html`, canvas + JavaScript), ktorá zobrazuje pozorovateľný vesmír ako plochý disk v logaritmickej mierke so 111 galaxiami (plus pozadie CMB = 112 položiek), kozmickými horizontmi a údajmi z JWST (katalóg v aplikácii je z mája 2026; zobrazený rekord: MoM-z14, z=14,44, znovu overený 11. októbra 2026). Edícia „Flat Earth™“ je humorná/satirická a aplikácia obsahuje aj sekciu, ktorá vyvracia teóriu plochej Zeme, a sekciu o limitoch simulácie.

## Funkcie

- Navigácia: priblíženie (rolovanie, +/-), posun, obnovenie pohľadu, vrátenie navigácie (Z), bočné menu.
- Vizuálne vrstvy (popisky, mriežka, kruhy, vlákna, teplotná mapa, gravitačné skupiny, spektrálny režim atď.) s korekciami pre farbosleposť (deuteranopia, protanopia, tritanopia, achromatopsia).
- Pravítko (M): galaxie A a B sa vyberajú kliknutím na mapu alebo podľa názvu (polia so zoznamom, použiteľné z klávesnice), s tlačidlom „Kopírovať výsledok“.
- Vyhľadávanie galaxií, náhodná galaxia, obľúbené (s exportom do CSV), export 112 položiek do CSV (111 galaxií + CMB).
- Sprievodná prehliadka, kozmický kvíz s lokálnou tabuľkou najlepších, „Mocniny 10“, porovnávač mierok, rozdelená obrazovka, simulácia Andromedy, „Vedeli ste, že…“, merací nástroj, štatistiky.
- Adaptívny soundtrack (Web Audio) s vypínačom a hlasitosťou.
- Export do PNG a tlač; trvalý odkaz s úplným stavom (`#s=...`).
- Zabudovaný sprievodca: Úvod, Navigácia, Vizuálne vrstvy, Časová os rekordov vzdialenosti, Plochá Zem, Slovník pojmov, Najčastejšie otázky, Limity simulácie, História verzií, Autori a zdroje.
- Rozhranie v 8 jazykoch (RO, EN, FR, IT, ES, PT, DE, HU).
- **Jazyky:** sprievodca (10 súborov), 112 popisov galaxií, 25 faktov „Vedeli ste?“, komentáre k prehliadke, Mocniny desiatich, značky na časovej osi, režim pre učiteľa, správa k udalosti z 8. mája, riadky plagátu A3 a popisy v kvíze a v porovnávači sú dostupné v 8 jazykoch. Ponechané tak, ako sú: história verzií pre v5.8 a staršie (ponechaná v angličtine; poznámka v sprievodcovi to uvádza), názov aplikácie v hlavičke, vlastné mená a zdroje. Preklady sú automatické; odporúča sa revízia rodeným hovoriacim.
- Popisky, ktoré by sa prekrývali, sa automaticky vynechávajú (zobrazia sa pri väčšom priblížení).

## Používateľská príručka

1. Pri prvej návšteve sa zobrazí krátky návod; môžete ho preskočiť („Skip tutorial“).
2. Navigácia: rolovaním približujete, ťahaním posúvate, **R** obnoví pohľad, **Z** vráti predchádzajúcu pozíciu.
3. Otvorte menu ☰ alebo použite hornú lištu pre Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG.
4. Klávesy: **/** vyhľadávanie, **R** obnovenie, **L** popisky, **S** zvuk, **C** porovnávač mierok, **H** teplotná mapa, **P** export PNG, **T** prehliadka, **M** meranie, **Q** kvíz, **D** náhodná galaxia, **F** obľúbené, **G** gravitačné skupiny, **N** zmena jazyka, **O** Mocniny desiatich, **X** rozdelená obrazovka, **A** simulácia Andromedy, **Z** vrátenie navigácie, **`** bočné menu, **?** zoznam skratiek, **Esc** zatvorí panely.
5. Jazyk: kláves **N** (prepína medzi jazykmi) alebo menu jazykov na lište.
6. Farbosleposť: vyberte režim na paneli vrstiev (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Ukladanie: hviezdička ⭐ pre obľúbené, „⬇ Export favorites CSV“, „⬇ Export CSV (112 entries)“ alebo „📸 Export PNG“.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage` — `universul-observabil-2d.lang` (jazyk), `universul-observabil-2d.favs` (obľúbené), `universul-observabil-2d.prefs` (nastavenia: farbosleposť, vrstvy, zvuk, hlasitosť), plus skóre kvízu; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Aplikácia uvádza, že sa na server nič neodosiela (nemá backend).
- **Service worker:** v súbore existuje kód pre service worker z blobu, ale prehliadače odmietajú registráciu service workera z `blob:`; v praxi je neaktívny. Aplikácia funguje offline, pretože je to jeden lokálny súbor, nie vďaka vyrovnávacej pamäti.
- **Sieť:** Nenašiel som žiadne volania `fetch` na dáta služieb tretích strán. Odkazy na alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS a ESA Sky sa otvoria až po kliknutí. Meta značky (Open Graph, náhľadový obrázok) odkazujú na alexio.tf, bez vplyvu za behu.

## Poznámka: satirická edícia

**Prepínač edícií (v6.0):** tlačidlo 🔬 na hornej lište prepína medzi satirickou edíciou „Flat Earth™“ a **vedeckou edíciou**, ktorá odstraňuje Sky Dome, Ice Wall, NASA Secret HQ, Space Turtle, Index plochosti, tickér, vtipy a parodický vodoznak na exportoch. Okno prepínača vysvetľuje každú opravu (7 položiek; úplný text v rumunčine a angličtine, názvy a jednoriadkové opravy vo všetkých 8 jazykoch). Voľba sa zapamätá; `?ed=sci` / `?ed=sat` v adrese ju vynúti. Astronomické údaje sú v oboch edíciách rovnaké.

Edícia „Flat Earth™“ je satirická. Prvky Nebeská kupola, Ľadová stena, „Sprisahanie NASA“ a Vesmírna korytnačka sú fiktívne; galaxie a vzdialenosti sú tie z katalógu. Okrem upozornenia pri otvorení stránka teraz trvalo zobrazuje na hornej lište (aj na mobile) štítok „SATIRĂ · SATIRE“.

**Trvalý banner (6.1.0).** Pevný pásik „PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE“ je teraz v satirickej edícii vždy viditeľný (nedá sa zatvoriť); Zem je okrúhla, plochá je len mapa. Vo vedeckej edícii, kde nie je žiadny satirický prvok, je skrytý.

## Údaje a zdroje
Tvrdenia o „rekorde“ (MoM-z14, z = 14,44) platia **k dátumu katalógu (máj 2026), znovu overené 11. októbra 2026** a môžu byť prekonané. Zdroj: Naidu et al., arXiv:2505.11263 (preprint máj 2025; publikované v Open Journal of Astrophysics, január 2026). Záznam EGS-z11-R0 (marec 2026, arXiv:2603.15841; uvádza ho aj phys.org, marec 2026) nebol podrobne nezávisle overený. Vzdialenosti sú približné hodnoty z katalógu aplikácie (ΛCDM, Planck 2018) na vzdelávacie účely. Citačný odkaz už neobsahuje DOI (aplikácia ho zatiaľ nemá). Bibliografia ku každej galaxii: dopĺňa sa.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu. Aplikácia zostáva funkčná bez internetu (service worker z blobu je neaktívny).

## Veľkosti katalógov naprieč sériou (2.0.1)

- **Počty.** Hub: 112 položiek (kópia katalógu 1D, identická). 1D: 112. 2D: 112 (111 galaxií + horizont CMB; niektoré texty uvádzajú 111). 3D: 118 („viac ako 115“ v popisoch). Čísla sa líšia, pretože katalógy sú oddelené, nie kvôli chybe v počítaní.
- **Nezjednotené.** 3D má vlastný katalóg v inej štruktúre (RA v hodinách, iné názvy a pravopis), takže jeho názvy sa s 1D/2D zhodujú len čiastočne. Zlúčenie do jedného spoločného súboru sa neurobilo: každá aplikácia je jeden offline súbor bez spoločného build kroku a zlúčenie by zmenilo údaje v troch aplikáciách bez možnosti ich tu overiť. Označené pre autora.
- **Konflikt 1D ↔ 2D (vyriešený 28. 10. 2026; zdroje a vzorce v `docs/DISCREPANTE.md` v hube).** Osem vzdialeností (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) teraz v oboch aplikáciách sleduje jednu konvenciu: d = lb = lookback(z), v Mly, plochý ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), pričom z potvrdili aspoň 2 zdroje; 2D prevzalo hodnoty z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Červený posun Andromedy (M31) je v oboch −0,001 (M31 je posunutá k modrej, −301 km/s). Označenie „Perseus (BCG IC 310)“ sa zmenilo na „IC 310 (Perseus)“: IC 310 nie je najjasnejšia galaxia kopy (tou je NGC 1275, samostatná položka).

## Rekordy JWST znovu overené (27. 10. 2026)

- **MoM-z14:** z = 14,44, stále najvzdialenejšia spektroskopicky potvrdená galaxia (Naidu et al., arXiv:2505.11263; publikované v Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), v súlade s tým. Katalóg ponecháva hodnotu NIRSpec; hodnota ALMA je uvedená v popise.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): štvrtá v poradí vzdialenosti, nie rekord. Do katalógu nepridaná (jej súradnice neboli overené), spomenutá len v poznámke k MoM-z14.

## Poznámky k JWST v 8 jazykoch a nezrovnalosti (6.2.0)

- Poznámky k JWST znovu skontrolované 27. okt. 2026 (ALMA [OIII] 88 µm pre JADES-GS-z14-0, z = 14,1793; PAN-z14-1 v poznámke k MoM-z14) teraz existujú aj vo fr/it/es/pt/de/hu ako **strojové preklady označené v texte**; kľúče prekladov sa nemenili (`tests/jwst-notes.test.mjs`).
- Nezrovnalosti oproti 1D (8 vzdialeností, znamienko z Andromedy) sú vo vygenerovanej tabuľke: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Žiadna hodnota nebola vybraná** (NED/SIMBAD boli v relácii nedostupné); hodnoty 2D sa nezhodujú s lookback vypočítaným z vlastného z katalógu (hodnoty 1D sa zhodujú) — aritmetické pozorovanie, **nie zdroj**.
- Zlúčenie katalógov do jedného spoločného súboru: nevykonané.

## História / Zoznam zmien

### 6.2.2 — 2026-10-28
- Vzdialenosti v katalógu zosúladené so z a zdrojmi (revízia 4): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)“ zamieňalo dve kopy: teraz je to „Abell 2744 (Pandora)“ (RA 3,59°, Dec −30,4°, z 0,308, 3 620 Mly; kľúče prekladov premenované). Stephanov kvintet, NGC 4874 a Arp 220 sú skontrolované a nezmenené; NGC 1275 zostáva nevyriešená (jeden zdroj). Podrobnosti a adresy URL: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Katalóg zosúladený so z a zdrojmi: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mly; z Andromedy je teraz −0,001 (posun k modrej); označenie „IC 310 (Perseus)“; testy `tests/catalog.test.mjs` a `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- Poznámky k JWST strojovo preložené do 6 jazykov; `docs/DISCREPANTE.md`.


### 6.0.0 — 2026-10-26
- Prepínač satira ⇄ vedecká edícia s vysvetlením každej opravy; exporty (PNG, plagát A3) nesú značku aktívnej edície.

### 5.12.10 — 2026-10-23
- Robustnosť: poškodené nastavenia, obľúbené a tabuľka najlepších kvízu v `localStorage` sa ignorujú namiesto toho, aby narušili aplikáciu; odkazy #g=… s extrémnymi hodnotami alebo neplatným `%` už nenarušia vykresľovanie (zoom/posun obmedzené); verzia zobrazená v titulku a v sprievodcovi je opäť skutočná.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: kľúče prehliadača teraz nesú prefix aplikácie (`universul-observabil-2d.lang`, `.favs`, `.prefs`); staré (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) sa pri štarte automaticky migrujú, aj po importe starej zálohy .fff.json. Záložné riešenie „kopírovať odkaz“ už nepoužíva natívny prompt prehliadača, ale prístupný dialóg v jazyku rozhrania.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 5.12.5 — 2026-10-22
- Skutočne offline: pokazený inline service worker (URL blob:, ktorý nikdy nemôže uložiť stránku do vyrovnávacej pamäte) bol nahradený skutočným sw.js (cache-first s revalidáciou na pozadí) plus web manifestom a ikonami; aplikácia sa teraz po prvej návšteve otvorí bez siete a dá sa nainštalovať. Generátor QR je tiež vopred uložený do vyrovnávacej pamäte.
- Prístupnosť: stránka má teraz presne jeden H1 (titulný pruh); pole vyhľadávania porovnania, posuvník rýchlosti časovej osi a dva posuvníky rozdeleného zobrazenia majú názvy oznamované čítačkami obrazovky (8 jazykov); posuvníky majú dotykové plochy 24 px.
- Exportované snímky PNG teraz nesú značku „PARODY · Flat Earth Edition™ — the Earth is not flat“ (v jazyku rozhrania), takže snímku nemožno citovať mimo kontextu.
- Mobil: všetok text rozhrania má aspoň 12 px.

- 5.12.4 — 2026-10-22: zostávajúce rumunské názvy galaxií (Milky Way, Triangulum, Cigar, Pinwheel, Whirlpool, Needle, Black Eye, Sunflower, Antennae, Fireworks, Bullet, Phoenix, Lens, Canis Major Dwarf, CMB Horizon a ďalšie) a popisky gravitačných skupín na mape sú teraz preložené do všetkých 8 jazykov; interné kľúče sú nezmenené.
- 5.12.3 — 2026-10-22: dva popisky Magellanových mrakov (LMC/SMC) sú teraz preložené do všetkých 8 jazykov (akronymy zachované); názov na hornej lište (OBSERVABLE UNIVERSE · 2D) a názov exportu PNG sledujú jazyk rozhrania; satirický štítok už v fr/it/es/pt/de/hu neopakuje slovo.
- 5.12.2 — 2026-10-22: rozhranie je teraz úplné aj v rumunčine a angličtine (bočný panel, skratky, tickér, popisy nástrojov a aria-label už nemiešajú tieto dva jazyky); titulok stránky a meta popisy sledujú jazyk rozhrania.

### 5.12.1 — 2026-10-19
- Sprievodca, popisy galaxií, fakty „Vedeli ste?“, prehliadka, Mocniny desiatich, značky na časovej osi, režim pre učiteľa a plagát A3 sú preložené do fr, it, es, pt, de, hu; nepravdivé tvrdenie, že tieto „zostávajú v ro/en“, bolo opravené.

### 5.11.0 — 2026-10-19
- Tlačidlo „📏 1D AXIS ↗“ na paneli galaxie (rovnaká galaxia, aktuálny jazyk); trvalý odkaz `#g=` akceptuje stráž `gn`.

### 5.10.0 — 2026-10-14
- Zálohovanie a označovanie údajov (fff-kit).

### 12. október 2026 — verzia 5.9.4
- 5.9.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026 (tretí prechod) — verzia 5.9.3
- Pravítko: čiastočná zhoda názvov (po Enter/opustení poľa) s jasnou správou, keď nie je zhoda alebo je viac zhôd.
- Widget podpory sa skryje, kým je zobrazené úvodné upozornenie (pri 360 px zakrýval tlačidlo RO/EN). CSP: hash prepočítaný.

### 11. október 2026 (druhý prechod) — verzia 5.9.2
- Pravítko: výber galaxií A/B podľa názvu (bez klikania na mapu) a „Kopírovať výsledok“; texty teraz uvádzajú „111 galaxií“ (+ CMB = 112 položiek) namiesto „112 galaxií“; história RO/EN v sprievodcovi; CSP: hash prepočítaný.

### 11. október 2026
- Verzia 5.9.1 (titulok, meta, JSON-LD, `VERSION`, cache SW, zabudovaný sprievodca — história RO/EN).
- Opravený komentár, ktorý doslova obsahoval uzatvorenie značky script: ~3 KB kódu (stav tlačidla mobilnej lišty, focus trap pre drawer) sa zobrazovalo ako text na stránke a nespúšťalo sa; ten istý defekt spôsoboval vodorovné rolovanie pri 360 px.
- Pravítko a dotyk na mobile nájdu galaxiu v stlačenom bode; popisky bez prekrývania; pilulka Buy Me a Coffee už nezakrýva mobilnú lištu.
- Prístupnosť: `<main>`, dialóg pre upozornenie, navigácia pre drawer, tickér ako región; axe-core 0 porušení pri 1280 a 360 px.
- Bezpečnosť: 87 inline atribútov `on*` bolo nahradených delegovanými handlermi (`data-onclick` atď., interpretované bez `eval`); CSP používa hash SHA-256 pre skript, bez `'unsafe-inline'` v `script-src`.
- Pätička uvádzala „111 galaxií“ oproti „112“ inde: teraz „112 položiek (111 galaxií + CMB)“.

**Zdroje overené 11. 10. 2026:** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, aktuálny spektroskopický rekord; kandidáti s vyšším fotometrickým z zostávajú nepotvrdení); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licencia

MIT — pozri súbor LICENSE

## Audit

Audit: 2026-10-10 — jediný `fetch` v súbore je v service workeri z blobu (GET cache, rovnaký pôvod; CSP `connect-src 'self'`); neexistujú žiadne volania dát na tretie strany. Satira je výslovne označená pri prvom otvorení („satirical and educational… The flat Earth is not“). Údaje v katalógu (vrátane rekordu JWST MoM-z14, z=14,44) pochádzajú z obsahu autora a v tomto audite neboli nezávisle overené. Opravy prístupnosti: viewport (zoom povolený), popisky pre posuvníky filtra.

## Práva a pripísanie autorstva
Aplikácia a kód patria autorovi (licencia MIT, pozri `LICENSE`). Astronomické údaje pochádzajú z verejných publikácií a katalógov; práva k materiálom tretích strán patria ich držiteľom a licencia MIT sa na ne nevzťahuje. Ak ste držiteľom práv alebo spomenutou osobou a chcete niečo opraviť alebo stiahnuť, napíšte na alexio@trom.tf; odpovieme do 7 dní.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikácia uvádza autora spolu s ARES (ares.org.ro) a Centrul StrING.

## Zhrnutie v angličtine

Jednosúborová interaktívna 2D mapa pozorovateľného vesmíru v logaritmickej mierke so 111 galaxiami (plus pozadie CMB = 112 položiek), údajmi z JWST (katalóg z mája 2026), prehliadkou, kvízom s lokálnou tabuľkou najlepších, Mocninami desiatich, rozdelenou obrazovkou, simuláciou Andromedy, režimami pre farboslepých, exportom CSV/PNG a satirickou „Flat Earth Edition“ so zabudovaným sprievodcom. 8 jazykov. Nastavenia uložené v localStorage; žiadne dátové požiadavky na tretie strany. Licencia MIT.

Kolo 3: 2026-10-11 — formulácia „k dátumu katalógu“, zástupné DOI odstránené zo sprievodcu, dvojjazyčné popisky pre posuvníky filtra.
