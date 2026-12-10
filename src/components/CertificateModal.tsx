import { useEffect, useRef } from "react"
import type { Certification } from "../data/portfolio"
import { ArrowUpRight, Close } from "./Icons"

type CertificateModalProps = {
  certificate: Certification
  onClose: () => void
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="project-modal cert-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal-head">
          <span>
            {certificate.issuer} · {certificate.date}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <Close />
          </button>
        </div>
        <div className="project-modal-shot cert-modal-shot">
          <img src={certificate.image} alt={certificate.imageAlt} />
        </div>
        <div className="project-modal-body">
          <h3 id="certificate-modal-title">{certificate.title}</h3>
          <p className="project-modal-desc">{certificate.summary}</p>
          <div className="project-modal-footer">
            <div className="project-modal-tags">
              {certificate.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a
              className="button button-lime"
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify on Coursera <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
