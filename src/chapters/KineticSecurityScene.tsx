import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { type StoryPanelChapter } from '../data/storyContent'
import { USER_COPY } from '../data/userCopy'

interface KineticSecuritySceneProps {
  chapters: StoryPanelChapter[]
  onOpenDetail: (chapter: StoryPanelChapter) => void
}

export function KineticSecurityScene({
  chapters,
  onOpenDetail,
}: KineticSecuritySceneProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [scanProgress, setScanProgress] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 1
      : 0
  )

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId = 0
    const update = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const total = Math.max(1, rect.height - vh)
      const scrolled = Math.max(0, Math.min(total, -rect.top))
      setScanProgress(scrolled / total)
    }

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      window.removeEventListener('scroll', schedule)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const scanPct = Math.round(scanProgress * 100)

  return (
    <section
      id="security-beat"
      ref={sectionRef}
      className="kinetic-stage"
      aria-label="Scanner Scene"
    >
      <div className="kinetic-sticky">
        <div className="kinetic-backdrop" aria-hidden="true">
          <img
            src={`${import.meta.env.BASE_URL}art/kvkk-noir.webp`}
            alt=""
            className="kinetic-bg-img"
            style={{
              transform: `scale(${(1.04 + scanProgress * 0.16).toFixed(3)}) translate3d(${(
                (scanProgress - 0.5) *
                -4
              ).toFixed(2)}%, 0, 0)`,
            }}
          />
          <div className="kinetic-scrim" />
        </div>

        <div className="kinetic-inner">
          <div className="kinetic-header">
            {/* Blank comic title box ready for user text */}
            <div className="caption-strip caption-strip--paper caption-strip--slot">
              {USER_COPY.scanner.kicker && (
                <span className="caption-strip__kicker">{USER_COPY.scanner.kicker}</span>
              )}
              {USER_COPY.scanner.title && (
                <h2 className="caption-strip__title">{USER_COPY.scanner.title}</h2>
              )}
            </div>

            <div className="scan-readout" aria-live="off">
              <span className="scan-dot" aria-hidden="true" />
              <span>{scanPct}%</span>
            </div>
          </div>

          {/* Extended scroll-driven left-to-right neon scanner plate */}
          <div className="redaction-plate">
            <div
              className="redaction-beam"
              style={{ left: `${scanPct}%` }}
              aria-hidden="true"
            />
            {USER_COPY.scanner.rows.map((row, idx) => {
              const threshold = (idx + 1) * 0.28
              const isSealed = scanProgress >= threshold
              return (
                <div
                  key={idx}
                  className={`redaction-row redaction-row--slot ${
                    isSealed ? 'redaction-row--sealed' : ''
                  }`}
                >
                  {row.tag && <span className="redaction-row__tag">{row.tag}</span>}
                  {(row.before || row.after) && (
                    <code className="redaction-row__code">
                      {isSealed ? row.after : row.before}
                    </code>
                  )}
                </div>
              )
            })}
          </div>

          {/* 3 Blank clickable comic card slots */}
          <div className="kinetic-pills">
            {chapters.map((ch, idx) => {
              const slot = USER_COPY.scanner.cards[idx]
              return (
                <button
                  key={ch.id}
                  type="button"
                  id={`kinetic-btn-${ch.id}`}
                  aria-label={ch.title}
                  className="kinetic-pill"
                  onClick={() => onOpenDetail(ch)}
                >
                  <span className="kinetic-pill__thumb">
                    <img
                      src={`${import.meta.env.BASE_URL}${ch.image}`}
                      alt=""
                      decoding="async"
                    />
                  </span>
                  <span className="kinetic-pill__body kinetic-pill__body--slot">
                    {slot?.title && <span className="kinetic-pill__name">{slot.title}</span>}
                    {slot?.sub && <span className="kinetic-pill__sub">{slot.sub}</span>}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" className="kinetic-pill__arrow" />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
