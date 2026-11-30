# Universum Observabile 2D · v5.12.4 · Editio Terrae Planae™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 6.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine nexu:** plane sine nexu

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tabula interactiva bidimensionalis universi observabilis, in scala logarithmica, cum 112 inscriptionibus catalogi (111 galaxiae + fundus cosmicus CMB) — in editione satirica «Terrae Planae».

**Applicatio viva:** https://chiuta.github.io/Universul-Observabil-2D/

![Imago instrumenti](screenshot.en.png)

## Quid sit

Applicatio in uno fasciculo (`index.html`, canvas + JavaScript) quae universum observabile ut discum planum exhibet, in scala logarithmica, cum 111 galaxiis (praeter fundum CMB = 112 inscriptiones), horizontibus cosmicis et datis JWST (catalogus in applicatione ad Maium 2026 datus est; recordum ostensum: MoM-z14, z=14,44, die 11 Octobris 2026 iterum inspectum). Editio «Terrae Planae™» iocosa/satirica est, et applicatio etiam sectionem continet quae theoriam Terrae planae refutat, et aliam de limitibus simulationis.

## Facultates

- Navigatio: zoom (rotula, +/-), tractio (pan), restitutio visus, navigationis retractatio (Z), menu laterale.
- Strata visualia (tituli, cancelli, anuli, filamenta, tabula caloris, coetus gravitationales, modus spectri, etc.), cum correctionibus pro caecitate colorum (deuteranopia, protanopia, tritanopia, achromatopsia).
- Regula (M): galaxiae A et B eliguntur pressione in tabula vel nomine (campi cum indice, usui ex tabulis clavium), cum botone «Exscribe eventum».
- Quaestio galaxiarum, galaxia fortuita, favorita (cum exportatione CSV), exportatio CSV 112 inscriptionum (111 galaxiae + CMB).
- Iter ductum, Quiz cosmicum cum tabula principum locali, «Potentiae denarii», comparator scalarum, ecranum divisum, simulatio Andromedae, «Sciebasne…», instrumentum mensurae, statistica.
- Sonus adaptivus (Web Audio) cum commutatore et volumine.
- Exportatio PNG et impressio; permalink cum statu integro (`#s=...`).
- Ductor integratus: Introductio, Navigatio, Strata visualia, Linea temporis recordorum distantiae, Terra plana, Glossarium, Quaestiones frequentes, Limites simulationis, Historia versionum, Gratiae et fontes.
- Interfacies in 8 linguis (RO, EN, FR, IT, ES, PT, DE, HU).
- **Linguae:** ductor (10 fasciculi), 112 descriptiones galaxiarum, 25 «Sciebasne?» facta, narrationes itineris, Potentiae Denarii, signa lineae temporis, modus magistri, nuntius eventus diei 8 Maii, lineae tabulae A3 et descriptiones in quiz et comparatore in 8 linguis praesto sunt. Relicta ut sunt: historia versionum v5.8 et antiquiorum (Anglice servata; nota in ductore id dicit), nomen applicationis in capite, nomina propria et fontes. Translationes automaticae sunt; recensio a locutoribus nativis commendatur.
- Tituli qui se obtegerent sponte omittuntur (maiore zoom apparent).

## Ductor usoris

1. In prima visitatione brevis tutorialis apparet; omitti potest («Skip tutorial»).
2. Navigare: rotula ad zoom, trahe ad pan, **R** restituit, **Z** ad locum priorem redit.
3. Aperi menu ☰ vel utere vecta superiore ad Quaestionem, Iter, Quiz, Powers×10, Scalam, Andromedam, Split Screen, Sciebasne, Measure, Favorites, Stats, Random, Export PNG.
4. Claves: **/** quaestio, **R** restitutio, **L** tituli, **S** sonus, **C** comparator scalarum, **H** tabula caloris, **P** exportatio PNG, **T** iter, **M** mensura, **Q** quiz, **D** galaxia fortuita, **F** favorita, **G** coetus gravitationales, **N** linguam muta, **O** Potentiae Denarii, **X** ecranum divisum, **A** simulatio Andromedae, **Z** navigationis retractatio, **`** menu laterale, **?** index breviarum, **Esc** tabulas claudit.
5. Lingua: clavis **N** (linguas per orbem mutat) vel menu linguarum in vecte.
6. Caecitas colorum: modum e tabula stratorum elige (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Servatio: stella ⭐ pro favoritis, «⬇ Export favorites CSV», «⬇ Export CSV (112 entries)» vel «📸 Export PNG».

## Secretum et rete

- **Repositorium locale:** `localStorage` — `universul-observabil-2d.lang` (lingua), `universul-observabil-2d.favs` (favorita), `universul-observabil-2d.prefs` (praeferentiae: caecitas colorum, strata, sonus, volumen), praeterea puncta quiz; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Applicatio declarat nihil ad servientem mitti (nullum backend habet).
- **Service worker:** codex pro service worker ex blob in fasciculo exstat, sed navigatra recusant service worker ex `blob:` registrare; reapse inactivus est. Applicatio sine reti operatur quia fasciculus localis unus est, non gratia cache.
- **Rete:** nullas vocationes `fetch` datorum ad servitia tertia inveni. Nexus ad alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS et ESA Sky solum pressione aperiuntur. Meta tags (Open Graph, imago praevisionis) ad alexio.tf spectant, sine effectu in tempore currendi.

## Nota: editio satirica

**Commutator editionis (v6.0):** botum 🔬 in vecte superiore commutat inter editionem satiricam «Terrae Planae™» et **editionem scientificam** quae removet Caelum Cupolae (Sky Dome), Murum Glaciei (Ice Wall), Sedem Secretam NASA, Testudinem Spatialem, Indicem Planitiae, tabellam nuntiorum (ticker), iocos et aquam-signum parodiae in exportationibus. Fenestra commutationis omnem correctionem explicat (7 res; textus plenus Romanice et Anglice, tituli et correctiones unius lineae in omnibus 8 linguis). Electio memoratur; `?ed=sci` / `?ed=sat` in inscriptione eam cogit. Data astronomica in utraque editione eadem sunt.

Editio «Terrae Planae™» satirica est. Elementa Cupola Caelestis, Murus Glaciei, «Coniuratio NASA» et Testudo Spatialis ficta sunt; galaxiae et distantiae ex catalogo sunt. Praeter monitionem in apertura, pagina nunc perpetuo ostendit, in vecte superiore (etiam in mobili), titulum «SATIRĂ · SATIRE».

**Vexillum perpetuum (6.1.0).** Taenia fixa «PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE» nunc semper in editione satirica conspicua est (removeri non potest); Terra rotunda est, sola tabula plana est. In Editione Scientifica, ubi nullum elementum satiricum exstat, celatur.

## Data et fontes
Adserta «recordi» (MoM-z14, z = 14,44) valent **ad diem catalogi (Maium 2026), die 11 Octobris 2026 iterum inspecta**, et superari possunt. Fons: Naidu et al., arXiv:2505.11263 (praeprint Maio 2025; editum in Open Journal of Astrophysics, Ianuario 2026). Inscriptio EGS-z11-R0 (Martio 2026, arXiv:2603.15841; etiam a phys.org relata, Martio 2026) non sigillatim sine auctoritate aliena verificata est. Distantiae valores approximati sunt ex catalogo applicationis (ΛCDM, Planck 2018), ad usum educativum. Referentia citationis DOI iam non continet (applicatio nondum eum habet). Bibliographia per galaxiam: in perficiendo.

## Currere localiter / sine nexu

Dimitte `index.html` et aperi in navigatro; sine interrete operatur. Applicatio sine interrete operans manet (service worker ex blob inactivus est).

## Magnitudines catalogorum per seriem (2.0.1)

- **Numeri.** Hub: 112 inscriptiones (exemplar catalogi 1D, identicum). 1D: 112. 2D: 112 (111 galaxiae + horizon CMB; quidam textus 111 dicunt). 3D: 118 («plus quam 115» in descriptionibus). Numeri differunt quia catalogi separati sunt, non propter errorem numerandi.
- **Non unificati.** 3D catalogum proprium in structura diversa habet (RA in horis, alia nomina et orthographiae), ergo nomina eius solum ex parte cum 1D/2D congruunt. Fusio in unum fasciculum commune facta non est: quaeque applicatio fasciculus unus sine nexu est, sine gradu aedificationis communi, et fusio data in tribus applicationibus mutaret sine via ea hic validandi. Auctori signatum.
- **Conflictus 1D ↔ 2D (solutus die 2026-10-28; fontes et formulae in `docs/DISCREPANTE.md` hubis).** Octo distantiae (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nunc unam conventionem in utraque applicatione sequuntur: d = lb = lookback(z), in Mly, ΛCDM planus Planck 2018 (H₀ = 67,4, Ωm = 0,315), cum z a saltem 2 fontibus confirmato; 2D valores 1D adoptavit (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Redshift Andromedae (M31) in utraque est −0,001 (M31 ad caeruleum mutatur, −301 km/s). Titulus «Perseus (BCG IC 310)» factus est «IC 310 (Perseus)»: IC 310 non est galaxia fulgentissima coetus (ea est NGC 1275, inscriptio separata).

## Recorda JWST iterum verificata (27.10.2026)

- **MoM-z14:** z = 14,44, adhuc galaxia remotissima spectroscopice confirmata (Naidu et al., arXiv:2505.11263; edita in Open Journal of Astrophysics, Ian. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), cum eo congruens. Catalogus valorem NIRSpec servat; valor ALMA in descriptione notatur.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, Ian. 2026): quartus distantia, non recordum. In catalogum non additus (coordinatae eius non verificatae), solum in nota MoM-z14 memoratus.

## Notae JWST in 8 linguis et discrepantiae (6.2.0)

- Notae JWST die 27 Oct. 2026 iterum inspectae (ALMA [OIII] 88 µm pro JADES-GS-z14-0, z = 14,1793; PAN-z14-1 in nota MoM-z14) nunc etiam in fr/it/es/pt/de/hu exstant ut **translationes machinales in textu signatae**; claves translationis non mutatae sunt (`tests/jwst-notes.test.mjs`).
- Discrepantiae cum 1D (8 distantiae, signum z Andromedae) in tabula generata sunt: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Nullus valor electus est** (NED/SIMBAD in sessione inaccessibiles); valores 2D cum lookback ex ipso z catalogi computato non congruunt (1D congruunt) — observatio arithmetica, **non fons**.
- Fusio catalogorum in unum fasciculum commune: non facta.

## Historia / Acta mutationum

### 6.2.2 — 2026-10-28
- Distantiae catalogi cum z et fontibus aptatae (recensio 4): 3C 273 2,440→2,050, Mrk 421 397→430, 3C 279 5,800→5,470, PKS 2155-304 1,400→1,550, TON 618 10,400→10,840, MACS J0025 5,200→5,810, NGC 1277 220→240 Mly (z 0,0169). «RXCJ0232 (Pandora)» duos coetus confuderat: nunc est «Abell 2744 (Pandora)» (RA 3,59°, Dec −30,4°, z 0,308, 3,620 Mly; claves translationis renominatae). Quintetum Stephani, NGC 4874 et Arp 220 inspecta et immutata; NGC 1275 insoluta manet (fons unus). Singula et URL: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Catalogus cum z et fontibus aptatus: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mly; z Andromedae nunc est −0,001 (blueshift); titulus «IC 310 (Perseus)»; probationes `tests/catalog.test.mjs` et `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- Notae JWST machinaliter translatae in 6 linguas; `docs/DISCREPANTE.md`.


### 6.0.0 — 2026-10-26
- Commutator satira ⇄ editio scientifica cum omni correctione explicata; exportationes (PNG, tabula A3) signum editionis activae gerunt.

### 5.12.10 — 2026-10-23
- Robur: praeferentiae, favorita et tabula principum quiz corrupta in `localStorage` neglegentur potius quam applicationem frangant; nexus #g=… cum valoribus extremis vel `%` invalido iam renderingem non frangunt (zoom/pan circumscripta); versio in titulo et in Ductore iterum vera est.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: claves navigatri nunc praefixum applicationis gerunt (`universul-observabil-2d.lang`, `.favs`, `.prefs`); veteres (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) in initio sponte migrantur, etiam post importationem veteris exemplaris .fff.json. Subsidium «exscribe nexum» iam non utitur prompt nativo navigatri sed dialogo accessibili in lingua interfaciei.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo minima textus; scopi tactus/textus correcti

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iterationum, tutela contra clickjacking.

### 5.12.5 — 2026-10-22
- Vere sine nexu: service worker inline fractus (URL blob:, qui paginam numquam cachare potest) substitutus est vero sw.js (cache-first cum revalidatione in fundo) praeter manifestum web et icones; applicatio nunc sine rete post primam visitationem aperitur et institui potest. Generator QR etiam praecachatur.
- Accessibilitas: pagina nunc habet exacte unum H1 (vectis tituli); campus quaestionis comparationis, regulator celeritatis lineae temporis et duo regulatores visus divisi nomina habent a lectoribus ecrani enuntiata (8 linguae); regulatores range scopos tactus 24 px habent.
- Exportationes PNG captae nunc signum «PARODY · Flat Earth Edition™ — the Earth is not flat» gerunt (in lingua interfaciei), ut captura extra contextum citari non possit.
- Mobile: omnis textus interfaciei saltem 12 px est.

- 5.12.4 — 2026-10-22: reliqua nomina galaxiarum Romanica (Milky Way, Triangulum, Cigar, Pinwheel, Whirlpool, Needle, Black Eye, Sunflower, Antennae, Fireworks, Bullet, Phoenix, Lens, Canis Major Dwarf, CMB Horizon et plura) et tituli coetuum gravitationalium in tabula nunc in omnibus 8 linguis translata sunt; claves internae immutatae.
- 5.12.3 — 2026-10-22: duo tituli Nubium Magellanicarum (LMC/SMC) nunc in omnibus 8 linguis translati sunt (acronyma servata); titulus vectis superioris (OBSERVABLE UNIVERSE · 2D) et titulus exportationis PNG linguam interfaciei sequuntur; nota satirae iam verbum non repetit in fr/it/es/pt/de/hu.
- 5.12.2 — 2026-10-22: interfacies nunc etiam in Romanica et Anglica completa est (vectis lateralis, brevia, ticker, tooltips et aria-labels iam duas linguas non miscent); titulus paginae et meta descriptiones linguam interfaciei sequuntur.

### 5.12.1 — 2026-10-19
- Ductor, descriptiones galaxiarum, facta «Sciebasne?», iter, Potentiae Denarii, signa lineae temporis, modus magistri et tabula A3 in fr, it, es, pt, de, hu translata sunt; falsa adsertio haec «in ro/en manere» correcta est.

### 5.11.0 — 2026-10-19
- Botum «📏 1D AXIS ↗» in tabula galaxiae (eadem galaxia, lingua currenti); permalink `#g=` custodiam `gn` accipit.

### 5.10.0 — 2026-10-14
- Subsidium et notatio datorum (fff-kit).

### 12 Octobris 2026 — versio 5.9.4
- 5.9.4 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (passus tertius) — versio 5.9.3
- Regula: congruentia partialis nominum (in Enter/relinquendo campum) cum nuntio claro quando nulla congruentia est vel plures sunt.
- Instrumentum sustentationis celatur dum monitio initialis ostenditur (ad 360 px botum RO/EN tegebat). CSP: hash iterum computatum.

### 11 Octobris 2026 (passus secundus) — versio 5.9.2
- Regula: electio galaxiarum A/B nomine (sine pressione in tabula) et «Exscribe eventum»; textus nunc «111 galaxiae» (+ CMB = 112 inscriptiones) dicunt, non «112 galaxiae»; historia RO/EN in ductore; CSP: hash iterum computatum.

### 11 Octobris 2026
- Versio 5.9.1 (titulus, meta, JSON-LD, `VERSION`, cache SW, ductor integratus — historia RO/EN).
- Commentarium correctum quod claudendum script tag ad litteram continebat: ~3 KB codicis (status botorum vectis mobilis, focus trap pro drawer) ut textus in pagina apparebant nec currebant; idem vitium scrollationem horizontalem ad 360 px causabat.
- Regula et tactus in mobili galaxiam in puncto presso inveniunt; tituli sine obtegentia; pilula Buy Me a Coffee iam vectem mobilem non tegit.
- Accessibilitas: `<main>`, dialogus pro monitione, navigatio pro drawer, ticker ut regio; axe-core 0 violationes ad 1280 et 360 px.
- Securitas: 87 attributa `on*` inline substituta sunt per handlers delegatos (`data-onclick` etc., sine `eval` interpretati); CSP hash SHA-256 pro script utitur, sine `'unsafe-inline'` in `script-src`.
- Pes paginae «111 galaxiae» ostendebat contra «112» alibi: nunc «112 inscriptiones (111 galaxiae + CMB)».

**Fontes die 11.10.2026 verificati:** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, recordum spectroscopicum currens; candidati cum z photometrico altiore non confirmati manent); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licentia

MIT — vide fasciculum LICENSE

## Auditio

Auditio: 2026-10-10 — unicum `fetch` in fasciculo est in service worker ex blob (cache GET, eiusdem originis; CSP `connect-src 'self'`); nullae vocationes datorum ad tertios sunt. Satira in prima apertura expresse signatur («satirical and educational… The flat Earth is not»). Data in catalogo (inclusa recordo JWST MoM-z14, z=14,44) ex contento auctoris veniunt et in hac auditione non sigillatim independenter verificata sunt. Correctiones accessibilitatis: viewport (zoom permissum), tituli pro regulatoribus filtri.

## Iura et attributio
Applicatio et codex auctoris sunt (licentia MIT, vide `LICENSE`). Data astronomica ex publicationibus et catalogis publicis veniunt; iura materiarum tertiorum possessoribus eorum pertinent, et licentia MIT ea non tegit. Si possessor iurium es vel persona memorata et aliquid corrigi vel retrahi vis, scribe ad alexio@trom.tf; intra 7 dies respondemus.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf. Applicatio auctorem una cum ARES (ares.org.ro) et Centrul StrING agnoscit.

## Summarium Anglicum

Tabula interactiva bidimensionalis in uno fasciculo universi observabilis in scala logarithmica cum 111 galaxiis (praeter fundum CMB = 112 inscriptiones), datis JWST (catalogus Maio 2026 datus), itinere, quiz cum tabula principum locali, Potentiis Denarii, ecrano diviso, simulatione Andromedae, modis pro caecitate colorum, exportatione CSV/PNG et «Editione Terrae Planae» satirica cum ductore integrato. 8 linguae. Praeferentiae in localStorage servatae; nullae petitiones datorum ad tertios. Licentia MIT.

Circuitus 3: 2026-10-11 — formula «ad diem catalogi», DOI placeholder ex ductore remotus, tituli bilingues pro regulatoribus filtri.
