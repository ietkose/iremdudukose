# İrem Dudu Köse — ISSUE #01 (V2: Full-Screen Interactive Manga Short Film)

%100 tam ekran, etkileşimli çizgi roman kısa film (*scrollytelling*) portfolyosu.
- **Mood:** *Nirvana — The Man Who Sold the World (MTV Unplugged Live)*
- **6 Renkli Palet:** Sıcak Amber (`#D9822B`), Koyu Mürekkep (`#0E0D12`), Eskitilmiş Kağıt (`#F0E6D2`), Bordo (`#94262E`), Neon Yeşil (`#39FF88`), Koyu Mavi (`#152842`)
- **Mimari Doküman:** [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- **V1 Yedeği:** `backup/v1-editorial` git dalında korunmaktadır.

## Kısa Film Sahneleri (00 → 07)
- **00 — Prolog (Kıvılcım):** Tam ekran Z-zoom, sol alt *Unplugged* PiP karesi, yuvarlak `KAYDIR` butonu
- **01 — Eşik (Portal):** Eskitilmiş kağıt + bordo/amber güneş portalı
- **02 — SİBERAY (6 → 81 İl):** 205svh koridor kamera yürüyüşü, 6→81 il APK kiosk oyunu & topluluk başkanlığı
- **03 — Seçim Masası (4 Eser):** Canlı dikey mürekkep çizgileri önünde `Mini SOC`, `KVKK API`, `CNC Secure`, `Drunken Semaphore`
- **04 — Kinetik Savunma:** Scroll ile ilerleyen neon-yeşil tarayıcı ışını + canlı maskeleme
- **05 — Göz Kesiti:** Dar yatay manga gerilim şeridi
- **06 — Drunken Semaphore Climax:** Çift platformlu canlı ürün (Web App + Chrome MV3)
- **07 — Arka Kapak / Epilog:** Erasmus+ 2027, E-posta, LinkedIn, GitHub & tek satır arşiv

## Çalıştırma (Windows CMD)

```cmd
cd C:\dev\antigravity
git pull
cd projects\portfolio
npm install
npm run dev
```

## Canlıya Alma (Dual-Target Build)

```cmd
:: Firebase Hosting (*.web.app)
set VITE_BASE_PATH=/ && npm run build

:: GitHub Pages (ietkose.github.io/<repo>/)
set VITE_BASE_PATH=/<repo>/ && npm run build
```
