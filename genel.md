# Proje Genel Durumu (`knifechief.github.io`)

Bu repo, **Samed Çoban (Knife Chief)** için hazırlanmış kişisel portfolyo / CV ve yan projeler web sitesidir.

## Sayfa Yapısı ve Özellikler

- **`index.html` (Ana Sayfa / Portfolyo):**
  - Sabit üst menü (`navbar.html` üzerinden dinamik yüklenir) ve arka plan hareketli daire animasyonları.
  - **Classic & Ionia (Spirit Blossom) Kelebek Tema Sistemi:** Sol üstte asimetrik uçan tema kelebeğine tıklandığında tam ekran geçişle tema değişir, kelebek `Knife Chief` yazısının arkasına figür olarak konar ve karşı tema kelebeği sol üstte uçmaya başlar (seçim tüm sayfalarda korunur).
  - Profil fotoğrafı, animasyonlu isim başlığı (`Dancing Script`), "Projeler" ve "Hakkımda" kısayol butonları ve alt kısımda iletişim bilgileri (`mailto:` / `tel:`).
  - `localStorage` (`samed_eposta`, `samed_telefon`) desteği ile admin panelinden güncellenen iletişim bilgilerini gösterebilme.
  - **Hakkımda Bölümü (`#hakkimda`):** Tanıtım metni, "Çalışmalarım" kartı ve tıklanabilir/patlayıp geri gelen yüzen HTML & CSS baloncukları.
  - **Projeler Bölümü (`#projeler`):**
    - *Halloween Escape* (`Halloween.html` — Geliştirilmiş, JS).
    - *Quackua* (`href=""` kasıtlı olarak boş bırakılmış — Geliştirilmemiş, C#).
  - **İletişim Formu (`#iletisim`):** Formspree (`https://formspree.io/f/mzepbwbw`) üzerinden sayfa yenilenmeden `fetch` ile mesaj gönderimi.
  - **Gizli Admin Modalı:** Navbar'daki "Knife Chief" logosuna tıklandığında açılan şifreli giriş penceresi.

- **`navbar.html` (Ortak Üst Menü):**
  - Sol kısımda "Knife Chief" logosu ve **Spotify Mini Modülü** (`spotify-backend` Vercel API'sinden şarkı çalmıyorken 90 saniyede bir, çalıyorken 20 saniyede bir o an çalan şarkıyı çeker).
  - Sağ kısımda sayfa bağlantıları ve kişisel açılır hamburger menü (`abdest.html`, `Halloween.html`, `incelemeler.html`).

- **`incelemeler.html` (İnceleme & Notlar):**
  - Oyun, Dizi, Film kategorilerine göre JS tabanlı filtreleme sistemi (`app.js` içindeki `initFilters`).

- **`Halloween.html` (Halloween / Pumpkin Escape Oyunu):**
  - HTML5 `<canvas>` üzerinde çalışan 10 geniş bölümlü (`1150x600` – `1800x1000`), kareyi takip eden akıcı kamera ve mini harita destekli parkur oyunu.
  - `WASD` + Yön Tuşları + `R` (hızlı yeniden başlatma), mobil cihazlar için dokunmatik sürükleme barı (`#sanal-joystick`), `deltaTime` tabanlı fizik, `localStorage` yıldız kaydı (`halloween_yildizlar`) ve kilitli kapı uyarı sistemi.

- **`abdest.html` (Etkileşimli Kedi Sayfası):**
  - 5 dakikalık geri sayım sayacı, kedi görselleri değişimi, animasyonlu yan kediler ve ses oynatma (`muzik/ilahi.mp3`).

- **`admin311087.html` (Güvenli Yönetim Paneli / CMS):**
  - Vercel `spotify-backend/api/admin.js` üzerinden şifre ve HMAC token doğrulaması ile korunur.
  - **Ana Sayfa**, **İncelemeler** (yeni inceleme ekleme/düzenleme/silme) ve **Diğer Sayfalar** sekmeleriyle `data/site.json` ve `data/incelemeler.json` dosyalarını GitHub API üzerinden doğrudan günceller.

## Veri Dosyaları, Stil ve Betikler
- **`data/site.json` & `data/incelemeler.json`:** Ana sayfa metinleri, projeler ve inceleme kartlarının merkezi JSON kaynakları.
- **`css/yazi.css`:** Tüm site genelindeki karanlık tema (`#111` / `#0a0a0a`), altın sarısı (`#FFD700`) vurgular, animasyonlar, responsive mobil kurallar ve Spotify modülü stilleri.
- **`java/app.js`:** `navbar.html` yükleme (`loadNavbar`), Spotify backend bağlantısı (`updateSpotify`), JSON CMS yükleyicileri (`loadSiteContent`, `loadReviewsContent`) ve incelemeler filtreleme (`initFilters`).
- **`java/indexhelper2.js`:** Fare yıldız izi efekti, özel smooth-scroll, sunucu doğrulamalı admin modal kontrolü, yüzen baloncuk animasyonları, hamburger menü ve Formspree iletişim formu yönetimi.
