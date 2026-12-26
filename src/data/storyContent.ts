export type Locale = 'tr' | 'en'

export interface ProjectLink {
  label: Record<Locale, string>
  url: string
  variant: 'primary' | 'secondary'
}

export interface StatBeat {
  value: string | Record<Locale, string>
  label: Record<Locale, string>
}

export interface StoryPanelChapter {
  id: 'siberay' | 'minisoc' | 'kvkk' | 'cnc' | 'semaphore'
  pageNumber: string
  actTag: Record<Locale, string>
  statusBadge?: Record<Locale, string>
  title: string
  subtitle: Record<Locale, string>
  image: string
  imageAlt: Record<Locale, string>
  theme: 'parchment' | 'noir-teal' | 'noir-crimson' | 'noir-steel' | 'warm-dusk'
  align: 'left' | 'right'
  narrative: Record<Locale, string[]>
  soundCaption: string
  stats?: StatBeat[]
  stack: string[]
  deepDive: {
    premise: Record<Locale, string>
    architecture: Record<Locale, string[]>
    outcome: Record<Locale, string>
  }
  links: ProjectLink[]
}

export const SITE_LINKS = {
  github: 'https://github.com/ietkose',
  linkedin: 'https://www.linkedin.com/in/irem-d-kose',
  email: 'iremdudukose@gmail.com',
  drunkenLive: 'https://drunken-semaphore.web.app',
  drunkenRepo: 'https://github.com/ietkose/drunken-semaphore',
  cncRepo: 'https://github.com/ietkose/cnc-secure-tracker',
  siberayWorkshopRepo: 'https://github.com/ietkose/ktosiberay-ai-sohbet-paneli',
}

export const UI_COPY = {
  brandIssue: {
    tr: 'SAYI #01 · 2026',
    en: 'ISSUE #01 · 2026',
  },
  nav: {
    cover: { tr: 'Kapak', en: 'Cover' },
    siberay: { tr: 'SİBERAY', en: 'SİBERAY' },
    work: { tr: 'Eserler', en: 'Selected' },
    epilogue: { tr: 'İletişim', en: 'Epilogue' },
  },
  motionPause: {
    tr: 'Hareketi duraklat',
    en: 'Pause motion',
  },
  motionPlay: {
    tr: 'Hareketi başlat',
    en: 'Resume motion',
  },
  graphicsMode: {
    staticNote: {
      tr: 'Statik Manga Modu (Düşük GPU / Erişilebilirlik)',
      en: 'Static Manga Mode (Low GPU / Reduced Motion)',
    },
  },
  cover: {
    eyebrow: {
      tr: 'KONYA, TÜRKİYE · BİLGİSAYAR MÜHENDİSLİĞİ',
      en: 'KONYA, TÜRKİYE · COMPUTER ENGINEERING',
    },
    firstName: 'İREM DUDU',
    lastName: 'KÖSE',
    tagline: {
      tr: 'Arka planda çalışan sistemler, kırılması zor kapılar ve sessiz gecelerde yazılan küçük dünyalar.',
      en: 'Systems behind the curtain, doors that refuse to break, and quiet worlds built after dark.',
    },
    roles: {
      tr: 'Backend · Web · Uygulama Güvenliği · SİBERAY Başkanı',
      en: 'Backend · Web · Application Security · SİBERAY President',
    },
    availability: {
      tr: 'ERASMUS+ 2027 (HAZ–EYL) · İNGİLİZCE C2',
      en: 'ERASMUS+ 2027 (JUN–SEP) · ENGLISH C2',
    },
    moodNote: {
      tr: '♪ Referans mod: The Man Who Sold the World (Live)',
      en: '♪ Mood track: The Man Who Sold the World (Live)',
    },
    scrollHint: {
      tr: 'SAYFAYI ÇEVİR',
      en: 'TURN THE PAGE',
    },
    skipToStory: {
      tr: 'İlk Perdeye Atla',
      en: 'Start Reading',
    },
  },
  openDetail: {
    tr: 'YAKIN ÇEKİM',
    en: 'CLOSE-UP PANEL',
  },
  closeModal: {
    tr: 'Kapat',
    en: 'Close',
  },
  modalLabels: {
    premise: { tr: 'SAHNE / PROBLEM', en: 'THE PREMISE' },
    architecture: { tr: 'ARKA PLANDA NE VAR?', en: 'UNDER THE INK' },
    outcome: { tr: 'SONUÇ / ETKİ', en: 'IMPACT' },
  },
  epilogue: {
    pageTag: 'PAGE 06 / 06 · EPILOGUE',
    title: {
      tr: 'Bir sonraki sayı birlikte yazılsın.',
      en: 'Let’s write the next issue together.',
    },
    body: {
      tr: 'Bu site bir CV dökümü değil — seçilmiş dört eser ve sahada büyüyen bir topluluk hikayesi. 2027 yazı (Haziran–Eylül) için Backend, Yazılım Mühendisliği veya Uygulama Güvenliği alanında 3 aylık Erasmus+ stajı arıyorum.',
      en: 'This site isn’t a CV dump — it’s four selected works and one story unfolding in the field. Looking for a 3-month Erasmus+ internship (June–Sept 2027) in Backend, Software Engineering, or Application Security.',
    },
    ctaEmail: {
      tr: 'E-posta Gönder',
      en: 'Send an Email',
    },
    archiveNote: {
      tr: 'Diğer CLI araçları, OpenCV deneyleri ve topluluk projeleri tek yerde:',
      en: 'Other CLI tools, OpenCV experiments, and campus builds live in one archive:',
    },
    archiveLink: {
      tr: 'GitHub Arşivini Aç →',
      en: 'Open GitHub Archive →',
    },
    footerLine: {
      tr: '© 2026 İrem Dudu Köse · Sayı #01 Sonu.',
      en: '© 2026 İrem Dudu Köse · End of Issue #01.',
    },
    metaLine: {
      tr: 'KTO Karatay Üniversitesi · Vaden Otomotiv (Staj ’26) · CoLab Research Lab · C2 English',
      en: 'KTO Karatay University · Vaden Otomotiv (Intern ’26) · CoLab Research Lab · C2 English',
    },
  },
} as const

export const STORY_CHAPTERS: StoryPanelChapter[] = [
  {
    id: 'siberay',
    pageNumber: '01 / 06',
    actTag: {
      tr: 'PERDE I · SAHA & LİDERLİK',
      en: 'ACT I · FIELD & LEADERSHIP',
    },
    statusBadge: {
      tr: '6 İLDE YAYINDA → 81 İL',
      en: 'LIVE IN 6 PROVINCES → 81',
    },
    title: 'SİBERAY',
    subtitle: {
      tr: 'Siber Güvenlik Topluluk Başkanlığı & Ulusal Kiosk Oyunu',
      en: 'Cybersecurity Community Presidency & Nationwide Kiosk Game',
    },
    image: 'art/siberay-horizon.webp',
    imageAlt: {
      tr: 'Gece vakti Anadolu ufkuna yayılan amber ve kızıl yayın dalgaları çizen manga illüstrasyonu',
      en: 'Colored manga illustration of amber and crimson broadcast arcs sweeping over a night skyline',
    },
    theme: 'parchment',
    align: 'left',
    soundCaption: 'BZZZZT—SIGNAL',
    narrative: {
      tr: [
        'Kodun en gerçek sınavı bir ekranda değil, hiç tanımadığın insanların karşısında başlar. KTO Karatay Üniversitesi Siber Güvenlik ve SİBERAY Topluluğu’nun başkanı ve kurucu ortağı olarak (resmi EGM SİBERAY ortaklığıyla) siber farkındalığı salonlardan sahaya taşıyoruz.',
        'En heyecanlı sayfa ise henüz yazılmaya devam ediyor: şu anda 6 ilde yayında olan ve 81 ilin tamamına ulaşacak APK formatında bir siber güvenlik kiosk oyunu geliştirdim. Her hafta ~30 öğrenciyle uygulamalı atölyeler yapıyor, KampüsFest’te yüzlerce ziyaretçiye dokunuyoruz.',
      ],
      en: [
        'Code meets its real test not inside an IDE, but in front of strangers. As President & Co-Founder of the KTO Karatay Cybersecurity & SİBERAY Student Community (in official partnership with EGM SİBERAY), we take security awareness off slides and into the real world.',
        'The loudest page is still unfolding: I built an APK-based cybersecurity kiosk game currently deployed in 6 provinces and rolling out nationwide across all 81. Every week I also run hands-on engineering labs for ~30 peers and lead campus-wide outreach.',
      ],
    },
    stats: [
      { value: '6 → 81', label: { tr: 'İlde APK Kiosk Oyunu', en: 'Provinces (APK Kiosk)' } },
      {
        value: { tr: '~30/hf', en: '~30/wk' },
        label: { tr: 'Uygulamalı Atölye', en: 'Hands-on Lab Peers' },
      },
      { value: '70+', label: { tr: 'Yeni Aktif Üye', en: 'New Active Members' } },
    ],
    stack: ['APK Kiosk Game', 'EGM SİBERAY', 'Python', 'WebSockets', 'Flask + Groq LLM', 'Community Ops'],
    deepDive: {
      premise: {
        tr: 'Gençlere ve halka siber güvenliği sıkıcı broşürlerle değil, dokunmatik kiosk üzerinde oynanan hızlı ve akılda kalıcı bir oyunla anlatmak.',
        en: 'Turning cybersecurity awareness from forgettable leaflets into a tactile, fast-paced kiosk game deployed in public spaces.',
      },
      architecture: {
        tr: [
          'Android kiosk ekranlarına yönelik paketlenmiş APK oyun deneyimi — şu an 6 ilde aktif, 81 il yayılım hedefiyle ilerliyor.',
          'Bunun yanında EGM SİBERAY için 1920×1080 modüler web tabanlı etkileşimli quiz kioskunda (3 kişilik ekip, Git PR akışı) görev aldım.',
          '4 haftalık uygulamalı atölye serisinde Flask + Groq LLM, OOP 2D oyun ve WebSockets güvenliği (HMAC admin auth, rate limiting) işlendi.',
        ],
        en: [
          'Packaged APK kiosk game designed for unattended public touchscreens — live across 6 provinces with an 81-province rollout ahead.',
          'Paired with collaborative EGM SİBERAY work on a 1920×1080 modular web quiz kiosk (3-person team, Git PR workflow, dynamic JSON).',
          'Authored and taught a 4-week lab series covering Flask + Groq LLM APIs, OOP 2D games, and WebSockets security (HMAC auth, rate limiting).',
        ],
      },
      outcome: {
        tr: 'KampüsFest’te ~400–500 ziyaretçiye ulaşıldı, 70+ yeni aktif üye kazanıldı ve geliştirilen kiosk deneyimi Türkiye geneline ölçekleniyor.',
        en: 'Reached ~400–500 visitors at KampüsFest, brought in 70+ active members, and scaled interactive security outreach toward national deployment.',
      },
    },
    links: [
      {
        label: { tr: 'Atölye Referans Kodu', en: 'Workshop Repo' },
        url: SITE_LINKS.siberayWorkshopRepo,
        variant: 'secondary',
      },
      {
        label: { tr: 'LinkedIn’de Bağlan', en: 'Connect on LinkedIn' },
        url: SITE_LINKS.linkedin,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'minisoc',
    pageNumber: '02 / 06',
    actTag: {
      tr: 'PERDE II · GÖZLEM & KORELASYON',
      en: 'ACT II · DETECTION & CORRELATION',
    },
    statusBadge: {
      tr: 'GELİŞTİRİLİYOR',
      en: 'IN PROGRESS',
    },
    title: 'MINI SOC',
    subtitle: {
      tr: 'Çok Kaynaklı Olay Korelasyonu & Risk Skorlama',
      en: 'Multi-Source Event Correlation & Risk Scoring',
    },
    image: 'art/minisoc-radar.webp',
    imageAlt: {
      tr: 'Yağmurlu gecede amber radar ekranı başında siber güvenlik gözetleme masası manga illüstrasyonu',
      en: 'Colored manga illustration of a nocturnal security watchtower desk with a glowing amber radar screen',
    },
    theme: 'noir-teal',
    align: 'right',
    soundCaption: 'PING… PING…',
    narrative: {
      tr: [
        'Gürültünün içinde gerçek saldırıyı bulmak, karanlık bir odada doğru notayı duymaya benzer. Mini SOC / Security Fabric projesi; WAF, kimlik doğrulama (Auth) ve ağ loglarını tek bir ortak şemada konuşturuyor.',
        'Her olay zaman penceresi korelasyon kurallarından geçiyor ve varlık bazlı (entity) risk skoruna dönüşüyor. Amaç daha fazla alarm üretmek değil; doğru alarmı, doğru bağlamda öne çıkarmak.',
      ],
      en: [
        'Finding a real threat inside noisy logs feels like picking out the one honest chord in a dark room. Mini SOC / Security Fabric unifies WAF, authentication, and network telemetry under a single normalized schema.',
        'Incoming events pass through time-window correlation rules to build entity-level risk scores. The goal isn’t louder alerts — it’s sharper context.',
      ],
    },
    stats: [
      { value: '3+', label: { tr: 'Log Kaynağı (WAF/Auth/Net)', en: 'Event Sources Normalized' } },
      { value: 'WINDOW', label: { tr: 'Zaman Korelasyon Motoru', en: 'Time-Window Correlation' } },
    ],
    stack: ['Python', 'Pandas', 'Log Normalization', 'Correlation Rules', 'Risk Scoring', 'Security Fabric'],
    deepDive: {
      premise: {
        tr: 'Birbirinden kopuk WAF, oturum ve ağ loglarını tek bir tehdit hikayesine dönüştüren sade ama disiplinli bir güvenlik katmanı kurgulamak.',
        en: 'Turning fragmented WAF, auth, and network events into a single coherent incident timeline without heavy enterprise bloat.',
      },
      architecture: {
        tr: [
          'Çok kaynaklı event normalizasyon boru hattı: farklı formatlardaki ham kayıtlar ortak şemaya çekilir.',
          'Zaman penceresi tabanlı korelasyon kuralları ile tekil anormallikler zincirlenmiş saldırı örüntülerine bağlanır.',
          'Tekrarlayan şüpheli davranışlarda dinamik olarak yükselen varlık (entity) risk skorlama modeli.',
        ],
        en: [
          'Multi-source ingestion pipeline normalizing heterogeneous WAF, Auth, and Network logs into one canonical schema.',
          'Time-window correlation engine linking isolated anomalies into multi-step attack sequences.',
          'Entity risk scoring model that aggregates behavioral severity over rolling intervals.',
        ],
      },
      outcome: {
        tr: 'Yazılım laboratuvarı kapsamında aktif olarak geliştirilen; savunma mimarisi, veri mühendisliği ve olay analizini birleştiren çekirdek çalışma.',
        en: 'Actively developed in Software Lab — uniting defensive engineering, telemetry modeling, and incident triage.',
      },
    },
    links: [
      {
        label: { tr: 'GitHub Profilinde Takip Et', en: 'Follow on GitHub' },
        url: SITE_LINKS.github,
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'kvkk',
    pageNumber: '03 / 06',
    actTag: {
      tr: 'PERDE III · GİZLİLİK MİMARİSİ',
      en: 'ACT III · PRIVACY BY DEFAULT',
    },
    statusBadge: {
      tr: 'GELİŞTİRİLİYOR',
      en: 'IN PROGRESS',
    },
    title: 'KVKK API',
    subtitle: {
      tr: 'Kişisel Veri Tespit, Doğrulama & Maskeleme Motoru',
      en: 'GDPR-Equivalent PII Detection & Masking Engine',
    },
    image: 'art/kvkk-noir.webp',
    imageAlt: {
      tr: 'Spot ışığı altında siyah şeritlerle gizlenmiş belgeler ve çelik dişliler manga illüstrasyonu',
      en: 'Colored manga noir illustration of redacted ink bars illuminated under an amber spotlight beside steel gears',
    },
    theme: 'noir-crimson',
    align: 'left',
    soundCaption: '[REDACTED]',
    narrative: {
      tr: [
        'Kişisel veriyi korumak sonradan eklenen bir yama değil, API’nin ilk satırında verilen bir sözdür. KVKK / GDPR Masking API tasarımında hiçbir yanıt ham kişisel veri döndürmez ve hiçbir log hassas içerik taşımaz.',
        'Sadece regex tahminiyle yetinmek yerine TCKN, YKN, VKN, IBAN (Mod-97) ve kart numaraları (Luhn) matematiksel olarak doğrulanır; deterministik takma adlar düz hash yerine gizli anahtarlı HMAC-SHA256 ile üretilir.',
      ],
      en: [
        'Privacy isn’t a patch you bolt on later — it’s a promise made on line one. The KVKK / GDPR Masking API never returns raw personal data and never logs sensitive request payloads.',
        'Instead of trusting brittle regexes alone, IDs, IBANs (Mod-97), and cards (Luhn) pass strict algorithmic validation; deterministic pseudonyms are derived via keyed HMAC-SHA256, never plain hashes.',
      ],
    },
    stats: [
      { value: 'ZERO PII', label: { tr: 'Sıfır Hassas Loglama', en: 'Sensitive Logging' } },
      { value: 'HMAC', label: { tr: 'SHA-256 Takma Adlandırma', en: 'Keyed Pseudonymization' } },
    ],
    stack: ['FastAPI', 'Pydantic v2', 'Python 3.12', 'Mod-10/97 & Luhn', 'HMAC-SHA256', 'OpenAPI'],
    deepDive: {
      premise: {
        tr: 'Türkçe metin ve JSON kayıtlarındaki kişisel verileri yüksek doğrulukla yakalayıp sızdırmadan maskeleyen kurumsal REST API mimarisi.',
        en: 'An enterprise-minded REST API that locates, validates, scores, and masks Turkish PII inside text and JSON without ever leaking originals.',
      },
      architecture: {
        tr: [
          'Tek doğruluk kaynağı: tespit motoru (entity_type, start, end, score, detector) koordinat listesi üretir; maskeleme ve raporlama yalnızca buradan türetilir.',
          'Algoritmik doğrulama katmanı (Mod-10, Mod-97, Luhn) ile yanlış pozitifleri keskin şekilde eler.',
          'Privacy-by-Default yanıt sözleşmesi ve Zero-PII logging + Docker & CI test disiplini.',
        ],
        en: [
          'Single source of truth: offset-based detections (entity_type, start, end, score, detector) drive both masking and risk reporting.',
          'Algorithmic checksum validation (Mod-10, Mod-97, Luhn) cuts false positives dramatically.',
          'Strict Privacy-by-Default response contracts, Zero-PII logging, Dockerization, and test-driven discipline.',
        ],
      },
      outcome: {
        tr: 'Mimari ve OpenAPI spesifikasyonu tamamlandı; eşlik eden FastAPI metin temizleme prototipiyle geliştirme sürüyor.',
        en: 'Architecture and OpenAPI spec complete, with an active companion FastAPI prototype moving into production-hardened phases.',
      },
    },
    links: [
      {
        label: { tr: 'GitHub Profilini İncele', en: 'View GitHub Profile' },
        url: SITE_LINKS.github,
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'cnc',
    pageNumber: '04 / 06',
    actTag: {
      tr: 'PERDE IV · ENDÜSTRİYEL GÜVENLİK',
      en: 'ACT IV · INDUSTRIAL SECURITY',
    },
    statusBadge: {
      tr: 'VADEN OTOMOTİV STAJ ’26',
      en: 'VADEN AUTOMOTIV INTERN ’26',
    },
    title: 'CNC SECURE',
    subtitle: {
      tr: 'Dinamik QR Doğrulamalı Endüstriyel Takım Takibi',
      en: 'Tamper-Resistant Dynamic QR Tool Tracking',
    },
    image: 'art/cnc-factory.webp',
    imageAlt: {
      tr: 'Akşam ışığında CNC torna tezgahı ve QR tarama ızgarasıyla aydınlanan kesici takım manga illüstrasyonu',
      en: 'Colored manga illustration of a dusk CNC workshop with a carbide cutting tool under an amber scanning grid',
    },
    theme: 'noir-steel',
    align: 'right',
    soundCaption: 'CLANK—BEEP!',
    narrative: {
      tr: [
        'Vaden Otomotiv stajımda siber güvenlik kavramları klavyeden çıkıp gerçek CNC tezgahlarının arasına indi. Yüksek maliyetli kesici takımların zimmet ve iade akışını taklit edilemez hale getirmek gerekiyordu.',
        'Her QR kod HMAC-SHA256 ile imzalandı; sahte veya kopyalanmış kodlar anında “Güvenlik İhlali” alarmı üretti. Sıkı emanet kilidi (custody lock) sayesinde bir operatörün aldığı takımı başkasının iade etmesi engellendi.',
      ],
      en: [
        'During my internship at Vaden Otomotiv, cryptography stepped off the whiteboard onto the factory floor. High-cost CNC cutting inserts needed tamper-proof custody tracking.',
        'Every QR code is dynamically signed with HMAC-SHA256 — cloned or forged prints trigger immediate breach alerts. A strict custody lock blocks any unauthorized operator from returning someone else’s tool.',
      ],
    },
    stats: [
      { value: 'SHA-256', label: { tr: 'Dinamik QR İmzası', en: 'Dynamic QR Signing' } },
      { value: '3NF SQL', label: { tr: 'Dockerize Veri Mimarisi', en: 'Containerized Storage' } },
    ],
    stack: ['Python', 'Flask', 'Docker', 'SQLite (3NF)', 'HMAC-SHA256', 'Groq AI'],
    deepDive: {
      premise: {
        tr: 'Fabrika istasyonları arasında yüksek maliyetli CNC takımlarının kaybını, yetkisiz iadesini ve sahte QR kullanımını önlemek.',
        en: 'Preventing loss, unauthorized returns, and forged QR check-ins for expensive CNC machining inserts across production stations.',
      },
      architecture: {
        tr: [
          '{TOOL-ID}.{Signature} biçiminde HMAC-SHA256 imzalı dinamik QR doğrulaması.',
          'İkili QR doğrulama & katı operatör emanet kilidi (custody lock) ile izlenebilir zincir.',
          '3NF ilişkisel SQL şeması, Docker konteyner yapısı ve Groq AI destekli istasyon analitiği.',
        ],
        en: [
          'Dynamic {TOOL-ID}.{Signature} QR payloads verified against server-side HMAC-SHA256 signatures.',
          'Dual-QR custody lock ensuring only the original operator can close out a tool checkout.',
          '3NF relational schema, Docker deployment packaging, and Groq AI-assisted station analytics.',
        ],
      },
      outcome: {
        tr: 'Kurumsal İletişim ve Bilgi Teknolojileri iş birliğiyle üretilen, açık kaynak olarak yayınlanmış gerçek saha çözümü.',
        en: 'Built with Corporate Communications & IT inside a live manufacturing setting and published open-source.',
      },
    },
    links: [
      {
        label: { tr: 'GitHub Deposu', en: 'View Repository' },
        url: SITE_LINKS.cncRepo,
        variant: 'primary',
      },
    ],
  },
  {
    id: 'semaphore',
    pageNumber: '05 / 06',
    actTag: {
      tr: 'PERDE V · ÇİFT PLATFORMLU ÜRÜN',
      en: 'ACT V · DUAL-PLATFORM PRODUCT',
    },
    statusBadge: {
      tr: 'WEB + CHROME MV3 · CANLI',
      en: 'WEB + CHROME MV3 · LIVE',
    },
    title: 'DRUNKEN SEMAPHORE',
    subtitle: {
      tr: 'İzometrik Odak Konsolu & Chrome Uzantısı',
      en: 'Isometric Focus OS & Chrome Extension',
    },
    image: 'art/semaphore-room.webp',
    imageAlt: {
      tr: 'Yağmurlu pencere önünde sıcak masa lambası, kasetçalar ve uyuyan kedi içeren manga çalışma odası illüstrasyonu',
      en: 'Colored manga illustration of a cozy rain-lit study room with warm lamp, cassette deck, coffee, and sleeping cat',
    },
    theme: 'warm-dusk',
    align: 'left',
    soundCaption: 'CLICK—HUM…',
    narrative: {
      tr: [
        'Bazen savunma duvarlarını indirip sadece yağmur sesi eşliğinde odaklanacak bir oda kurmak gerekir. Sıfır framework ile (saf JavaScript + Web Audio API) geliştirdiğim Drunken Semaphore, iki farklı yüzle yaşıyor:',
        'Birincisi Firebase Hosting üzerinde canlı duran interaktif izometrik web konsolu (8 temalı oda, 8 kanallı eşzamanlı ortam sesi mikseri, Pomodoro & dünya saatleri). İkincisi ise her yeni sekmede açılan hafif Chrome Manifest V3 eklentisi.',
      ],
      en: [
        'Sometimes you drop the shields and build a quiet room where the rain hits the glass. Built with zero frameworks (vanilla JS + Web Audio API), Drunken Semaphore lives in two forms:',
        'First, a live interactive isometric web app on Firebase Hosting with 8 themed rooms, an 8-channel concurrent ambient mixer, Pomodoro timer, and world clocks. Second, a lightweight Chrome Manifest V3 New Tab extension.',
      ],
    },
    stats: [
      { value: '2X', label: { tr: 'Web App + Chrome MV3', en: 'Web App + Chrome MV3' } },
      { value: '8 CH', label: { tr: 'Eşzamanlı Web Audio', en: 'Concurrent Audio Mixer' } },
      { value: '8', label: { tr: 'İzometrik Temalı Oda', en: 'Themed Rooms' } },
    ],
    stack: ['Vanilla JS', 'Web Audio API', 'Chrome MV3', 'Firebase Hosting', 'Zero-Framework'],
    deepDive: {
      premise: {
        tr: 'Ağır framework yükü olmadan hem tarayıcıda hem yeni sekmede anında açılan, ruh hali değişen estetik bir çalışma alanı yaratmak.',
        en: 'Shipping a zero-bloat ambient workspace that responds instantly both as a standalone web console and inside every Chrome new tab.',
      },
      architecture: {
        tr: [
          'Web Uygulaması: Firebase Hosting üzerinde 8 temalı izometrik oda, dinamik görsel atmosferler ve zaman yönetimi araçları.',
          'Ses Motoru: Web Audio API ile 8 bağımsız kanalda eşzamanlı yağmur/kafe/ortam sesi mikseri.',
          'Chrome Extension (Manifest V3): hızlı saat, değişen lo-fi duvar kağıtları ve odak kısayollarıyla yeni sekme arkadaşı.',
        ],
        en: [
          'Web App: Firebase Hosting deployment featuring 8 isometric rooms, reactive atmospheric visuals, timers, and world clocks.',
          'Audio Engine: 8-channel concurrent Web Audio API ambient soundscape mixer with independent volume layers.',
          'Chrome Extension (Manifest V3): ultra-light New Tab companion with rotating aesthetics and quick focus links.',
        ],
      },
      outcome: {
        tr: 'Hem canlı web sitesi hem Chrome MV3 eklenti mimarisiyle uçtan uca tasarlanıp yayınlanan en kişisel üretim deneyimi.',
        en: 'My most atmospheric end-to-end release — crafted and shipped across both the live web and Chrome Manifest V3.',
      },
    },
    links: [
      {
        label: { tr: 'Canlı Web Sitesi', en: 'Visit Live App' },
        url: SITE_LINKS.drunkenLive,
        variant: 'primary',
      },
      {
        label: { tr: 'Web + MV3 Kodu', en: 'Web + MV3 Repo' },
        url: SITE_LINKS.drunkenRepo,
        variant: 'secondary',
      },
    ],
  },
]
