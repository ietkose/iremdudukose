import { useEffect, useRef } from 'react'
import { ArrowUpRight, Mail, X } from 'lucide-react'
import {
  type Locale,
  SITE_LINKS,
  type StoryPanelChapter,
} from '../data/storyContent'

interface IndexDrawerProps {
  open: boolean
  locale: Locale
  chapters: StoryPanelChapter[]
  onClose: () => void
  onSelectChapter: (chapter: StoryPanelChapter) => void
}

const SCENE_ANCHORS = [
  { id: 'cover', num: '00', label: { tr: 'Prolog · Kıvılcım', en: 'Prologue · The Spark' } },
  { id: 'portal', num: '01', label: { tr: 'Eşik · Kimlik', en: 'Threshold · Identity' } },
  { id: 'siberay', num: '02', label: { tr: 'SİBERAY · 6 → 81 İl', en: 'SİBERAY · 6 → 81 Provinces' } },
  { id: 'altar', num: '03', label: { tr: 'Seçim Masası (4 Eser)', en: 'The Altar (4 Artifacts)' } },
  { id: 'security-beat', num: '04', label: { tr: 'Savunma · Redact & Verify', en: 'Defense · Redact & Verify' } },
  { id: 'semaphore', num: '05', label: { tr: 'Drunken Semaphore (Web + MV3)', en: 'Drunken Semaphore (Web + MV3)' } },
  { id: 'epilogue', num: '06', label: { tr: 'Epilog & İletişim', en: 'Epilogue & Contact' } },
]

export function IndexDrawer({
  open,
  locale,
  chapters,
  onClose,
  onSelectChapter,
}: IndexDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClick = (e: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return
      if (e.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      if (!inside) dialog.close()
    }
    const onCloseEvent = () => onClose()
    dialog.addEventListener('click', onClick)
    dialog.addEventListener('close', onCloseEvent)
    return () => {
      dialog.removeEventListener('click', onClick)
      dialog.removeEventListener('close', onCloseEvent)
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      className="index-dialog"
      aria-labelledby="index-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="index-dialog__head">
        <div>
          <span className="index-dialog__kicker">ISSUE #01 · TABLE OF CONTENTS</span>
          <h2 id="index-dialog-title" className="index-dialog__title">
            {locale === 'tr' ? 'Hızlı Dizin' : 'Quick Index'}
          </h2>
        </div>
        <button
          type="button"
          className="dialog-close dialog-close--static"
          onClick={() => dialogRef.current?.close()}
          aria-label={locale === 'tr' ? 'Kapat' : 'Close'}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="index-dialog__body">
        <div className="index-col">
          <h3>{locale === 'tr' ? 'Kısa Film Sahneleri' : 'Film Scenes'}</h3>
          <nav className="index-list">
            {SCENE_ANCHORS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="index-row"
                onClick={() => dialogRef.current?.close()}
              >
                <span className="index-row__num">{item.num}</span>
                <span>{item.label[locale]}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="index-col">
          <h3>{locale === 'tr' ? 'Doğrudan Dosya Aç' : 'Open Dossiers'}</h3>
          <div className="index-list">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className="index-row index-row--btn"
                onClick={() => {
                  dialogRef.current?.close()
                  onSelectChapter(ch)
                }}
              >
                <span className="index-row__num">{ch.pageNumber.slice(0, 2)}</span>
                <span>{ch.title}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="index-direct">
            <a href={`mailto:${SITE_LINKS.email}`} className="btn-comic btn-comic--primary">
              <Mail size={14} aria-hidden="true" />
              <span>{SITE_LINKS.email}</span>
            </a>
            <div className="index-direct__row">
              <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-comic btn-comic--secondary">
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-comic btn-comic--secondary">
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
