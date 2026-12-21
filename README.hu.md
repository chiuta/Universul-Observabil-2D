# Observable Universe 2D · v5.12.4 · Flat Earth Edition™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar** · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzió:** 6.3.4 · **Utolsó frissítés:** 2026-11-30

**Állapot:** stabil · **Offline:** teljes

A felület nyelvei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

A megfigyelhető univerzum interaktív 2D-s térképe logaritmikus skálán, 112 katalógusbejegyzéssel (111 galaxis + a CMB kozmikus háttér) — szatirikus „Lapos Föld” kiadásban.

**Online alkalmazás:** https://chiuta.github.io/Universul-Observabil-2D/

![Képernyőkép](screenshot.hu.png)

## Mi ez

Egyfájlos alkalmazás (`index.html`, canvas + JavaScript), amely a megfigyelhető univerzumot lapos korongként, logaritmikus skálán jeleníti meg, 111 galaxissal (plusz a CMB-háttér = 112 bejegyzés), kozmikus horizontokkal és JWST-adatokkal (az alkalmazás katalógusa 2026 májusi keltezésű; a megjelenített rekord: MoM-z14, z=14,44, 2026. október 11-én újraellenőrizve). A „Lapos Föld™” kiadás humoros/szatirikus, és az alkalmazás tartalmaz egy szakaszt, amely cáfolja a lapos Föld elméletét, valamint egyet a szimuláció korlátairól.

## Funkciók

- Navigáció: nagyítás (görgetés, +/-), mozgatás, nézet visszaállítása, navigáció visszavonása (Z), oldalmenü.
- Vizuális rétegek (feliratok, rács, gyűrűk, filamentumok, hőtérkép, gravitációs csoportok, spektrum mód stb.), színtévesztés-korrekciókkal (deuteranópia, protanópia, tritanópia, akromatopszia).
- Vonalzó (M): az A és B galaxist a térképre kattintva vagy név szerint lehet kiválasztani (listás mezők, billentyűzettel is használhatók), „Eredmény másolása” gombbal.
- Galaxiskeresés, véletlen galaxis, kedvencek (CSV-exporttal), a 112 bejegyzés CSV-exportja (111 galaxis + CMB).
- Vezetett túra, Kozmikus kvíz helyi ranglistával, „A 10 hatványai”, skálaösszehasonlító, osztott képernyő, Androméda-szimuláció, „Tudtad, hogy…”, mérőeszköz, statisztikák.
- Adaptív hangsáv (Web Audio) be-/kikapcsolással és hangerővel.
- PNG-export és nyomtatás; permalink a teljes állapottal (`#s=...`).
- Beépített útmutató: Intro, Navigáció, Vizuális rétegek, A távolsági rekordok idővonala, Lapos Föld, Szószedet, Gyakori kérdések, A szimuláció korlátai, Verziótörténet, Köszönetnyilvánítás és források.
- 8 nyelvű felület (RO, EN, FR, IT, ES, PT, DE, HU).
- **Nyelvek:** az útmutató (10 oldal), a 112 galaxisleírás, a 25 „Tudtad?” tény, a túra elbeszélései, a Tíz hatványai, az idővonal jelölései, a tanári mód, a május 8-i esemény üzenete, az A3-as poszter sorai, valamint a kvíz és az összehasonlító leírásai mind a 8 nyelven elérhetők. Változatlanul maradnak: a v5.8 és régebbi verziók előzményei (angolul; az útmutatóban erről megjegyzés szól), az alkalmazás neve a fejlécben, a tulajdonnevek és a források. A fordítások automatikusak; anyanyelvi lektorálás ajánlott.
- Az egymást fedő feliratok automatikusan kimaradnak (nagyobb nagyításnál megjelennek).

## Használati útmutató

1. Az első látogatáskor rövid bemutató jelenik meg; kihagyhatod („Skip tutorial”).
2. Navigálás: görgetés a nagyításhoz, húzás a mozgatáshoz, az **R** visszaállít, a **Z** visszatér az előző pozícióra.
3. Nyisd meg a ☰ menüt, vagy használd a felső sávot a Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG funkciókhoz.
4. Billentyűk: **/** keresés, **R** visszaállítás, **L** feliratok, **S** hang, **C** skálaösszehasonlító, **H** hőtérkép, **P** PNG-export, **T** túra, **M** mérés, **Q** kvíz, **D** véletlen galaxis, **F** kedvencek, **G** gravitációs csoportok, **N** nyelvváltás, **O** Powers of Ten, **X** osztott képernyő, **A** Androméda-szimuláció, **Z** navigáció visszavonása, **`** oldalmenü, **?** a gyorsbillentyűk listája, **Esc** bezárja a paneleket.
5. Nyelv: az **N** billentyű (végigléptet a nyelveken) vagy a sávban lévő nyelvi menü.
6. Színtévesztés: válaszd ki a módot a rétegek panelen (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Mentés: csillag ⭐ a kedvencekhez, „⬇ Export favorites CSV”, „⬇ Export CSV (112 entries)” vagy „📸 Export PNG”.

## Adatvédelem és hálózat

- **Helyi tárolás:** `localStorage` — `universul-observabil-2d.lang` (nyelv), `universul-observabil-2d.favs` (kedvencek), `universul-observabil-2d.prefs` (beállítások: színtévesztés, rétegek, hang, hangerő), valamint a kvíz pontszámai; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Az alkalmazás kijelenti, hogy semmi sem kerül elküldésre szervernek (nincs háttérrendszere).
- **Service worker:** a fájlban megtalálható egy blobból származó service worker kódja, de a böngészők elutasítják a service worker regisztrálását `blob:` forrásból; a gyakorlatban inaktív. Az alkalmazás offline működik, mert egyetlen helyi fájl, nem a gyorsítótárnak köszönhetően.
- **Hálózat:** nem találtam adatlekérő `fetch` hívást harmadik fél szolgáltatásaihoz. Az alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS és ESA Sky hivatkozások csak kattintásra nyílnak meg. A meta címkék (Open Graph, előnézeti kép) az alexio.tf-re mutatnak, futásidőben hatástalanok.

## Megjegyzés: szatirikus kiadás

A „Lapos Föld™” kiadás szatirikus. Az Égbolt-kupola, a Jégfal, a „NASA-összeesküvés” és az Űrteknős elemek kitaláltak; a galaxisok és a távolságok a katalógusból valók. A megnyitáskori figyelmeztetésen túl az oldal mostantól állandóan megjeleníti a felső sávban (mobilon is) a „SATIRĂ · SATIRE” feliratot.

**Állandó sáv (6.1.0).** A „PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE” rögzített sáv a szatirikus kiadásban mostantól mindig látható (nem zárható be); a Föld gömb alakú, csak a térkép lapos. A tudományos kiadásban, ahol nincs szatirikus elem, rejtve van.

## Adatok és források
A „rekord” állítások (MoM-z14, z = 14,44) **a katalógus dátuma (2026. május) szerint érvényesek, 2026. október 11-én újraellenőrizve**, és túlszárnyalhatók. Forrás: Naidu és mtsai, arXiv:2505.11263 (preprint 2025. május; megjelent az Open Journal of Astrophysicsben, 2026. január). Az EGS-z11-R0 bejegyzést (2026. március, arXiv:2603.15841; a phys.org is beszámolt róla, 2026. március) részleteiben nem ellenőriztük függetlenül. A távolságok az alkalmazás katalógusának hozzávetőleges értékei (ΛCDM, Planck 2018), oktatási céllal. A hivatkozási adat már nem tartalmaz DOI-t (az alkalmazásnak még nincs). Galaxisonkénti bibliográfia: kidolgozás alatt.

## Helyi futtatás / offline

Töltsd le az `index.html` fájlt, és nyisd meg böngészőben; internet nélkül is működik. Az alkalmazás internet nélkül is működőképes marad (a blobból származó service worker inaktív).

## A katalógusok mérete a sorozatban (2.0.1)

- **Számok.** Hub: 112 bejegyzés (az 1D katalógus azonos másolata). 1D: 112. 2D: 112 (111 galaxis + a CMB-horizont; egyes szövegek 111-et írnak). 3D: 118 (a leírásokban „több mint 115”). A számok azért térnek el, mert a katalógusok különállóak, nem számolási hiba miatt.
- **Nincs egységesítve.** A 3D saját, eltérő felépítésű katalógust használ (RA órában, más nevek és írásmódok), ezért a nevei csak részben egyeznek az 1D/2D-vel. Egyetlen közös fájlba nem vontuk össze: minden alkalmazás egyetlen offline fájl közös build-lépés nélkül, az összevonás három alkalmazás adatait módosítaná, itt nem validálható módon. Jelezve a szerzőnek.
- **1D ↔ 2D ütközés (feloldva 2026-10-28-án; források és képletek a hub `docs/DISCREPANTE.md` fájljában).** A 8 távolság (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) mostantól egyetlen megállapodást követ mindkét alkalmazásban: d = lb = lookback(z), millió fényévben, lapos ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), legalább 2 forrás által megerősített z-vel; a 2D átvette az 1D értékeit (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Az Androméda (M31) vöröseltolódása mindkettőben −0,001 (az M31 kékeltolódású, −301 km/s). A „Perseus (BCG IC 310)” címke „IC 310 (Perseus)” lett: az IC 310 nem a halmaz legfényesebb galaxisa (az az NGC 1275, külön bejegyzés).

## JWST-rekordok újraellenőrizve (2026.10.27.)

- **MoM-z14:** z = 14,44, továbbra is a legtávolabbi spektroszkópiailag megerősített galaxis (Naidu et al., arXiv:2505.11263; megjelent az Open Journal of Astrophysicsben, 2026 jan.).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), összeegyeztethető. A katalógus a NIRSpec-értéket tartja meg; az ALMA-érték a leírásban szerepel.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, 2026 jan.): távolságban a negyedik, nem rekord. A katalógusba nem került be (koordinátái nem ellenőrzöttek), csak a MoM-z14 megjegyzésben szerepel.

## JWST notes in 8 languages and discrepancies (6.2.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

- The JWST notes re-checked on 27 Oct 2026 (ALMA [OIII] 88 µm for JADES-GS-z14-0, z = 14.1793; PAN-z14-1 in the MoM-z14 note) now also exist in fr/it/es/pt/de/hu as **machine translations marked in the text**; translation keys were not modified (`tests/jwst-notes.test.mjs`).
- The discrepancies against 1D (8 distances, the sign of Andromeda's z) are in a generated table: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **No value was chosen** (NED/SIMBAD unreachable in the session); the 2D values do not match the lookback computed from the catalogue's own z (the 1D ones do) — an arithmetic observation, **not a source**.
- Merging the catalogues into one shared file: not done.

## Előzmények / Changelog

### 6.2.2 — 2026-10-28
- A katalógus távolságai igazítva z-hez és forrásokhoz (4. áttekintés): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). Az „RXCJ0232 (Pandora)” két halmazt kevert össze: mostantól „Abell 2744 (Pandora)” (rektaszcenzió 3,59°, deklináció −30,4°, z 0,308, 3 620 Mly; a fordítási kulcsok átnevezve). A Stephan-kvintett, az NGC 4874 és az Arp 220 ellenőrizve, változatlan; az NGC 1275 megoldatlan marad (egyetlen forrás). Részletek és URL-ek: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- A katalógus a z-hez és a forrásokhoz igazítva: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 millió fényév; az Androméda z-je most −0,001 (kékeltolódás); „IC 310 (Perseus)” címke; tesztek: `tests/catalog.test.mjs` és `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- JWST notes machine-translated into 6 languages; `docs/DISCREPANTE.md`.


### 5.12.10 — 2026-10-23
- Robusztusság: a sérült `localStorage` beállítások, kedvencek és kvíz-ranglista figyelmen kívül marad ahelyett, hogy megakasztaná az alkalmazást; a szélsőséges értékű vagy érvénytelen `%`-os #g=… hivatkozások már nem törik meg a megjelenítést (zoom/pan korlátozva); a címben és az Útmutatóban látható verzió újra a valós.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: a böngészőkulcsok mostantól az alkalmazás előtagját viselik (`universul-observabil-2d.lang`, `.favs`, `.prefs`); a régieket (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) az alkalmazás induláskor automatikusan átköltözteti, régi .fff.json mentés importálása után is. A „hivatkozás másolása” tartalék már nem a böngésző natív ablakát, hanem egy akadálymentes, a felület nyelvén megjelenő párbeszédablakot használ.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: érintési célpontok és minimális szövegméret; érintési célpontok/szöveg javítva

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterációval, clickjacking elleni védelem.

### 5.12.5 — 2026-10-22
- Valóban offline: a hibás beágyazott service workert (blob: URL, amely soha nem tudja gyorsítótárazni az oldalt) valódi sw.js váltotta fel (előbb gyorsítótár, háttér-újraellenőrzéssel), webes manifesttel és ikonokkal; az alkalmazás az első látogatás után hálózat nélkül is megnyílik, és telepíthető. A QR-generátor is előre gyorsítótárba kerül.
- Akadálymentesség: az oldalon mostantól pontosan egy H1 van (a címsor); az összehasonlító keresőmező, az idővonal sebességének csúszkája és az osztott nézet két csúszkája a képernyőolvasók által felolvasott névvel rendelkezik (8 nyelv); a csúszkák érintési felülete 24 px.
- A exportált PNG-felvételek mostantól a „PARÓDIA · Lapos Föld kiadás™ — a Föld nem lapos” jelölést viselik (a felület nyelvén), hogy a felvétel ne legyen kontextusból kiragadva idézhető.
- Mobil: a felület összes szövege legalább 12 px.

- 5.12.4 — 2026-10-22: a megmaradt román galaxisnevek (Tejút, Háromszög-galaxis, Szivar, Szélkerék, Örvény, Tű, Fekete szem, Napraforgó, Csápok, Tűzijáték, Golyó, Főnix, Lencse, Nagy Kutya törpegalaxis, CMB-horizont stb.) és a gravitációs csoportok térképi feliratai mind a 8 nyelven le vannak fordítva; a belső kulcsok változatlanok.
- 5.12.3 — 2026-10-22: a két Magellán-felhő (LMC/SMC) címkéi mind a 8 nyelven le vannak fordítva (a rövidítések maradnak); a felső sáv címe (MEGFIGYELHETŐ UNIVERZUM · 2D) és a PNG-export címe követi a felület nyelvét; a szatíra-címke már nem ismétli a szót fr/it/es/pt/de/hu nyelven.
- 5.12.2 — 2026-10-22: a felület mostantól román és angol nyelven is teljes (az oldalsáv, a billentyűparancsok, a futószöveg, a buboréksúgók és az aria-label címkék már nem keverik a két nyelvet); az oldal címe és a meta-leírások követik a felület nyelvét.

### 5.12.1 — 2026-10-19
- Az útmutató, a galaxisleírások, a „Tudtad?” tények, a túra, a Tíz hatványai, az idővonal jelölései, a tanári mód és az A3-as poszter le van fordítva fr, it, es, pt, de, hu nyelvre; kijavítottuk azt a téves állítást, hogy ezek „ro/en nyelven maradnak”.

### 5.11.0 — 2026-10-19
- „📏 1D TENGELY ↗” gomb a galaxis paneljén (ugyanaz a galaxis, az aktuális nyelven); a `#g=` permalink elfogadja a `gn` őrt.

### 5.10.0 — 2026-10-14
- Adatmentés és adatcímkézés (fff-kit).

### 2026. október 12. — 5.9.4-es verzió
- 5.9.4 — 2026-10-12: a verzió és az utolsó frissítés dátuma megjelenik az alkalmazásban

### 2026. október 11. (harmadik menet) — 5.9.3-as verzió
- Vonalzó: részleges névegyeztetés (Enternél/a mezőből kilépéskor) érthető üzenettel, ha nincs találat vagy több van.
- A támogatói widget elrejtőzik, amíg a kezdeti figyelmeztetés látható (360 px-en eltakarta az RO/EN gombot). CSP: hash újraszámolva.

### 2026. október 11. (második menet) — 5.9.2-es verzió
- Vonalzó: az A/B galaxis kiválasztása név szerint (térképre kattintás nélkül) és „Eredmény másolása”; a szövegek mostantól „111 galaxist” (+ CMB = 112 bejegyzés) említenek a „112 galaxis” helyett; RO/EN előzmények az útmutatóban; CSP: hash újraszámolva.

### 2026. október 11.
- 5.9.1-es verzió (cím, meta, JSON-LD, `VERSION`, SW-gyorsítótár, beépített útmutató — RO/EN előzmények).
- Javítva egy megjegyzés, amely szó szerint tartalmazta a script címke lezárását: ~3 KB kód (a mobilsáv gombjainak állapota, fókuszcsapda a fiókhoz) szövegként jelent meg az oldalon, és nem futott le; ugyanez a hiba vízszintes görgetést okozott 360 px-en.
- A vonalzó és az érintés mobilon a megnyomott pontban lévő galaxist találja meg; átfedés nélküli feliratok; a Buy Me a Coffee kapszula már nem takarja el a mobilsávot.
- Hozzáférhetőség: `<main>`, párbeszédablak a figyelmeztetéshez, navigáció a fiókhoz, a futószalag régióként; axe-core 0 szabálysértés 1280 és 360 px-en.
- Biztonság: a 87 beágyazott `on*` attribútumot delegált kezelők váltották fel (`data-onclick` stb., `eval` nélkül értelmezve); a CSP a szkripthez SHA-256 hash-t használ, a `script-src`-ben `'unsafe-inline'` nélkül.
- A lábléc „111 galaxist” mutatott, máshol „112” szerepelt: mostantól „112 bejegyzés (111 galaxis + CMB)”.

**2026. 10. 11-én ellenőrzött források:** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, a jelenlegi spektroszkópiai rekord; a magasabb fotometriai z-jű jelöltek megerősítetlenek); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licenc

Apache-2.0 — lásd a LICENSE fájlt

## Audit

Audit: 2026-10-10 — a fájl egyetlen `fetch` hívása a blobból származó service workerben van (GET gyorsítótár, azonos eredet; CSP `connect-src 'self'`); harmadik felek felé nincs adatlekérés. A szatírát az első megnyitáskor kifejezetten jelzi („satirical and educational… The flat Earth is not”). A katalógus adatai (a JWST MoM-z14, z=14,44 rekordot is beleértve) a szerző tartalmából származnak, és ebben az auditban nem ellenőriztük őket függetlenül. Hozzáférhetőségi javítások: viewport (nagyítás engedélyezve), címkék a szűrőcsúszkákhoz.

## Jogok és forrásmegjelölés
Az alkalmazás és a kód a szerzőé (Apache-2.0 licenc, lásd `LICENSE`). A csillagászati adatok nyilvános publikációkból és katalógusokból származnak; a harmadik felek anyagaira vonatkozó jogok a jogtulajdonosokat illetik, és az Apache-2.0 licenc nem terjed ki rájuk. Ha jogtulajdonos vagy említett személy vagy, és helyesbítést vagy eltávolítást kérsz, írj az alexio@trom.tf címre; 7 napon belül válaszolunk.

## Szerző

Alexio — Alexandru-Ionuț Chiuță, kapcsolat: alexio@trom.tf. Az alkalmazás a szerzőt az ARES-szel (ares.org.ro) és a Centrul StrING-gel együtt tünteti fel.

## Összefoglaló
A megfigyelhető univerzum egyfájlos interaktív 2D-s térképe logaritmikus skálán, 111 galaxissal (plusz a CMB-háttér = 112 bejegyzés), JWST-adatokkal (a katalógus 2026 májusi keltezésű), túrával, helyi ranglistás kvízzel, a 10 hatványaival, osztott képernyővel, Androméda-szimulációval, színtévesztő módokkal, CSV-/PNG-exporttal és egy szatirikus „Flat Earth Edition” kiadással beépített útmutatóval. 8 nyelv. A beállítások a localStorage-ban tárolódnak; harmadik felek felé nincs adatlekérés. Apache-2.0 licenc.

3. kör: 2026-10-11 — „a katalógus dátuma szerint” megfogalmazások, a fiktív DOI eltávolítva az útmutatóból, kétnyelvű címkék a szűrőcsúszkákhoz.
