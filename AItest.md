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
