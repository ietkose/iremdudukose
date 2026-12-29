import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Disc3, Mail } from 'lucide-react'
import { SITE_LINKS } from '../data/storyContent'
import { USER_COPY } from '../data/userCopy'

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.95c.85 0 1.7.12 2.5.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

const CONTACT_REEL = [
  { href: '#cover', img: 'art/v3-reach.webp', num: '00' },
  { href: '#portal', img: 'art/v3-portal.webp', num: '01' },
  { href: '#eyes-cut', img: 'art/v3-eyes.webp', num: '05' },
  { href: '#semaphore', img: 'art/v4-atmosphere.webp', num: '06' },
]

const BARCODE_BARS = [
  3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 1, 4, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3,
]

export function BackCoverScene() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${SITE_LINKS.email}`
    }
  }

  return (
    <section id="epilogue" className="backcover-section" aria-label="Back Cover">
      {/* Decorative print crop marks */}
      <div className="backcover-sheet">
        <span className="crop-mark crop-mark--tl" aria-hidden="true" />
        <span className="crop-mark crop-mark--tr" aria-hidden="true" />
        <span className="crop-mark crop-mark--bl" aria-hidden="true" />
        <span className="crop-mark crop-mark--br" aria-hidden="true" />

        {/* Top print header strip */}
        <div className="backcover-topbar">
          <div className="backcover-topbar__left">
            <span className="signal-badge">
              <span className="signal-badge__dot" aria-hidden="true" />
              ISSUE #01 · BACK COVER
            </span>
            <span className="backcover-stamp">FIN.</span>
          </div>

          <a href="#cover" className="replay-btn" aria-label="Replay from cover">
            <ArrowUp size={15} aria-hidden="true" />
            <span>REPLAY</span>
          </a>
        </div>

        {/* Two-column graphic novel back-cover layout */}
        <div className="backcover-grid">
          {/* Left column: editable blank message slot + rich contact cards */}
          <div className="backcover-left">
            <div className="backcover-title-slot">
              {USER_COPY.epilogue.title && (
                <h2 className="backcover-title">{USER_COPY.epilogue.title}</h2>
              )}
            </div>

            <div className="contact-stack">
              <div className="contact-tile contact-tile--primary">
                <a href={`mailto:${SITE_LINKS.email}`} className="contact-tile__main">
                  <span className="contact-tile__icon">
                    <Mail size={19} aria-hidden="true" />
                  </span>
                  <span className="contact-tile__meta">
                    <span className="contact-tile__label">EMAIL</span>
                    <strong className="contact-tile__value">{SITE_LINKS.email}</strong>
                  </span>
                </a>
                <button
                  type="button"
                  id="copy-email-btn"
                  className="contact-tile__copy"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                </button>
              </div>

              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-tile"
              >
                <span className="contact-tile__icon">
                  <LinkedinIcon size={19} />
                </span>
                <span className="contact-tile__meta">
                  <span className="contact-tile__label">LINKEDIN</span>
                  <strong className="contact-tile__value">/in/irem-d-kose</strong>
                </span>
                <ArrowUpRight size={17} className="contact-tile__arrow" aria-hidden="true" />
              </a>

              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-tile"
              >
                <span className="contact-tile__icon">
                  <GithubIcon size={19} />
                </span>
                <span className="contact-tile__meta">
                  <span className="contact-tile__label">GITHUB</span>
                  <strong className="contact-tile__value">@ietkose</strong>
                </span>
                <ArrowUpRight size={17} className="contact-tile__arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: clickable comic filmstrip + vinyl mood badge + comic barcode */}
          <div className="backcover-right">
            <div className="reel-grid" aria-label="Scene shortcuts">
              {CONTACT_REEL.map((frame) => (
                <a key={frame.href} href={frame.href} className="reel-thumb">
                  <img
                    src={`${import.meta.env.BASE_URL}${frame.img}`}
                    alt=""
                    decoding="async"
                  />
                  <span className="reel-thumb__num">{frame.num}</span>
                </a>
              ))}
            </div>

            <div className="vinyl-ticket">
              <span className="vinyl-ticket__disc" aria-hidden="true">
                <Disc3 size={22} />
              </span>
              <div className="vinyl-ticket__text">
                <span className="vinyl-ticket__side">SIDE A · UNPLUGGED</span>
                <strong>THE MAN WHO SOLD THE WORLD (LIVE)</strong>
              </div>
            </div>

            <div className="comic-barcode" aria-hidden="true">
              <div className="comic-barcode__bars">
                {BARCODE_BARS.map((w, i) => (
                  <span
                    key={i}
                    style={{ width: `${w * 2}px` }}
                    className={i % 2 === 0 ? 'bar-dark' : 'bar-gap'}
                  />
                ))}
              </div>
              <div className="comic-barcode__meta">
                <span>01 · 2026</span>
                <span>İREM DUDU KÖSE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
