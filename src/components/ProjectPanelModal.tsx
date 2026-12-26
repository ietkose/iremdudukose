import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { type Locale, type StoryPanelChapter, UI_COPY } from '../data/storyContent'

interface ProjectPanelModalProps {
  chapter: StoryPanelChapter | null
  locale: Locale
  onClose: () => void
}

export function ProjectPanelModal({
  chapter,
  locale,
  onClose,
}: ProjectPanelModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (chapter) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [chapter])

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!isInside) {
        dialog.close()
      }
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
      className="comic-dialog"
      aria-labelledby="comic-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {chapter && (
        <>
          <div className="dialog-hero">
            <img
              src={`${import.meta.env.BASE_URL}${chapter.image}`}
              alt={chapter.imageAlt[locale]}
            />
            <button
              type="button"
              className="dialog-close"
              onClick={() => dialogRef.current?.close()}
              aria-label={UI_COPY.closeModal[locale]}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="dialog-body">
            <div className="dialog-kicker">
              {chapter.actTag[locale]} · PAGE {chapter.pageNumber}
            </div>
            <h3 id="comic-dialog-title" className="dialog-title">
              {chapter.title}
            </h3>

            <div className="dialog-block">
              <h4>{UI_COPY.modalLabels.premise[locale]}</h4>
              <p>{chapter.deepDive.premise[locale]}</p>
            </div>

            <div className="dialog-block">
              <h4>{UI_COPY.modalLabels.architecture[locale]}</h4>
              <ul>
                {chapter.deepDive.architecture[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="dialog-block">
              <h4>{UI_COPY.modalLabels.outcome[locale]}</h4>
              <p>{chapter.deepDive.outcome[locale]}</p>
            </div>

            <div className="stack-row">
              {chapter.stack.map((tech) => (
                <span key={tech} className="stack-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="dialog-links">
              {chapter.links.map((link) => (
                <a
                  key={link.url + link.label[locale]}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-comic ${
                    link.variant === 'primary'
                      ? 'btn-comic--primary'
                      : 'btn-comic--secondary'
                  }`}
                >
                  <span>{link.label[locale]}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
