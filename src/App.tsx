import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, BookOpen } from 'lucide-react'
import {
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
import { RooftopInteractiveScene } from './chapters/RooftopInteractiveScene'
import { BackCoverScene } from './chapters/BackCoverScene'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_SCENES = 8 // 00..07

export default function App() {
  const [activeModal, setActiveModal] = useState<StoryPanelChapter | null>(null)
  const [indexOpen, setIndexOpen] = useState(false)
  const [motionPaused, setMotionPaused] = useState(false)
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const [coverProgress, setCoverProgress] = useState(0)
  const [corridorProgress, setCorridorProgress] = useState(0)
  const [eyeProgress, setEyeProgress] = useState(0.5)

  const progressFillRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLElement>(null)
  const corridorRef = useRef<HTMLElement>(null)
  const eyesRef = useRef<HTMLElement>(null)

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
            SCENE 06 — INTERACTIVE ROOFTOP (Spotlight, Rain & Lightning)
            ============================================================ */}
        <RooftopInteractiveScene
          chapter={semaphoreChapter}
          motionPaused={motionPaused}
          onOpenDetail={setActiveModal}
        />

        <InkWipeTransition
          topColor="#080a10"
          bottomColor="#091326"
          inkColor="#eceff4"
          accentColor="#2563eb"
          variant="sweep-up"
        />

        {/* ============================================================
            SCENE 07 — GRAPHIC-NOVEL BACK COVER
            ============================================================ */}
        <BackCoverScene />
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
