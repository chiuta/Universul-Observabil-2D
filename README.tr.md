# Gözlemlenebilir Evren 2D · v5.12.4 · Düz Dünya Sürümü™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 6.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tamamen çevrimdışı

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gözlemlenebilir evrenin logaritmik ölçekli etkileşimli 2B haritası; 112 katalog girdisi (111 gökada + kozmik arka plan ışımasının CMB'si) içerir — hicivli bir "Düz Dünya" sürümü olarak.

**Canlı uygulama:** https://chiuta.github.io/Universul-Observabil-2D/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Gözlemlenebilir evreni logaritmik ölçekte, düz bir disk olarak gösteren tek dosyalı bir uygulama (`index.html`, canvas + JavaScript); 111 gökada (artı CMB arka planı = 112 girdi), kozmik ufuklar ve JWST verileri içerir (uygulamadaki katalog Mayıs 2026 tarihlidir; gösterilen rekor: MoM-z14, z=14,44, 11 Ekim 2026'da yeniden kontrol edildi). "Düz Dünya™" sürümü mizahi/hicivlidir; uygulama ayrıca düz Dünya kuramını çürüten bir bölüm ve simülasyonun sınırlarına ilişkin bir bölüm içerir.

## Özellikler

- Gezinme: yakınlaştırma (kaydırma, +/-), kaydırarak taşıma, görünümü sıfırlama, gezinmeyi geri alma (Z), yan menü.
- Görsel katmanlar (etiketler, ızgara, halkalar, filamanlar, ısı haritası, kütleçekimsel gruplar, tayf kipi vb.) ve renk körlüğü düzeltmeleri (deuteranopi, protanopi, tritanopi, akromatopsi).
- Cetvel (M): A ve B gökadaları harita üzerinde tıklayarak veya adıyla seçilir (listeli, klavyeyle kullanılabilir alanlar); "Sonucu kopyala" düğmesi vardır.
- Gökada arama, rastgele gökada, sık kullanılanlar (CSV dışa aktarımıyla), 112 girdinin (111 gökada + CMB) CSV dışa aktarımı.
- Rehberli tur, yerel liderlik tablolu Kozmik test, "10'un kuvvetleri", ölçek karşılaştırıcı, bölünmüş ekran, Andromeda simülasyonu, "Biliyor muydunuz…", ölçüm aracı, istatistikler.
- Açma/kapama düğmeli ve ses seviyeli uyarlanabilir film müziği (Web Audio).
- PNG dışa aktarma ve yazdırma; tam durumu içeren kalıcı bağlantı (`#s=...`).
- Yerleşik rehber: Giriş, Gezinme, Görsel katmanlar, Uzaklık rekorları zaman çizelgesi, Düz Dünya, Sözlük, Sık sorulan sorular, Simülasyonun sınırları, Sürüm geçmişi, Katkılar ve kaynaklar.
- 8 dilde arayüz (RO, EN, FR, IT, ES, PT, DE, HU).
- **Diller:** rehber (10 dosya), 112 gökada açıklaması, 25 "Biliyor muydunuz?" bilgisi, tur anlatımları, On'un Kuvvetleri, zaman çizelgesi işaretçileri, öğretmen kipi, 8 Mayıs etkinlik iletisi, A3 poster satırları ile testteki ve karşılaştırıcıdaki açıklamalar 8 dilde mevcuttur. Olduğu gibi bırakılanlar: v5.8 ve öncesinin sürüm geçmişi (İngilizce kalmıştır; rehberdeki bir not bunu belirtir), başlıktaki uygulama adı, özel adlar ve kaynaklar. Çeviriler otomatiktir; ana dili konuşan biri tarafından gözden geçirilmesi önerilir.
- Üst üste binecek etiketler otomatik olarak atlanır (daha yüksek yakınlaştırmada görünürler).

## Kullanım kılavuzu

1. İlk ziyarette kısa bir öğretici görünür; atlayabilirsiniz ("Öğreticiyi atla").
2. Gezinme: yakınlaştırmak için kaydırın, taşımak için sürükleyin, **R** sıfırlar, **Z** önceki konuma döndürür.
3. Arama, Tur, Test, Powers×10, Ölçek, Andromeda, Bölünmüş Ekran, Biliyor muydunuz, Ölç, Sık Kullanılanlar, İstatistikler, Rastgele, PNG Dışa Aktar için ☰ menüsünü açın veya üst çubuğu kullanın.
4. Tuşlar: **/** arama, **R** sıfırlama, **L** etiketler, **S** ses, **C** ölçek karşılaştırıcı, **H** ısı haritası, **P** PNG dışa aktarma, **T** tur, **M** ölçüm, **Q** test, **D** rastgele gökada, **F** sık kullanılanlar, **G** kütleçekimsel gruplar, **N** dil değiştirme, **O** On'un Kuvvetleri, **X** bölünmüş ekran, **A** Andromeda simülasyonu, **Z** gezinmeyi geri alma, **`** yan menü, **?** kısayol listesi, **Esc** panelleri kapatır.
5. Dil: **N** tuşu (diller arasında dolaşır) veya çubuktaki dil menüsü.
6. Renk körlüğü: kipi katmanlar panelinden seçin (Normal, Deuteranopi, Protanopi, Tritanopi, Akromatopsi).
7. Kaydetme: sık kullanılanlar için yıldız ⭐, "⬇ Export favorites CSV", "⬇ Export CSV (112 entries)" veya "📸 Export PNG".

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage` — `universul-observabil-2d.lang` (dil), `universul-observabil-2d.favs` (sık kullanılanlar), `universul-observabil-2d.prefs` (tercihler: renk körlüğü, katmanlar, ses, ses seviyesi) ve ayrıca test puanları; `sessionStorage` — `tut_done`, `uv_eventGreetingShown`. Uygulama, hiçbir şeyin bir sunucuya gönderilmediğini belirtir (arka ucu yoktur).
- **Service worker:** dosyada bir blob'dan service worker kodu vardır, ancak tarayıcılar `blob:` üzerinden service worker kaydını reddeder; pratikte etkin değildir. Uygulama, bir önbellek sayesinde değil, yerel tek bir dosya olduğu için çevrimdışı çalışır.
- **Ağ:** Üçüncü taraf hizmetlere yönelik veri `fetch` çağrısı bulamadım. alexio.tf, ares.org.ro, Buy Me a Coffee, Wikipedia, ADS ve ESA Sky bağlantıları yalnızca tıklandığında açılır. Meta etiketleri (Open Graph, önizleme görseli) alexio.tf'yi gösterir; çalışma zamanında etkisi yoktur.

## Not: hicivli sürüm

**Sürüm anahtarı (v6.0):** üst çubuktaki 🔬 düğmesi, hicivli "Düz Dünya™" sürümü ile Gök Kubbe'yi, Buz Duvarı'nı, NASA Gizli Genel Merkezi'ni, Uzay Kaplumbağası'nı, Düzlük Endeksi'ni, kayan yazıyı, şakaları ve dışa aktarımlardaki parodi filigranını kaldıran **bilimsel sürüm** arasında geçiş yapar. Anahtar penceresi her düzeltmeyi açıklar (7 madde; tam metin Romence ve İngilizce, başlıklar ve tek satırlık düzeltmeler 8 dilin hepsinde). Seçim hatırlanır; adreste `?ed=sci` / `?ed=sat` bunu zorlar. Astronomik veriler iki sürümde de aynıdır.

"Düz Dünya™" sürümü hicivlidir. Gök Kubbe, Buz Duvarı, "NASA Komplosu" ve Uzay Kaplumbağası ögeleri kurgusaldır; gökadalar ve uzaklıklar katalogdakilerdir. Açılıştaki uyarıya ek olarak sayfa artık üst çubukta (mobilde de) kalıcı olarak "SATIRĂ · SATIRE" etiketini gösterir.

**Kalıcı başlık (6.1.0).** "PĂMÂNT PLAT™ = SATIRĂ · FLAT EARTH™ = SATIRE" yazılı sabit bir şerit artık hicivli sürümde her zaman görünür (kapatılamaz); Dünya yuvarlaktır, yalnızca harita düzdür. Hiçbir hicivli öge bulunmayan Bilimsel Sürümde gizlidir.

## Veriler ve kaynaklar
"Rekor" iddiaları (MoM-z14, z = 14,44) **katalog tarihi (Mayıs 2026) itibarıyla geçerlidir, 11 Ekim 2026'da yeniden kontrol edilmiştir** ve aşılabilir. Kaynak: Naidu ve ark., arXiv:2505.11263 (Mayıs 2025 ön baskısı; Ocak 2026'da Open Journal of Astrophysics'te yayımlandı). EGS-z11-R0 girdisi (Mart 2026, arXiv:2603.15841; Mart 2026'da phys.org tarafından da bildirildi) ayrıntılı olarak bağımsız biçimde doğrulanmamıştır. Uzaklıklar, uygulamanın kataloğundan alınmış yaklaşık değerlerdir (ΛCDM, Planck 2018) ve eğitim amaçlıdır. Atıf künyesi artık bir DOI içermemektedir (uygulamanın henüz bir DOI'si yoktur). Gökada başına kaynakça: tamamlanmaktadır.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internetsiz çalışır. Uygulama internetsiz de işlevsel kalır (blob service worker etkin değildir).

## Seri genelinde katalog boyutları (2.0.1)

- **Sayılar.** Hub: 112 girdi (1B kataloğunun kopyası, özdeş). 1B: 112. 2B: 112 (111 gökada + CMB ufku; bazı metinler 111 der). 3B: 118 (açıklamalarda "115'ten fazla"). Sayılar, bir sayım hatasından değil, katalogların ayrı olmasından dolayı farklıdır.
- **Birleştirilmedi.** 3B'nin farklı yapıda kendi kataloğu vardır (RA saat cinsinden, başka adlar ve yazımlar), bu yüzden adları 1B/2B ile yalnızca kısmen örtüşür. Tek bir ortak dosyada birleştirme yapılmadı: her uygulama ortak bir derleme adımı olmayan tek bir çevrimdışı dosyadır ve birleştirme, burada doğrulama imkânı olmadan üç uygulamadaki verileri değiştirirdi. Yazara bildirildi.
- **1B ↔ 2B çelişkisi (28.10.2026'da çözüldü; kaynaklar ve formüller hub'ın `docs/DISCREPANTE.md` dosyasında).** 8 uzaklık (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) artık iki uygulamada da tek bir kurala uyar: d = lb = lookback(z), Mly cinsinden, düz ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z en az 2 kaynakla doğrulanmıştır; 2B, 1B değerlerini benimsedi (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Andromeda'nın (M31) kırmızıya kayması her ikisinde de −0,001'dir (M31 maviye kaymıştır, −301 km/s). "Perseus (BCG IC 310)" etiketi "IC 310 (Perseus)" oldu: IC 310 en parlak küme gökadası değildir (o NGC 1275'tir, ayrı bir girdi).

## JWST rekorları yeniden doğrulandı (27.10.2026)

- **MoM-z14:** z = 14,44, spektroskopik olarak doğrulanmış en uzak gökada olmayı sürdürüyor (Naidu ve ark., arXiv:2505.11263; Ocak 2026'da Open Journal of Astrophysics'te yayımlandı).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani ve ark. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws ve ark. 2025, arXiv:2409.20549), bununla tutarlıdır. Katalog NIRSpec değerini korur; ALMA değeri açıklamada belirtilmiştir.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan ve ark., arXiv:2601.11515, Ocak 2026): uzaklıkta dördüncü, rekor değil. Kataloğa eklenmedi (koordinatları doğrulanmadı), yalnızca MoM-z14 notunda anıldı.

## 8 dilde JWST notları ve tutarsızlıklar (6.2.0)

- 27 Ekim 2026'da yeniden kontrol edilen JWST notları (JADES-GS-z14-0 için ALMA [OIII] 88 µm, z = 14,1793; MoM-z14 notunda PAN-z14-1) artık fr/it/es/pt/de/hu dillerinde de **metinde işaretlenmiş makine çevirileri** olarak mevcuttur; çeviri anahtarları değiştirilmedi (`tests/jwst-notes.test.mjs`).
- 1B'ye karşı tutarsızlıklar (8 uzaklık, Andromeda'nın z işareti) üretilmiş bir tablodadır: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Hiçbir değer seçilmedi** (NED/SIMBAD oturumda erişilemezdi); 2B değerleri, kataloğun kendi z değerinden hesaplanan lookback ile uyuşmuyor (1B değerleri uyuşuyor) — bu aritmetik bir gözlemdir, **bir kaynak değil**.
- Katalogları tek bir ortak dosyada birleştirme: yapılmadı.

## Geçmiş / Değişiklik günlüğü

### 6.2.2 — 2026-10-28
- Katalog uzaklıkları z ve kaynaklarla hizalandı (gözden geçirme 4): 3C 273 2.440→2.050, Mrk 421 397→430, 3C 279 5.800→5.470, PKS 2155-304 1.400→1.550, TON 618 10.400→10.840, MACS J0025 5.200→5.810, NGC 1277 220→240 Mly (z 0,0169). "RXCJ0232 (Pandora)" iki kümeyi karıştırıyordu: artık "Abell 2744 (Pandora)" (RA 3,59°, Dec −30,4°, z 0,308, 3.620 Mly; çeviri anahtarları yeniden adlandırıldı). Stephan'ın Beşlisi, NGC 4874 ve Arp 220 kontrol edildi ve değişmedi; NGC 1275 çözümsüz kalıyor (tek kaynak). Ayrıntılar ve URL'ler: `docs/DISCREPANTE.md`.


### 6.2.1 — 2026-10-28
- Katalog z ve kaynaklarla hizalandı: NGC 1132 1020→330, IC 310 780→270, 3C 48 5200→4150, Abell 370 5900→4200, CL 0024+1654 5500→4400, SDSS J1004+4112 7000→10050, IC 4296 130→180, Abell 1689 7200→2330 Mly; Andromeda'nın z'si artık −0,001 (maviye kayma); "IC 310 (Perseus)" etiketi; `tests/catalog.test.mjs` ve `tests/blueshift.test.mjs` testleri.


### 6.2.0 — 2026-10-27
- JWST notları 6 dile makine çevirisiyle aktarıldı; `docs/DISCREPANTE.md`.


### 6.0.0 — 2026-10-26
- Hiciv ⇄ bilimsel sürüm anahtarı, her düzeltme açıklanmış olarak; dışa aktarımlar (PNG, A3 poster) etkin sürümün işaretini taşır.

### 5.12.10 — 2026-10-23
- Sağlamlık: `localStorage` içindeki bozuk tercihler, sık kullanılanlar ve test liderlik tablosu uygulamayı bozmak yerine yok sayılır; uç değerli veya geçersiz `%` içeren #g=… bağlantıları artık çizimi bozmaz (yakınlaştırma/kaydırma sınırlandı); başlıkta ve Rehber'de gösterilen sürüm yeniden gerçek sürümdür.

### 5.12.9 — 2026-10-23
- fff-kit 1.2.0: tarayıcı anahtarları artık uygulama önekini taşır (`universul-observabil-2d.lang`, `.favs`, `.prefs`); eskileri (`uv_lang`, `uv2d_favs`, `uv2d_prefs_v1`) başlangıçta, eski bir .fff.json yedeği içe aktarıldıktan sonra da, otomatik olarak taşınır. "Bağlantıyı kopyala" yedek yolu artık tarayıcının yerel istemini değil, arayüz dilinde erişilebilir bir iletişim kutusunu kullanır.

### 5.12.7 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 5.12.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması.

### 5.12.5 — 2026-10-22
- Gerçekten çevrimdışı: bozuk satır içi service worker (sayfayı asla önbelleğe alamayan blob: URL'si) gerçek bir sw.js ile (arka planda yeniden doğrulamalı önce-önbellek) ve bir web manifestosu ile simgelerle değiştirildi; uygulama artık ilk ziyaretten sonra ağsız açılıyor ve yüklenebiliyor. QR üreteci de önceden önbelleğe alınır.
- Erişilebilirlik: sayfada artık tam olarak bir H1 var (başlık çubuğu); karşılaştırma arama alanı, zaman çizelgesi hız kaydırıcısı ve iki bölünmüş görünüm kaydırıcısı ekran okuyucularca duyurulan adlara sahip (8 dil); aralık kaydırıcıları 24 px dokunma hedeflerine sahip.
- Dışa aktarılan PNG görüntüleri artık (arayüz dilinde) “PARODY · Flat Earth Edition™ — the Earth is not flat” işaretini taşır; böylece bir görüntü bağlamından koparılarak alıntılanamaz.
- Mobil: tüm arayüz metinleri en az 12 px.

- 5.12.4 — 2026-10-22: kalan Romence gökada adları (Samanyolu, Üçgen, Puro, Fırıldak, Girdap, İğne, Kara Göz, Ayçiçeği, Antenler, Havai Fişekler, Kurşun, Anka, Mercek, Büyük Köpek Cüce, CMB Ufku ve daha fazlası) ile haritadaki kütleçekimsel grup etiketleri artık 8 dilin hepsinde çevrilmiştir; iç anahtarlar değişmedi.
- 5.12.3 — 2026-10-22: iki Magellan Bulutu etiketi (LMC/SMC) artık 8 dilin hepsinde çevrilmiştir (kısaltmalar korundu); üst çubuk başlığı (OBSERVABLE UNIVERSE · 2D) ve PNG dışa aktarma başlığı arayüz dilini izler; hiciv etiketi artık fr/it/es/pt/de/hu dillerinde sözcüğü tekrarlamaz.
- 5.12.2 — 2026-10-22: arayüz artık Romence ve İngilizcede de eksiksizdir (kenar çubuğu, kısayollar, kayan yazı, araç ipuçları ve aria-label'lar artık iki dili karıştırmaz); sayfa başlığı ve meta açıklamaları arayüz dilini izler.

### 5.12.1 — 2026-10-19
- Rehber, gökada açıklamaları, "Biliyor muydunuz?" bilgileri, tur, On'un Kuvvetleri, zaman çizelgesi işaretçileri, öğretmen kipi ve A3 poster fr, it, es, pt, de, hu dillerine çevrildi; bunların "ro/en dillerinde kaldığı" yönündeki yanlış ifade düzeltildi.

### 5.11.0 — 2026-10-19
- Gökada panelinde "📏 1D AXIS ↗" düğmesi (aynı gökada, geçerli dil); `#g=` kalıcı bağlantısı `gn` korumasını kabul eder.

### 5.10.0 — 2026-10-14
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 — sürüm 5.9.4
- 5.9.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü tur) — sürüm 5.9.3
- Cetvel: ad kısmi eşleştirmesi (Enter'da/alandan çıkışta), eşleşme olmadığında veya birden çok olduğunda net bir iletiyle.
- Destek widget'ı ilk uyarı görüntülenirken gizlenir (360 px'te RO/EN düğmesini örtüyordu). CSP: karma yeniden hesaplandı.

### 11 Ekim 2026 (ikinci tur) — sürüm 5.9.2
- Cetvel: A/B gökadalarını ad ile seçme (haritaya tıklamadan) ve "Sonucu kopyala"; metinler artık "112 gökada" yerine "111 gökada" (+ CMB = 112 girdi) der; rehberde RO/EN geçmişi; CSP: karma yeniden hesaplandı.

### 11 Ekim 2026
- Sürüm 5.9.1 (başlık, meta, JSON-LD, `VERSION`, SW önbelleği, yerleşik rehber — RO/EN geçmişi).
- Betik etiketinin kapanışını harfi harfine içeren bir yorum düzeltildi: ~3 KB kod (mobil çubuk düğme durumu, çekmece için odak tuzağı) sayfada metin olarak görünüyor ve çalışmıyordu; aynı kusur 360 px'te yatay kaydırmaya yol açıyordu.
- Cetvel ve mobilde dokunma, basılan noktadaki gökadayı bulur; üst üste binmeyen etiketler; Buy Me a Coffee hapı artık mobil çubuğu örtmez.
- Erişilebilirlik: `<main>`, uyarı için iletişim kutusu, çekmece için gezinme, bölge olarak kayan yazı; axe-core 1280 ve 360 px'te 0 ihlal.
- Güvenlik: 87 satır içi `on*` özniteliği devredilmiş işleyicilerle (`data-onclick` vb., `eval` olmadan yorumlanır) değiştirildi; CSP, betik için SHA-256 karması kullanır, `script-src` içinde `'unsafe-inline'` yoktur.
- Altbilgi "111 gökada" derken başka yerlerde "112" yazıyordu: artık "112 girdi (111 gökada + CMB)".

**11.10.2026'da doğrulanan kaynaklar:** Wikipedia — En uzak astronomik nesnelerin listesi (MoM-z14, z=14,44, güncel spektroskopik rekor; daha yüksek fotometrik z'li adaylar doğrulanmamış kalır); phys.org, 2026-03 (EGS-z11-R0, z≈11,45).

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

Denetim: 2026-10-10 — dosyadaki tek `fetch`, blob service worker içindedir (GET önbelleği, aynı kaynak; CSP `connect-src 'self'`); üçüncü taraflara veri çağrısı yoktur. Hiciv, ilk açılışta açıkça belirtilir ("hicivli ve eğitici… Düz Dünya değildir"). Katalogdaki veriler (JWST rekoru MoM-z14, z=14,44 dahil) yazarın içeriğinden gelir ve bu denetimde bağımsız olarak doğrulanmamıştır. Erişilebilirlik düzeltmeleri: viewport (yakınlaştırmaya izin verilir), filtre kaydırıcıları için etiketler.

## Haklar ve atıf
Uygulama ve kod yazara aittir (MIT lisansı, bkz. `LICENSE`). Astronomik veriler kamuya açık yayınlardan ve kataloglardan gelir; üçüncü taraf materyallerin hakları sahiplerine aittir ve MIT lisansı bunları kapsamaz. Bir hak sahibiyseniz veya adı geçen bir kişiyseniz ve bir şeyin düzeltilmesini ya da kaldırılmasını istiyorsanız alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf. Uygulama, yazara ARES (ares.org.ro) ve Centrul StrING ile birlikte atıf yapar.

## İngilizce özet

Logaritmik ölçekte, 111 gökadalı (artı CMB arka planı = 112 girdi), JWST verili (katalog Mayıs 2026 tarihli), turlu, yerel liderlik tablolu testli, On'un Kuvvetleri, bölünmüş ekran, Andromeda simülasyonu, renk körlüğü kipleri, CSV/PNG dışa aktarımı ve yerleşik rehberli hicivli "Düz Dünya Sürümü" içeren, gözlemlenebilir evrenin tek dosyalı etkileşimli 2B haritası. 8 dil. Tercihler localStorage'da saklanır; üçüncü taraflara veri isteği yoktur. MIT lisansı.

Tur 3: 2026-10-11 — "katalog tarihi itibarıyla" ifadesi, rehberden yer tutucu DOI kaldırıldı, filtre kaydırıcıları için iki dilli etiketler.
