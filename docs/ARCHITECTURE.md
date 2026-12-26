# Portfolio Website — V2 Full-Screen Interactive Manga Short Film

> **Konsept:** %100 Tam Ekran İnteraktif Çizgi Roman Kısa Film (*Graphic-Novel Scrollytelling*) — klasik iki sütunlu web sayfası düzeni yok; dikey mürekkep taraması geçişleri, Z-ekseni koridor kamera yürüyüşü, etkileşimli 4 eserlik sunak, dar yatay göz gerilim şeridi ve hızlı dizin çekmecesi.
> **Renk Paleti (Onaylı 6 Renk):**
> - **Sıcak Amber:** `#D9822B` / `#E5A952` *(Nirvana MTV Unplugged spot ışığı)*
> - **Koyu Mürekkep:** `#0E0D12`
> - **Eskitilmiş Kağıt:** `#F0E6D2` / `#E3D4B8`
> - **Bordo:** `#94262E`
> - **Neon Yeşil:** `#39FF88` *(cerrahi sinyal vurgusu)*
> - **Koyu Mavi:** `#152842` / `#234A7A`
> **V1 Yedeği:** `backup/v1-editorial` git dalında saklıdır.

---

## Kısa Film Sahne Akışı (00 → 07)

| Sahne | ID | Mekanik & Görsel |
| :--- | :--- | :--- |
| **00** | `#cover` | **Prolog — Kıvılcım:** Tam ekran `v2-reach.webp` Z-zoom, sol alt PiP (`cover-unplugged.webp`), yuvarlak `KAYDIR` butonu |
| **—** | `InkWipeTransition` | Scroll'a bağlı 136 çizgilik dikey mürekkep taraması geçişi |
| **01** | `#portal` | **Eşik:** Eskitilmiş kağıt + bordo/amber güneş portalı (`v2-portal.webp`) |
| **—** | `InkWipeTransition` | Dikey mürekkep geçişi |
| **02** | `#siberay` | **Koridor Dolly — SİBERAY (6 → 81 İl):** 205svh sabit Z-zoom koridoru (`v2-corridor.webp`), 6→81 il APK kiosk oyunu, PiP kare + yakın çekim dosyası |
| **—** | `InkWipeTransition` | Dikey mürekkep geçişi |
| **03** | `#altar` | **Seçim Masası (4 Eser):** Canlı dalgalanan dikey mürekkep çizgileri önünde 4 etkileşimli eser (`Mini SOC`, `KVKK API`, `CNC Secure`, `Drunken Semaphore`) |
| **—** | `InkWipeTransition` | Dikey mürekkep geçişi |
| **04** | `#security-beat` | **Kinetik Savunma Sahnesi:** Scroll'la ilerleyen neon-yeşil tarayıcı ışını ham PII / CNC QR / WAF loglarını canlı maskeler |
| **—** | `InkWipeTransition` | Bölünmüş mürekkep geçişi |
| **05** | `#eyes-cut` | **Göz Kesiti:** Dar yatay manga gerilim şeridi (`v2-eyes-strip.webp`) |
| **06** | `#semaphore` | **Drunken Semaphore Climax:** Tam ekran sıcak akşam odası (`semaphore-room.webp`), Web App + Chrome MV3 |
| **07** | `#epilogue` | **Arka Kapak:** Erasmus+ 2027, E-posta, LinkedIn, GitHub + tek satır GitHub arşivi |

## Teknik Detaylar
- **React 19 + TypeScript + Vite + Three.js (`@react-three/fiber`) + Lenis + GSAP**
- **Düşük GPU & Erişilebilirlik:** `useGraphicsTier()` düşük GPU / WebGL yokluğu / `prefers-reduced-motion` durumunda 3D chunk'ı hiç yüklemeden tam 2D/Canvas çizgi roman filmini 60 FPS oynatır.
- **Hızlı Dizin (`DİZİN / INDEX`):** Sağ üstteki tek kutudan açılan `<dialog>` içindekiler tablosu, yoğun İK/teknik yöneticilerin tek tıkla proje dosyalarına ve linklere atlamasını sağlar.
