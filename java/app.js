// ==========================================
// 1. NAVBAR YÜKLEME VE YÖNETİMİ
// ==========================================
function loadNavbar() {
    console.log("➡️ ADIM 1: Navbar yükleniyor...");
    fetch('navbar.html?v=' + new Date().getTime())
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar-placeholder').innerHTML = data;
            console.log("✅ ADIM 1 BAŞARILI: Navbar HTML sayfaya basıldı.");
            
            updateSpotify();
        })
        .catch(error => console.error("❌ ADIM 1 HATASI (Navbar yüklenemedi):", error));
}

// ==========================================
// 2. SPOTIFY KÖPRÜSÜ (BACKEND BAĞLANTISI)
// ==========================================
const SPOTIFY_IDLE_MS = 90000;
const SPOTIFY_PLAYING_MS = 20000;
let spotifyTimer = null;

async function updateSpotify() {
    if (spotifyTimer) {
        clearTimeout(spotifyTimer);
        spotifyTimer = null;
    }

    let nextDelay = SPOTIFY_IDLE_MS;
    console.log("➡️ ADIM 2: Spotify verisi için Vercel'e istek atılıyor...");
    try {
        const BACKEND_URL = "https://spotify-backend-two-mauve.vercel.app/api/spotify"; 
        
        const response = await fetch(BACKEND_URL);
        console.log("➡️ ADIM 3: Vercel'den yanıt alındı. Durum kodu:", response.status);

        const spotifyModul = document.getElementById("spotify-mini");
        if (!spotifyModul) {
            console.warn("⚠️ UYARI: Navbar içinde id'si 'spotify-mini' olan bir HTML elementi bulunamadı!");
        }

        if (response.status === 200) {
            const data = await response.json();
            console.log("➡️ ADIM 4: Gelen JSON verisi:", data);
            
            if (data.isPlaying) {
                nextDelay = SPOTIFY_PLAYING_MS;
                console.log("🎵 ADIM 5: Şarkı çalıyor ->", data.title, "-", data.artist);
                if(spotifyModul) spotifyModul.style.display = "flex";
                
                const sarkiEl = document.getElementById("nav-sarki");
                const sanatciEl = document.getElementById("nav-sanatci");

                if (sarkiEl) sarkiEl.textContent = data.title;
                else console.error("❌ HATA: HTML içinde id='nav-sarki' elemanı bulunamadı!");

                if (sanatciEl) sanatciEl.textContent = data.artist;
                else console.error("❌ HATA: HTML içinde id='nav-sanatci' elemanı bulunamadı!");

            } else {
                console.log("⏸️ ADIM 5: Şu an şarkı çalmıyor. Modül gizleniyor.");
                if(spotifyModul) spotifyModul.style.display = "none";
            }
        } else {
            console.warn("⚠️ UYARI: Vercel 200 dışında bir durum kodu döndürdü:", response.status);
            if(spotifyModul) spotifyModul.style.display = "none";
        }
    } catch (error) {
        console.error("❌ KRİTİK HATA (Adım 2-5 arası patladı):", error);
        const spotifyModul = document.getElementById("spotify-mini");
        if(spotifyModul) spotifyModul.style.display = "none";
    } finally {
        spotifyTimer = setTimeout(updateSpotify, nextDelay);
    }
}

// ==========================================
// 3. İNCELEMELER SAYFASI FİLTRELEME SİSTEMİ
// ==========================================
function initFilters() {
    const filtreButonlari = document.querySelectorAll('.filtre-btn');
    const incelemeKartlari = document.querySelectorAll('.inceleme-kart');

    if (filtreButonlari.length > 0) {
        filtreButonlari.forEach(buton => {
            buton.addEventListener('click', function() {
                filtreButonlari.forEach(b => b.classList.remove('aktif'));
                this.classList.add('aktif');

                const secilenFiltre = this.getAttribute('data-filtre');

                incelemeKartlari.forEach(kart => {
                    const kartKategorisi = kart.getAttribute('data-kategori');
                    if (secilenFiltre === 'hepsi' || secilenFiltre === kartKategorisi) {
                        kart.classList.remove('gizli');
                    } else {
                        kart.classList.add('gizli');
                    }
                });
            });
        });
    }
}

// ==========================================
// 4. DİNAMİK İÇERİK YÜKLEME (JSON CMS)
// ==========================================
async function loadSiteContent() {
    const isimEl = document.querySelector('.isim-animasyonu');
    const hakkimdaEl = document.getElementById('hakkimda');
    const projelerEl = document.getElementById('projeler');
    if (!isimEl || !hakkimdaEl || !projelerEl) return;

    try {
        const res = await fetch('data/site.json?v=' + Date.now());
        if (!res.ok) return;
        const data = await res.json();

        if (data.hero) {
            if (data.hero.isim) isimEl.textContent = data.hero.isim;
            const epostaLink = document.getElementById('footer-eposta');
            if (epostaLink && data.hero.eposta) {
                epostaLink.textContent = data.hero.eposta;
                epostaLink.href = 'mailto:' + data.hero.eposta;
            }
            const telefonLink = document.getElementById('footer-telefon');
            if (telefonLink && data.hero.telefon) {
                telefonLink.textContent = data.hero.telefon;
                telefonLink.href = 'tel:' + data.hero.telefon.replace(/\s+/g, '');
            }
        }

        if (data.hakkimda) {
            const sol = hakkimdaEl.querySelector('.hakkimda-sol');
            if (sol) {
                const anaBaslik = sol.querySelector('.hakkimda-ana-baslik');
                const altBaslik = sol.querySelector('.hakkimda-alt-baslik');
                if (anaBaslik && data.hakkimda.baslik !== undefined) anaBaslik.textContent = data.hakkimda.baslik;
                if (altBaslik && data.hakkimda.altBaslik !== undefined) altBaslik.textContent = data.hakkimda.altBaslik;

                if (Array.isArray(data.hakkimda.paragraflar)) {
                    sol.querySelectorAll('.hakkimda-metin').forEach(p => p.remove());
                    data.hakkimda.paragraflar.forEach(metin => {
                        const p = document.createElement('p');
                        p.className = 'hakkimda-metin';
                        p.textContent = metin;
                        sol.appendChild(p);
                    });
                }
            }

            const sag = hakkimdaEl.querySelector('.hakkimda-sag');
            if (sag) {
                const uretimBaslik = sag.querySelector('.uretim-baslik');
                if (uretimBaslik && data.hakkimda.calismalarBaslik !== undefined) {
                    uretimBaslik.textContent = data.hakkimda.calismalarBaslik;
                }
                const kapsayici = sag.querySelector('.kutu-kapsayici');
                if (kapsayici && Array.isArray(data.hakkimda.calismalar)) {
                    kapsayici.innerHTML = '';
                    data.hakkimda.calismalar.forEach(item => {
                        const kutu = document.createElement('div');
                        kutu.className = 'uretim-kutusu';

                        const ikon = document.createElement('div');
                        ikon.className = 'ikon-alani';
                        ikon.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>';

                        const icerik = document.createElement('div');
                        icerik.className = 'kutu-icerik';
                        const h4 = document.createElement('h4');
                        h4.textContent = item.baslik || '';
                        const p = document.createElement('p');
                        p.textContent = item.aciklama || '';
                        icerik.append(h4, p);

                        kutu.append(ikon, icerik);
                        kapsayici.appendChild(kutu);
                    });
                }
            }
        }

        if (data.projeler) {
            const baslik = projelerEl.querySelector('.bolum-ana-baslik');
            const altMetin = projelerEl.querySelector('.bolum-alt-metin');
            if (baslik && data.projeler.baslik !== undefined) baslik.textContent = data.projeler.baslik;
            if (altMetin && data.projeler.altMetin !== undefined) altMetin.textContent = data.projeler.altMetin;

            const grid = projelerEl.querySelector('.projeler-grid');
            if (grid && Array.isArray(data.projeler.kartlar)) {
                grid.innerHTML = '';
                data.projeler.kartlar.forEach(kart => {
                    const kartEl = document.createElement('div');
                    kartEl.className = 'proje-karti';

                    const ust = document.createElement('div');
                    ust.className = 'proje-ust';

                    const link = document.createElement('a');
                    link.className = 'proje-ikon';
                    link.setAttribute('href', kart.link ?? '');
                    link.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';

                    const durum = document.createElement('div');
                    const izinliSiniflar = ['durum-tamam', 'durum-suruyor', 'durum-pasif'];
                    const secilenSinif = izinliSiniflar.includes(kart.durumSinif) ? kart.durumSinif : 'durum-pasif';
                    durum.className = `proje-durum ${secilenSinif}`;
                    durum.textContent = kart.durum || '';

                    ust.append(link, durum);

                    const icerik = document.createElement('div');
                    icerik.className = 'proje-icerik';
                    const h3 = document.createElement('h3');
                    h3.textContent = kart.ad || '';
                    const p = document.createElement('p');
                    p.textContent = kart.aciklama || '';

                    const etiketler = document.createElement('div');
                    etiketler.className = 'proje-etiketler';
                    (kart.etiketler || []).forEach(etiket => {
                        const span = document.createElement('span');
                        span.textContent = etiket;
                        etiketler.appendChild(span);
                    });

                    icerik.append(h3, p, etiketler);
                    kartEl.append(ust, icerik);
                    grid.appendChild(kartEl);
                });
            }
        }

        if (data.iletisim) {
            const iletisimBolumu = document.getElementById('iletisim');
            if (iletisimBolumu) {
                const baslik = iletisimBolumu.querySelector('.bolum-ana-baslik');
                const altMetin = iletisimBolumu.querySelector('.bolum-alt-metin');
                if (baslik && data.iletisim.baslik !== undefined) baslik.textContent = data.iletisim.baslik;
                if (altMetin && data.iletisim.altMetin !== undefined) altMetin.textContent = data.iletisim.altMetin;
            }
        }
    } catch (err) {
        console.warn('Site içeriği yüklenemedi, varsayılan HTML kullanılıyor:', err);
    }
}

async function loadReviewsContent() {
    const listeEl = document.getElementById('inceleme-listesi');
    if (!listeEl) return;

    try {
        const res = await fetch('data/incelemeler.json?v=' + Date.now());
        if (!res.ok) return;
        const data = await res.json();

        const baslikAlani = document.querySelector('.sayfa-baslik-alani');
        if (baslikAlani) {
            const h1 = baslikAlani.querySelector('h1');
            const p = baslikAlani.querySelector('p');
            if (h1 && data.baslik !== undefined) h1.textContent = data.baslik;
            if (p && data.altMetin !== undefined) p.textContent = data.altMetin;
        }

        if (Array.isArray(data.incelemeler)) {
            listeEl.innerHTML = '';
            data.incelemeler.forEach(item => {
                const kart = document.createElement('div');
                kart.className = 'inceleme-kart';
                kart.setAttribute('data-kategori', (item.kategori || 'oyun').toLowerCase());

                const etiket = document.createElement('span');
                etiket.className = 'kategori-etiketi';
                etiket.textContent = item.kategoriEtiketi || item.kategori || '';

                const h3 = document.createElement('h3');
                h3.className = 'inceleme-baslik';
                h3.textContent = item.baslik || '';

                const puan = Math.max(1, Math.min(5, Number(item.puan) || 5));
                const yildizlar = document.createElement('div');
                yildizlar.className = 'inceleme-yildizlar';
                yildizlar.textContent = '★'.repeat(puan) + '☆'.repeat(5 - puan);

                const p = document.createElement('p');
                p.className = 'inceleme-metin';
                p.textContent = item.metin || '';

                const a = document.createElement('a');
                a.className = 'devamini-oku';
                a.href = item.link || '#';
                a.textContent = 'Tüm Notları Gör →';

                kart.append(etiket, h3, yildizlar, p, a);
                listeEl.appendChild(kart);
            });
        }
    } catch (err) {
        console.warn('İncelemeler yüklenemedi, varsayılan HTML kullanılıyor:', err);
    }
}

// ==========================================
// SİSTEMİ BAŞLAT
// ==========================================
document.addEventListener("DOMContentLoaded", async () => {
    loadNavbar();
    await loadSiteContent();
    await loadReviewsContent();
    initFilters();
});
