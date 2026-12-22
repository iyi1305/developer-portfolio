import { useEffect, useRef, useState } from 'react'
import {
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react'

import './ResumeModal.css'

interface ResumeModalProps {
  onClose: () => void
}

const resumeUrl = `${import.meta.env.BASE_URL}documents/resume.pdf?v=3`

function ResumeModal({ onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      previouslyFocusedElement?.focus()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`resume-modal ${
        isExpanded ? 'resume-modal-expanded' : ''
      }`}
      aria-labelledby="resume-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="resume-modal-content">
        <header className="resume-modal-header">
          <div className="resume-modal-identity">
            <div className="resume-modal-icon">
              <FileText size={25} aria-hidden="true" />
            </div>

            <div>
              <span className="resume-modal-eyebrow">
                Professional résumé
              </span>

              <h2
                id="resume-modal-title"
                className="resume-modal-title"
              >
                Iyioluwa Shofowora
              </h2>
            </div>
          </div>

          <div className="resume-modal-controls">
            <button
              type="button"
              className="resume-modal-control resume-expand-button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={
                isExpanded
                  ? 'Restore résumé viewer'
                  : 'Expand résumé viewer'
              }
              aria-pressed={isExpanded}
              title={isExpanded ? 'Restore' : 'Expand'}
            >
              {isExpanded ? (
                <Minimize2 size={20} aria-hidden="true" />
              ) : (
                <Maximize2 size={20} aria-hidden="true" />
              )}
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              className="resume-modal-control resume-close-button"
              onClick={onClose}
              aria-label="Close résumé viewer"
              title="Close"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="resume-modal-toolbar">
          <div className="resume-modal-file">
            <FileText size={18} aria-hidden="true" />

            <span>Resume.pdf</span>

            <span className="resume-modal-file-type">
              PDF
            </span>
          </div>

          <div className="resume-modal-actions">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-modal-action resume-open-action"
            >
              <ExternalLink size={17} aria-hidden="true" />
              Open in new tab
            </a>

            <a
              href={resumeUrl}
              download="Iyioluwa_Shofowora_Resume.pdf"
              className="resume-modal-action resume-download-action"
            >
              <Download size={17} aria-hidden="true" />
              Download
            </a>
          </div>
        </div>

        <div className="resume-modal-preview">
          <iframe
            src={`${resumeUrl}#view=FitH`}
            title="Iyioluwa Shofowora's professional résumé"
            className="resume-modal-iframe"
          />
        </div>

        <footer className="resume-modal-footer">
          <p>
            Having trouble viewing the document?{' '}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the PDF directly.
            </a>
          </p>

          <span className="resume-modal-shortcut">
            Press <kbd>Esc</kbd> to close
          </span>
        </footer>
      </div>
    </dialog>
  )
}

export default ResumeModal
