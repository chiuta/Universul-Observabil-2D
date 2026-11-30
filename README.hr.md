# Observable Universe 2D · v5.12.4 · Flat Earth Edition™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 6.3.3 · **Posljednje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno izvan mreže

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivna 2D karta vidljivog svemira u logaritamskoj ljestvici sa 112 unosa u katalogu (111 galaksija + kozmička pozadina CMB) — u satiričnom izdanju „Ravna Zemlja“.

**Aplikacija uživo:** https://chiuta.github.io/Universul-Observabil-2D/

![Snimka zaslona](screenshot.en.png)

## Što je to

Aplikacija u jednoj datoteci (`index.html`, canvas + JavaScript) koja prikazuje vidljivi svemir kao ravni disk u logaritamskoj ljestvici sa 111 galaksija (plus pozadina CMB = 112 unosa), kozmičkim horizontima i podacima s JWST-a (katalog u aplikaciji datira iz svibnja 2026.; prikazani rekord: MoM-z14, z=14,44, ponovno provjeren 11. listopada 2026.). Izdanje „Flat Earth™“ je humoristično/satirično, a aplikacija uključuje i odjeljak koji opovrgava teoriju ravne Zemlje te odjeljak o granicama simulacije.

## Značajke

- Navigacija: zumiranje (kotačić, +/-), pomicanje, resetiranje prikaza, poništavanje navigacije (Z), bočni izbornik.
- Vizualni slojevi (oznake, mreža, prstenovi, filamenti, toplinska karta, gravitacijske skupine, spektralni način itd.) s korekcijama za sljepoću za boje (deuteranopija, protanopija, tritanopija, ahromatopsija).
- Ravnalo (M): galaksije A i B biraju se klikom na kartu ili po imenu (polja s popisom, upotrebljiva s tipkovnice), s gumbom „Kopiraj rezultat“.
- Pretraživanje galaksija, nasumična galaksija, favoriti (s izvozom u CSV), izvoz svih 112 unosa u CSV (111 galaksija + CMB).
- Vođeni obilazak, kozmički kviz s lokalnom ljestvicom poretka, „Potencije broja 10“, usporedba ljestvica, podijeljeni zaslon, simulacija Andromede, „Jeste li znali…“, alat za mjerenje, statistika.
- Prilagodljiva glazbena podloga (Web Audio) s prekidačem i glasnoćom.
- Izvoz u PNG i ispis; trajna poveznica s cjelovitim stanjem (`#s=...`).
- Ugrađeni vodič: Uvod, Navigacija, Vizualni slojevi, Vremenska crta rekorda udaljenosti, Ravna Zemlja, Pojmovnik, Često postavljana pitanja, Granice simulacije, Povijest verzija, Zasluge i izvori.
- Sučelje na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU).
- **Jezici:** vodič (10 datoteka), 112 opisa galaksija, 25 činjenica „Jeste li znali?“, pripovijedanje obilaska, Potencije broja deset, oznake vremenske crte, način za nastavnike, poruka za događaj od 8. svibnja, retci plakata A3 te opisi u kvizu i usporedniku dostupni su na 8 jezika. Ostavljeno kakvo jest: povijest verzija za v5.8 i starije (zadržana na engleskom; napomena u vodiču to navodi), naziv aplikacije u zaglavlju, vlastita imena i izvori. Prijevodi su automatski; preporučuje se pregled izvornog govornika.
- Oznake koje bi se preklapale automatski se izostavljaju (prikazuju se pri većem zumiranju).

## Korisnički vodič

1. Pri prvom posjetu pojavljuje se kratki vodič; možete ga preskočiti („Skip tutorial“).
2. Navigacija: kotačićem zumirate, povlačenjem pomičete, **R** resetira, **Z** vraća na prethodni položaj.
3. Otvorite izbornik ☰ ili upotrijebite gornju traku za Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG.
4. Tipke: **/** pretraživanje, **R** resetiranje, **L** oznake, **S** zvuk, **C** usporedba ljestvica, **H** toplinska karta, **P** izvoz u PNG, **T** obilazak, **M** mjerenje, **Q** kviz, **D** nasumična galaksija, **F** favoriti, **G** gravitacijske skupine, **N** promjena jezika, **O** Potencije broja deset, **X** podijeljeni zaslon, **A** simulacija Andromede, **Z** poništavanje navigacije, **`** bočni izbornik, **?** popis prečaca, **Esc** zatvara ploče.
5. Jezik: tipka **N** (kruži kroz jezike) ili izbornik jezika na traci.
6. Sljepoća za boje: odaberite način na ploči slojeva (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Spremanje: zvjezdica ⭐ za favorite, „⬇ Export favorites CSV“, „⬇ Export CSV (112 entries)“ ili „📸 Export PNG“.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage` — `universul-observabil-2d.lang` (jezik), `universul-observabil-2d.favs` (favoriti), `universul-observabil-2d.prefs` (postavke: sljepoća za boje, slojevi, zvuk, glasnoća), plus rezultati kviza; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Aplikacija navodi da se ništa ne šalje na poslužitelj (nema backend).
- **Service worker:** u datoteci postoji kod za service worker iz bloba, ali preglednici odbijaju registraciju service workera iz `blob:`; u praksi je neaktivan. Aplikacija radi izvan mreže jer je jedna lokalna datoteka, a ne zahvaljujući predmemoriji.
- **Mreža:** Nisam pronašao pozive `fetch` za podatke prema uslugama trećih strana. Poveznice na alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS i ESA Sky otvaraju se tek na klik. Meta oznake (Open Graph, slika pregleda) upućuju na alexio.tf, bez učinka za vrijeme izvođenja.

## Napomena: satirično izdanje

**Prekidač izdanja (v6.0):** gumb 🔬 na gornjoj traci prebacuje između satiričnog izdanja „Flat Earth™“ i **znanstvenog izdanja** koje uklanja Sky Dome, Ice Wall, NASA Secret HQ, Space Turtle, Indeks ravnosti, ticker, šale i parodijski vodeni žig na izvozima. Prozor prekidača objašnjava svaki ispravak (7 stavki; cjeloviti tekst na rumunjskom i engleskom, naslovi i jednoredni ispravci na svih 8 jezika). Izbor se pamti; `?ed=sci` / `?ed=sat` u adresi ga nameće. Astronomski podaci isti su u oba izdanja.

Izdanje „Flat Earth™“ je satirično. Elementi Nebeska kupola, Ledeni zid, „NASA-ina zavjera“ i Svemirska kornjača izmišljeni su; galaksije i udaljenosti su iz kataloga. Uz upozorenje pri otvaranju, stranica sada trajno prikazuje na gornjoj traci (i na mobitelu) oznaku „SATIRĂ · SATIRE“.

**Trajni baner (6.1.0).** Fiksna traka „PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE“ sada je uvijek vidljiva u satiričnom izdanju (ne može se odbaciti); Zemlja je okrugla, samo je karta ravna. Skrivena je u znanstvenom izdanju, gdje nema satiričnih elemenata.

## Podaci i izvori
Tvrdnje o „rekordu“ (MoM-z14, z = 14,44) vrijede **na datum kataloga (svibanj 2026.), ponovno provjerene 11. listopada 2026.**, i mogu biti nadmašene. Izvor: Naidu et al., arXiv:2505.11263 (preprint svibanj 2025.; objavljeno u Open Journal of Astrophysics, siječanj 2026.). Unos EGS-z11-R0 (ožujak 2026., arXiv:2603.15841; objavio i phys.org, ožujak 2026.) nije detaljno neovisno provjeren. Udaljenosti su približne vrijednosti iz kataloga aplikacije (ΛCDM, Planck 2018), u obrazovne svrhe. Citatna referenca više ne sadrži DOI (aplikacija ga još nema). Bibliografija po galaksiji: u izradi.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta. Aplikacija ostaje funkcionalna bez interneta (service worker iz bloba je neaktivan).

## Veličine kataloga kroz seriju (2.0.1)

- **Brojevi.** Hub: 112 unosa (kopija kataloga 1D, identična). 1D: 112. 2D: 112 (111 galaksija + horizont CMB; neki tekstovi navode 111). 3D: 118 („preko 115“ u opisima). Brojevi se razlikuju jer su katalozi odvojeni, a ne zbog pogreške u brojanju.
- **Nije ujednačeno.** 3D ima vlastiti katalog u drukčijoj strukturi (RA u satima, druga imena i pravopisi), pa se njegova imena samo djelomično podudaraju s 1D/2D. Spajanje u jednu zajedničku datoteku nije provedeno: svaka je aplikacija jedna datoteka izvan mreže bez zajedničkog koraka izgradnje, a spajanje bi promijenilo podatke u tri aplikacije bez mogućnosti da se ovdje provjere. Označeno za autora.
- **Sukob 1D ↔ 2D (riješen 28. 10. 2026.; izvori i formule u `docs/DISCREPANTE.md` huba).** Osam udaljenosti (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) sada slijedi jednu konvenciju u obje aplikacije: d = lb = lookback(z), u Mly, ravni ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), uz z potvrđen s najmanje 2 izvora; 2D je preuzeo vrijednosti iz 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Crveni pomak Andromede (M31) je −0,001 u obje (M31 je plavo pomaknuta, −301 km/s). Oznaka „Perseus (BCG IC 310)“ postala je „IC 310 (Perseus)“: IC 310 nije najsjajnija galaksija skupa (to je NGC 1275, zaseban unos).

## Rekordi JWST-a ponovno provjereni (27. 10. 2026.)

- **MoM-z14:** z = 14,44, i dalje najudaljenija spektroskopski potvrđena galaksija (Naidu et al., arXiv:2505.11263; objavljeno u Open Journal of Astrophysics, sij. 2026.).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), u skladu s time. Katalog zadržava vrijednost NIRSpec; vrijednost ALMA zabilježena je u opisu.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, sij. 2026.): četvrta po udaljenosti, nije rekord. Nije dodana u katalog (njezine koordinate nisu provjerene), samo je spomenuta u bilješci uz MoM-z14.

## Bilješke o JWST-u na 8 jezika i neslaganja (6.2.0)

- Bilješke o JWST-u ponovno provjerene 27. lis. 2026. (ALMA [OIII] 88 µm za JADES-GS-z14-0, z = 14,1793; PAN-z14-1 u bilješci uz MoM-z14) sada postoje i na fr/it/es/pt/de/hu kao **strojni prijevodi označeni u tekstu**; ključevi prijevoda nisu mijenjani (`tests/jwst-notes.test.mjs`).
- Neslaganja s 1D (8 udaljenosti, predznak z Andromede) nalaze se u generiranoj tablici: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Nijedna vrijednost nije odabrana** (NED/SIMBAD bili su nedostupni u sesiji); vrijednosti 2D ne podudaraju se s lookbackom izračunatim iz vlastitog z kataloga (vrijednosti 1D podudaraju se) — aritmetičko opažanje, **nije izvor**.
- Spajanje kataloga u jednu zajedničku datoteku: nije provedeno.

## Povijest / Popis promjena

### 6.2.2 — 2026-10-28
- Udaljenosti u katalogu usklađene sa z i izvorima (pregled 4): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)“ miješao je dvije skupine: sada je „Abell 2744 (Pandora)“ (RA 3,59°, Dec −30,4°, z 0,308, 3 620 Mly; ključevi prijevoda preimenovani). Stephanov kvintet, NGC 4874 i Arp 220 provjereni su i nepromijenjeni; NGC 1275 ostaje neriješen (jedan izvor). Pojedinosti i URL-ovi: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Katalog usklađen sa z i izvorima: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mly; z Andromede sada je −0,001 (plavi pomak); oznaka „IC 310 (Perseus)“; testovi `tests/catalog.test.mjs` i `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- Bilješke o JWST-u strojno prevedene na 6 jezika; `docs/DISCREPANTE.md`.


### 6.0.0 — 2026-10-26
- Prekidač satira ⇄ znanstveno izdanje uz objašnjenje svakog ispravka; izvozi (PNG, plakat A3) nose oznaku aktivnog izdanja.

### 5.12.10 — 2026-10-23
- Otpornost: oštećene postavke, favoriti i ljestvica kviza u `localStorage` ignoriraju se umjesto da razbiju aplikaciju; poveznice #g=… s ekstremnim vrijednostima ili neispravnim `%` više ne kvare iscrtavanje (zoom/pan ograničeni); verzija prikazana u naslovu i vodiču opet je stvarna.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: ključevi preglednika sada nose prefiks aplikacije (`universul-observabil-2d.lang`, `.favs`, `.prefs`); stari (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) automatski se migriraju pri pokretanju, također nakon uvoza stare sigurnosne kopije .fff.json. Zamjensko rješenje „kopiraj poveznicu“ više ne koristi izvorni prompt preglednika, nego pristupačan dijalog na jeziku sučelja.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; dodirne površine/tekst ispravljeni

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 5.12.5 — 2026-10-22
- Doista izvan mreže: pokvareni inline service worker (URL blob:, koji nikada ne može spremiti stranicu u predmemoriju) zamijenjen je pravim sw.js (cache-first s revalidacijom u pozadini) plus web manifestom i ikonama; aplikacija se sada nakon prvog posjeta otvara bez mreže i može se instalirati. Generator QR kodova također je unaprijed spremljen u predmemoriju.
- Pristupačnost: stranica sada ima točno jedan H1 (naslovna traka); polje za pretraživanje usporedbe, klizač brzine vremenske crte i dva klizača podijeljenog prikaza imaju nazive koje čitači zaslona najavljuju (8 jezika); klizači imaju dodirne površine od 24 px.
- Izvezene PNG snimke sada nose oznaku „PARODY · Flat Earth Edition™ — the Earth is not flat“ (na jeziku sučelja), pa se snimka ne može citirati izvan konteksta.
- Mobitel: sav tekst sučelja je najmanje 12 px.

- 5.12.4 — 2026-10-22: preostala rumunjska imena galaksija (Milky Way, Triangulum, Cigar, Pinwheel, Whirlpool, Needle, Black Eye, Sunflower, Antennae, Fireworks, Bullet, Phoenix, Lens, Canis Major Dwarf, CMB Horizon i druga) i oznake gravitacijskih skupina na karti sada su prevedeni na svih 8 jezika; unutarnji ključevi nisu promijenjeni.
- 5.12.3 — 2026-10-22: dvije oznake Magellanovih oblaka (LMC/SMC) sada su prevedene na svih 8 jezika (akronimi zadržani); naslov na gornjoj traci (OBSERVABLE UNIVERSE · 2D) i naslov izvoza u PNG prate jezik sučelja; satirična oznaka više ne ponavlja riječ na fr/it/es/pt/de/hu.
- 5.12.2 — 2026-10-22: sučelje je sada potpuno i na rumunjskom i na engleskom (bočna traka, prečaci, ticker, opisi alata i aria-label više ne miješaju ta dva jezika); naslov stranice i meta opisi prate jezik sučelja.

### 5.12.1 — 2026-10-19
- Vodič, opisi galaksija, činjenice „Jeste li znali?“, obilazak, Potencije broja deset, oznake vremenske crte, način za nastavnike i plakat A3 prevedeni su na fr, it, es, pt, de, hu; netočna tvrdnja da ti sadržaji „ostaju na ro/en“ ispravljena je.

### 5.11.0 — 2026-10-19
- Gumb „📏 1D AXIS ↗“ na ploči galaksije (ista galaksija, trenutačni jezik); trajna poveznica `#g=` prihvaća zaštitu `gn`.

### 5.10.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. — verzija 5.9.4
- 5.9.4 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći prolaz) — verzija 5.9.3
- Ravnalo: djelomično podudaranje imena (na Enter/napuštanje polja) s jasnom porukom kada nema podudaranja ili ih je više.
- Widget za podršku skriva se dok je prikazano početno upozorenje (pri 360 px prekrivao je gumb RO/EN). CSP: hash ponovno izračunat.

### 11. listopada 2026. (drugi prolaz) — verzija 5.9.2
- Ravnalo: odabir galaksija A/B po imenu (bez klika na kartu) i „Kopiraj rezultat“; tekstovi sada navode „111 galaksija“ (+ CMB = 112 unosa) umjesto „112 galaksija“; povijest RO/EN u vodiču; CSP: hash ponovno izračunat.

### 11. listopada 2026.
- Verzija 5.9.1 (naslov, meta, JSON-LD, `VERSION`, predmemorija SW-a, ugrađeni vodič — povijest RO/EN).
- Ispravljen komentar koji je doslovno sadržavao zatvaranje oznake script: ~3 KB koda (stanje gumba mobilne trake, focus trap za drawer) pojavljivalo se kao tekst na stranici i nije se izvršavalo; isti nedostatak uzrokovao je vodoravno pomicanje pri 360 px.
- Ravnalo i dodir na mobitelu pronalaze galaksiju na pritisnutoj točki; oznake bez preklapanja; pilula Buy Me a Coffee više ne prekriva mobilnu traku.
- Pristupačnost: `<main>`, dijalog za upozorenje, navigacija za drawer, ticker kao regija; axe-core 0 povreda pri 1280 i 360 px.
- Sigurnost: 87 inline atributa `on*` zamijenjeno je delegiranim handlerima (`data-onclick` itd., tumačenima bez `eval`); CSP koristi hash SHA-256 za skriptu, bez `'unsafe-inline'` u `script-src`.
- Podnožje je prikazivalo „111 galaksija“ naspram „112“ drugdje: sada „112 unosa (111 galaksija + CMB)“.

**Izvori provjereni 11. 10. 2026.:** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, trenutačni spektroskopski rekord; kandidati s višim fotometrijskim z ostaju nepotvrđeni); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licencija

MIT — vidi datoteku LICENSE

## Revizija

Revizija: 2026-10-10 — jedini `fetch` u datoteci nalazi se u service workeru iz bloba (GET predmemorija, isto podrijetlo; CSP `connect-src 'self'`); nema poziva za podatke prema trećim stranama. Satira je izričito označena pri prvom otvaranju („satirical and educational… The flat Earth is not“). Podaci u katalogu (uključujući rekord JWST-a MoM-z14, z=14,44) potječu iz autorova sadržaja i nisu neovisno provjereni u ovoj reviziji. Ispravci pristupačnosti: viewport (zumiranje dopušteno), oznake za klizače filtra.

## Prava i atribucija
Aplikacija i kod pripadaju autoru (licencija MIT, vidi `LICENSE`). Astronomski podaci potječu iz javnih publikacija i kataloga; prava na materijale trećih strana pripadaju njihovim nositeljima, a licencija MIT ih ne obuhvaća. Ako ste nositelj prava ili spomenuta osoba i želite da se nešto ispravi ili ukloni, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacija navodi autora zajedno s ARES (ares.org.ro) i Centrul StrING.

## Sažetak na engleskom

Interaktivna 2D karta vidljivog svemira u jednoj datoteci, u logaritamskoj ljestvici, sa 111 galaksija (plus pozadina CMB = 112 unosa), podacima s JWST-a (katalog iz svibnja 2026.), obilaskom, kvizom s lokalnom ljestvicom poretka, Potencijama broja deset, podijeljenim zaslonom, simulacijom Andromede, načinima za sljepoću za boje, izvozom CSV/PNG i satiričnim izdanjem „Flat Earth Edition“ s ugrađenim vodičem. 8 jezika. Postavke se pohranjuju u localStorage; nema zahtjeva za podatke prema trećim stranama. Licencija MIT.

Krug 3: 2026-10-11 — formulacija „na datum kataloga“, zamjenski DOI uklonjen iz vodiča, dvojezične oznake za klizače filtra.
