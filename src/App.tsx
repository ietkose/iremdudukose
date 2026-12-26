import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, BookOpen, Mail } from 'lucide-react'
import {
  type Locale,
  SITE_LINKS,
  STORY_CHAPTERS,
  type StoryPanelChapter,
  UI_COPY,
} from './data/storyContent'
import { scrollStore } from './motion/scrollStore'
import { useGraphicsTier } from './scene/useGraphicsTier'
import { MinimalChrome } from './components/MinimalChrome'
import { InkWipeTransition } from './components/InkWipeTransition'
import { ProjectPanelModal } from './components/ProjectPanelModal'
import { IndexDrawer } from './components/IndexDrawer'
import { ArtifactAltar } from './chapters/ArtifactAltar'
import { KineticSecurityScene } from './chapters/KineticSecurityScene'

const LazySceneCanvas = lazy(() =>
  import('./scene/SceneCanvas').then((m) => ({ default: m.SceneCanvas }))
)

gsap.registerPlugin(ScrollTrigger)

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

const TOTAL_SCENES = 8 // 00..07

export default function App() {
  const [locale, setLocale] = useState<Locale>('tr')
  const [activeModal, setActiveModal] = useState<StoryPanelChapter | null>(null)
  const [indexOpen, setIndexOpen] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const [corridorProgress, setCorridorProgress] = useState(0)
  const [coverProgress, setCoverProgress] = useState(0)
  const [eyeProgress, setEyeProgress] = useState(0.5)

  const progressFillRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLElement>(null)
  const corridorRef = useRef<HTMLElement>(null)
  const eyesRef = useRef<HTMLElement>(null)

  const { isStatic, forceStatic, toggleTier } = useGraphicsTier()

  const siberayChapter = STORY_CHAPTERS[0]
  const altarChapters = STORY_CHAPTERS.slice(1) // minisoc, kvkk, cnc, semaphore
  const securityChapters = STORY_CHAPTERS.slice(1, 4) // minisoc, kvkk, cnc
  const semaphoreChapter = STORY_CHAPTERS[4]

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    scrollStore.motionPaused = motionPaused
  }, [motionPaused])

  // Smooth scroll + compositor-friendly scroll progress tracking for Z-zoom scenes
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const computeSceneMetrics = () => {
      const doc = document.documentElement
      const vh = window.innerHeight || 1
      const maxScroll = Math.max(1, doc.scrollHeight - vh)
      const globalProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll))

      scrollStore.progress = globalProgress
      scrollStore.chapterFloat = globalProgress * (TOTAL_SCENES - 1)
      const sceneIdx = Math.min(TOTAL_SCENES - 1, Math.round(scrollStore.chapterFloat))
      setActiveSceneIndex((prev) => (prev === sceneIdx ? prev : sceneIdx))

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${globalProgress})`
      }

      if (prefersReduced) {
        setCoverProgress(0)
        setCorridorProgress(0.45)
        setEyeProgress(0.5)
        return
      }

      if (coverRef.current) {
        const r = coverRef.current.getBoundingClientRect()
        const span = Math.max(1, r.height - vh)
        setCoverProgress(Math.max(0, Math.min(1, -r.top / span)))
      }

      if (corridorRef.current) {
        const r = corridorRef.current.getBoundingClientRect()
        const span = Math.max(1, r.height - vh)
        setCorridorProgress(Math.max(0, Math.min(1, -r.top / span)))
      }

      if (eyesRef.current) {
        const r = eyesRef.current.getBoundingClientRect()
        const raw = (vh - r.top) / (vh + r.height)
        setEyeProgress(Math.max(0, Math.min(1, raw)))
      }
    }

    let lenis: Lenis | null = null
    let rafId = 0

    if (!prefersReduced && !motionPaused) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      })
      lenis.on('scroll', () => {
        computeSceneMetrics()
        ScrollTrigger.update()
      })
      const raf = (time: number) => {
        lenis?.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    }

    window.addEventListener('scroll', computeSceneMetrics, { passive: true })
    window.addEventListener('resize', computeSceneMetrics, { passive: true })
    computeSceneMetrics()

    return () => {
      window.removeEventListener('scroll', computeSceneMetrics)
      window.removeEventListener('resize', computeSceneMetrics)
      if (rafId) cancelAnimationFrame(rafId)
      lenis?.destroy()
    }
  }, [motionPaused])

  const coverScale = (1 + coverProgress * 0.14).toFixed(3)
  const corridorScale = (1 + corridorProgress * 0.34).toFixed(3)
  const corridorShiftY = (-corridorProgress * 4).toFixed(2)
  const eyeScale = (1.06 + Math.sin(eyeProgress * Math.PI) * 0.08).toFixed(3)

  return (
    <>
      <a className="skip-link" href="#portal">
        {UI_COPY.cover.skipToStory[locale]}
      </a>

      {/* Decorative Analog Paper Grain & Optional Cel-Shaded 3D Embers */}
      <div className="paper-grain" aria-hidden="true" />
      {!isStatic && (
        <Suspense fallback={null}>
          <LazySceneCanvas onFallback={forceStatic} />
        </Suspense>
      )}

      {/* Ultra-minimal Graphic Novel Chrome */}
      <MinimalChrome
        locale={locale}
        onToggleLocale={() => setLocale((l) => (l === 'tr' ? 'en' : 'tr'))}
        isStatic={isStatic}
        onToggleTier={toggleTier}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onOpenIndex={() => setIndexOpen(true)}
        activeSceneIndex={activeSceneIndex}
        totalScenes={TOTAL_SCENES}
        progressFillRef={progressFillRef}
      />

      <main className="film-main">
        {/* ============================================================
            SCENE 00 — PROLOGUE: THE SPARK (echoing v1 00:00–00:02)
            ============================================================ */}
        <section id="cover" ref={coverRef} className="stage-pin stage-pin--cover" aria-labelledby="hero-title">
          <div className="stage-sticky">
            <div className="full-art" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}art/v2-reach.webp`}
                alt=""
                fetchPriority="high"
                style={{ transform: `scale(${coverScale})` }}
              />
              <div className="full-art__scrim full-art__scrim--cover" />
            </div>

            <div className="scene-hud scene-hud--cover">
              {/* Top-left crisp narrator box */}
              <div className="caption-strip caption-strip--paper">
                <span className="caption-strip__kicker">
                  {locale === 'tr'
                    ? 'SAYI #01 · KONYA, TÜRKİYE'
                    : 'ISSUE #01 · KONYA, TÜRKİYE'}
                </span>
                <p className="caption-strip__line">
                  {locale === 'tr'
                    ? 'Bazen karanlıkta tek bir sinyal her şeyi başlatır.'
                    : 'Sometimes one spark in the dark wakes the whole system.'}
                </p>
              </div>

              {/* Monumental Comic Title Block */}
              <div className="hero-lockup">
                <h1 id="hero-title" className="hero-lockup__title">
                  <span>İREM DUDU</span>
                  <span className="hero-lockup__accent">KÖSE</span>
                </h1>
                <p className="hero-lockup__roles">{UI_COPY.cover.roles[locale]}</p>
                <div className="hero-lockup__meta">
                  <span className="signal-badge">
                    <span className="signal-badge__dot" aria-hidden="true" />
                    {UI_COPY.cover.availability[locale]}
                  </span>
                  <span className="mood-whisper">{UI_COPY.cover.moodNote[locale]}</span>
                </div>
              </div>

              {/* Bottom row: PiP inset mini-frame + circular scroll hotspot */}
              <div className="cover-bottom-bar">
                <a href="#epilogue" className="pip-panel" title={locale === 'tr' ? 'Unplugged sahne & İletişim' : 'Unplugged stage & Contact'}>
                  <img
                    src={`${import.meta.env.BASE_URL}art/cover-unplugged.webp`}
                    alt={locale === 'tr' ? 'Unplugged çalışma masası mini manga karesi' : 'Unplugged desk mini manga inset'}
                  />
                  <span className="pip-panel__tag">UNPLUGGED · LIVE</span>
                </a>

                <a href="#portal" className="orb-cue">
                  <span>{locale === 'tr' ? 'KAYDIR' : 'SCROLL'}</span>
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#0e0d12"
          bottomColor="#f0e6d2"
          inkColor="#0e0d12"
          accentColor="#39ff88"
          variant="sweep-down"
        />

        {/* ============================================================
            SCENE 01 — THE PORTAL (echoing v1 00:03)
            ============================================================ */}
        <section id="portal" className="full-splash full-splash--paper" aria-labelledby="portal-heading">
          <div className="portal-frame">
            <img
              src={`${import.meta.env.BASE_URL}art/v2-portal.webp`}
              alt={
                locale === 'tr'
                  ? 'Bordo ve amber güneş portalının içinde duran siluet manga sahnesi'
                  : 'Silhouette framed inside a glowing crimson and amber sun portal'
              }
              decoding="async"
            />
            <div className="portal-caption-bar">
              <div className="caption-strip caption-strip--paper">
                <span className="caption-strip__kicker">
                  {locale === 'tr' ? 'PERDE I · EŞİK' : 'ACT I · THE THRESHOLD'}
                </span>
                <h2 id="portal-heading" className="caption-strip__title">
                  {locale === 'tr'
                    ? 'Bu bir CV değil — dört eser ve bir saha hikayesi.'
                    : 'Not a CV — four selected artifacts and one field story.'}
                </h2>
              </div>
              <span className="sfx-stamp">01 · ENTER</span>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#f0e6d2"
          bottomColor="#0e0d12"
          inkColor="#0e0d12"
          accentColor="#94262e"
          variant="sweep-down"
        />

        {/* ============================================================
            SCENE 02 — CORRIDOR DOLLY: SİBERAY 6 → 81 İL (echoing v1 00:05–00:08)
            ============================================================ */}
        <section
          id="siberay"
          ref={corridorRef}
          className="stage-pin stage-pin--corridor"
          aria-labelledby="siberay-heading"
        >
          <div className="stage-sticky">
            <div className="full-art" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}art/v2-corridor.webp`}
                alt=""
                decoding="async"
                style={{
                  transform: `scale(${corridorScale}) translate3d(0, ${corridorShiftY}%, 0)`,
                }}
              />
              <div className="full-art__scrim full-art__scrim--corridor" />
            </div>

            <div className="scene-hud scene-hud--corridor">
              <div className="corridor-top-row">
                <div className="caption-strip caption-strip--ink">
                  <span className="caption-strip__kicker caption-strip__kicker--neon">
                    {siberayChapter.actTag[locale]}
                  </span>
                  <h2 id="siberay-heading" className="corridor-title">
                    SİBERAY · <span className="corridor-title__neon">6 → 81</span>
                  </h2>
                </div>

                <div className="caption-strip caption-strip--paper corridor-narration">
                  <p className="caption-strip__line">
                    {locale === 'tr'
                      ? 'Siber Güvenlik Topluluk Başkanı olarak farkındalığı slaytlardan çıkarıp dokunmatik kiosk ekranlarına taşıdım.'
                      : 'As Cybersecurity Community President, I took awareness off slides and onto public touchscreen kiosks.'}
                  </p>
                </div>
              </div>

              <div className="corridor-bottom-row">
                <div className="corridor-metrics">
                  <div className="metric-chip metric-chip--neon">
                    <strong>6 → 81</strong>
                    <span>{locale === 'tr' ? 'İlde APK Kiosk Oyunu' : 'Provinces (APK Kiosk)'}</span>
                  </div>
                  <div className="metric-chip">
                    <strong>{locale === 'tr' ? '~30/hf' : '~30/wk'}</strong>
                    <span>{locale === 'tr' ? 'Uygulamalı Atölye' : 'Hands-on Labs'}</span>
                  </div>
                  <div className="metric-chip">
                    <strong>70+</strong>
                    <span>{locale === 'tr' ? 'Yeni Aktif Üye' : 'Active Members'}</span>
                  </div>
                </div>

                <div className="corridor-right-cluster">
                  <button
                    type="button"
                    id="detail-btn-siberay"
                    className="orb-cue orb-cue--neon"
                    onClick={() => setActiveModal(siberayChapter)}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>{locale === 'tr' ? 'DOSYAYI AÇ' : 'OPEN FILE'}</span>
                  </button>

                  <figure className="pip-panel pip-panel--wide" style={{ margin: 0 }}>
                    <img
                      src={`${import.meta.env.BASE_URL}art/siberay-horizon.webp`}
                      alt={siberayChapter.imageAlt[locale]}
                      decoding="async"
                    />
                    <span className="pip-panel__tag">EGM SİBERAY · APK</span>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#0e0d12"
          bottomColor="#f0e6d2"
          inkColor="#0e0d12"
          accentColor="#d9822b"
          variant="sweep-up"
        />

        {/* ============================================================
            SCENE 03 — THE ALTAR OF 4 ARTIFACTS (echoing v2 00:00–00:02)
            ============================================================ */}
        <ArtifactAltar
          chapters={altarChapters}
          locale={locale}
          onSelectChapter={setActiveModal}
        />

        <InkWipeTransition
          topColor="#e3d4b8"
          bottomColor="#152842"
          inkColor="#0e0d12"
          accentColor="#39ff88"
          variant="sweep-down"
        />

        {/* ============================================================
            SCENE 04 — KINETIC SECURITY BEAT (echoing v2 00:03–00:05)
            ============================================================ */}
        <KineticSecurityScene
          chapters={securityChapters}
          locale={locale}
          onOpenDetail={setActiveModal}
        />

        <InkWipeTransition
          topColor="#152842"
          bottomColor="#f0e6d2"
          inkColor="#0e0d12"
          accentColor="#94262e"
          variant="split"
        />

        {/* ============================================================
            SCENE 05 — THE EYE CUT: MANGA TENSION STRIP (echoing v2 00:07)
            ============================================================ */}
        <section id="eyes-cut" ref={eyesRef} className="eyes-beat" aria-label={locale === 'tr' ? 'Dramatik odak karesi' : 'Dramatic focus beat'}>
          <div className="eyes-strip-frame">
            <img
              src={`${import.meta.env.BASE_URL}art/v2-eyes-strip.webp`}
              alt={
                locale === 'tr'
                  ? 'Neon yeşil ve amber ışık yansıyan keskin manga gözleri yakın çekim şeridi'
                  : 'Extreme close-up manga eyes strip reflecting neon green and warm amber light'
              }
              decoding="async"
              style={{ transform: `scale(${eyeScale})` }}
            />
          </div>
          <p className="eyes-beat__caption">
            {locale === 'tr'
              ? 'GÜRÜLTÜ SUSAR. SİNYAL KALIR.'
              : 'THE NOISE FADES. THE SIGNAL STAYS.'}
          </p>
        </section>

        {/* ============================================================
            SCENE 06 — SPLASH CLIMAX: DRUNKEN SEMAPHORE (echoing v2 00:08–00:09)
            ============================================================ */}
        <section id="semaphore" className="full-splash full-splash--semaphore" aria-labelledby="semaphore-heading">
          <div className="semaphore-stage">
            <div className="full-art" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}art/semaphore-room.webp`}
                alt=""
                decoding="async"
              />
              <div className="full-art__scrim full-art__scrim--semaphore" />
            </div>

            <div className="scene-hud scene-hud--semaphore">
              <div className="semaphore-top">
                <div className="caption-strip caption-strip--paper">
                  <span className="caption-strip__kicker">
                    {locale === 'tr'
                      ? 'PERDE V · ÇİFT PLATFORMLU CANLI ÜRÜN'
                      : 'ACT V · DUAL-PLATFORM LIVE RELEASE'}
                  </span>
                  <h2 id="semaphore-heading" className="semaphore-title">
                    DRUNKEN SEMAPHORE
                  </h2>
                  <p className="caption-strip__line">
                    {locale === 'tr'
                      ? 'Sıfır framework. Hem canlı Firebase web konsolu (8 oda · 8 kanallı Web Audio) hem de Chrome Manifest V3 eklentisi.'
                      : 'Zero frameworks. Both a live Firebase web console (8 rooms · 8-ch Web Audio) and a Chrome Manifest V3 extension.'}
                  </p>
                </div>

                <span className="sfx-stamp sfx-stamp--amber">CLICK—HUM…</span>
              </div>

              <div className="semaphore-actions">
                <a
                  href={SITE_LINKS.drunkenLive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orb-cue orb-cue--amber"
                >
                  <span>{locale === 'tr' ? 'CANLI AÇ' : 'LIVE APP'}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <div className="semaphore-btn-stack">
                  <button
                    type="button"
                    id="detail-btn-semaphore"
                    className="btn-comic btn-comic--primary"
                    onClick={() => setActiveModal(semaphoreChapter)}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>{UI_COPY.openDetail[locale]}</span>
                  </button>

                  <a
                    href={SITE_LINKS.drunkenRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-comic btn-comic--secondary"
                  >
                    <span>{locale === 'tr' ? 'Web + Chrome MV3 Kodu' : 'Web + Chrome MV3 Repo'}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#0e0d12"
          bottomColor="#0e0d12"
          inkColor="#f0e6d2"
          accentColor="#d9822b"
          variant="sweep-up"
        />

        {/* ============================================================
            SCENE 07 — BACK COVER / EPILOGUE
            ============================================================ */}
        <section id="epilogue" className="backcover-section" aria-labelledby="epilogue-heading">
          <div className="backcover-card">
            <div className="backcover-head">
              <span className="signal-badge">
                <span className="signal-badge__dot" aria-hidden="true" />
                {UI_COPY.cover.availability[locale]}
              </span>
              <span className="backcover-page">07 / 07 · BACK COVER</span>
            </div>

            <h2 id="epilogue-heading" className="backcover-title">
              {UI_COPY.epilogue.title[locale]}
            </h2>
            <p className="backcover-body">{UI_COPY.epilogue.body[locale]}</p>

            <div className="backcover-actions">
              <a href={`mailto:${SITE_LINKS.email}`} className="btn-comic btn-comic--primary">
                <Mail size={16} aria-hidden="true" />
                <span>{UI_COPY.epilogue.ctaEmail[locale]}</span>
              </a>
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-comic btn-comic--secondary"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-comic btn-comic--ghost"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="backcover-archive">
              <span>{UI_COPY.epilogue.archiveNote[locale]} </span>
              <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer">
                {UI_COPY.epilogue.archiveLink[locale]}
              </a>
            </div>
          </div>

          <footer className="site-footer">
            <span>{UI_COPY.epilogue.footerLine[locale]}</span>
            <span>{UI_COPY.epilogue.metaLine[locale]}</span>
          </footer>
        </section>
      </main>

      <ProjectPanelModal
        chapter={activeModal}
        locale={locale}
        onClose={() => setActiveModal(null)}
      />

      <IndexDrawer
        open={indexOpen}
        locale={locale}
        chapters={STORY_CHAPTERS}
        onClose={() => setIndexOpen(false)}
        onSelectChapter={setActiveModal}
      />
    </>
  )
}
