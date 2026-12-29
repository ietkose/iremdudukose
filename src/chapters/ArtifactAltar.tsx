import { useEffect, useRef, useState } from 'react'
import { type StoryPanelChapter } from '../data/storyContent'
import { USER_COPY } from '../data/userCopy'

interface ArtifactAltarProps {
  chapters: StoryPanelChapter[]
  onSelectChapter: (chapter: StoryPanelChapter) => void
}

const PILL_STYLES: Record<
  string,
  { topHex: string; bottomHex: string; glowHex: string; tilt: number }
> = {
  kvkk: {
    topHex: '#b91c1c', // Matrix Red Pill
    bottomHex: '#7f1d1d',
    glowHex: '#ef4444',
    tilt: -24,
  },
  cnc: {
    topHex: '#2563eb', // Matrix Blue Pill
    bottomHex: '#1e3a8a',
    glowHex: '#60a5fa',
    tilt: 22,
  },
  minisoc: {
    topHex: '#22c55e', // Signal Neon Pill
    bottomHex: '#14532d',
    glowHex: '#39ff88',
    tilt: -18,
  },
  semaphore: {
    topHex: '#9333ea', // Matrix Purple Pill
    bottomHex: '#581c87',
    glowHex: '#c084fc',
    tilt: 20,
  },
}

function MatrixPillIllustration({
  topHex,
  bottomHex,
  glowHex,
  tilt,
}: {
  topHex: string
  bottomHex: string
  glowHex: string
  tilt: number
}) {
  return (
    <svg viewBox="0 0 180 220" className="pill-svg" aria-hidden="true">
      <g transform={`rotate(${tilt} 90 108)`}>
        {/* Hard comic drop shadow */}
        <rect x="64" y="34" width="64" height="156" rx="32" fill="#080a10" />

        {/* Capsule body clipped into top & bottom Matrix halves */}
        <rect
          x="56"
          y="26"
          width="64"
          height="156"
          rx="32"
          fill={topHex}
          stroke="#080a10"
          strokeWidth="5"
        />
        {/* Lower half of pill */}
        <path
          d="M56 104 L120 104 L120 150 C120 167.7 105.7 182 88 182 C70.3 182 56 167.7 56 150 Z"
          fill={bottomHex}
          stroke="#080a10"
          strokeWidth="5"
        />
        {/* Center seam line */}
        <line x1="56" y1="104" x2="120" y2="104" stroke="#080a10" strokeWidth="5" />

        {/* Glossy manga highlight streaks */}
        <path
          d="M72 48 C68 58 68 82 70 94"
          fill="none"
          stroke="#eceff4"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.92"
        />
        <circle cx="71" cy="116" r="3.5" fill="#eceff4" opacity="0.85" />
        <path
          d="M72 128 C72 140 73 154 78 164"
          fill="none"
          stroke="#eceff4"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Ink crosshatching shadow on right edge */}
        <path
          d="M106 46 L114 46 M108 58 L116 58 M108 70 L116 70 M108 82 L116 82 M106 126 L116 126 M106 138 L116 138 M104 150 L114 150"
          stroke="#080a10"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Tiny Matrix energy spark */}
        <circle cx="132" cy="48" r="5" fill={glowHex} stroke="#080a10" strokeWidth="2" />
      </g>
    </svg>
  )
}

export function ArtifactAltar({
  chapters,
  onSelectChapter,
}: ArtifactAltarProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const pointerXRef = useRef(0.5)

  // Order pills starting with Red Pill & Blue Pill (Matrix reference)
  const orderedIds = ['kvkk', 'cnc', 'minisoc', 'semaphore']
  const orderedChapters = orderedIds
    .map((id) => chapters.find((c) => c.id === id))
    .filter((c): c is StoryPanelChapter => Boolean(c))

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const lineCount = 140

    const draw = (time: number) => {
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

      // Cool crisp manga white background with subtle vertical ink engraving
      ctx.fillStyle = '#eceff4'
      ctx.fillRect(0, 0, w, h)

      const colW = w / lineCount
      const focusX = pointerXRef.current * w
      const activePill = hoveredId ? PILL_STYLES[hoveredId] : null

      for (let i = 0; i < lineCount; i++) {
        const x = i * colW
        const dist = Math.abs(x - focusX)
        const proximity = Math.max(0, 1 - dist / (w * 0.24))
        const wave = prefersReduced
          ? Math.sin(i * 0.45) * 14
          : Math.sin(i * 0.42 + time * 0.0016) * 16 + proximity * 24

        const topGap = Math.max(0, 26 + wave)
        const bottomEdge = h * 0.78
        const strokeW = Math.max(1.1, colW * (0.26 + proximity * 0.32))

        ctx.fillStyle =
          activePill && proximity > 0.55 && i % 4 === 0
            ? activePill.glowHex
            : '#080a10'
        ctx.fillRect(x, topGap, strokeW, Math.max(0, bottomEdge - topGap))
      }

      const ledgeY = Math.floor(h * 0.78)
      ctx.fillStyle = '#080a10'
      ctx.fillRect(0, ledgeY, w, 5)
      ctx.fillStyle = '#dbe4f0'
      ctx.fillRect(0, ledgeY + 5, w, h - ledgeY)

      ctx.fillStyle = '#0f2347'
      for (let row = 0; row < 14; row++) {
        const y = ledgeY + 14 + row * row * 1.3
        if (y > h) break
        ctx.fillRect(0, y, w, 1.5)
      }

      ctx.restore()
    }

    let rafId = 0
    const tick = (t: number) => {
      draw(t)
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      pointerXRef.current = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)))
    }

    section.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      section.removeEventListener('pointermove', onMove)
    }
  }, [hoveredId])

  return (
    <section
      id="altar"
      ref={sectionRef}
      className="altar-scene"
      aria-label="Matrix Pills Choice"
    >
      <canvas ref={canvasRef} className="altar-canvas" aria-hidden="true" />

      <div className="altar-overlay">
        <div className="altar-top">
          {/* Blank comic caption box ready for user's own text */}
          <div className="caption-strip caption-strip--paper caption-strip--slot">
            {USER_COPY.pills.kicker && (
              <span className="caption-strip__kicker">{USER_COPY.pills.kicker}</span>
            )}
            {USER_COPY.pills.title && (
              <h2 className="caption-strip__title">{USER_COPY.pills.title}</h2>
            )}
          </div>
        </div>

        <div className="altar-grid" role="list">
          {orderedChapters.map((chapter, idx) => {
            const style = PILL_STYLES[chapter.id] ?? PILL_STYLES.kvkk
            const slot = USER_COPY.pills.items[idx]
            const isHovered = hoveredId === chapter.id
            return (
              <button
                key={chapter.id}
                type="button"
                id={`altar-btn-${chapter.id}`}
                role="listitem"
                aria-label={chapter.title}
                className={`artifact-card ${isHovered ? 'artifact-card--active' : ''}`}
                style={{ '--artifact-accent': style.glowHex } as React.CSSProperties}
                onMouseEnter={() => setHoveredId(chapter.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(chapter.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => onSelectChapter(chapter)}
              >
                <span className="artifact-card__aura" aria-hidden="true" />
                <div className="artifact-card__figure">
                  <MatrixPillIllustration
                    topHex={style.topHex}
                    bottomHex={style.bottomHex}
                    glowHex={style.glowHex}
                    tilt={style.tilt}
                  />
                </div>
                {/* Blank comic plate ready for user's own pill label */}
                <div className="artifact-card__plate artifact-card__plate--slot">
                  {slot?.code && <span className="artifact-card__code">{slot.code}</span>}
                  {slot?.title && <strong className="artifact-card__name">{slot.title}</strong>}
                  {slot?.role && <span className="artifact-card__role">{slot.role}</span>}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
