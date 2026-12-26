import { useEffect, useRef, useState } from 'react'
import { type Locale, type StoryPanelChapter } from '../data/storyContent'

interface ArtifactAltarProps {
  chapters: StoryPanelChapter[] // minisoc, kvkk, cnc, semaphore
  locale: Locale
  onSelectChapter: (chapter: StoryPanelChapter) => void
}

const ARTIFACT_VISUALS: Record<
  string,
  { accent: string; secondary: string; code: string; role: Record<Locale, string> }
> = {
  minisoc: {
    accent: '#39ff88',
    secondary: '#152842',
    code: '01 · SIGNAL',
    role: { tr: 'Olay Korelasyonu', en: 'Event Correlation' },
  },
  kvkk: {
    accent: '#94262e',
    secondary: '#f0e6d2',
    code: '02 · SEAL',
    role: { tr: 'Privacy-by-Default', en: 'Privacy-by-Default' },
  },
  cnc: {
    accent: '#d9822b',
    secondary: '#152842',
    code: '03 · CUSTODY',
    role: { tr: 'HMAC-SHA256 QR', en: 'HMAC-SHA256 QR' },
  },
  semaphore: {
    accent: '#4ea8ff',
    secondary: '#e5a952',
    code: '04 · DUAL',
    role: { tr: 'Web + Chrome MV3', en: 'Web + Chrome MV3' },
  },
}

function ArtifactIllustration({ id, accent }: { id: string; accent: string }) {
  if (id === 'minisoc') {
    return (
      <svg viewBox="0 0 140 220" className="artifact-svg" aria-hidden="true">
        {/* Hand-inked glass radar flask */}
        <rect x="46" y="14" width="48" height="22" rx="3" fill="#0e0d12" stroke="#0e0d12" strokeWidth="4" />
        <rect x="52" y="18" width="36" height="10" fill={accent} />
        <path
          d="M42 40 L98 40 L114 74 L114 198 C114 206 106 212 96 212 L44 212 C34 212 26 206 26 198 L26 74 Z"
          fill="#152842"
          stroke="#0e0d12"
          strokeWidth="5"
        />
        <rect x="34" y="84" width="72" height="92" fill="#0e0d12" stroke="#f0e6d2" strokeWidth="2.5" />
        <circle cx="70" cy="130" r="30" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="4 3" />
        <circle cx="70" cy="130" r="16" fill="none" stroke={accent} strokeWidth="1.8" opacity="0.7" />
        <line x1="70" y1="130" x2="94" y2="108" stroke={accent} strokeWidth="3.5" />
        <circle cx="84" cy="116" r="4.5" fill="#f0e6d2" />
        <circle cx="56" cy="144" r="3.5" fill={accent} />
        {/* Ink hatching lines */}
        <path d="M36 56 L58 56 M88 192 L106 192 M36 196 L64 196" stroke="#f0e6d2" strokeWidth="2.5" />
      </svg>
    )
  }

  if (id === 'kvkk') {
    return (
      <svg viewBox="0 0 140 220" className="artifact-svg" aria-hidden="true">
        {/* Sealed dossier / crimson vault bottle */}
        <rect x="48" y="16" width="44" height="20" rx="3" fill="#0e0d12" />
        <rect x="56" y="20" width="28" height="8" fill="#f0e6d2" />
        <path
          d="M36 42 L104 42 L114 68 L114 202 C114 208 108 212 100 212 L40 212 C32 212 26 208 26 202 L26 68 Z"
          fill={accent}
          stroke="#0e0d12"
          strokeWidth="5"
        />
        <rect x="36" y="74" width="68" height="106" fill="#f0e6d2" stroke="#0e0d12" strokeWidth="3.5" />
        {/* Redacted black bars */}
        <rect x="44" y="86" width="52" height="10" fill="#0e0d12" />
        <rect x="44" y="103" width="38" height="10" fill="#0e0d12" />
        <rect x="44" y="120" width="52" height="10" fill={accent} />
        <rect x="44" y="137" width="44" height="10" fill="#0e0d12" />
        {/* Wax HMAC seal */}
        <circle cx="88" cy="166" r="15" fill="#0e0d12" stroke="#f0e6d2" strokeWidth="2.5" />
        <circle cx="88" cy="166" r="6" fill="#39ff88" />
      </svg>
    )
  }

  if (id === 'cnc') {
    return (
      <svg viewBox="0 0 140 220" className="artifact-svg" aria-hidden="true">
        {/* Industrial amber carbide canister with dynamic QR */}
        <rect x="44" y="14" width="52" height="24" rx="2" fill="#0e0d12" />
        <line x1="54" y1="14" x2="54" y2="38" stroke="#f0e6d2" strokeWidth="2" />
        <line x1="86" y1="14" x2="86" y2="38" stroke="#f0e6d2" strokeWidth="2" />
        <path
          d="M34 42 L106 42 L114 66 L114 202 C114 208 108 212 100 212 L40 212 C32 212 26 208 26 202 L26 66 Z"
          fill={accent}
          stroke="#0e0d12"
          strokeWidth="5"
        />
        {/* Steel band + QR pattern */}
        <rect x="28" y="80" width="84" height="86" fill="#152842" stroke="#0e0d12" strokeWidth="4" />
        <rect x="42" y="92" width="20" height="20" fill="#f0e6d2" />
        <rect x="47" y="97" width="10" height="10" fill="#0e0d12" />
        <rect x="78" y="92" width="20" height="20" fill="#f0e6d2" />
        <rect x="83" y="97" width="10" height="10" fill="#0e0d12" />
        <rect x="42" y="132" width="20" height="20" fill="#f0e6d2" />
        <rect x="47" y="137" width="10" height="10" fill="#0e0d12" />
        <rect x="72" y="124" width="10" height="10" fill="#39ff88" />
        <rect x="86" y="138" width="12" height="14" fill="#f0e6d2" />
        <rect x="66" y="142" width="12" height="10" fill="#f0e6d2" />
        {/* Bottom grip */}
        <path d="M36 184 L104 184 M36 195 L104 195" stroke="#0e0d12" strokeWidth="3.5" />
      </svg>
    )
  }

  // Drunken Semaphore: midnight-blue & warm-amber cassette lantern
  return (
    <svg viewBox="0 0 140 220" className="artifact-svg" aria-hidden="true">
      <rect x="48" y="14" width="44" height="22" rx="4" fill="#0e0d12" />
      <rect x="56" y="19" width="28" height="8" fill="#e5a952" />
      <path
        d="M36 42 L104 42 L114 70 L114 202 C114 208 108 212 100 212 L40 212 C32 212 26 208 26 202 L26 70 Z"
        fill="#152842"
        stroke="#0e0d12"
        strokeWidth="5"
      />
      {/* Glowing warm window + cassette reels */}
      <rect x="38" y="68" width="64" height="58" fill="#e5a952" stroke="#0e0d12" strokeWidth="3.5" />
      <line x1="70" y1="68" x2="70" y2="126" stroke="#0e0d12" strokeWidth="3" />
      <line x1="38" y1="97" x2="102" y2="97" stroke="#0e0d12" strokeWidth="3" />
      <rect x="38" y="140" width="64" height="46" rx="4" fill="#f0e6d2" stroke="#0e0d12" strokeWidth="3.5" />
      <circle cx="56" cy="163" r="10" fill="#0e0d12" />
      <circle cx="56" cy="163" r="4" fill={accent} />
      <circle cx="84" cy="163" r="10" fill="#0e0d12" />
      <circle cx="84" cy="163" r="4" fill={accent} />
    </svg>
  )
}

export function ArtifactAltar({
  chapters,
  locale,
  onSelectChapter,
}: ArtifactAltarProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const pointerXRef = useRef(0.5)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const lineCount = 150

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

      // Aged cream manga paper base
      ctx.fillStyle = '#f0e6d2'
      ctx.fillRect(0, 0, w, h)

      // Animated vertical engraving lines (signature visual from v2 00:00-00:02!)
      const colW = w / lineCount
      const focusX = pointerXRef.current * w
      const activeVisual = hoveredId ? ARTIFACT_VISUALS[hoveredId] : null

      for (let i = 0; i < lineCount; i++) {
        const x = i * colW
        const dist = Math.abs(x - focusX)
        const proximity = Math.max(0, 1 - dist / (w * 0.24))
        const wave = prefersReduced
          ? Math.sin(i * 0.45) * 14
          : Math.sin(i * 0.42 + time * 0.0018) * 16 + proximity * 24

        const topGap = Math.max(0, 26 + wave)
        const bottomEdge = h * 0.78
        const strokeW = Math.max(1.1, colW * (0.28 + proximity * 0.34))

        ctx.fillStyle =
          activeVisual && proximity > 0.55 && i % 4 === 0
            ? activeVisual.accent
            : '#0e0d12'
        ctx.fillRect(x, topGap, strokeW, Math.max(0, bottomEdge - topGap))
      }

      // Stark horizontal inked pedestal floor
      const ledgeY = Math.floor(h * 0.78)
      ctx.fillStyle = '#0e0d12'
      ctx.fillRect(0, ledgeY, w, 5)
      ctx.fillStyle = '#e3d4b8'
      ctx.fillRect(0, ledgeY + 5, w, h - ledgeY)

      // Horizontal perspective hatching lines on the tabletop
      ctx.fillStyle = '#0e0d12'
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
      aria-labelledby="altar-heading"
    >
      <canvas ref={canvasRef} className="altar-canvas" aria-hidden="true" />

      <div className="altar-overlay">
        <div className="altar-top">
          <div className="caption-strip caption-strip--paper">
            <span className="caption-strip__kicker">
              {locale === 'tr' ? 'PERDE III · SEÇİM MASASI' : 'ACT III · THE ALTAR'}
            </span>
            <h2 id="altar-heading" className="caption-strip__title">
              {locale === 'tr'
                ? 'Dört eser. Dört ayrı gece. Birini seç.'
                : 'Four artifacts. Four late nights. Choose one.'}
            </h2>
          </div>

          <div className="caption-strip caption-strip--ink">
            <span>
              {locale === 'tr'
                ? 'Her nesneye tıklayıp yakın çekim çizgi roman dosyasına gir.'
                : 'Click any artifact to open its close-up graphic-novel dossier.'}
            </span>
          </div>
        </div>

        <div className="altar-grid" role="list">
          {chapters.map((chapter) => {
            const visual = ARTIFACT_VISUALS[chapter.id] ?? ARTIFACT_VISUALS.minisoc
            const isHovered = hoveredId === chapter.id
            return (
              <button
                key={chapter.id}
                type="button"
                id={`altar-btn-${chapter.id}`}
                role="listitem"
                className={`artifact-card ${isHovered ? 'artifact-card--active' : ''}`}
                style={{ '--artifact-accent': visual.accent } as React.CSSProperties}
                onMouseEnter={() => setHoveredId(chapter.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(chapter.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => onSelectChapter(chapter)}
              >
                <span className="artifact-card__aura" aria-hidden="true" />
                <div className="artifact-card__figure">
                  <ArtifactIllustration id={chapter.id} accent={visual.accent} />
                  <span className="artifact-orb" aria-hidden="true">
                    {locale === 'tr' ? 'İNCELE' : 'OPEN'}
                  </span>
                </div>
                <div className="artifact-card__plate">
                  <span className="artifact-card__code">{visual.code}</span>
                  <strong className="artifact-card__name">{chapter.title}</strong>
                  <span className="artifact-card__role">{visual.role[locale]}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
