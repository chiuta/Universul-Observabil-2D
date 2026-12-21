# Observable Universe 2D · v5.12.4 · Flat Earth Edition™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versione:** 6.3.4 · **Ultimo aggiornamento:** 2026-11-30

**Stato:** stabile · **Offline:** completo

Lingue dell'interfaccia: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mappa 2D interattiva dell'universo osservabile, in scala logaritmica, con 112 voci di catalogo (111 galassie + il fondo cosmico CMB) — in un'edizione satirica «Terra piatta».

**App online:** https://chiuta.github.io/Universul-Observabil-2D/

![Schermata](screenshot.it.png)

## Che cos'è

Un'applicazione a file singolo (`index.html`, canvas + JavaScript) che mostra l'universo osservabile come un disco piatto, in scala logaritmica, con 111 galassie (più il fondo CMB = 112 voci), orizzonti cosmici e dati JWST (il catalogo dell'applicazione è datato maggio 2026; record mostrato: MoM-z14, z=14,44, ricontrollato l'11 ottobre 2026). L'edizione «Terra piatta™» è umoristica/satirica, e l'applicazione include anche una sezione che smonta la teoria della Terra piatta e una sui limiti della simulazione.

## Funzionalità

- Navigazione: zoom (scroll, +/-), spostamento, reimpostazione della vista, annullamento della navigazione (Z), menu laterale.
- Livelli visivi (etichette, griglia, anelli, filamenti, mappa di calore, gruppi gravitazionali, modalità spettro ecc.), con correzioni per il daltonismo (deuteranopia, protanopia, tritanopia, acromatopsia).
- Righello (M): le galassie A e B si scelgono con un clic sulla mappa o per nome (campi con elenco, utilizzabili da tastiera), con il pulsante «Copia il risultato».
- Ricerca di galassie, galassia casuale, preferiti (con esportazione CSV), esportazione CSV delle 112 voci (111 galassie + CMB).
- Tour guidato, Quiz cosmico con classifica locale, «Potenze di 10», comparatore di scala, schermo diviso, simulazione di Andromeda, «Lo sapevi che…», strumento di misura, statistiche.
- Colonna sonora adattiva (Web Audio) con attivazione/disattivazione e volume.
- Esportazione PNG e stampa; permalink con lo stato completo (`#s=...`).
- Guida integrata: Intro, Navigazione, Livelli visivi, Cronologia dei record di distanza, Terra piatta, Glossario, Domande frequenti, Limiti della simulazione, Cronologia delle versioni, Crediti e fonti.
- Interfaccia in 8 lingue (RO, EN, FR, IT, ES, PT, DE, HU).
- **Lingue:** la guida (10 schede), le 112 descrizioni di galassie, i 25 «Lo sapevi?», le narrazioni del tour, le Potenze di dieci, i riferimenti della cronologia, la modalità insegnante, il messaggio dell'evento dell'8 maggio, le righe del poster A3 e le descrizioni nel quiz e nel comparatore sono disponibili nelle 8 lingue. Restano invariati: la cronologia delle versioni v5.8 e precedenti (in inglese; una nota nella guida lo segnala), il nome dell'app nell'intestazione, i nomi propri e le fonti. Le traduzioni sono automatiche; si consiglia una revisione da madrelingua.
- Le etichette che si sovrapporrebbero vengono omesse automaticamente (compaiono con uno zoom maggiore).

## Guida all'uso

1. Alla prima visita compare un breve tutorial; puoi saltarlo («Skip tutorial»).
2. Naviga: scroll per lo zoom, trascina per spostarti, **R** reimposta, **Z** torna alla posizione precedente.
3. Apri il menu ☰ o usa la barra superiore per Search, Tour, Quiz, Powers×10, Scale, Andromeda, Split Screen, Did you know, Measure, Favorites, Stats, Random, Export PNG.
4. Tasti: **/** ricerca, **R** reimpostazione, **L** etichette, **S** suono, **C** comparatore di scala, **H** mappa di calore, **P** esportazione PNG, **T** tour, **M** misura, **Q** quiz, **D** galassia casuale, **F** preferiti, **G** gruppi gravitazionali, **N** cambia lingua, **O** Powers of Ten, **X** schermo diviso, **A** simulazione di Andromeda, **Z** annulla la navigazione, **`** menu laterale, **?** elenco delle scorciatoie, **Esc** chiude i pannelli.
5. Lingua: il tasto **N** (scorre le lingue) o il menu della lingua nella barra.
6. Daltonismo: scegli la modalità dal pannello dei livelli (Normal, Deuteranopia, Protanopia, Tritanopia, Achromatopsia).
7. Salvataggio: stella ⭐ per i preferiti, «⬇ Export favorites CSV», «⬇ Export CSV (112 entries)» o «📸 Export PNG».

## Privacy e rete

- **Archiviazione locale:** `localStorage` — `universul-observabil-2d.lang` (lingua), `universul-observabil-2d.favs` (preferiti), `universul-observabil-2d.prefs` (preferenze: daltonismo, livelli, suono, volume), più i punteggi del quiz; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. L'applicazione afferma che nulla viene inviato a un server (non ha backend).
- **Service worker:** nel file esiste il codice per un service worker da blob, ma i browser rifiutano la registrazione di un service worker da `blob:`; in pratica è inattivo. L'applicazione funziona offline perché è un unico file locale, non grazie alla cache.
- **Rete:** non ho trovato chiamate `fetch` di dati verso servizi di terze parti. I link verso alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS ed ESA Sky si aprono solo al clic. I meta tag (Open Graph, immagine di anteprima) puntano ad alexio.tf, senza effetto durante l'esecuzione.

## Nota: edizione satirica

L'edizione «Terra piatta™» è satirica. Gli elementi Volta Celeste, Muro di Ghiaccio, «Cospirazione NASA» e Tartaruga Spaziale sono fittizi; le galassie e le distanze sono quelle del catalogo. Oltre all'avviso all'apertura, la pagina mostra ora in modo permanente, nella barra superiore (anche su mobile), l'etichetta «SATIRĂ · SATIRE».

**Banner permanente (6.1.0).** Una barra fissa «PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE» è ora sempre visibile nell'edizione satirica (non può essere chiusa); la Terra è rotonda, solo la mappa è piatta. È nascosta nell'edizione scientifica, dove non c'è alcun elemento satirico.

## Dati e fonti
Le affermazioni di «record» (MoM-z14, z = 14,44) sono valide **alla data del catalogo (maggio 2026), ricontrollate l'11 ottobre 2026**, e possono essere superate. Fonte: Naidu et al., arXiv:2505.11263 (preprint di maggio 2025; pubblicato sull'Open Journal of Astrophysics, gennaio 2026). La voce EGS-z11-R0 (marzo 2026, arXiv:2603.15841; riportata anche da phys.org, marzo 2026) non è stata verificata in modo indipendente nel dettaglio. Le distanze sono valori approssimativi dal catalogo dell'applicazione (ΛCDM, Planck 2018), a scopo educativo. Il riferimento di citazione non contiene più un DOI (l'applicazione non ne ha ancora uno). Bibliografia per galassia: in corso di completamento.

## Esecuzione locale / offline

Scarica `index.html` e aprilo in un browser; funziona senza internet. L'applicazione resta funzionale senza internet (il service worker da blob è inattivo).

## Dimensione dei cataloghi nella serie (2.0.1)

- **Numeri.** Hub: 112 voci (copia identica del catalogo 1D). 1D: 112. 2D: 112 (111 galassie + l'orizzonte CMB; alcuni testi dicono 111). 3D: 118 («oltre 115» nelle descrizioni). I numeri differiscono perché i cataloghi sono separati, non per un errore di conteggio.
- **Non unificati.** La 3D ha un catalogo proprio, con struttura diversa (AR in ore, altri nomi e grafie), quindi i suoi nomi coincidono solo in parte con 1D/2D. L'unione in un unico file comune non è stata fatta: ogni app è un singolo file offline senza passaggio di build comune, e unire cambierebbe i dati in tre app senza modo di validarli qui. Segnalato all'autore.
- **Conflitto 1D ↔ 2D (risolto il 2026-10-28; fonti e formule in `docs/DISCREPANTE.md` dell'hub).** Le 8 distanze (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) seguono ora un'unica convenzione in entrambe le app: d = lb = lookback(z), in Mal, ΛCDM piatto Planck 2018 (H₀ = 67,4, Ωm = 0,315), con z confermato da almeno 2 fonti; la 2D ha adottato i valori della 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Il redshift di Andromeda (M31) è −0,001 in entrambe (M31 è spostata verso il blu, −301 km/s). L'etichetta «Perseus (BCG IC 310)» è diventata «IC 310 (Perseus)»: IC 310 non è la galassia più brillante dell'ammasso (è NGC 1275, voce separata).

## Record JWST riverificati (27.10.2026)

- **MoM-z14:** z = 14,44, ancora la galassia più lontana confermata spettroscopicamente (Naidu et al., arXiv:2505.11263; pubblicato su Open Journal of Astrophysics, gen. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), compatibile. Il catalogo mantiene il valore NIRSpec; il valore ALMA è indicato nella descrizione.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, gen. 2026): quarta per distanza, non un record. Non aggiunta al catalogo (coordinate non verificate), solo citata nella nota di MoM-z14.

## JWST notes in 8 languages and discrepancies (6.2.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

- The JWST notes re-checked on 27 Oct 2026 (ALMA [OIII] 88 µm for JADES-GS-z14-0, z = 14.1793; PAN-z14-1 in the MoM-z14 note) now also exist in fr/it/es/pt/de/hu as **machine translations marked in the text**; translation keys were not modified (`tests/jwst-notes.test.mjs`).
- The discrepancies against 1D (8 distances, the sign of Andromeda's z) are in a generated table: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **No value was chosen** (NED/SIMBAD unreachable in the session); the 2D values do not match the lookback computed from the catalogue's own z (the 1D ones do) — an arithmetic observation, **not a source**.
- Merging the catalogues into one shared file: not done.

## Cronologia / Changelog

### 6.2.2 — 2026-10-28
- Distanze del catalogo allineate a z e alle fonti (revisione 4): 3C 273 2.440→2.050, Mrk 421 397→430, 3C 279 5.800→5.470, PKS 2155-304 1.400→1.550, TON 618 10.400→10.840, MACS J0025 5.200→5.810, NGC 1277 220→240 Mly (z 0,0169). «RXCJ0232 (Pandora)» confondeva due ammassi: ora è «Abell 2744 (Pandora)» (AR 3,59°, Dec −30,4°, z 0,308, 3.620 Mly; chiavi di traduzione rinominate). Il Quintetto di Stephan, NGC 4874 e Arp 220 sono verificati e invariati; NGC 1275 resta irrisolto (una sola fonte). Dettagli e URL: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Catalogo allineato a z e alle fonti: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mal; lo z di Andromeda è ora −0,001 (spostamento verso il blu); etichetta «IC 310 (Perseus)»; test `tests/catalog.test.mjs` e `tests/blueshift.test.mjs`.


### 6.2.0 — 2026-10-27
- JWST notes machine-translated into 6 languages; `docs/DISCREPANTE.md`.


### 5.12.10 — 2026-10-23
- Robustezza: preferenze, preferiti e classifica del quiz corrotti in `localStorage` vengono ignorati invece di bloccare l'app; i link #g=… con valori estremi o `%` non valido non rompono più il rendering (zoom/pan limitati); la versione mostrata nel titolo e nella Guida è di nuovo quella reale.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: le chiavi del browser portano ora il prefisso dell'applicazione (`universul-observabil-2d.lang`, `.favs`, `.prefs`); quelle vecchie (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) vengono migrate automaticamente all'avvio, anche dopo l'importazione di una vecchia copia .fff.json. L'alternativa «copia il link» non usa più la finestra nativa del browser, ma un dialogo accessibile nella lingua dell'interfaccia.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: bersagli touch e testo minimo; bersagli touch/testo corretti

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 a 600.000 iterazioni, protezione anti-clickjacking.

### 5.12.5 — 2026-10-22
- Offline davvero: il service worker inline difettoso (URL blob:, che non può mai mettere in cache la pagina) è stato sostituito da un vero sw.js (cache first con rivalidazione in background), da un manifest web e da icone; l'app ora si apre senza rete dopo la prima visita e può essere installata. Anche il generatore di QR è precaricato in cache.
- Accessibilità: la pagina ha ora esattamente un H1 (la barra del titolo); il campo di ricerca per il confronto, il cursore della velocità della cronologia e i due cursori della vista divisa hanno un nome annunciato dagli screen reader (8 lingue); i cursori hanno aree tattili di 24 px.
- Le immagini PNG esportate riportano ora il marchio «PARODIA · Edizione Terra piatta™ — la Terra non è piatta» (nella lingua dell'interfaccia), così che un'immagine non possa essere citata fuori contesto.
- Mobile: tutto il testo dell'interfaccia è di almeno 12 px.

- 5.12.4 — 2026-10-22: i restanti nomi rumeni di galassie (Via Lattea, Triangolo, Sigaro, Girandola, Vortice, Ago, Occhio nero, Girasole, Antenne, Fuochi d'artificio, Proiettile, Fenice, Lente, Nana del Cane Maggiore, Orizzonte CMB, ecc.) e le etichette dei gruppi gravitazionali sulla mappa sono tradotti in tutte e 8 le lingue; le chiavi interne restano invariate.
- 5.12.3 — 2026-10-22: le etichette delle due Nubi di Magellano (LMC/SMC) sono tradotte in tutte e 8 le lingue (acronimi mantenuti); il titolo della barra superiore (UNIVERSO OSSERVABILE · 2D) e quello dell'esportazione PNG seguono la lingua dell'interfaccia; l'etichetta di satira non ripete più la parola in fr/it/es/pt/de/hu.
- 5.12.2 — 2026-10-22: l'interfaccia è ora completa anche in rumeno e inglese (barra laterale, scorciatoie, ticker, tooltip e aria-label non mescolano più le due lingue); titolo della pagina e meta-descrizioni seguono la lingua dell'interfaccia.

### 5.12.1 — 2026-10-19
- La guida, le descrizioni delle galassie, i «Lo sapevi?», il tour, le Potenze di dieci, i riferimenti della cronologia, la modalità insegnante e il poster A3 sono tradotti in fr, it, es, pt, de, hu; l'affermazione falsa che «restano in ro/en» è stata corretta.

### 5.11.0 — 2026-10-19
- Pulsante «📏 ASSE 1D ↗» nel pannello della galassia (stessa galassia, lingua corrente); il permalink `#g=` accetta la guardia `gn`.

### 5.10.0 — 2026-10-14
- Backup ed etichettatura dei dati (fff-kit).

### 12 ottobre 2026 — versione 5.9.4
- 5.9.4 — 2026-10-12: la versione e la data dell'ultimo aggiornamento sono mostrate nell'app

### 11 ottobre 2026 (terzo passaggio) — versione 5.9.3
- Righello: corrispondenza parziale del nome (all'Invio/all'uscita dal campo) con un messaggio chiaro quando non c'è corrispondenza o ce ne sono più di una.
- Il widget di sostegno si nasconde finché è visualizzato l'avviso iniziale (a 360 px copriva il pulsante RO/EN). CSP: hash ricalcolato.

### 11 ottobre 2026 (secondo passaggio) — versione 5.9.2
- Righello: scelta delle galassie A/B per nome (senza clic sulla mappa) e «Copia il risultato»; i testi ora indicano «111 galassie» (+ CMB = 112 voci) invece di «112 galassie»; cronologia RO/EN nella guida; CSP: hash ricalcolato.

### 11 ottobre 2026
- Versione 5.9.1 (titolo, meta, JSON-LD, `VERSION`, cache SW, guida integrata — cronologia RO/EN).
- Corretto un commento che conteneva letteralmente la chiusura del tag script: ~3 KB di codice (stato dei pulsanti della barra mobile, focus trap per il cassetto) comparivano come testo nella pagina e non venivano eseguiti; lo stesso difetto causava lo scorrimento orizzontale a 360 px.
- Il righello e il tocco su mobile trovano la galassia nel punto premuto; etichette senza sovrapposizione; la pillola Buy Me a Coffee non copre più la barra mobile.
- Accessibilità: `<main>`, finestra di dialogo per l'avviso, navigazione per il cassetto, ticker come regione; axe-core 0 violazioni a 1280 e 360 px.
- Sicurezza: i 87 attributi `on*` inline sono stati sostituiti con gestori delegati (`data-onclick` ecc., interpretati senza `eval`); la CSP usa un hash SHA-256 per lo script, senza `'unsafe-inline'` in `script-src`.
- Il piè di pagina mostrava «111 galassie» contro «112» altrove: ora «112 voci (111 galassie + CMB)».

**Fonti verificate l'11.10.2026:** Wikipedia — List of the most distant astronomical objects (MoM-z14, z=14,44, l'attuale record spettroscopico; i candidati con z fotometrico più alto restano non confermati); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Licenza

Apache-2.0 — vedi il file LICENSE

## Audit

Audit: 2026-10-10 — l'unico `fetch` nel file si trova nel service worker da blob (cache GET, stessa origine; CSP `connect-src 'self'`); non ci sono chiamate di dati verso terze parti. La satira è segnalata esplicitamente alla prima apertura («satirical and educational… The flat Earth is not»). I dati del catalogo (incluso il record JWST MoM-z14, z=14,44) provengono dai contenuti dell'autore e non sono stati verificati in modo indipendente in questo audit. Correzioni di accessibilità: viewport (zoom consentito), etichette per i cursori di filtro.

## Diritti e attribuzione
L'applicazione e il codice appartengono all'autore (licenza Apache-2.0, vedi `LICENSE`). I dati astronomici provengono da pubblicazioni e cataloghi pubblici; i diritti sui materiali di terzi appartengono ai rispettivi titolari e la licenza Apache-2.0 non li copre. Se sei titolare di diritti o una persona menzionata e desideri una correzione o un ritiro, scrivi a alexio@trom.tf; rispondiamo entro 7 giorni.

## Autore

Alexio — Alexandru-Ionuț Chiuță, contatto: alexio@trom.tf. L'applicazione accredita l'autore insieme ad ARES (ares.org.ro) e al Centrul StrING.

## Riepilogo
Una mappa 2D interattiva dell'universo osservabile a file singolo, in scala logaritmica, con 111 galassie (più il fondo CMB = 112 voci), dati JWST (catalogo datato maggio 2026), tour, quiz con classifica locale, Potenze di 10, schermo diviso, simulazione di Andromeda, modalità per daltonici, esportazione CSV/PNG e una «Flat Earth Edition» satirica con guida integrata. 8 lingue. Preferenze memorizzate in localStorage; nessuna richiesta di dati a terze parti. Licenza Apache-2.0.

Turno 3: 2026-10-11 — formulazioni «alla data del catalogo», DOI fittizio rimosso dalla guida, etichette bilingui per i cursori di filtro.
