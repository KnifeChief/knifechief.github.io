# AI Yerel Test Kayıtları (`AItest.md`)

## 2026-12-02 — Hata Düzeltmeleri Sonrası Yerel Test

**Test Ortamı:**
- Çalışma ortamı (VM) üzerinde `python3 -m http.server` ile yerel HTTP sunucusu başlatılarak `http://127.0.0.1` üzerinden tüm sayfalar ve statik dosyalar test edildi.
- Tarayıcı testi için **Playwright (Headless Chromium)** kullanıldı.

### 1. HTTP Durum Kontrolleri
Tüm HTML, CSS, JS ve görsel dosyaları `200 OK` döndürdü:
- `index.html` → `200`
- `navbar.html` → `200`
- `abdest.html` → `200`
- `admin311087.html` → `200`
- `incelemeler.html` → `200`
- `Halloween.html` → `200`
- `css/yazi.css` → `200`
- `java/app.js` → `200`
- `java/indexhelper2.js` → `200`
- `img/vesika1.jpeg`, `img/cat.png`, `img/muslimcat.jpeg`, `img/muslimcat2.jpeg`, `img/welldonecat.jpeg` → `200`

### 2. JavaScript Sözdizimi Kontrolleri
- `node --check java/app.js` → Başarılı (hata yok)
- `node --check java/indexhelper2.js` → Başarılı (hata yok)

### 3. Headless Tarayıcı (Playwright) Doğrulamaları
- **`index.html`:**
  - Navbar (`nav.ust-menu`) yüklendi: `nav_loaded=True`
  - Sayfa JS hatası (`pageerror`): `0`
  - `.projeler-grid` sayısı: `1` (içinde `2` adet `.proje-karti`)
  - `.proje-durum.durum-pasif` rozeti: `1` (Quackua kartında aktif)
  - Kasıtlı boş link (`a.proje-ikon[href=""]`): `1` (korundu)
  - Hamburger menü açılma testi (`#hamburger-btn` → `#kisisel-menu.goster`): `True`
  - Admin şifre modalı açılma testi (`#knifechief-logo` → `#sifre-modal` görünür): `True`
- **`incelemeler.html`:**
  - Navbar yüklendi: `nav_loaded=True`, sayfa JS hatası: `0`
  - `oyun` filtresi tıklandığında görünen kart sayısı: `1`
- **`abdest.html`:**
  - Navbar yüklendi: `nav_loaded=True`, sayfa JS hatası: `0`
- **`Halloween.html`:**
  - Navbar yüklendi: `nav_loaded=True`, sayfa JS hatası: `0`
- **`admin311087.html`:**
  - Navbar yüklendi: `nav_loaded=True`, sayfa JS hatası: `0`

---

## 2026-12-02 — Halloween (Pumpkin Escape) Geniş Harita ve Oynanabilirlik Testi

**Test Ortamı:**
- Yerel HTTP sunucusu (`python3 -m http.server`) + **Playwright (Headless Chromium)** üzerinde gerçek klavye girdileri (`D`, `S`, `R`) ve tüm 10 harita için BFS erişilebilirlik / çarpışma doğrulaması.

### 1. 10 Harita Geometri ve Erişilebilirlik Doğrulaması (BFS)
Tüm bölümler için `startValid: True`, `pumpkinsReachable: 3/3`, `finishReachable: True`, `ghostWallOverlap: 0` doğrulandı:
1. **İlk Kaçış** (`1150x600`) — Geçti
2. **Mezarlık Koridoru** (`1300x700`) — Geçti
3. **İkili Devriye** (`1400x750`) — Geçti
4. **Dar Geçitler** (`1500x800`) — Geçti
5. **Lanetin Sarmalı** (`1400x900`) — Geçti
6. **Çapraz Av** (`1500x850`) — Geçti
7. **Zikzak Zindanı** (`1600x800`) — Geçti
8. **Kesişen Yollar** (`1600x900`) — Geçti
9. **Hayalet Tüneli** (`1700x800`) — Geçti
10. **Cehennem Labirenti** (`1800x1000`) — Geçti

### 2. Oynanış ve Kamera Takibi Testi
- Bölüm 1 başlatıldı; `D+S` tuşları ile hareket edildiğinde oyuncunun `(50, 280)` → `(192.5, 422.5)` konumuna ilerlediği ve kameranın `y: 40 → 99.77` olarak kareyi akıcı biçimde takip ettiği doğrulandı.
- `R` tuşu ile hızlı yeniden başlatmanın oyuncuyu başlangıç noktasına `(50, 280)` döndürdüğü doğrulandı.
- Tüm 10 bölüm sırayla yüklendi; toplam sayfa JS hatası (`pageerror`): `0`.

---

## 2026-12-03 — Güvenli Admin Paneli ve JSON CMS Testi

**Test Ortamı:**
- Node.js birim testi (`spotify-backend/api/admin.js` handler) + Yerel HTTP sunucusu (`python3 -m http.server`) + **Playwright (Headless Chromium)**.

### 1. Backend (`spotify-backend/api/admin.js`) Doğrulaması
- `node --check` sözdizimi kontrolleri (`admin.js`, `app.js`, `indexhelper2.js`) hatasız geçti.
- Yanlış şifre ile `login` → `401`
- Doğru şifre ile `login` → `200` ve imzalı HMAC token
- Geçerli token ile `verify` → `200`
- Geçersiz token ile `verify` → `401`

### 2. Tarayıcı (Playwright) E2E Doğrulaması
- **`index.html`:** `data/site.json` yüklendi (`hero='Samed Çoban'`, `cards=2`, `quackua_empty=1`).
- **`incelemeler.html`:** `data/incelemeler.json` yüklendi (`total=3`), `dizi` filtresi `1` kart gösterdi.
- **`admin311087.html` (Yetkisiz Erişim):** Token yokken giriş kapısı (`#panel-giris`) görünür, yönetim paneli (`#panel-icerik`) gizli doğrulandı.
- **Tam Akış (Logo → Giriş → İnceleme Ekle → Kaydet):** Sahte `/api/admin` yanıtıyla `Knife Chief` logosundan giriş yapılıp `admin311087.html` paneline geçildi, `İncelemeler` sekmesinden yeni inceleme eklendi ve `target: 'incelemeler'` (`4` öğe) olarak başarıyla gönderildi.
- Toplam sayfa JS hatası (`pageerror`): `0`.

---

## 2026-12-03 — Oyun Ekranında Fare Yıldız İzi Testi
- `Halloween.html` üzerinde Playwright ile test edildi:
  - Fare `.oyun-kapsayici` içindeyken oluşan `.yildiz-izi` sayısı: `0`
  - Fare `.oyun-kapsayici` dışına çıktığında oluşan `.yildiz-izi` sayısı: `2`
  - Sayfa JS hatası (`pageerror`): `0`

---

## 2026-12-03 — Hakkımda Baloncukları (`HTML`, `JS`, `CSS`, `C#`) Testi
- `index.html` üzerinde Playwright ile masaüstü (`1280x800`) ve mobil (`390x844`) görünümler test edildi:
  - 4 baloncuk (`HTML`, `JS`, `CSS`, `C#`) iki görünümde de çakışmasız (`bubble_overlaps=0`) yerleşti.
  - `JS` baloncuğuna tıklama animasyonu (`opacity: 0` patlama) doğrulandı.
  - Sayfa JS hatası (`pageerror`): `0`

---

## 2026-12-03 — Tam Mobil Entegrasyon & Oyun Sürükleme Barı Testi
- Playwright ile **`390x844`** ve **`360x740`** mobil ekranlarda tüm sayfalar (`index.html`, `incelemeler.html`, `Halloween.html`, `abdest.html`, `admin311087.html`) test edildi:
  - Tüm sayfalarda `docOverflow: False`, `bodyOverflow: False` ve `pageerror: 0` doğrulandı (`Halloween.html` üzerindeki önceki yatay taşma tamamen giderildi).
- `Halloween.html` mobil sürükleme barı (`#sanal-joystick`) `390x844` ekranında test edildi:
  - Sürükleme barı görünür: `True`
  - Sürükleme ile oyuncu hareketi: `(50, 280)` → `(155.95, 355.68)`
  - Mobil `↻ Yeniden Başlat` butonu: `(50, 280)` konumuna sıfırladı (`errors=0`).

---

## 2026-12-06 — Ionia (Spirit Blossom) & Classic Kelebek Tema Sistemi Testi
- `node --check java/app.js` ve `node --check java/indexhelper2.js` hatasız geçti.
- Playwright ile masaüstü (`1280x800`) ve mobil (`390x844`) görünümlerde test edildi:
  - Sol üstte Ionia kelebeğinin asimetrik gezinme hareketi (`moved=True`, `overflow=False`) doğrulandı.
  - Ionia kelebeğine tıklama → ekran kaplama → `data-tema="ionia"` → `Knife Chief` yazısının arkasında Ionia figürü (`logoIonia=True`) → sol üste Classic kelebeğinin geçmesi (`next=classic`) doğrulandı.
  - `incelemeler.html` sayfasına geçildiğinde `data-tema="ionia"` kalıcılığı doğrulandı.
  - Classic kelebeğine tıklanınca `classic` temaya geri dönüş (`logoClassic=True`, `next=ionia`, `errors=0`) doğrulandı.
  - Fare kelebeğin üzerine getirildiğinde ışınlanma olmadığı (`hover_jump_px=7.79`), kanat çırpma animasyonunun aktif olduğu (`wing_anim=kanatCirpSol`) ve `errors=0` doğrulandı.
  - Yarı hız ayarı sonrası 500ms uçuş mesafesi (`500ms_flight_dist_px=21.41`, `errors=0`) doğrulandı.
  - Ionia temasında arka plan dairelerinin Spirit Blossom yapraklarına dönüştüğü (`anim=ioniaYaprakSuzul`, `borderRadius=0px 78%`, Classic'te `sagaSolaKay` / `50%`, `overflow=False`, `errors=0`) doğrulandı.
  - Yaprak sıklığı (`classic_visible=6`, `ionia_visible=18`) ve rüzgar animasyonu (`errors=0`) doğrulandı.
  - Yaprak sayısı 2 katına çıkarılarak (`classic_visible=6`, `ionia_visible=36`, `timing=linear`, `errors=0`) doğrulandı.
  - Yaprak süzülme animasyonu estetikleştirildi (`count=36`, `dur=21s`, `timing=ease-in-out`, `errors=0`).
  - İlk tema geçişinde yaprakların sağdan zamanla çıkması doğrulandı (`right: -60px`, `inside_viewport_t0=0`, `inside_viewport_t2500=5`, `errors=0`).
  - Yaprak görünürlüğü ilk seferki canlılığa yükseltildi (`leaf_1_opacity_at_2.2s=0.95`, `errors=0`).
  - Duraksamasız `linear` rüzgar savrulması ve simetrik 18s/24s dalga yerleşimi doğrulandı (`count=36`, `fgTiming=linear`, `fgDur=18s`, `bgDur=24s`, `errors=0`).
  - Gerçek SVG yaprak/taç yaprak grafikleri (`::before` `data:image/svg+xml`) ve ayrılmış rüzgar/salınım animasyonları doğrulandı (`classic_visible=6`, `classic_anim=sagaSolaKay`, `classic_before=none`; `ionia_visible=36`, `liAnim=ioniaRuzgarAkisi`, `liTiming=linear`, `beforeAnim=ioniaYaprakSalinim`, `hasSvg=True`, `overflow=False`, `errors=0`).
  - Sonbahar rüzgarı asimetrik uçuş düzeni doğrulandı (`classic_visible=6`, `ionia_visible=36`, `liAnims=[ioniaRuzgar1..4]`, `beforeAnims=[ioniaYaprakDonus, ioniaYaprakSalinim, ioniaYaprakTitresim]`, `uniqueDurations=36`, `uniqueDelays=36`, `hasSvg=True`, `overflow=False`, `errors=0`).
  - Her yaprağa özgü bireysel çizelge (`ioniaRuzgarOzel` + CSS değişkenleri) ve yarı hız / normal hız dağılımı doğrulandı (`classic_visible=6`, `ionia_visible=36`, `normalSpeed=18`, `halfSpeed=18`, `minDur=14.9s`, `maxDur=46.8s`, `uniquePaths=36`, `overflow=False`, `errors=0`).
  - `5n::before` üzerindeki ışınlanma hatası `alternate-reverse` (`15n` için `reverse`) ile giderildi ve doğrulandı (`leaf5/10/20=alternate-reverse`, `leaf15/30=reverse`, `overflow=False`, `errors=0`).
  - Sağ üst Ghostface kelebeği ve Ghostface teması doğrulandı (`init: sol=ionia, sag=ghostface, solLeftOfProf=True, sagRightOfProf=True`; `ionia: sol=classic, sag=ghostface`; `ghostface: sol=classic, sag=ionia, logoGhost=True, subpage=ghostface, overflow=False, errors=0`).
  - Sağ alt saydam yukarı/aşağı gezinme okları doğrulandı (`upAboveDown=True`, `bottomRight=True`, `y_after_down=800`, `y_after_up=0`, `classic=rgba(255,215,0,0.75)`, `ionia=rgba(244,114,182,0.75)`, `ghostface=rgba(244,244,245,0.75)`, `overflow=False`, `errors=0`).
  - Sayfa yenilendiğinde kelebeklerin ekran dışından süzülerek girmesi ve normal gezinmeye geçmesi doğrulandı (`t0: solX=-96, sagX=1308`, `t2800: solX=88, sagX=1104, solInside=True, sagInside=True, overflow=False, errors=0`).
  - Ghostface kimlik güçlendirmeleri (1-2-3) doğrulandı (`watermarkHasSvg=True`, `watermarkOpacity≈0.065`, `maskParticleSvg=True`, `knifeParticleSvg=True`, `emberBeforeContent=none`, `butterflyHasEnlargedMask=True`, `overflow=False`, `errors=0`).
  - Bıçak SVG'leri yerine eski beyaz sis noktaları (`3n+2`) geri getirildi ve doğrulandı (`maskParticleSvg=True`, `whiteDotBeforeContent=none`, `whiteDotRadius=50%`, `emberBeforeContent=none`, `overflow=False`, `errors=0`).
  - Dinamik kelebek yer değişimi ve `Knife Chief` arkasından eşzamanlı çıkış uçuşu doğrulandı (`S1: ionia/classic/ghostface`, `S2: ghostface/classic/ionia`, `midFlight: cikanHasGhost=True`, `S3: classic/ghostface/ionia`, `reloaded: classic/ghostface/ionia`, `errors=0`).
  - `Knife Chief` arkasından çıkan kelebeğin daha yavaş süzülmesi (`cikanKalkisSure=1480ms`) doğrulandı (`t1650: katmanAktif=True, cikanOpacity=1, logoOpacity>0`, `done: ionia/classic/ghostface`, `errors=0`).
  - Sağ alt oklar için orta hızlı `rAF` yumuşak kaydırma ve seri tıklama koruması doğrulandı (`mid_down=206`, `end_down=800`, `after_spam_down=2418`, `after_spam_up=0`, `errors=0`).
  - Ghostface 4. madde (sinematik vinyet, VHS tarama greni ve *"What's your favorite scary movie?"* alt metni) doğrulandı (`classic: replik=none, after=none`; `ghostface: replik=flex, afterBg=True, overflow=False, errors=0`).
  - Ghostface alt metni `PROJELER` / `HAKKIMDA` butonlarının hemen üstüne taşındı ve doğrulandı (`nameBottom=556`, `repTop=560`, `repBottom=578`, `linkTop=600`, `overflow=False`, `errors=0`).
  - Ghostface alt metnine `asagidanYukari` giriş animasyonu eklendi ve doğrulandı (`t0: anim=asagidanYukari, opacity=0`, `t3200_opacity=1`, `errors=0`).
  - Sol alt Tomb Raider kelebeği ve Tomb Raider teması doğrulandı (`t0: solX=-98, sagX=1308, solAltX=-110`; `init: sol=ionia, sag=ghostface, solAlt=tomb, inBottomLeft=True`; `after_tomb: tema=tomb, sol=ionia, sag=ghostface, solAlt=classic, logoTomb=True, compassSvg=True, subpage=tomb, overflow=False, errors=0`).
  - Sağ alt oklara seri tıklamada sayfanın sabit kalması hatası sürekli `dt` tabanlı hedef takibi ile giderildi ve doğrulandı (`6x60ms down: during=2379, after=2418`; `6x60ms up: during=38, after=0`; `errors=0`).
  - Tomb Raider sarı tonları yerine Antik Yeşim (`#14b8a6`) ve Eskitilmiş Bakır (`#e07a5f`) paletine geçildi ve doğrulandı (`vurgu=#14b8a6`, `ikincil=#e07a5f`, `btnBorder=rgb(20,184,166)`, `butterflyJadeCopper=True`, `overflow=False`, `errors=0`).
  - Tomb Raider teması önceki koyu orman yeşili (`#0d1311`) ve yeşim/zümrüt (`#14b8a6` / `#10b981`) paletine ayarlandı ve doğrulandı (`bg=#0d1311`, `vurgu=#14b8a6`, `ikincil=#10b981`, `butterflyJadeEmerald=True`, `overflow=False`, `errors=0`).
  - Tomb Raider pusula filigranına `N / NE / E / SE / S / SW / W / NW` yön işaretleri eklendi ve doğrulandı (`hasCompassLabels=True`, `opacity=0.11`, `overflow=False`, `errors=0`).
  - Tomb Raider kelebek geçişinde köşelerden uzanan sarmaşıklar (`#kelebek-sarmasik-katmani`) ve kelebek yerine giderken yavaşça dağılma animasyonu doğrulandı (`op_approach=0.796`, `op_disperse=0.664`, `op_done=0`, `tema=tomb`, `errors=0`).
- İncelemeler detay modalı ve gizli Doki Doki Literature Club (`ddlc`) teması Playwright E2E ile doğrulandı:
  - `incelemeler.html`: `5` kart yüklendi (`Doki Doki Literature Club!` dahil), `overflow_incelemeler=False`, `.devamini-oku` tıklanınca `#inceleme-modal-arkaplan.acik` açıldı.
  - `.ddlc-gizemli-mesaj` tıklanınca `ddlc` kelebeğinin `Ana Sayfa` linkine uçup ekranı kaplayarak `index.html` açılışında `Knife Chief` logosuna konması (`data-tema="ddlc"`, `site_ddlc_acik="1"`, `logo_svg_class="kelebek-svg kelebek-svg-ddlc"`), önceki aktif temanın (`classic`) profil fotoğrafının üst-orta bölgesinde çakışmadan gezinmesi (`ust_orta_visible=True`, `ustOrta.bottom <= profil.top`) ve arka planda `sayori.webp`, `natsuki.webp`, `yuri.webp`, `monika.webp` chibi sprite'larının yüklü olduğu doğrulandı (`overflow=False`, `errors=0`).
- Sağ alt **The Eminence in Shadow (`shadow`)** kelebeği ve teması Playwright E2E ile doğrulandı:
  - İlk açılışta `#tema-kelebek-sag-alt-btn` (`data-hedef="shadow"`) `.hero-linkler` ve `.sayfa-yon-oklari` ile çakışmadan güvenli sağ alt alanda görüntülendi.
  - Tıklandığında `data-tema="shadow"`, `localStorage.site_tema="shadow"`, `logoCls="kelebek-svg kelebek-svg-shadow"`, `sagAltNext="classic"`, `.shadow-replik` (`display: block`), `bg=rgb(8, 5, 16)` ve `incelemeler.html` kalıcılığı doğrulandı.
  - `site_ddlc_acik="1"` iken 6 temanın (`['shadow', 'ionia', 'ghostface', 'tomb', 'classic', 'ddlc']`) çakışmasız yer değiştirdiği doğrulandı (`overflow=False`, `errors=0`).






