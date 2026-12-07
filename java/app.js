// ==========================================
// 0. TEMA & KELEBEK YARDIMCILARI
// ==========================================
function kelebekSvgOlustur(tema, idOnEk = 'ana') {
    if (tema === 'ionia') {
        return `
        <svg class="kelebek-svg" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="ionia-sol-${idOnEk}" x1="0" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#f9a8d4"/>
                    <stop offset="55%" stop-color="#ec4899"/>
                    <stop offset="100%" stop-color="#2dd4bf"/>
                </linearGradient>
                <linearGradient id="ionia-sag-${idOnEk}" x1="120" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#f9a8d4"/>
                    <stop offset="55%" stop-color="#ec4899"/>
                    <stop offset="100%" stop-color="#2dd4bf"/>
                </linearGradient>
            </defs>
            <g class="kelebek-kanat-sol">
                <path d="M58 46 C44 14, 12 10, 10 34 C8 50, 26 56, 46 54 C30 58, 18 72, 28 84 C38 94, 54 78, 58 60 Z" fill="url(#ionia-sol-${idOnEk})" fill-opacity="0.92" stroke="#fdf2f8" stroke-width="1.4"/>
                <circle cx="30" cy="34" r="4" fill="#2dd4bf" fill-opacity="0.85"/>
                <circle cx="36" cy="70" r="2.8" fill="#fdf2f8" fill-opacity="0.8"/>
            </g>
            <g class="kelebek-kanat-sag">
                <path d="M62 46 C76 14, 108 10, 110 34 C112 50, 94 56, 74 54 C90 58, 102 72, 92 84 C82 94, 66 78, 62 60 Z" fill="url(#ionia-sag-${idOnEk})" fill-opacity="0.92" stroke="#fdf2f8" stroke-width="1.4"/>
                <circle cx="90" cy="34" r="4" fill="#2dd4bf" fill-opacity="0.85"/>
                <circle cx="84" cy="70" r="2.8" fill="#fdf2f8" fill-opacity="0.8"/>
            </g>
            <rect x="57.5" y="34" width="5" height="34" rx="2.5" fill="#fdf2f8"/>
            <path d="M59 35 C55 24, 49 20, 46 22 M61 35 C65 24, 71 20, 74 22" stroke="#2dd4bf" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
    }
    if (tema === 'ghostface') {
        return `
        <svg class="kelebek-svg kelebek-svg-ghostface" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="ghost-sol-${idOnEk}" x1="0" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#f4f4f5"/>
                    <stop offset="52%" stop-color="#27272a"/>
                    <stop offset="100%" stop-color="#09090b"/>
                </linearGradient>
                <linearGradient id="ghost-sag-${idOnEk}" x1="120" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#f4f4f5"/>
                    <stop offset="52%" stop-color="#27272a"/>
                    <stop offset="100%" stop-color="#09090b"/>
                </linearGradient>
            </defs>
            <g class="kelebek-kanat-sol">
                <path d="M58 46 C44 12, 10 10, 9 34 C7 51, 27 57, 46 54 C29 59, 17 73, 27 85 C38 95, 54 78, 58 60 Z" fill="url(#ghost-sol-${idOnEk})" fill-opacity="0.95" stroke="#f4f4f5" stroke-width="1.5"/>
                <path d="M24 27 C30 22, 39 27, 36 37 C34 43, 25 41, 24 27 Z" fill="#09090b" stroke="#dc2626" stroke-width="1"/>
                <circle cx="30" cy="33" r="2.2" fill="#dc2626" fill-opacity="0.9"/>
                <path d="M33 65 C37 62, 41 67, 38 76 C35 79, 31 73, 33 65 Z" fill="#f4f4f5" fill-opacity="0.82"/>
            </g>
            <g class="kelebek-kanat-sag">
                <path d="M62 46 C76 12, 110 10, 111 34 C113 51, 93 57, 74 54 C91 59, 103 73, 93 85 C82 95, 66 78, 62 60 Z" fill="url(#ghost-sag-${idOnEk})" fill-opacity="0.95" stroke="#f4f4f5" stroke-width="1.5"/>
                <path d="M96 27 C90 22, 81 27, 84 37 C86 43, 95 41, 96 27 Z" fill="#09090b" stroke="#dc2626" stroke-width="1"/>
                <circle cx="90" cy="33" r="2.2" fill="#dc2626" fill-opacity="0.9"/>
                <path d="M87 65 C83 62, 79 67, 82 76 C85 79, 89 73, 87 65 Z" fill="#f4f4f5" fill-opacity="0.82"/>
            </g>
            <!-- Belirgin Ghostface Maske Merkez Amblemi -->
            <path d="M60 22 C69 22, 74 30, 72 42 C70 52, 66 64, 60 76 C54 64, 50 52, 48 42 C46 30, 51 22, 60 22 Z" fill="#09090b" stroke="#dc2626" stroke-width="1.2"/>
            <path d="M60 25 C67 25, 70.5 31.5, 69 41.5 C67.5 50.5, 64 60.5, 60 71 C56 60.5, 52.5 50.5, 51 41.5 C49.5 31.5, 53 25, 60 25 Z" fill="#f4f4f5"/>
            <path d="M53.5 35.5 C55.5 32.5, 58.8 34.5, 58.2 39.5 C57.8 42.5, 54 43, 53.2 39.5 Z" fill="#09090b"/>
            <path d="M66.5 35.5 C64.5 32.5, 61.2 34.5, 61.8 39.5 C62.2 42.5, 66 43, 66.8 39.5 Z" fill="#09090b"/>
            <path d="M59 45.5 L60 42.5 L61 45.5 Z" fill="#09090b"/>
            <path d="M60 48.5 C63 48.5, 63.8 53, 62.6 59.5 C61.8 63.5, 60.8 66, 60 66 C59.2 66, 58.2 63.5, 57.4 59.5 C56.2 53, 57 48.5, 60 48.5 Z" fill="#09090b"/>
            <path d="M57.5 22.5 C54 14, 48 12, 44 15 M62.5 22.5 C66 14, 72 12, 76 15" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`;
    }
    if (tema === 'tomb') {
        return `
        <svg class="kelebek-svg kelebek-svg-tomb" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="tomb-sol-${idOnEk}" x1="0" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#2dd4bf"/>
                    <stop offset="52%" stop-color="#0f766e"/>
                    <stop offset="100%" stop-color="#13201d"/>
                </linearGradient>
                <linearGradient id="tomb-sag-${idOnEk}" x1="120" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#2dd4bf"/>
                    <stop offset="52%" stop-color="#0f766e"/>
                    <stop offset="100%" stop-color="#13201d"/>
                </linearGradient>
            </defs>
            <g class="kelebek-kanat-sol">
                <path d="M58 46 C44 13, 11 11, 10 34 C8 51, 27 57, 46 54 C30 59, 18 73, 28 85 C38 95, 54 78, 58 60 Z" fill="url(#tomb-sol-${idOnEk})" fill-opacity="0.94" stroke="#14b8a6" stroke-width="1.5"/>
                <polygon points="27,27 36,34 29,42 21,35" fill="#10b981" fill-opacity="0.9" stroke="#ccfbf1" stroke-width="0.9"/>
                <path d="M32 67 L40 69 L35 77 Z" fill="#5eead4" fill-opacity="0.85"/>
            </g>
            <g class="kelebek-kanat-sag">
                <path d="M62 46 C76 13, 109 11, 110 34 C112 51, 93 57, 74 54 C90 59, 102 73, 92 85 C82 95, 66 78, 62 60 Z" fill="url(#tomb-sag-${idOnEk})" fill-opacity="0.94" stroke="#14b8a6" stroke-width="1.5"/>
                <polygon points="93,27 84,34 91,42 99,35" fill="#10b981" fill-opacity="0.9" stroke="#ccfbf1" stroke-width="0.9"/>
                <path d="M88 67 L80 69 L85 77 Z" fill="#5eead4" fill-opacity="0.85"/>
            </g>
            <!-- Yeşim Kolye & Zümrüt Pusula Gövdesi -->
            <path d="M60 28 L66 44 L60 69 L54 44 Z" fill="#14b8a6" stroke="#34d399" stroke-width="1.3"/>
            <circle cx="60" cy="45" r="3.4" fill="#ccfbf1" stroke="#0f766e" stroke-width="1"/>
            <path d="M58.5 29 C55 20, 49 17, 45 19 M61.5 29 C65 20, 71 17, 75 19" stroke="#34d399" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
    }
    if (tema === 'ddlc') {
        return `
        <svg class="kelebek-svg kelebek-svg-ddlc" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="ddlc-sol-${idOnEk}" x1="0" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#fdf2f8"/>
                    <stop offset="50%" stop-color="#ff7eb6"/>
                    <stop offset="100%" stop-color="#db2777"/>
                </linearGradient>
                <linearGradient id="ddlc-sag-${idOnEk}" x1="120" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#fdf2f8"/>
                    <stop offset="50%" stop-color="#ff7eb6"/>
                    <stop offset="100%" stop-color="#db2777"/>
                </linearGradient>
            </defs>
            <g class="kelebek-kanat-sol">
                <path d="M58 46 C44 13, 11 11, 10 34 C8 51, 27 57, 46 54 C30 59, 18 73, 28 85 C38 95, 54 78, 58 60 Z" fill="url(#ddlc-sol-${idOnEk})" fill-opacity="0.95" stroke="#ffffff" stroke-width="1.5"/>
                <circle cx="30" cy="34" r="4.5" fill="#ffffff" fill-opacity="0.88"/>
                <circle cx="36" cy="70" r="3" fill="#fbcfe8" fill-opacity="0.9"/>
            </g>
            <g class="kelebek-kanat-sag">
                <path d="M62 46 C76 13, 109 11, 110 34 C112 51, 93 57, 74 54 C90 59, 102 73, 92 85 C82 95, 66 78, 62 60 Z" fill="url(#ddlc-sag-${idOnEk})" fill-opacity="0.95" stroke="#ffffff" stroke-width="1.5"/>
                <circle cx="90" cy="34" r="4.5" fill="#ffffff" fill-opacity="0.88"/>
                <circle cx="84" cy="70" r="3" fill="#fbcfe8" fill-opacity="0.9"/>
            </g>
            <!-- Monika Beyaz Kurdele & Kalp Gövde -->
            <path d="M60 35 C52 27, 46 31, 52 38 L60 39 L68 38 C74 31, 68 27, 60 35 Z" fill="#ffffff" stroke="#ff7eb6" stroke-width="1.1"/>
            <rect x="57.5" y="37" width="5" height="31" rx="2.5" fill="#fdf2f8"/>
            <path d="M58.5 34 C55 23, 49 20, 45 22 M61.5 34 C65 23, 71 20, 75 22" stroke="#fbcfe8" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
    }
    if (tema === 'shadow') {
        return `
        <svg class="kelebek-svg kelebek-svg-shadow" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="shadow-sol-${idOnEk}" x1="0" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#c084fc"/>
                    <stop offset="50%" stop-color="#6b21a8"/>
                    <stop offset="100%" stop-color="#090612"/>
                </linearGradient>
                <linearGradient id="shadow-sag-${idOnEk}" x1="120" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#c084fc"/>
                    <stop offset="50%" stop-color="#6b21a8"/>
                    <stop offset="100%" stop-color="#090612"/>
                </linearGradient>
            </defs>
            <g class="kelebek-kanat-sol">
                <path d="M58 46 C44 13, 11 11, 10 34 C8 51, 27 57, 46 54 C30 59, 18 73, 28 85 C38 95, 54 78, 58 60 Z" fill="url(#shadow-sol-${idOnEk})" fill-opacity="0.96" stroke="#a855f7" stroke-width="1.5"/>
                <circle cx="30" cy="34" r="4.2" fill="#ef4444" fill-opacity="0.92"/>
                <path d="M33 66 C38 64, 41 69, 37 76 C34 78, 30 72, 33 66 Z" fill="#c084fc" fill-opacity="0.88"/>
            </g>
            <g class="kelebek-kanat-sag">
                <path d="M62 46 C76 13, 109 11, 110 34 C112 51, 93 57, 74 54 C90 59, 102 73, 92 85 C82 95, 66 78, 62 60 Z" fill="url(#shadow-sag-${idOnEk})" fill-opacity="0.96" stroke="#a855f7" stroke-width="1.5"/>
                <circle cx="90" cy="34" r="4.2" fill="#ef4444" fill-opacity="0.92"/>
                <path d="M87 66 C82 64, 79 69, 83 76 C86 78, 90 72, 87 66 Z" fill="#c084fc" fill-opacity="0.88"/>
            </g>
            <!-- Shadow Garden Kılıç & Hilal Gövde -->
            <path d="M60 27 L64.5 43 L60 72 L55.5 43 Z" fill="#090612" stroke="#c084fc" stroke-width="1.3"/>
            <circle cx="60" cy="43" r="2.8" fill="#ef4444"/>
            <path d="M58.5 29 C55 20, 49 17, 45 19 M61.5 29 C65 20, 71 17, 75 19" stroke="#a855f7" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
    }
    return `
        <svg class="kelebek-svg" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="classic-sol-${idOnEk}" x1="0" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#FFE875"/>
                    <stop offset="55%" stop-color="#FFD700"/>
                    <stop offset="100%" stop-color="#B8860B"/>
                </linearGradient>
                <linearGradient id="classic-sag-${idOnEk}" x1="120" y1="0" x2="60" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#FFE875"/>
                    <stop offset="55%" stop-color="#FFD700"/>
                    <stop offset="100%" stop-color="#B8860B"/>
                </linearGradient>
            </defs>
            <g class="kelebek-kanat-sol">
                <path d="M58 46 C44 14, 12 10, 10 34 C8 50, 26 56, 46 54 C30 58, 18 72, 28 84 C38 94, 54 78, 58 60 Z" fill="url(#classic-sol-${idOnEk})" fill-opacity="0.92" stroke="#1a1a1a" stroke-width="1.8"/>
                <circle cx="30" cy="34" r="4" fill="#111" fill-opacity="0.75"/>
                <circle cx="36" cy="70" r="2.8" fill="#fff8dc" fill-opacity="0.8"/>
            </g>
            <g class="kelebek-kanat-sag">
                <path d="M62 46 C76 14, 108 10, 110 34 C112 50, 94 56, 74 54 C90 58, 102 72, 92 84 C82 94, 66 78, 62 60 Z" fill="url(#classic-sag-${idOnEk})" fill-opacity="0.92" stroke="#1a1a1a" stroke-width="1.8"/>
                <circle cx="90" cy="34" r="4" fill="#111" fill-opacity="0.75"/>
                <circle cx="84" cy="70" r="2.8" fill="#fff8dc" fill-opacity="0.8"/>
            </g>
            <rect x="57.5" y="34" width="5" height="34" rx="2.5" fill="#fff8dc"/>
            <path d="M59 35 C55 24, 49 20, 46 22 M61 35 C65 24, 71 20, 74 22" stroke="#FFD700" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
}

function aktifTemaGetir() {
    try {
        const kayitli = localStorage.getItem('site_tema');
        if (kayitli === 'ionia' || kayitli === 'ghostface' || kayitli === 'tomb' || kayitli === 'ddlc' || kayitli === 'shadow') return kayitli;
        return 'classic';
    } catch {
        return 'classic';
    }
}

function logoKelebegiGuncelle(tema, gorunur = true) {
    const figur = document.getElementById('logo-kelebek-figuru');
    if (!figur) return;
    figur.innerHTML = kelebekSvgOlustur(tema, 'logo');
    figur.style.opacity = gorunur ? '' : '0';
}

window.knifeChiefTema = {
    aktifTemaGetir,
    kelebekSvgOlustur,
    logoKelebegiGuncelle
};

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
            
            logoKelebegiGuncelle(aktifTemaGetir(), true);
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

                kart.append(etiket, h3, yildizlar, p);

                if (Array.isArray(item.tamMetin) || item.gizemliMesaj) {
                    const tamDiv = document.createElement('div');
                    tamDiv.className = 'inceleme-tam-metin';
                    if (Array.isArray(item.tamMetin)) {
                        item.tamMetin.forEach(satir => {
                            const tp = document.createElement('p');
                            if (item.yuriTetik && satir.includes('Yuri')) {
                                const parcalar = satir.split('Yuri');
                                parcalar.forEach((parca, idx) => {
                                    if (parca) tp.appendChild(document.createTextNode(parca));
                                    if (idx < parcalar.length - 1) {
                                        const yuriSpan = document.createElement('span');
                                        yuriSpan.className = 'ddlc-yuri-tetik';
                                        yuriSpan.setAttribute('role', 'button');
                                        yuriSpan.setAttribute('tabindex', '0');
                                        yuriSpan.textContent = 'Yuri';
                                        tp.appendChild(yuriSpan);
                                    }
                                });
                            } else {
                                tp.textContent = satir;
                            }
                            tamDiv.appendChild(tp);
                        });
                    }
                    if (item.gizemliMesaj) {
                        const msg = document.createElement('div');
                        msg.className = 'ddlc-gizemli-mesaj';
                        msg.setAttribute('role', 'button');
                        msg.setAttribute('tabindex', '0');
                        msg.setAttribute('aria-label', 'Gizemli mesajı aç');
                        if (item.gizemliMesaj.etiket) {
                            const sp = document.createElement('span');
                            sp.className = 'ddlc-gizemli-etiket';
                            sp.textContent = item.gizemliMesaj.etiket;
                            msg.appendChild(sp);
                        }
                        msg.appendChild(document.createTextNode(item.gizemliMesaj.yazi || ''));
                        tamDiv.appendChild(msg);
                    }
                    kart.appendChild(tamDiv);
                }

                kart.appendChild(a);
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
    const arkaplan = document.querySelector('.arkaplan-daireleri');
    if (arkaplan && !arkaplan.querySelector('.ionia-ekstra-yaprak')) {
        for (let i = 0; i < 30; i++) {
            const li = document.createElement('li');
            li.className = 'ionia-ekstra-yaprak';
            arkaplan.appendChild(li);
        }
    }

    try {
        await Promise.all([
            loadNavbar(),
            loadSiteContent(),
            loadReviewsContent()
        ]);
    } finally {
        initFilters();
        document.documentElement.classList.remove('icerik-yukleniyor');
    }
});
