import { type RefObject } from 'react'
import { Box, Layers, Pause, Play } from 'lucide-react'
import { type Locale } from '../data/storyContent'

interface MinimalChromeProps {
  locale: Locale
  onToggleLocale: () => void
  isStatic: boolean
  onToggleTier: () => void
  motionPaused: boolean
  onToggleMotion: () => void
  onOpenIndex: () => void
  activeSceneIndex: number
  totalScenes: number
  progressFillRef: RefObject<HTMLDivElement | null>
}

export function MinimalChrome({
  locale,
  onToggleLocale,
  isStatic,
  onToggleTier,
  motionPaused,
  onToggleMotion,
  onOpenIndex,
  activeSceneIndex,
  totalScenes,
  progressFillRef,
}: MinimalChromeProps) {
  const pageText = `${String(activeSceneIndex).padStart(2, '0')} / ${String(
    totalScenes - 1
  ).padStart(2, '0')}`

  return (
    <>
      <header className="comic-chrome">
        <a href="#cover" className="chrome-mark" aria-label="İrem Dudu Köse — Home">
          <span className="chrome-mark__box" aria-hidden="true">
            İK
          </span>
          <span className="chrome-mark__page">{pageText}</span>
        </a>

        <div className="chrome-pill" role="toolbar" aria-label={locale === 'tr' ? 'Deneyim kontrolleri' : 'Experience controls'}>
          <button
            type="button"
            id="open-index-btn"
            className="chrome-btn chrome-btn--primary"
            onClick={onOpenIndex}
          >
            <Layers size={13} aria-hidden="true" />
            <span>{locale === 'tr' ? 'DİZİN' : 'INDEX'}</span>
          </button>

          <button
            type="button"
            className="chrome-btn"
            onClick={onToggleLocale}
            aria-label={locale === 'tr' ? 'Switch to English' : 'Türkçeye geç'}
          >
            {locale === 'tr' ? 'TR/EN' : 'EN/TR'}
          </button>

          <button
            type="button"
            className={`chrome-btn ${!isStatic ? 'chrome-btn--signal' : ''}`}
            onClick={onToggleTier}
            aria-pressed={!isStatic}
            title={isStatic ? 'Enable 3D Depth Layer' : 'Switch to Pure 2D Manga Mode'}
          >
            <Box size={13} aria-hidden="true" />
            <span>{isStatic ? '2D' : '3D'}</span>
          </button>

          <button
            type="button"
            className="chrome-btn"
            onClick={onToggleMotion}
            aria-label={
              motionPaused
                ? locale === 'tr'
                  ? 'Hareketi başlat'
                  : 'Resume motion'
                : locale === 'tr'
                  ? 'Hareketi duraklat'
                  : 'Pause motion'
            }
          >
            {motionPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div className="film-rail" aria-hidden="true">
        <div ref={progressFillRef} className="film-rail__fill" />
      </div>
    </>
  )
}
