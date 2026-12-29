import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight, BookOpen, Mail } from 'lucide-react'
import {
  SITE_LINKS,
  STORY_CHAPTERS,
  type StoryPanelChapter,
} from './data/storyContent'
import { USER_COPY } from './data/userCopy'
import { MinimalChrome } from './components/MinimalChrome'
import { InkWipeTransition } from './components/InkWipeTransition'
import { ProjectPanelModal } from './components/ProjectPanelModal'
import { IndexDrawer } from './components/IndexDrawer'
import { ArtifactAltar } from './chapters/ArtifactAltar'
import { KineticSecurityScene } from './chapters/KineticSecurityScene'

gsap.registerPlugin(ScrollTrigger)

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

const TOTAL_SCENES = 8 // 00..07

export default function App() {
  const [activeModal, setActiveModal] = useState<StoryPanelChapter | null>(null)
  const [indexOpen, setIndexOpen] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const [coverProgress, setCoverProgress] = useState(0)
  const [corridorProgress, setCorridorProgress] = useState(0)
  const [eyeProgress, setEyeProgress] = useState(0.5)
  const [atmoProgress, setAtmoProgress] = useState(0)

  const progressFillRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLElement>(null)
  const corridorRef = useRef<HTMLElement>(null)
  const eyesRef = useRef<HTMLElement>(null)
  const atmoRef = useRef<HTMLElement>(null)

  const siberayChapter = STORY_CHAPTERS[0]
  const altarChapters = STORY_CHAPTERS.slice(1)
  const securityChapters = STORY_CHAPTERS.slice(1, 4)
  const semaphoreChapter = STORY_CHAPTERS[4]

  useEffect(() => {
    document.documentElement.lang = 'tr'
  }, [])

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const computeSceneMetrics = () => {
      const doc = document.documentElement
      const vh = window.innerHeight || 1
      const maxScroll = Math.max(1, doc.scrollHeight - vh)
      const globalProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll))

      const sceneIdx = Math.min(TOTAL_SCENES - 1, Math.round(globalProgress * (TOTAL_SCENES - 1)))
      setActiveSceneIndex((prev) => (prev === sceneIdx ? prev : sceneIdx))

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${globalProgress})`
      }

      if (prefersReduced) {
        setCoverProgress(0)
        setCorridorProgress(0.4)
        setEyeProgress(0.5)
        setAtmoProgress(0.35)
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

      if (atmoRef.current) {
        const r = atmoRef.current.getBoundingClientRect()
        const span = Math.max(1, r.height - vh)
        setAtmoProgress(Math.max(0, Math.min(1, -r.top / span)))
      }
    }

    let lenis: Lenis | null = null
    let rafId = 0

    if (!prefersReduced && !motionPaused) {
      lenis = new Lenis({
        duration: 1.15,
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

  // Hand reaches forward toward the spark as user scrolls down
  const handTransform = `translate3d(${(-coverProgress * 7.5).toFixed(2)}%, ${(
    coverProgress * 3.8
  ).toFixed(2)}%, 0) scale(${(1.06 + coverProgress * 0.28).toFixed(3)}) rotate(${(
    -coverProgress * 2.4
  ).toFixed(2)}deg)`

  const corridorTransform = `scale(${(1 + corridorProgress * 0.44).toFixed(3)}) translate3d(0, ${(
    -corridorProgress * 5.5
  ).toFixed(2)}%, 0)`

  const eyeScale = (1.02 + Math.sin(eyeProgress * Math.PI) * 0.09).toFixed(3)

  const atmoTransform = `scale(${(1.04 + atmoProgress * 0.22).toFixed(3)}) translate3d(${(
    (atmoProgress - 0.5) *
    -5
  ).toFixed(2)}%, ${(atmoProgress * -3).toFixed(2)}%, 0)`

  return (
    <>
      <div className="paper-grain" aria-hidden="true" />

      <MinimalChrome
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onOpenIndex={() => setIndexOpen(true)}
        activeSceneIndex={activeSceneIndex}
        totalScenes={TOTAL_SCENES}
        progressFillRef={progressFillRef}
      />

      <main className="film-main">
        {/* ============================================================
            SCENE 00 — PROLOGUE: MOVING HAND ON SCROLL
            ============================================================ */}
        <section id="cover" ref={coverRef} className="stage-pin stage-pin--cover" aria-labelledby="hero-title">
          <div className="stage-sticky">
            <div className="full-art" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}art/v3-reach.webp`}
                alt=""
                fetchPriority="high"
                style={{ transform: handTransform }}
              />
              <div className="full-art__scrim full-art__scrim--cover" />
            </div>

            <div className="scene-hud scene-hud--cover">
              {/* Blank top narrator box ready for user copy */}
              <div className="caption-strip caption-strip--paper caption-strip--slot">
                {USER_COPY.hero.topKicker && (
                  <span className="caption-strip__kicker">{USER_COPY.hero.topKicker}</span>
                )}
                {USER_COPY.hero.topLine && (
                  <p className="caption-strip__line">{USER_COPY.hero.topLine}</p>
                )}
              </div>

              <div className="hero-lockup">
                <h1 id="hero-title" className="hero-lockup__title">
                  <span>{USER_COPY.hero.firstName}</span>
                  <span className="hero-lockup__accent">{USER_COPY.hero.lastName}</span>
                </h1>
                {USER_COPY.hero.subtitle && (
                  <p className="hero-lockup__roles">{USER_COPY.hero.subtitle}</p>
                )}
              </div>

              <div className="cover-bottom-bar">
                <a href="#semaphore" className="pip-panel" aria-label="Jump to rooftop scene">
                  <img
                    src={`${import.meta.env.BASE_URL}art/v4-atmosphere.webp`}
                    alt=""
                  />
                  {USER_COPY.hero.pipTag && (
                    <span className="pip-panel__tag">{USER_COPY.hero.pipTag}</span>
                  )}
                </a>

                <a href="#portal" className="orb-cue" aria-label="Scroll to next scene">
                  {USER_COPY.hero.scrollCue && <span>{USER_COPY.hero.scrollCue}</span>}
                  <ArrowDown size={20} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#091326"
          bottomColor="#eceff4"
          inkColor="#080a10"
          accentColor="#39ff88"
          variant="sweep-down"
        />

        {/* ============================================================
            SCENE 01 — THE PORTAL
            ============================================================ */}
        <section id="portal" className="full-splash full-splash--paper" aria-label="Portal Scene">
          <div className="portal-frame">
            <img
              src={`${import.meta.env.BASE_URL}art/v3-portal.webp`}
              alt=""
              decoding="async"
            />
            <div className="portal-caption-bar">
              <div className="caption-strip caption-strip--paper caption-strip--slot">
                {USER_COPY.portal.kicker && (
                  <span className="caption-strip__kicker">{USER_COPY.portal.kicker}</span>
                )}
                {USER_COPY.portal.title && (
                  <h2 className="caption-strip__title">{USER_COPY.portal.title}</h2>
                )}
              </div>
              {USER_COPY.portal.stamp && (
                <span className="sfx-stamp">{USER_COPY.portal.stamp}</span>
              )}
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#eceff4"
          bottomColor="#091326"
          inkColor="#080a10"
          accentColor="#2563eb"
          variant="sweep-down"
        />

        {/* ============================================================
            SCENE 02 — EXTENDED CORRIDOR DOLLY (300svh)
            ============================================================ */}
        <section
          id="siberay"
          ref={corridorRef}
          className="stage-pin stage-pin--corridor"
          aria-label="Corridor Scene"
        >
          <div className="stage-sticky">
            <div className="full-art" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}art/v3-corridor.webp`}
                alt=""
                decoding="async"
                style={{ transform: corridorTransform }}
              />
              <div className="full-art__scrim full-art__scrim--corridor" />
            </div>

            <div className="scene-hud scene-hud--corridor">
              <div className="corridor-top-row">
                <div className="caption-strip caption-strip--ink caption-strip--slot">
                  {USER_COPY.corridor.kicker && (
                    <span className="caption-strip__kicker caption-strip__kicker--neon">
                      {USER_COPY.corridor.kicker}
                    </span>
                  )}
                  {USER_COPY.corridor.title && (
                    <h2 className="corridor-title">{USER_COPY.corridor.title}</h2>
                  )}
                </div>
              </div>

              <div className="corridor-bottom-row">
                <div className="caption-strip caption-strip--paper caption-strip--slot corridor-narration">
                  {USER_COPY.corridor.caption && (
                    <p className="caption-strip__line">{USER_COPY.corridor.caption}</p>
                  )}
                </div>

                <button
                  type="button"
                  id="detail-btn-siberay"
                  className="orb-cue orb-cue--neon"
                  aria-label="Open dossier"
                  onClick={() => setActiveModal(siberayChapter)}
                >
                  <BookOpen size={20} aria-hidden="true" />
                  {USER_COPY.corridor.orbLabel && <span>{USER_COPY.corridor.orbLabel}</span>}
                </button>
              </div>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#091326"
          bottomColor="#eceff4"
          inkColor="#080a10"
          accentColor="#2563eb"
          variant="sweep-up"
        />

        {/* ============================================================
            SCENE 03 — MATRIX PILLS CHOICE
            ============================================================ */}
        <ArtifactAltar
          chapters={altarChapters}
          onSelectChapter={setActiveModal}
        />

        <InkWipeTransition
          topColor="#dbe4f0"
          bottomColor="#091326"
          inkColor="#080a10"
          accentColor="#39ff88"
          variant="sweep-down"
        />

        {/* ============================================================
            SCENE 04 — EXTENDED LEFT-TO-RIGHT SCANNER (340svh)
            ============================================================ */}
        <KineticSecurityScene
          chapters={securityChapters}
          onOpenDetail={setActiveModal}
        />

        <InkWipeTransition
          topColor="#091326"
          bottomColor="#eceff4"
          inkColor="#080a10"
          accentColor="#94262e"
          variant="split"
        />

        {/* ============================================================
            SCENE 05 — TALL UNCROPPED MANGA EYES PANEL
            ============================================================ */}
        <section id="eyes-cut" ref={eyesRef} className="eyes-beat" aria-label="Eyes Close-Up">
          <div className="eyes-strip-frame">
            <img
              src={`${import.meta.env.BASE_URL}art/v3-eyes.webp`}
              alt=""
              decoding="async"
              style={{ transform: `scale(${eyeScale})` }}
            />
          </div>
          <div className="eyes-beat__caption eyes-beat__caption--slot">
            {USER_COPY.eyes.caption}
          </div>
        </section>

        {/* ============================================================
            SCENE 06 — DRAMATIC MIDNIGHT ROOFTOP ATMOSPHERE (210svh)
            ============================================================ */}
        <section
          id="semaphore"
          ref={atmoRef}
          className="stage-pin stage-pin--atmosphere"
          aria-label="Atmosphere Scene"
        >
          <div className="stage-sticky">
            <div className="full-art" aria-hidden="true">
              <img
                src={`${import.meta.env.BASE_URL}art/v4-atmosphere.webp`}
                alt=""
                decoding="async"
                style={{ transform: atmoTransform }}
              />
              <div className="full-art__scrim full-art__scrim--semaphore" />
            </div>

            <div className="scene-hud scene-hud--semaphore">
              <div className="semaphore-top">
                <div className="caption-strip caption-strip--paper caption-strip--slot">
                  {USER_COPY.atmosphere.kicker && (
                    <span className="caption-strip__kicker">{USER_COPY.atmosphere.kicker}</span>
                  )}
                  {USER_COPY.atmosphere.title && (
                    <h2 className="semaphore-title">{USER_COPY.atmosphere.title}</h2>
                  )}
                  {USER_COPY.atmosphere.line && (
                    <p className="caption-strip__line">{USER_COPY.atmosphere.line}</p>
                  )}
                </div>

                {USER_COPY.atmosphere.stamp && (
                  <span className="sfx-stamp sfx-stamp--cobalt">{USER_COPY.atmosphere.stamp}</span>
                )}
              </div>

              <div className="semaphore-actions">
                <a
                  href={SITE_LINKS.drunkenLive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="orb-cue orb-cue--cobalt"
                  aria-label="Open live web app"
                >
                  {USER_COPY.atmosphere.orbLabel && <span>{USER_COPY.atmosphere.orbLabel}</span>}
                  <ArrowUpRight size={22} aria-hidden="true" />
                </a>

                <div className="semaphore-btn-stack">
                  <button
                    type="button"
                    id="detail-btn-semaphore"
                    className="btn-comic btn-comic--primary"
                    aria-label="Open details"
                    onClick={() => setActiveModal(semaphoreChapter)}
                  >
                    <BookOpen size={16} aria-hidden="true" />
                  </button>

                  <a
                    href={SITE_LINKS.drunkenRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-comic btn-comic--secondary"
                    aria-label="Open GitHub repository"
                  >
                    <GithubIcon size={16} />
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <InkWipeTransition
          topColor="#080a10"
          bottomColor="#091326"
          inkColor="#eceff4"
          accentColor="#2563eb"
          variant="sweep-up"
        />

        {/* ============================================================
            SCENE 07 — BACK COVER (Blank title slot + clean social links)
            ============================================================ */}
        <section id="epilogue" className="backcover-section" aria-label="Back Cover">
          <div className="backcover-card">
            <div className="backcover-title-slot">
              {USER_COPY.epilogue.title && (
                <h2 className="backcover-title">{USER_COPY.epilogue.title}</h2>
              )}
            </div>

            <div className="backcover-actions">
              <a
                href={`mailto:${SITE_LINKS.email}`}
                className="btn-comic btn-comic--primary"
                aria-label="Email"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-comic btn-comic--secondary"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-comic btn-comic--ghost"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {(USER_COPY.epilogue.footerLeft || USER_COPY.epilogue.footerRight) && (
            <footer className="site-footer">
              <span>{USER_COPY.epilogue.footerLeft}</span>
              <span>{USER_COPY.epilogue.footerRight}</span>
            </footer>
          )}
        </section>
      </main>

      <ProjectPanelModal
        chapter={activeModal}
        locale="tr"
        onClose={() => setActiveModal(null)}
      />

      <IndexDrawer
        open={indexOpen}
        locale="tr"
        chapters={STORY_CHAPTERS}
        onClose={() => setIndexOpen(false)}
        onSelectChapter={setActiveModal}
      />
    </>
  )
}
