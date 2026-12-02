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
