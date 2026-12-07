document.addEventListener('mousemove', function(e) {
    if (e.target && e.target.closest('.oyun-kapsayici')) return;

    // Yeni bir 'div' elementi oluşturuyoruz (bu bizim yıldızımız olacak)
    const yildiz = document.createElement('div');
    yildiz.classList.add('yildiz-izi'); // CSS'teki yildiz-izi sınıfını veriyoruz[cite: 3]
    
    // YENİ EKLENEN DÜZELTME:
    // Yıldızın farenin tam o anki X ve Y koordinatlarında çıkmasını sağlıyoruz
    // pageX ve pageY yerine, ekrana kilitli olan clientX ve clientY kullanıyoruz!
    yildiz.style.left = (e.clientX - 10) + 'px';
    yildiz.style.top = (e.clientY - 10) + 'px';
    
    // Yıldızı ekrana (body içine) ekliyoruz
    document.body.appendChild(yildiz);
    
    // Yıldızın sonsuza kadar ekranda kalmaması için 800 milisaniye sonra siliyoruz
    setTimeout(() => {
        yildiz.remove();
    }, 800);
    
});

// Sayfa içi bağlantılar için tek, kesintiye uğrayabilen smooth-scroll denetimi.
// Delegasyon sayesinde sonradan yüklenen navbar bağlantıları da aynı davranışı kullanır.
let kaydirmaAnimasyonu = null;
let kaydirmaKimligi = 0;

document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const linkUrl = new URL(link.href, window.location.href);
    const ayniSayfa = linkUrl.origin === window.location.origin
        && linkUrl.pathname === window.location.pathname;
    const hedefID = ayniSayfa ? linkUrl.hash : '';
    if (!hedefID || hedefID === '#') return;

    const hedefBolum = document.querySelector(hedefID);
    if (!hedefBolum) return;

    e.preventDefault();
    if (kaydirmaAnimasyonu) cancelAnimationFrame(kaydirmaAnimasyonu);
    const buKaydirma = ++kaydirmaKimligi;

    const baslangic = window.scrollY;
    const navbar = document.querySelector('.ust-menu');
    const navbarYuksekligi = navbar ? navbar.getBoundingClientRect().height : 0;
    const hedef = Math.max(0, baslangic + hedefBolum.getBoundingClientRect().top - navbarYuksekligi);
    const mesafe = Math.abs(hedef - baslangic);
    const sure = Math.min(750, Math.max(250, mesafe * 0.45));
    let baslangicZamani = null;

    function easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function animasyon(simdikiZaman) {
        // Daha yeni bir bağlantı tıklandıysa eski kare yeni animasyonun üstüne yazamaz.
        if (buKaydirma !== kaydirmaKimligi) return;
        if (baslangicZamani === null) baslangicZamani = simdikiZaman;
        const ilerleme = Math.min((simdikiZaman - baslangicZamani) / sure, 1);
        window.scrollTo(0, baslangic + (hedef - baslangic) * easeInOutQuad(ilerleme));

        if (ilerleme < 1) {
            kaydirmaAnimasyonu = requestAnimationFrame(animasyon);
        } else {
            kaydirmaAnimasyonu = null;
        }
    }

    kaydirmaAnimasyonu = requestAnimationFrame(animasyon);
});
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('sifre-modal');
    const girisBtn = document.getElementById('giris-yap-btn');
    const kapatBtn = document.getElementById('kapat-btn');
    const sifreInput = document.getElementById('admin-sifre-input');
    const hataMesaji = document.getElementById('hata-mesaji');

    const ADMIN_API_URL = 'https://spotify-backend-two-mauve.vercel.app/api/admin';

    // Navbar sonradan yüklense bile logoya tıklanmasını yakalar
    document.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'knifechief-logo') {
            e.preventDefault(); // Sayfanın zıplamasını engeller
            if (modal) {
                modal.style.display = 'flex';
                sifreInput.value = '';
                hataMesaji.style.display = 'none';
                sifreInput.focus();
            }
        }
    });

    // İptal butonuna basınca modalı kapat
    if (kapatBtn) {
        kapatBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Modalın dışındaki siyah boşluğa tıklandığında da kapanmasını istersen (isteğe bağlı)
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Giriş Yap butonuna basınca şifreyi sunucu üzerinden kontrol et
    if (girisBtn) {
        girisBtn.addEventListener('click', async () => {
            const sifre = sifreInput.value;
            if (!sifre) {
                hataMesaji.textContent = 'Lütfen şifre girin!';
                hataMesaji.style.display = 'block';
                return;
            }

            girisBtn.disabled = true;
            const eskiMetin = girisBtn.textContent;
            girisBtn.textContent = 'Kontrol ediliyor...';
            hataMesaji.style.display = 'none';

            try {
                const res = await fetch(ADMIN_API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'login', password: sifre })
                });
                const data = await res.json();

                if (res.ok && data.ok && data.token) {
                    sessionStorage.setItem('admin_token', data.token);
                    window.location.href = 'admin311087.html';
                } else {
                    hataMesaji.textContent = data.error || 'Hatalı şifre!';
                    hataMesaji.style.display = 'block';
                    sifreInput.value = '';
                    sifreInput.focus();
                }
            } catch {
                hataMesaji.textContent = 'Sunucuya bağlanılamadı!';
                hataMesaji.style.display = 'block';
            } finally {
                girisBtn.disabled = false;
                girisBtn.textContent = eskiMetin;
            }
        });
    }

    // Klavyeden "Enter" tuşuna basıldığında giriş yapma
    if (sifreInput) {
        sifreInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && girisBtn) {
                girisBtn.click();
            }
        });
    }
});


// balon anm 
document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('.balon-kapsayici').forEach(kapsayici => {
        const govde = kapsayici.querySelector('.baloncuk-govde');
        let isAnimating = false; // Animasyon bitmeden tekrar tıklanmasını engeller

        govde.addEventListener('click', function() {
            if (isAnimating) return;
            isAnimating = true;

            // 1. AŞAMA: PATLAMA EFEKTİ
            // Baloncuk aniden büyür ve şeffaflaşıp kaybolur
            govde.style.transform = 'scale(2.5)';
            govde.style.opacity = '0';
            
            // 2. AŞAMA: DUVAR ARKASINA IŞINLANMA (1 saniye sonra)
            setTimeout(() => {
               
                kapsayici.style.transition = 'none';
                if (kapsayici.classList.contains('sol-kapsayici')) {
                    kapsayici.style.transform = 'translateX(-50vw)';
                } else {
                    kapsayici.style.transform = 'translateX(50vw)';
                }

                
                govde.style.transform = 'scale(1)';
                govde.style.opacity = '1';

                // 3. AŞAMA: SÜZÜLEREK GERİ GELME
                setTimeout(() => {
                    // Yavaşça orijinal konumuna (0) geri kaydırıyoruz
                    kapsayici.style.transition = 'transform 1.5s cubic-bezier(0.2, 0.8, 0.2, 1)';
                    kapsayici.style.transform = 'translateX(0)';

                    // Süzülme işlemi bitince kilidi açıyoruz
                    setTimeout(() => {
                        isAnimating = false;
                    }, 1500); 

                }, 50); // CSS motorunun ışınlanmayı kavraması için çok minik bir gecikme
                
            }, 800); // Patladıktan sonra boşlukta bekleme süresi
        });
    });

});


// KİŞİSEL MENÜ (3 ÇİZGİ) İÇİN KONTROL SİSTEMİ
    document.addEventListener('click', (e) => {
        
        const hamburgerBtn = e.target.closest('#hamburger-btn');
        const kisiselMenu = document.getElementById('kisisel-menu');
        
        if (hamburgerBtn && kisiselMenu) {
            e.preventDefault();
           
            hamburgerBtn.classList.toggle('aktif');
            
            kisiselMenu.classList.toggle('goster');
            hamburgerBtn.setAttribute('aria-expanded', kisiselMenu.classList.contains('goster'));
        } 
        
        else if (kisiselMenu && kisiselMenu.classList.contains('goster') && !e.target.closest('.kisisel-menu')) {
            const hb = document.getElementById('hamburger-btn');
            if (hb) {
                hb.classList.remove('aktif');
                hb.setAttribute('aria-expanded', 'false');
            }
            kisiselMenu.classList.remove('goster');
        }
    });


    document.addEventListener('DOMContentLoaded', () => {
    const iletisimFormu = document.getElementById('benim-formum');
    const formDurumu = document.getElementById('form-durumu');

    if (iletisimFormu) {
        iletisimFormu.addEventListener('submit', async function(event) {
            event.preventDefault(); // Tarayıcının başka sayfaya (Formspree'nin beyaz ekranına) gitmesini kesin olarak engeller!
            
            const data = new FormData(iletisimFormu);
            
            // Kullanıcıya gönderildiğine dair ufak bir yükleniyor geri bildirimi verelim
            formDurumu.style.display = 'block';
            formDurumu.style.color = '#ccc';
            formDurumu.textContent = "Mesajınız gönderiliyor...";

            try {
                // Formspree'ye arka planda istek atıyoruz (Accept: application/json kısmı çok önemli)
                const response = await fetch(iletisimFormu.action, {
                    method: iletisimFormu.method,
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Gönderim başarılıysa
                    formDurumu.style.color = '#00ff00'; // Yeşil renk
                    formDurumu.textContent = "Mesajın bana ulaştı. En kısa sürede dönüş yapacağım.";
                    iletisimFormu.reset(); // Kutuların içini temizle
                } else {
                    // Formspree'den bir hata dönerse
                    formDurumu.style.color = '#ff3333'; // Kırmızı renk
                    const responseData = await response.json();
                    if (Object.hasOwn(responseData, 'errors')) {
                        formDurumu.textContent = responseData["errors"].map(error => error["message"]).join(", ");
                    } else {
                        formDurumu.textContent = "Bir sorun oluştu. Lütfen daha sonra tekrar dene.";
                    }
                }
            } catch (error) {
                // İnternet bağlantısı koptuysa vs.
                formDurumu.style.color = '#ff3333';
                formDurumu.textContent = "Bağlantı hatası! Lütfen internetini kontrol et.";
            }
            
            // Mesajı 5 saniye sonra ekrandan yavaşça kaldır
            setTimeout(() => {
                formDurumu.style.display = 'none';
            }, 5000);
        });
    }
});

// ==========================================
// KELEBEK TEMA GEÇİŞİ & DİNAMİK YER DEĞİŞİMİ
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const kelebekSolBtn = document.getElementById('tema-kelebek-btn');
    const kelebekSagBtn = document.getElementById('tema-kelebek-sag-btn');
    const kelebekSolAltBtn = document.getElementById('tema-kelebek-sol-alt-btn');
    const kelebekSagAltBtn = document.getElementById('tema-kelebek-sag-alt-btn');
    const kelebekUstOrtaBtn = document.getElementById('tema-kelebek-ust-orta-btn');
    const ilkEkran = document.querySelector('.ilk-ekran');
    const gecisKatmani = document.getElementById('kelebek-gecis-katmani');
    const gecisPerde = document.getElementById('kelebek-gecis-perde');
    const bicakKesik = document.getElementById('kelebek-bicak-kesik');
    const sarmasikKatmani = document.getElementById('kelebek-sarmasik-katmani');
    const gecisSarici = document.getElementById('gecis-kelebek-sarici');
    const gecisCikanSarici = document.getElementById('gecis-cikan-kelebek-sarici');

    if (!kelebekSolBtn || !ilkEkran || !gecisKatmani || !gecisPerde || !gecisSarici) return;

    const temaApi = window.knifeChiefTema;
    let aktifTema = temaApi ? temaApi.aktifTemaGetir() : 'classic';
    let gecisDevamEdiyor = false;
    let aktifGecisTarafi = null;

    const TEMA_ETIKETLER = {
        classic: { aria: 'Classic temaya geç', title: 'Classic Teması' },
        ionia: { aria: 'Ionia temasına geç', title: 'Ionia Teması' },
        ghostface: { aria: 'Ghostface temasına geç', title: 'Ghostface Teması' },
        tomb: { aria: 'Tomb Raider temasına geç', title: 'Tomb Raider Teması' },
        shadow: { aria: 'Eminence in Shadow temasına geç', title: 'Eminence in Shadow Teması' },
        ddlc: { aria: 'Doki Doki temasına geç', title: 'Doki Doki Literature Club Teması' }
    };

    const ddlcAcik = (() => {
        try {
            return localStorage.getItem('site_ddlc_acik') === '1' || aktifTema === 'ddlc';
        } catch {
            return aktifTema === 'ddlc';
        }
    })();

    const TUM_TEMALAR = ddlcAcik
        ? ['classic', 'ionia', 'ghostface', 'tomb', 'shadow', 'ddlc']
        : ['classic', 'ionia', 'ghostface', 'tomb', 'shadow'];

    function varsayilanYanTemalar(tema) {
        if (!ddlcAcik) {
            if (tema === 'ionia') return { sol: 'classic', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'shadow' };
            if (tema === 'ghostface') return { sol: 'classic', sag: 'ionia', 'sol-alt': 'tomb', 'sag-alt': 'shadow' };
            if (tema === 'tomb') return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'classic', 'sag-alt': 'shadow' };
            if (tema === 'shadow') return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'classic' };
            return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'shadow' };
        }
        if (tema === 'ddlc') return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'shadow', 'ust-orta': 'classic' };
        if (tema === 'ionia') return { sol: 'classic', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'shadow', 'ust-orta': 'ddlc' };
        if (tema === 'ghostface') return { sol: 'classic', sag: 'ionia', 'sol-alt': 'tomb', 'sag-alt': 'shadow', 'ust-orta': 'ddlc' };
        if (tema === 'tomb') return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'classic', 'sag-alt': 'shadow', 'ust-orta': 'ddlc' };
        if (tema === 'shadow') return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'classic', 'ust-orta': 'ddlc' };
        return { sol: 'ionia', sag: 'ghostface', 'sol-alt': 'tomb', 'sag-alt': 'shadow', 'ust-orta': 'ddlc' };
    }

    function baslangicKonumlariniYukle(tema) {
        const varsayilan = varsayilanYanTemalar(tema);
        try {
            const kayitSol = localStorage.getItem('site_tema_sol');
            const kayitSag = localStorage.getItem('site_tema_sag');
            const kayitSolAlt = localStorage.getItem('site_tema_sol_alt');
            const kayitSagAlt = localStorage.getItem('site_tema_sag_alt');
            const kayitUstOrta = localStorage.getItem('site_tema_ust_orta');
            if (ddlcAcik) {
                const liste6 = [tema, kayitSol, kayitSag, kayitSolAlt, kayitSagAlt, kayitUstOrta];
                const benzersiz6 = new Set(liste6);
                if (benzersiz6.size === 6 && TUM_TEMALAR.every((t) => benzersiz6.has(t))) {
                    return { sol: kayitSol, sag: kayitSag, 'sol-alt': kayitSolAlt, 'sag-alt': kayitSagAlt, 'ust-orta': kayitUstOrta };
                }
                if (kayitUstOrta && TUM_TEMALAR.includes(kayitUstOrta) && kayitUstOrta !== tema) {
                    const kalan = TUM_TEMALAR.filter((t) => t !== tema && t !== kayitUstOrta);
                    return { sol: kalan[0], sag: kalan[1], 'sol-alt': kalan[2], 'sag-alt': kalan[3], 'ust-orta': kayitUstOrta };
                }
            } else {
                const liste5 = [tema, kayitSol, kayitSag, kayitSolAlt, kayitSagAlt];
                const benzersiz5 = new Set(liste5);
                if (benzersiz5.size === 5 && TUM_TEMALAR.every((t) => benzersiz5.has(t))) {
                    return { sol: kayitSol, sag: kayitSag, 'sol-alt': kayitSolAlt, 'sag-alt': kayitSagAlt };
                }
            }
        } catch {}
        return varsayilan;
    }

    let yanTemalar = baslangicKonumlariniYukle(aktifTema);

    function yanTemalariKaydet() {
        try {
            localStorage.setItem('site_tema_sol', yanTemalar.sol);
            localStorage.setItem('site_tema_sag', yanTemalar.sag);
            localStorage.setItem('site_tema_sol_alt', yanTemalar['sol-alt']);
            localStorage.setItem('site_tema_sag_alt', yanTemalar['sag-alt']);
            if (ddlcAcik && yanTemalar['ust-orta']) {
                localStorage.setItem('site_tema_ust_orta', yanTemalar['ust-orta']);
            }
        } catch {}
    }

    function kelebekGorseliniAyarla(btn, hedefTema, idOnEk) {
        if (!btn) return;
        const etiket = TEMA_ETIKETLER[hedefTema] || TEMA_ETIKETLER.classic;
        btn.setAttribute('data-hedef', hedefTema);
        btn.setAttribute('aria-label', etiket.aria);
        btn.title = etiket.title;
        if (temaApi) {
            btn.innerHTML = temaApi.kelebekSvgOlustur(hedefTema, idOnEk);
        }
    }

    function tumKelebekleriGuncelle() {
        kelebekGorseliniAyarla(kelebekSolBtn, yanTemalar.sol, 'roam-sol');
        kelebekGorseliniAyarla(kelebekSagBtn, yanTemalar.sag, 'roam-sag');
        kelebekGorseliniAyarla(kelebekSolAltBtn, yanTemalar['sol-alt'], 'roam-sol-alt');
        kelebekGorseliniAyarla(kelebekSagAltBtn, yanTemalar['sag-alt'], 'roam-sag-alt');
        if (kelebekUstOrtaBtn) {
            if (ddlcAcik && yanTemalar['ust-orta']) {
                kelebekUstOrtaBtn.style.display = '';
                kelebekGorseliniAyarla(kelebekUstOrtaBtn, yanTemalar['ust-orta'], 'roam-ust-orta');
            } else {
                kelebekUstOrtaBtn.style.display = 'none';
            }
        }
    }

    tumKelebekleriGuncelle();
    yanTemalariKaydet();

    function kuadratikBezier(a, b, c, t) {
        const u = 1 - t;
        return u * u * a + 2 * u * t * b + t * t * c;
    }

    function guvenliAlanHesapla(taraf) {
        const alan = ilkEkran.getBoundingClientRect();
        const profilEl = document.querySelector('.profil-fotografi');
        const profilRect = profilEl ? profilEl.getBoundingClientRect() : null;
        const mobil = alan.width <= 768;
        const minY = mobil ? Math.max(106, alan.height * 0.14) : Math.max(82, alan.height * 0.14);
        const maxY = mobil ? Math.max(minY + 45, alan.height * 0.31) : Math.max(minY + 90, alan.height * 0.42);

        if (taraf === 'sag') {
            const kelebekGenislik = mobil ? 64 : 84;
            const maxX = Math.max(alan.width * 0.65, alan.width - kelebekGenislik - Math.max(14, alan.width * 0.05));
            const profilSagSinir = profilRect ? (profilRect.right - alan.left + (mobil ? 14 : 26)) : alan.width * 0.64;
            const minX = Math.min(maxX - 45, Math.max(alan.width * (mobil ? 0.62 : 0.60), profilSagSinir));
            return { minX, maxX, minY, maxY };
        }

        if (taraf === 'sol-alt') {
            const minX = Math.max(14, alan.width * 0.04);
            const heroLinkEl = document.querySelector('.hero-linkler');
            const heroLinkRect = heroLinkEl ? heroLinkEl.getBoundingClientRect() : null;
            const linkSolSinir = (!mobil && heroLinkRect && heroLinkRect.left > alan.left + 120)
                ? (heroLinkRect.left - alan.left - 96)
                : alan.width * (mobil ? 0.24 : 0.31);
            const maxX = Math.max(minX + 40, Math.min(alan.width * (mobil ? 0.27 : 0.32), linkSolSinir));
            const altMinY = mobil ? Math.max(alan.height * 0.66, 360) : Math.max(alan.height * 0.60, 320);
            const altMaxY = Math.max(altMinY + 40, alan.height - (mobil ? 86 : 96));
            return { minX, maxX, minY: altMinY, maxY: altMaxY };
        }

        if (taraf === 'sag-alt') {
            const kelebekGenislik = mobil ? 64 : 84;
            const heroLinkEl = document.querySelector('.hero-linkler');
            const heroLinkRect = heroLinkEl ? heroLinkEl.getBoundingClientRect() : null;
            const linkSagSinir = (!mobil && heroLinkRect && heroLinkRect.right < alan.right - 120)
                ? (heroLinkRect.right - alan.left + 24)
                : alan.width * (mobil ? 0.64 : 0.62);
            const maxX = Math.max(alan.width * 0.68, alan.width - kelebekGenislik - (mobil ? 74 : 112));
            const minX = Math.min(maxX - 36, Math.max(alan.width * (mobil ? 0.62 : 0.60), linkSagSinir));
            const altMinY = mobil ? Math.max(alan.height * 0.64, 360) : Math.max(alan.height * 0.56, 320);
            const altMaxY = Math.max(altMinY + 36, alan.height - (mobil ? 108 : 132));
            return { minX, maxX, minY: altMinY, maxY: altMaxY };
        }

        if (taraf === 'ust-orta') {
            const kelebekGenislik = mobil ? 64 : 84;
            const solMax = profilRect ? (profilRect.left - alan.left - 8) : alan.width * 0.36;
            const sagMin = profilRect ? (profilRect.right - alan.left + 8) : alan.width * 0.64;
            const orta = alan.width * 0.5 - kelebekGenislik * 0.5;
            const minX = Math.max(solMax, orta - (mobil ? 28 : 44));
            const maxX = Math.max(minX + 24, Math.min(sagMin - kelebekGenislik, orta + (mobil ? 28 : 44)));
            const ustMinY = mobil ? 68 : 66;
            const profilUst = profilRect ? (profilRect.top - alan.top - (mobil ? 62 : 70)) : alan.height * 0.14;
            const ustMaxY = Math.max(ustMinY + 14, Math.min(alan.height * 0.22, profilUst));
            return { minX, maxX, minY: ustMinY, maxY: ustMaxY };
        }

        const minX = Math.max(14, alan.width * 0.05);
        const profilSinirX = profilRect ? (profilRect.left - alan.left - (mobil ? 64 : 88)) : alan.width * 0.36;
        const maxX = Math.max(minX + 50, Math.min(alan.width * (mobil ? 0.34 : 0.38), profilSinirX));
        return { minX, maxX, minY, maxY };
    }

    function temaUygula(yeniTema) {
        aktifTema = yeniTema;
        if (yeniTema === 'ionia' || yeniTema === 'ghostface' || yeniTema === 'tomb' || yeniTema === 'ddlc' || yeniTema === 'shadow') {
            document.documentElement.setAttribute('data-tema', yeniTema);
        } else {
            document.documentElement.removeAttribute('data-tema');
        }
        try {
            localStorage.setItem('site_tema', yeniTema);
        } catch {}
        yanTemalariKaydet();
    }

    function kelebekDenetleyiciOlustur(btn, taraf) {
        if (!btn) return null;

        let fareUzerinde = false;
        let sinir = guvenliAlanHesapla(taraf);
        const alanGenislik = ilkEkran.getBoundingClientRect().width || window.innerWidth;
        const sagTaraf = taraf === 'sag' || taraf === 'sag-alt';
        let p0 = {
            x: sagTaraf ? alanGenislik + 28 : (taraf === 'ust-orta' ? (sinir.minX + sinir.maxX) * 0.5 : -92),
            y: (taraf === 'sol-alt' || taraf === 'sag-alt')
                ? sinir.maxY + 18
                : (taraf === 'ust-orta' ? -70 : sinir.minY + (taraf === 'sag' ? 24 : 14))
        };
        let p2 = {
            x: sagTaraf ? sinir.maxX - 18 : (taraf === 'ust-orta' ? (sinir.minX + sinir.maxX) * 0.5 : sinir.minX + 18),
            y: (taraf === 'sol-alt' || taraf === 'sag-alt')
                ? (sinir.minY + sinir.maxY) * 0.5
                : (taraf === 'ust-orta' ? (sinir.minY + sinir.maxY) * 0.5 : sinir.minY + (taraf === 'sag' ? 28 : 18))
        };
        let p1 = {
            x: (p0.x + p2.x) * 0.5,
            y: (taraf === 'sol-alt' || taraf === 'sag-alt')
                ? sinir.maxY - 12
                : (taraf === 'ust-orta' ? sinir.minY : Math.max(24, sinir.minY - 26))
        };
        let segmentIlerleme = 0;
        let segmentSuresi = taraf === 'sag' ? 2600 : (taraf === 'sol-alt' ? 2800 : (taraf === 'sag-alt' ? 2700 : (taraf === 'ust-orta' ? 2400 : 2300)));
        let ucusFaz = taraf === 'sag' ? 2.4 : (taraf === 'sol-alt' ? 4.1 : (taraf === 'sag-alt' ? 5.2 : (taraf === 'ust-orta' ? 1.3 : 0)));
        let sonKareZamani = performance.now();
        let mevcutX = p0.x;
        let mevcutY = p0.y;
        let mevcutAci = sagTaraf ? -18 : (taraf === 'ust-orta' ? 6 : 18);
        btn.style.transform = `translate3d(${mevcutX.toFixed(1)}px, ${mevcutY.toFixed(1)}px, 0) rotate(${mevcutAci.toFixed(1)}deg)`;

        function yeniHedefSec(mevcutNokta) {
            sinir = guvenliAlanHesapla(taraf);
            const hedefX = sinir.minX + Math.random() * (sinir.maxX - sinir.minX);
            const hedefY = sinir.minY + Math.random() * (sinir.maxY - sinir.minY);
            const sapmaX = (Math.random() - (taraf === 'sag' ? 0.65 : 0.35)) * 90;
            const sapmaY = (Math.random() - 0.65) * 75;

            p0 = { x: mevcutNokta.x, y: mevcutNokta.y };
            p2 = { x: hedefX, y: hedefY };
            p1 = {
                x: Math.max(sinir.minX - 10, Math.min(sinir.maxX + 10, (p0.x + p2.x) * 0.5 + sapmaX)),
                y: Math.max(sinir.minY - 10, Math.min(sinir.maxY + 10, (p0.y + p2.y) * 0.5 + sapmaY))
            };
            segmentIlerleme = 0;
            segmentSuresi = 5600 + Math.random() * 4534;
        }

        function ucusDongusu(simdi) {
            const dt = Math.min(50, Math.max(0, simdi - sonKareZamani));
            sonKareZamani = simdi;

            // Yalnızca geçiş yapan taraf duraklar; diğer taraftaki kelebek sabit olarak uçmaya devam eder
            if (aktifGecisTarafi !== taraf) {
                const hizCarpani = fareUzerinde ? 0.35 : 1;
                segmentIlerleme += dt * hizCarpani;
                ucusFaz += dt * hizCarpani * 0.0009;

                const t = Math.min(1, segmentIlerleme / segmentSuresi);
                const ease = t < 0.5
                    ? 2 * t * t
                    : 1 - Math.pow(-2 * t + 2, 2) / 2;

                const bazX = kuadratikBezier(p0.x, p1.x, p2.x, ease);
                const bazY = kuadratikBezier(p0.y, p1.y, p2.y, ease);

                const s = ucusFaz;
                const salinimX = Math.sin(s) * 9 + Math.sin(s * 2.3 + 1.1) * 4;
                const salinimY = Math.cos(s * 1.4 + 0.6) * 11 + Math.sin(s * 3.1) * 4;

                const yeniX = bazX + salinimX;
                const yeniY = bazY + salinimY;

                const dx = yeniX - mevcutX;
                const hedefAci = Math.max(-28, Math.min(28, dx * 4.5 + Math.sin(s * 1.9) * 8));
                mevcutAci += (hedefAci - mevcutAci) * 0.12;

                mevcutX = yeniX;
                mevcutY = yeniY;

                btn.style.transform = `translate3d(${mevcutX.toFixed(1)}px, ${mevcutY.toFixed(1)}px, 0) rotate(${mevcutAci.toFixed(1)}deg)`;

                if (t >= 1) {
                    yeniHedefSec({ x: bazX, y: bazY });
                }
            }
            requestAnimationFrame(ucusDongusu);
        }

        btn.addEventListener('mouseenter', () => { fareUzerinde = true; });
        btn.addEventListener('mouseleave', () => { fareUzerinde = false; });
        window.addEventListener('resize', () => { sinir = guvenliAlanHesapla(taraf); });
        requestAnimationFrame(ucusDongusu);

        btn.addEventListener('click', () => {
            if (gecisDevamEdiyor) return;
            gecisDevamEdiyor = true;
            aktifGecisTarafi = taraf;

            const eskiAktifTema = aktifTema;
            const hedefTema = btn.getAttribute('data-hedef') || 'classic';
            // Tıklanan taraftaki kelebek ile önceki aktif tema dinamik olarak yer değiştirir; diğer taraf sabit kalır
            yanTemalar[taraf] = eskiAktifTema;

            const baslangicRect = btn.getBoundingClientRect();
            const basX = baslangicRect.left + baslangicRect.width / 2 - 34;
            const basY = baslangicRect.top + baslangicRect.height / 2 - 29;
            const merkezX = window.innerWidth / 2 - 34;
            const merkezY = window.innerHeight / 2 - 29;

            btn.style.opacity = '0';
            kelebekSolBtn.style.pointerEvents = 'none';
            if (kelebekSagBtn) kelebekSagBtn.style.pointerEvents = 'none';
            if (kelebekSolAltBtn) kelebekSolAltBtn.style.pointerEvents = 'none';
            if (kelebekSagAltBtn) kelebekSagAltBtn.style.pointerEvents = 'none';
            if (kelebekUstOrtaBtn) kelebekUstOrtaBtn.style.pointerEvents = 'none';

            if (temaApi) {
                gecisSarici.innerHTML = temaApi.kelebekSvgOlustur(hedefTema, 'gecis');
                if (gecisCikanSarici) {
                    gecisCikanSarici.innerHTML = temaApi.kelebekSvgOlustur(eskiAktifTema, 'cikan');
                    gecisCikanSarici.style.opacity = '0';
                }
            }
            gecisPerde.classList.toggle('classic-perde', hedefTema === 'classic');
            gecisPerde.classList.toggle('ghostface-perde', hedefTema === 'ghostface');
            gecisPerde.classList.toggle('tomb-perde', hedefTema === 'tomb');
            gecisPerde.classList.toggle('shadow-perde', hedefTema === 'shadow');
            gecisPerde.classList.toggle('ddlc-perde', hedefTema === 'ddlc');
            if (bicakKesik) {
                bicakKesik.classList.remove('aktif');
                if (hedefTema === 'ghostface') {
                    void bicakKesik.offsetWidth;
                    bicakKesik.classList.add('aktif');
                }
            }
            const sarmasikKollar = sarmasikKatmani ? Array.from(sarmasikKatmani.querySelectorAll('.sarmasik-kol')) : [];
            if (sarmasikKatmani) {
                sarmasikKatmani.style.opacity = '0';
                sarmasikKollar.forEach((kol) => { kol.style.transform = 'scale(0.55)'; });
            }
            gecisPerde.style.opacity = '0';
            gecisKatmani.classList.add('aktif');

            const yaklasmaSure = 560;
            const kalkisSure = 880;
            const cikanKalkisSure = 1480;
            const baslangicZamani = performance.now();
            let temaDegisti = false;
            let logoKondu = false;

            const yaklasmaKontrol = {
                x: (basX + merkezX) * 0.5 + (taraf === 'sag' ? 80 : -80),
                y: (basY + merkezY) * 0.5 + 45
            };

            sinir = guvenliAlanHesapla(taraf);
            const varisX = (sinir.minX + sinir.maxX) * 0.5;
            const varisY = (sinir.minY + sinir.maxY) * 0.5;

            function gecisAnimasyonu(simdi) {
                const gecen = simdi - baslangicZamani;

                if (gecen < yaklasmaSure) {
                    const p = gecen / yaklasmaSure;
                    const ease = p * p * (3 - 2 * p);
                    const x = kuadratikBezier(basX, yaklasmaKontrol.x, merkezX, ease);
                    const y = kuadratikBezier(basY, yaklasmaKontrol.y, merkezY, ease);
                    const olcek = 1 + Math.pow(ease, 1.7) * 24;
                    const aci = (1 - ease) * mevcutAci + Math.sin(p * Math.PI * 2) * 10;

                    gecisSarici.style.opacity = '1';
                    gecisSarici.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${olcek.toFixed(2)}) rotate(${aci.toFixed(1)}deg)`;
                    gecisPerde.style.opacity = Math.min(1, Math.max(0, (p - 0.35) / 0.55)).toFixed(3);

                    if (hedefTema === 'tomb' && sarmasikKatmani) {
                        const sarmasikOp = Math.min(0.95, Math.max(0, (p - 0.12) / 0.72) * 0.95);
                        const sarmasikScale = 0.55 + ease * 0.5;
                        sarmasikKatmani.style.opacity = sarmasikOp.toFixed(3);
                        sarmasikKollar.forEach((kol) => {
                            kol.style.transform = `scale(${sarmasikScale.toFixed(3)})`;
                        });
                    }

                    requestAnimationFrame(gecisAnimasyonu);
                    return;
                }

                if (!temaDegisti) {
                    temaDegisti = true;
                    temaUygula(hedefTema);
                    if (temaApi) {
                        temaApi.logoKelebegiGuncelle(hedefTema, false);
                    }
                }

                const kalkisP = Math.min(1, (gecen - yaklasmaSure) / kalkisSure);
                const easeKalkis = 1 - Math.pow(1 - kalkisP, 3);
                const cikanP = Math.min(1, (gecen - yaklasmaSure) / cikanKalkisSure);
                const easeCikan = 1 - Math.pow(1 - cikanP, 3);

                const logoEl = document.getElementById('knifechief-logo');
                const logoRect = logoEl ? logoEl.getBoundingClientRect() : { left: 70, top: 24, width: 120, height: 32 };
                const hedefLogoX = logoRect.left + logoRect.width / 2 - 34;
                const hedefLogoY = logoRect.top + logoRect.height / 2 - 29;

                // 1) Yeni tema kelebeği merkezden Knife Chief arkasına konar
                if (kalkisP < 1) {
                    const kavis1 = {
                        x: merkezX + window.innerWidth * 0.14,
                        y: merkezY - window.innerHeight * 0.18
                    };
                    const baseX = kuadratikBezier(merkezX, kavis1.x, hedefLogoX, easeKalkis);
                    const baseY = kuadratikBezier(merkezY, kavis1.y, hedefLogoY, easeKalkis);
                    const yalpalamaX = Math.sin(kalkisP * Math.PI * 3.5) * (1 - kalkisP) * 34;
                    const yalpalamaY = Math.cos(kalkisP * Math.PI * 2.5) * (1 - kalkisP) * 22;

                    const olcekKalkis = 25 - easeKalkis * 24.08;
                    const aciKalkis = Math.sin(kalkisP * Math.PI * 4) * (1 - kalkisP) * 22 - easeKalkis * 10;

                    gecisPerde.style.opacity = Math.max(0, 1 - kalkisP * 2.4).toFixed(3);
                    gecisSarici.style.opacity = kalkisP > 0.85 ? ((1 - kalkisP) / 0.15 + 0.44).toFixed(2) : '1';
                    gecisSarici.style.transform = `translate3d(${(baseX + yalpalamaX).toFixed(1)}px, ${(baseY + yalpalamaY).toFixed(1)}px, 0) scale(${olcekKalkis.toFixed(2)}) rotate(${aciKalkis.toFixed(1)}deg)`;
                } else if (!logoKondu) {
                    logoKondu = true;
                    gecisSarici.style.opacity = '0';
                    gecisPerde.style.opacity = '0';
                    if (temaApi) {
                        temaApi.logoKelebegiGuncelle(hedefTema, true);
                    }
                }

                // Tomb Raider sarmaşıkları kelebek yerine giderken yavaşça dağılır
                if (hedefTema === 'tomb' && sarmasikKatmani) {
                    const dagilmaOp = Math.max(0, 0.95 * Math.pow(1 - cikanP, 1.35));
                    const dagilmaScale = 1.05 + easeCikan * 0.14;
                    sarmasikKatmani.style.opacity = dagilmaOp.toFixed(3);
                    sarmasikKollar.forEach((kol) => {
                        kol.style.transform = `scale(${dagilmaScale.toFixed(3)})`;
                    });
                }

                // 2) Önceki aktif tema kelebeği Knife Chief arkasından daha yavaş süzülerek tıklanan bölgeye uçar
                if (gecisCikanSarici) {
                    const cikanKontrol = {
                        x: (hedefLogoX + varisX) * 0.5 + (taraf === 'sag' ? 75 : -45),
                        y: Math.max(hedefLogoY, varisY) + 95
                    };
                    const cikanX = kuadratikBezier(hedefLogoX, cikanKontrol.x, varisX, easeCikan);
                    const cikanY = kuadratikBezier(hedefLogoY, cikanKontrol.y, varisY, easeCikan);
                    const cikanAci = Math.sin(cikanP * Math.PI * 2.5) * (1 - cikanP) * 20 + (taraf === 'sag' ? 10 : -10) * easeCikan;
                    const cikanOlcek = 0.92 + 0.08 * easeCikan;

                    gecisCikanSarici.style.opacity = Math.min(1, 0.45 + cikanP * 1.4).toFixed(2);
                    gecisCikanSarici.style.transform = `translate3d(${cikanX.toFixed(1)}px, ${cikanY.toFixed(1)}px, 0) scale(${cikanOlcek.toFixed(2)}) rotate(${cikanAci.toFixed(1)}deg)`;
                }

                if (kalkisP < 1 || cikanP < 1) {
                    requestAnimationFrame(gecisAnimasyonu);
                } else {
                    if (!logoKondu && temaApi) {
                        temaApi.logoKelebegiGuncelle(hedefTema, true);
                    }
                    gecisKatmani.classList.remove('aktif');
                    if (bicakKesik) bicakKesik.classList.remove('aktif');
                    if (sarmasikKatmani) sarmasikKatmani.style.opacity = '0';
                    if (gecisCikanSarici) gecisCikanSarici.style.opacity = '0';
                    gecisSarici.style.opacity = '0';
                    gecisPerde.style.opacity = '0';

                    const idEk = taraf === 'sag'
                        ? 'roam-sag'
                        : (taraf === 'sol-alt' ? 'roam-sol-alt' : (taraf === 'sag-alt' ? 'roam-sag-alt' : (taraf === 'ust-orta' ? 'roam-ust-orta' : 'roam-sol')));
                    kelebekGorseliniAyarla(btn, eskiAktifTema, idEk);
                    mevcutX = varisX;
                    mevcutY = varisY;
                    mevcutAci = sagTaraf ? 10 : -10;
                    p0 = { x: mevcutX, y: mevcutY };
                    sonKareZamani = performance.now();
                    yeniHedefSec(p0);
                    btn.style.transform = `translate3d(${mevcutX.toFixed(1)}px, ${mevcutY.toFixed(1)}px, 0) rotate(${mevcutAci.toFixed(1)}deg)`;

                    btn.style.opacity = '1';
                    kelebekSolBtn.style.pointerEvents = 'auto';
                    if (kelebekSagBtn) kelebekSagBtn.style.pointerEvents = 'auto';
                    if (kelebekSolAltBtn) kelebekSolAltBtn.style.pointerEvents = 'auto';
                    if (kelebekSagAltBtn) kelebekSagAltBtn.style.pointerEvents = 'auto';
                    if (kelebekUstOrtaBtn) kelebekUstOrtaBtn.style.pointerEvents = 'auto';
                    aktifGecisTarafi = null;
                    gecisDevamEdiyor = false;
                }
            }

            requestAnimationFrame(gecisAnimasyonu);
        });

        return {
            konumYenile: () => { sinir = guvenliAlanHesapla(taraf); }
        };
    }

    kelebekDenetleyiciOlustur(kelebekSolBtn, 'sol');
    kelebekDenetleyiciOlustur(kelebekSagBtn, 'sag');
    kelebekDenetleyiciOlustur(kelebekSolAltBtn, 'sol-alt');
    kelebekDenetleyiciOlustur(kelebekSagAltBtn, 'sag-alt');
    if (ddlcAcik && kelebekUstOrtaBtn) {
        kelebekDenetleyiciOlustur(kelebekUstOrtaBtn, 'ust-orta');
    }

    // İncelemeler sayfasındaki DDLC gizli mesajından gelindiyse giriş animasyonunu tamamla
    const ddlcGirisBekliyor = (() => {
        try {
            if (localStorage.getItem('ddlc_giris_anim') === '1') {
                localStorage.removeItem('ddlc_giris_anim');
                return true;
            }
        } catch {}
        return false;
    })();

    if (ddlcGirisBekliyor && temaApi) {
        gecisDevamEdiyor = true;
        aktifGecisTarafi = 'ust-orta';
        const ustOrtaTema = yanTemalar['ust-orta'] || 'classic';
        if (kelebekUstOrtaBtn) {
            kelebekUstOrtaBtn.style.opacity = '0';
            kelebekUstOrtaBtn.style.pointerEvents = 'none';
        }
        kelebekSolBtn.style.pointerEvents = 'none';
        if (kelebekSagBtn) kelebekSagBtn.style.pointerEvents = 'none';
        if (kelebekSolAltBtn) kelebekSolAltBtn.style.pointerEvents = 'none';
        if (kelebekSagAltBtn) kelebekSagAltBtn.style.pointerEvents = 'none';

        temaApi.logoKelebegiGuncelle('ddlc', false);
        gecisSarici.innerHTML = temaApi.kelebekSvgOlustur('ddlc', 'gecis');
        if (gecisCikanSarici) {
            gecisCikanSarici.innerHTML = temaApi.kelebekSvgOlustur(ustOrtaTema, 'cikan');
            gecisCikanSarici.style.opacity = '0';
        }
        gecisPerde.classList.remove('classic-perde', 'ghostface-perde', 'tomb-perde', 'shadow-perde');
        gecisPerde.classList.add('ddlc-perde');
        gecisPerde.style.opacity = '1';
        gecisKatmani.classList.add('aktif');

        const merkezX = window.innerWidth / 2 - 34;
        const merkezY = window.innerHeight / 2 - 29;
        const ustOrtaSinir = guvenliAlanHesapla('ust-orta');
        const varisX = (ustOrtaSinir.minX + ustOrtaSinir.maxX) * 0.5;
        const varisY = (ustOrtaSinir.minY + ustOrtaSinir.maxY) * 0.5;

        const kalkisSure = 920;
        const cikanSure = 1380;
        const basZaman = performance.now();
        let logoKondu = false;

        function ddlcGirisKare(simdi) {
            const gecen = simdi - basZaman;
            const kalkisP = Math.min(1, gecen / kalkisSure);
            const easeKalkis = 1 - Math.pow(1 - kalkisP, 3);
            const cikanP = Math.min(1, gecen / cikanSure);
            const easeCikan = 1 - Math.pow(1 - cikanP, 3);

            const logoEl = document.getElementById('knifechief-logo');
            const logoRect = logoEl ? logoEl.getBoundingClientRect() : { left: 70, top: 24, width: 120, height: 32 };
            const hedefLogoX = logoRect.left + logoRect.width / 2 - 34;
            const hedefLogoY = logoRect.top + logoRect.height / 2 - 29;

            if (kalkisP < 1) {
                const kavis = {
                    x: merkezX + window.innerWidth * 0.14,
                    y: merkezY - window.innerHeight * 0.18
                };
                const baseX = kuadratikBezier(merkezX, kavis.x, hedefLogoX, easeKalkis);
                const baseY = kuadratikBezier(merkezY, kavis.y, hedefLogoY, easeKalkis);
                const olcek = 25 - easeKalkis * 24.08;
                const aci = Math.sin(kalkisP * Math.PI * 4) * (1 - kalkisP) * 20 - easeKalkis * 10;

                gecisPerde.style.opacity = Math.max(0, 1 - kalkisP * 2.2).toFixed(3);
                gecisSarici.style.opacity = kalkisP > 0.85 ? ((1 - kalkisP) / 0.15 + 0.44).toFixed(2) : '1';
                gecisSarici.style.transform = `translate3d(${baseX.toFixed(1)}px, ${baseY.toFixed(1)}px, 0) scale(${olcek.toFixed(2)}) rotate(${aci.toFixed(1)}deg)`;
            } else if (!logoKondu) {
                logoKondu = true;
                gecisSarici.style.opacity = '0';
                gecisPerde.style.opacity = '0';
                temaApi.logoKelebegiGuncelle('ddlc', true);
            }

            if (gecisCikanSarici) {
                const cikanKontrol = {
                    x: (hedefLogoX + varisX) * 0.5 - 35,
                    y: Math.max(hedefLogoY, varisY) + 45
                };
                const cx = kuadratikBezier(hedefLogoX, cikanKontrol.x, varisX, easeCikan);
                const cy = kuadratikBezier(hedefLogoY, cikanKontrol.y, varisY, easeCikan);
                const cAci = Math.sin(cikanP * Math.PI * 2.5) * (1 - cikanP) * 18;
                gecisCikanSarici.style.opacity = Math.min(1, 0.45 + cikanP * 1.4).toFixed(2);
                gecisCikanSarici.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(1) rotate(${cAci.toFixed(1)}deg)`;
            }

            if (kalkisP < 1 || cikanP < 1) {
                requestAnimationFrame(ddlcGirisKare);
            } else {
                gecisKatmani.classList.remove('aktif');
                gecisPerde.classList.remove('ddlc-perde');
                if (gecisCikanSarici) gecisCikanSarici.style.opacity = '0';
                gecisSarici.style.opacity = '0';
                if (kelebekUstOrtaBtn) {
                    kelebekUstOrtaBtn.style.opacity = '1';
                    kelebekUstOrtaBtn.style.pointerEvents = 'auto';
                }
                kelebekSolBtn.style.pointerEvents = 'auto';
                if (kelebekSagBtn) kelebekSagBtn.style.pointerEvents = 'auto';
                if (kelebekSolAltBtn) kelebekSolAltBtn.style.pointerEvents = 'auto';
                if (kelebekSagAltBtn) kelebekSagAltBtn.style.pointerEvents = 'auto';
                aktifGecisTarafi = null;
                gecisDevamEdiyor = false;
            }
        }

        requestAnimationFrame(ddlcGirisKare);
    }
});

// ==========================================
// SAĞ ALT SAYDAM YUKARI / AŞAĞI GEZİNME OKLARI
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const yukariBtn = document.getElementById('yukari-cik-btn');
    const asagiBtn = document.getElementById('asagi-in-btn');
    if (!yukariBtn || !asagiBtn) return;

    let aktifKaydirmaId = null;
    let aktifHedefY = null;

    function kaydirmayiDurdur() {
        if (aktifKaydirmaId !== null) {
            cancelAnimationFrame(aktifKaydirmaId);
            aktifKaydirmaId = null;
        }
        aktifHedefY = null;
    }

    function bolumKonumlari() {
        const seciciler = ['.ilk-ekran', '#hakkimda', '#projeler', '#iletisim'];
        const noktalar = [];
        seciciler.forEach((sec) => {
            const el = document.querySelector(sec);
            if (el) {
                const top = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY));
                if (!noktalar.includes(top)) noktalar.push(top);
            }
        });
        return noktalar.sort((a, b) => a - b);
    }

    function sinirlariGuncelle() {
        const y = window.scrollY;
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        yukariBtn.classList.toggle('sinirda', y <= 24);
        asagiBtn.classList.toggle('sinirda', y >= maxY - 24);
    }

    function yumusakKaydir(hedefY) {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        aktifHedefY = Math.max(0, Math.min(maxY, Math.round(hedefY)));

        if (aktifKaydirmaId !== null) return;

        let sonAdimZamani = performance.now();

        function adim(simdi) {
            const dt = Math.min(48, Math.max(1, simdi - sonAdimZamani));
            sonAdimZamani = simdi;

            if (aktifHedefY === null) {
                aktifKaydirmaId = null;
                return;
            }

            const mevcutY = window.scrollY;
            const fark = aktifHedefY - mevcutY;
            if (Math.abs(fark) <= 1.5) {
                window.scrollTo({ top: aktifHedefY, behavior: 'instant' });
                aktifKaydirmaId = null;
                aktifHedefY = null;
                sinirlariGuncelle();
                return;
            }

            const oran = 1 - Math.exp(-dt * 0.0075);
            window.scrollTo({ top: mevcutY + fark * oran, behavior: 'instant' });
            aktifKaydirmaId = requestAnimationFrame(adim);
        }

        aktifKaydirmaId = requestAnimationFrame(adim);
    }

    yukariBtn.addEventListener('click', () => {
        const referansY = aktifHedefY !== null ? aktifHedefY : window.scrollY;
        const noktalar = bolumKonumlari();
        let hedef = 0;
        for (let i = noktalar.length - 1; i >= 0; i--) {
            if (noktalar[i] < referansY - 40) {
                hedef = noktalar[i];
                break;
            }
        }
        yumusakKaydir(hedef);
    });

    asagiBtn.addEventListener('click', () => {
        const referansY = aktifHedefY !== null ? aktifHedefY : window.scrollY;
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const noktalar = bolumKonumlari();
        let hedef = null;
        for (let i = 0; i < noktalar.length; i++) {
            if (noktalar[i] > referansY + 40) {
                hedef = noktalar[i];
                break;
            }
        }
        if (hedef === null) {
            hedef = Math.min(maxY, referansY + Math.round(window.innerHeight * 0.8));
        }
        yumusakKaydir(hedef);
    });

    window.addEventListener('wheel', kaydirmayiDurdur, { passive: true });
    window.addEventListener('touchstart', kaydirmayiDurdur, { passive: true });
    window.addEventListener('scroll', sinirlariGuncelle, { passive: true });
    window.addEventListener('resize', sinirlariGuncelle);
    sinirlariGuncelle();
});






