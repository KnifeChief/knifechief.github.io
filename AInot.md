# AI İlerleme Notları (`AInot.md`)

## 2026-12-02 — Hata Düzeltmeleri ve Dokümantasyon

### Tamamlanan İşler
1. **Kod İncelemesi ve Hata Düzeltmeleri (Kaynak Yapısı Korunarak):**
   - `index.html`: `<head>` içindeki `#sifre-modal` `<body>` içine taşındı; iki ayrı `.projeler-grid` kapsayıcısı tek kapsayıcıda birleştirildi; `class="proje-durum.durum-pasif"` yazım hatası `class="proje-durum durum-pasif"` olarak düzeltildi; kasıtlı boş `href=""` (Quackua) korundu.
   - `navbar.html`: Spotify mini modülündeki kesilmiş SVG `<path>` verisi tam SVG yolu ile düzeltildi.
   - `abdest.html`: `<head>` içindeki `#sifre-modal` `<body>` içine taşındı.
   - `admin311087.html`: `<head>` içindeki `.arkaplan-daireleri` ve `</body>` dışındaki `app.js` etiketi `<body>` içine taşındı.
   - `index.html`, `abdest.html`, `admin311087.html`, `incelemeler.html`, `Halloween.html`: `java/app.js` ile yarış durumuna giren yinelenmiş satır içi `fetch('navbar.html')` kodları temizlendi.
   - `java/indexhelper2.js`: `#hamburger-btn` için null kontrolü eklendi ve Formspree hata durumunda yazı renginin kırmızı (`#ff3333`) olması sağlandı.
2. **Yerel Test ve Kayıt:**
   - Site yerel HTTP sunucusu ve headless Chromium (Playwright) ile test edildi; sonuçlar `AItest.md` dosyasına kaydedildi.
3. **Proje Dokümantasyonu:**
   - `kalıcıözellik.md`, `genel.md`, `AInot.md` ve `AItest.md` dosyaları oluşturuldu.

### Halloween Oyunu (`Halloween.html`) Güncellemesi
1. **Oyun Motoru ve Bug Düzeltmeleri:**
   - Ölüm, zafer, bölüm yükleme ve pencere odak kaybında (`blur`) takılı kalan tuş (`tuslar`) hatası giderildi.
   - `requestAnimationFrame` döngüsüne `deltaTime` (`dt`) eklendi; çapraz hareket hızı normalize edildi; animasyon döngüsü çakışması engellendi.
   - Hayalet ve balkabağı çizimleri `textAlign = 'center'` / `textBaseline = 'middle'` ile gerçek çarpışma kutularıyla (hitbox) tam hizalandı; hayalet sınır taşması düzeltildi.
   - `WASD` yanında Yön Tuşları ve `R` ile hızlı yeniden başlatma desteği eklendi; kilitli kapıya dokununca bilgilendirici uyarı eklendi.
2. **Kamera Takibi ve Geniş Haritalar:**
   - Kareyi akıcı takip eden `kamera` sistemi ve sağ alt köşeye mini harita (`miniHaritaCiz`) eklendi.
   - 10 bölümün tamamı `1150x600` ile `1800x1000` arasında geniş, duvardan geçmeyen hayalet devriyeli ve erişilebilir balkabaklı gerçek haritalar olarak yeniden tasarlandı.
   - Kazanılan yıldızların `localStorage` (`halloween_yildizlar`) ile bölüm seçim ekranında gösterilmesi sağlandı.

## 2026-12-03 — Güvenli Admin Paneli ve JSON CMS Sistemi
1. **Backend (`spotify-backend/api/admin.js`):**
   - `ADMIN_PASSWORD` doğrulaması (timing-safe karşılaştırma), HMAC-SHA256 imzalı oturum token'ı ve `GITHUB_TOKEN` üzerinden `data/site.json` ve `data/incelemeler.json` dosyalarını güncelleyen serverless endpoint eklendi.
2. **Dinamik İçerik (`data/site.json`, `data/incelemeler.json`, `java/app.js`):**
   - Ana sayfa ve incelemeler sayfası JSON dosyalarından dinamik veri okuyacak şekilde güncellendi; kasıtlı boş `Quackua` linki (`href=""`) korundu.
3. **Güvenli Yönetim Paneli (`admin311087.html`, `java/indexhelper2.js`):**
   - İstemci kodundaki sabit şifre (`"1234"`) kaldırıldı; giriş modalı ve `admin311087.html` doğrudan sunucu doğrulamasına bağlandı.
   - Ana Sayfa (metinler, iletişim, hakkımda, çalışmalar, projeler), İncelemeler (yeni inceleme ekleme/düzenleme/silme) ve Diğer Sayfalar sekmeli yönetim arayüzü oluşturuldu.
4. **Oyun Ekranı Fare Yıldız İzi (`java/indexhelper2.js`):**
   - Fare `.oyun-kapsayici` içindeyken yıldız partiküllerinin (`yildiz-izi`) oluşmaması, dışına çıkınca oluşması sağlandı.
5. **Hakkımda Baloncukları (`index.html`, `css/yazi.css`):**
   - `HTML` ve `CSS` baloncuklarına uyumlu konumlarda `JS` (sol alt) ve `C#` (sağ alt) baloncukları eklendi.
6. **Tam Mobil Entegrasyon & Oyun Sürükleme Barı (`Halloween.html`, `css/yazi.css`, `incelemeler.html`, `admin311087.html`):**
   - Tüm sayfalarda `390x844` ve `360x740` mobil ekranlarda yatay taşma ve sabit navbar çakışması giderildi.
   - `Halloween.html` içine mobil ekranlar için dokunmatik sürükleme barı (`#sanal-joystick`) ve mobil yeniden başlat butonu (`#btn-mobil-yeniden`) eklendi.
7. **Ionia (Spirit Blossom) & Classic Kelebek Tema Sistemi (`index.html`, `navbar.html`, `css/yazi.css`, `java/app.js`, `java/indexhelper2.js`):**
   - Sol üst ile profil fotoğrafı arasında asimetrik uçuş yapan tıklanabilir tema kelebeği eklendi.
   - Tıklandığında tam ekran yaklaşıp kaplayan, Spirit Blossom Ionia / Classic temasına geçiş yapan ve ardından asimetrik süzülerek `Knife Chief` yazısının arkasına figür olarak konan koreografi kuruldu.
   - Karşı tema kelebeğinin sol üste geçmesi ve tüm alt sayfalarda tema kalıcılığı (`localStorage`) sağlandı.
   - Kanat çırpma animasyonu gövde eksenine (`view-box`) sabitlenerek belirginleştirildi, uçuş hızı `3/4` sonrası tekrar yarıya (`0.5x`) düşürüldü ve fare üzerine gelince oluşan ışınlanma hatası `dt` tabanlı kesintisiz integrasyon ile giderildi.
   - Ionia teması aktifken arka plan dairelerinin `::before` üzerinde gerçek Spirit Blossom SVG yaprak/taç yaprak grafiklerine dönüşmesi ve 36 yaprağın yarısının normal hızda (`14.9s`–`24.9s`), yarısının yarı hızda (`30.6s`–`46.8s`) olmak üzere her birinin kendine özgü CSS değişkenli uçuş çizelgesi (`ioniaRuzgarOzel`, `--x1..--x3`, `--y0..--y4`) ve kesintisiz `alternate`/`alternate-reverse` salınım animasyonlarıyla sonbahar rüzgarında sıçramasız savrulması sağlandı (`yazi.css?v=20261206n`).
   - Sağ üstte gezinen ikinci tema kelebeği (`#tema-kelebek-sag-btn`) ve **Ghostface** teması (`[data-tema="ghostface"]`) eklendi: Classic (`sol=Ionia`, `sağ=Ghostface`), Ionia (`sol=Classic`, `sağ=Ghostface`), Ghostface (`sol=Classic`, `sağ=Ionia`) eşleşmesi, kemik beyazı/siyah/kan kırmızısı Ghostface kelebeği, bıçak parlaması geçişi, sis/kül parçacıkları ve tüm alt sayfalarda kalıcılık sağlandı (`yazi.css?v=20261206o`, `app.js?v=20261206g`, `indexhelper2.js?v=20261206d`).
   - Sağ alt köşeye temaya göre minimal renk değiştiren saydam yukarı (`#yukari-cik-btn`) ve aşağı (`#asagi-in-btn`) bölüm atlama okları eklendi; zamanlayıcı sıfırlamadan sürekli `dt` tabanlı hedef takibi yapan `requestAnimationFrame` kaydırma ile seri tıklamada bile sayfanın donmadan akıcı ilerlemesi sağlandı (`yazi.css?v=20261207a`, `indexhelper2.js?v=20261207b`).
   - Sayfa yenilendiğinde sol ve sağ kelebeklerin ekran dışından (`-92px` / `alanGenislik + 28px`) süzülerek içeri girip ardından normal gezinme döngüsüne devam etmesi sağlandı (`indexhelper2.js?v=20261206f`).
   - Ghostface temasının kimliği güçlendirildi: ana ekran arkasına nefes alan büyük Ghostface maske filigranı (`.ilk-ekran::before`), süzülen Ghostface maskesi SVG'leri (`3n+1`), eski beyaz sis noktaları (`3n+2`), kan kırmızısı kıvılcımlar (`3n`) ve kelebek merkezindeki büyütülmüş belirgin Ghostface maskesi eklendi (`yazi.css?v=20261206r`, `app.js?v=20261206h`).
   - Tema geçişi dinamik yer değişimine çevrildi: tıklanan kelebek merkeze büyüyüp `Knife Chief` arkasına konarken (`880ms`) önceki aktif kelebek (`#gecis-cikan-kelebek-sarici`) daha yavaş süzülerek (`1480ms`) `Knife Chief` arkasından çıkıp tıklanan bölgeye uçuyor ve diğer taraftaki kelebek sabit kalarak uçmaya devam ediyor; yerleşim `localStorage` (`site_tema_sol` / `site_tema_sag`) ile korunuyor (`indexhelper2.js?v=20261206h`).
   - Ghostface temasına 90'lar korku filmi atmosferi (4. madde) eklendi: `.ilk-ekran::after` üzerinde karanlık sinematik vinyet + hafif VHS tarama greni ve `PROJELER` / `HAKKIMDA` butonlarının hemen üstünde `asagidanYukari` animasyonuyla beliren *"What's your favorite scary movie?"* alt metni (`yazi.css?v=20261206u`).
   - Sol alt köşeye 3. gezinen kelebek (`#tema-kelebek-sol-alt-btn`) ve **Tomb Raider** teması (`[data-tema="tomb"]`) eklendi: Classic sarısından tamamen ayrışan koyu orman yeşili (`#0d1311`), Yeşim (`#14b8a6`) ve Zümrüt (`#10b981`) paleti, 4'lü dinamik yer değişimi (`site_tema_sol_alt`), `N/NE/E/SE/S/SW/W/NW` yönlü antik taş pusula filigranı, mağara vinyeti, yeşim & zümrüt parçacıkları, kelebek geçişi sırasında 4 köşeden uzanıp kelebek yerine giderken yavaşça dağılan sarmaşıklar (`#kelebek-sarmasik-katmani`) ve tüm alt sayfalarda kalıcılık sağlandı (`yazi.css?v=20261207f`, `app.js?v=20261207c`, `indexhelper2.js?v=20261207c`).
   - İncelemeler sayfasına (`incelemeler.html`, `data/incelemeler.json`, `java/app.js`) penceremsi detay modalı (`#inceleme-modal-arkaplan`), **Doki Doki Literature Club!** incelemesi ve içinde tıklanabilir `.ddlc-gizemli-mesaj` eklendi; mesaja tıklanınca çıkan DDLC kelebeği `Ana Sayfa` linkine uçup ekranı kaplayarak `index.html` logosuna konuyor (`ddlc_giris_anim`), önceki aktif tema profil fotoğrafının üst-orta bölgesinde (`#tema-kelebek-ust-orta-btn`) 5'li dinamik takasla geziniyor (`site_ddlc_acik`) ve arka planda indirilen resmi chibi sprite'lar (`img/ddlc/sayori.webp`, `natsuki.webp`, `yuri.webp`, `monika.webp`) uçuşuyor (`yazi.css?v=20261207g`, `app.js?v=20261207d`, `indexhelper2.js?v=20261207d`).
   - Sağ alt köşeye 4. gezinen kelebek (`#tema-kelebek-sag-alt-btn`) ve **The Eminence in Shadow (`shadow`)** teması eklendi: gece siyahı/koyu mor (`#080510` / `#05030b`), Shadow moru (`#a855f7`) ve Kızıl Ay (`#ef4444`) vurguları, `.shadow-replik`, soluk kızıl ay ışığı, yükselen mor mana & kızıl kıvılcım parçacıkları, `shadow-perde` geçişi, 5'li/6'lı dinamik takas (`site_tema_sag_alt`) ve tüm alt sayfalarda kalıcılık sağlandı (`yazi.css?v=20261207n`, `app.js?v=20261207f`, `indexhelper2.js?v=20261207e`).


