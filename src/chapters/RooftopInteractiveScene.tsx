import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BookOpen, Zap } from 'lucide-react'
import { SITE_LINKS, type StoryPanelChapter } from '../data/storyContent'
import { USER_COPY } from '../data/userCopy'

interface RooftopInteractiveSceneProps {
  chapter: StoryPanelChapter
  motionPaused: boolean
  onOpenDetail: (chapter: StoryPanelChapter) => void
}

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

interface Ripple {
  x: number
  y: number
  radius: number
  alpha: number
  color: string
}

/**
 * Interactive Midnight Rooftop Scene (replaces repetitive scroll-zoom):
 * - Pointer/touch spotlight cuts through the noir darkness to reveal the rain-soaked skyline
 * - Live diagonal manga rain streaks on 2D canvas
 * - Clicking/tapping anywhere triggers a brief lightning flash + neon sonar pulse
 */
export function RooftopInteractiveScene({
  chapter,
  motionPaused,
  onOpenDetail,
}: RooftopInteractiveSceneProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const [flashLevel, setFlashLevel] = useState(0)
  const [lightsOn, setLightsOn] = useState(false)

  const ripplesRef = useRef<Ripple[]>([])
  const flashRef = useRef(0)

  const triggerPulse = (clientX?: number, clientY?: number) => {
    const section = sectionRef.current
    if (!section) return
    const rect = section.getBoundingClientRect()
    const x = clientX !== undefined ? clientX - rect.left : rect.width * 0.5
    const y = clientY !== undefined ? clientY - rect.top : rect.height * 0.45

    ripplesRef.current.push(
      { x, y, radius: 14, alpha: 0.95, color: '#39ff88' },
      { x, y, radius: 4, alpha: 0.7, color: '#60a5fa' }
    )
    flashRef.current = 0.85
    setFlashLevel(1)
    window.setTimeout(() => setFlashLevel(0), 220)
  }

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const drops = Array.from({ length: 115 }, (_, i) => {
      const s = (i + 1) * 7919
      return {
        x: (s % 1000) / 1000,
        y: ((s * 3) % 1000) / 1000,
        len: 14 + (i % 18),
        speed: 0.008 + (i % 7) * 0.0022,
        accent: i % 19 === 0,
      }
    })

    let rafId = 0

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = section.getBoundingClientRect()
      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr)
        canvas.height = Math.floor(h * dpr)
      }

      ctx.save()
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, w, h)

      // Diagonal inked rain streaks
      ctx.lineCap = 'round'
      for (const drop of drops) {
        if (!prefersReduced && !motionPaused) {
          drop.y += drop.speed
          drop.x -= drop.speed * 0.28
          if (drop.y > 1.05) {
            drop.y = -0.05
            drop.x = (drop.x + 1.3) % 1
          }
          if (drop.x < -0.05) drop.x = 1.05
        }
        const x1 = drop.x * w
        const y1 = drop.y * h
        ctx.strokeStyle = drop.accent
          ? 'rgba(57, 255, 136, 0.48)'
          : 'rgba(236, 239, 244, 0.28)'
        ctx.lineWidth = drop.accent ? 1.8 : 1.1
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x1 - drop.len * 0.32, y1 + drop.len)
        ctx.stroke()
      }

      // Expanding click/tap sonar rings
      const activeRipples = ripplesRef.current
      for (let i = activeRipples.length - 1; i >= 0; i--) {
        const r = activeRipples[i]
        r.radius += 7.5
        r.alpha *= 0.94
        if (r.alpha < 0.03) {
          activeRipples.splice(i, 1)
          continue
        }
        ctx.strokeStyle = r.color
        ctx.globalAlpha = r.alpha
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.globalAlpha = 1

      // Brief lightning wash on click
      if (flashRef.current > 0.02) {
        ctx.fillStyle = `rgba(96, 165, 250, ${(flashRef.current * 0.24).toFixed(3)})`
        ctx.fillRect(0, 0, w, h)
        flashRef.current *= 0.84
      }

      ctx.restore()

      if (!prefersReduced && !motionPaused) {
        rafId = requestAnimationFrame(render)
      }
    }

    render()

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100
      const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty('--spot-x', `${px.toFixed(1)}%`)
        spotlightRef.current.style.setProperty('--spot-y', `${py.toFixed(1)}%`)
      }
    }

    section.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      section.removeEventListener('pointermove', onPointerMove)
    }
  }, [motionPaused])

  const handleStageClick = (e: React.MouseEvent<HTMLElement>) => {
    // Ignore clicks on buttons/links so actions work normally
    if ((e.target as HTMLElement).closest('button, a')) return
    triggerPulse(e.clientX, e.clientY)
  }

  return (
    <section
      id="semaphore"
      className="rooftop-pin"
      aria-label="Interactive Midnight Rooftop Scene"
    >
      <div
        ref={sectionRef}
        className={`rooftop-interactive ${lightsOn ? 'rooftop-interactive--lit' : ''} ${
          flashLevel ? 'rooftop-interactive--flash' : ''
        }`}
        onClick={handleStageClick}
      >
        {/* Full-bleed static dramatic rooftop art (no repetitive scroll zoom!) */}
        <div className="rooftop-art" aria-hidden="true">
          <img
            src={`${import.meta.env.BASE_URL}art/v4-atmosphere.webp`}
            alt=""
            decoding="async"
          />
        </div>

        {/* Interactive pointer-tracking noir spotlight darkness veil */}
        <div
          ref={spotlightRef}
          className="rooftop-spotlight"
          aria-hidden="true"
        />

        {/* Live diagonal rain + click sonar pulse canvas */}
        <canvas ref={canvasRef} className="rooftop-canvas" aria-hidden="true" />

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

            <button
              type="button"
              id="rooftop-flash-btn"
              className={`rooftop-toggle ${lightsOn ? 'rooftop-toggle--active' : ''}`}
              onClick={() => {
                setLightsOn((v) => !v)
                triggerPulse()
              }}
              aria-pressed={lightsOn}
              aria-label="Toggle rooftop floodlight and lightning pulse"
            >
              <Zap size={16} aria-hidden="true" />
            </button>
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
                onClick={() => onOpenDetail(chapter)}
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
  )
}
