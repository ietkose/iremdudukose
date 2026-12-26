import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { type Locale, type StoryPanelChapter } from '../data/storyContent'

interface KineticSecuritySceneProps {
  chapters: StoryPanelChapter[] // minisoc, kvkk, cnc
  locale: Locale
  onOpenDetail: (chapter: StoryPanelChapter) => void
}

const TELEMETRY_ROWS = [
  {
    source: 'KVKK · MOD-97',
    raw: 'TR33 0006 1005 1978 6457 8413 26',
    masked: '[IBAN_HMAC::7f9a…e21c] · ZERO_PII',
  },
  {
    source: 'CNC · QR-LOCK',
    raw: 'TOOL-8841.sig=bad_clone_attempt',
    masked: '[BREACH_BLOCKED · CUSTODY_LOCKED]',
  },
  {
    source: 'MINI-SOC · WAF',
    raw: '192.168.14.9 → 401 × 27 / 30s',
    masked: '[CORRELATED · ENTITY_RISK: 94/100]',
  },
]

export function KineticSecurityScene({
  chapters,
  locale,
  onOpenDetail,
}: KineticSecuritySceneProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [scanProgress, setScanProgress] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 1
      : 0.55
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
      aria-labelledby="security-beat-heading"
    >
      <div className="kinetic-sticky">
        {/* Bold flat crimson & midnight blue split graphic novel backdrop */}
        <div className="kinetic-backdrop" aria-hidden="true">
          <img
            src={`${import.meta.env.BASE_URL}art/kvkk-noir.webp`}
            alt=""
            className="kinetic-bg-img"
            style={{
              transform: `scale(${(1.04 + scanProgress * 0.1).toFixed(3)})`,
            }}
          />
          <div className="kinetic-scrim" />
        </div>

        <div className="kinetic-inner">
          <div className="kinetic-header">
            <div className="caption-strip caption-strip--paper">
              <span className="caption-strip__kicker">
                {locale === 'tr'
                  ? 'PERDE IV · SAVUNMA KAREKODU'
                  : 'ACT IV · REDACT & VERIFY'}
              </span>
              <h2 id="security-beat-heading" className="caption-strip__title">
                {locale === 'tr'
                  ? 'Veriyi sakla. İmzayı doğrula. Sinyali yakala.'
                  : 'Mask the payload. Verify the stamp. Catch the signal.'}
              </h2>
            </div>

            <div className="scan-readout" aria-live="off">
              <span className="scan-dot" aria-hidden="true" />
              <span>SCANNER · {scanPct}%</span>
            </div>
          </div>

          {/* Scroll-driven live redaction comic plate */}
          <div className="redaction-plate">
            <div
              className="redaction-beam"
              style={{ left: `${scanPct}%` }}
              aria-hidden="true"
            />
            {TELEMETRY_ROWS.map((row, idx) => {
              const threshold = (idx + 1) * 0.27
              const isMasked = scanProgress >= threshold
              return (
                <div
                  key={row.source}
                  className={`redaction-row ${isMasked ? 'redaction-row--sealed' : ''}`}
                >
                  <span className="redaction-row__tag">{row.source}</span>
                  <code className="redaction-row__code">
                    {isMasked ? row.masked : row.raw}
                  </code>
                </div>
              )
            })}
          </div>

          {/* Direct comic hotspot pills for the 3 security works */}
          <div className="kinetic-pills">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                id={`kinetic-btn-${ch.id}`}
                className="kinetic-pill"
                onClick={() => onOpenDetail(ch)}
              >
                <span className="kinetic-pill__thumb">
                  <img
                    src={`${import.meta.env.BASE_URL}${ch.image}`}
                    alt={ch.imageAlt[locale]}
                    decoding="async"
                  />
                </span>
                <span className="kinetic-pill__body">
                  <span className="kinetic-pill__name">{ch.title}</span>
                  <span className="kinetic-pill__sub">{ch.subtitle[locale]}</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="kinetic-pill__arrow" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
