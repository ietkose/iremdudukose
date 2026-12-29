import { type RefObject } from 'react'
import { Layers, Pause, Play } from 'lucide-react'

interface MinimalChromeProps {
  motionPaused: boolean
  onToggleMotion: () => void
  onOpenIndex: () => void
  activeSceneIndex: number
  totalScenes: number
  progressFillRef: RefObject<HTMLDivElement | null>
}

export function MinimalChrome({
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
        <a href="#cover" className="chrome-mark" aria-label="İrem Dudu Köse">
          <span className="chrome-mark__box" aria-hidden="true">
            İK
          </span>
          <span className="chrome-mark__page">{pageText}</span>
        </a>

        <div className="chrome-pill" role="toolbar" aria-label="Controls">
          <button
            type="button"
            id="open-index-btn"
            className="chrome-btn chrome-btn--primary"
            onClick={onOpenIndex}
            aria-label="Open scene index"
          >
            <Layers size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="chrome-btn"
            onClick={onToggleMotion}
            aria-label={motionPaused ? 'Resume motion' : 'Pause motion'}
          >
            {motionPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <div className="film-rail" aria-hidden="true">
        <div ref={progressFillRef} className="film-rail__fill" />
      </div>
    </>
  )
}
