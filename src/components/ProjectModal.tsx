import { useEffect, useRef, type CSSProperties } from "react"
import type { Project } from "../data/portfolio"
import { ArrowUpRight, Close } from "./Icons"

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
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
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="project-modal"
        style={{ "--accent": project.color } as CSSProperties}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal-head">
          <span>
            {project.id} / {project.type}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project walkthrough"
          >
            <Close />
          </button>
        </div>
        <div className="project-modal-shot">
          <img src={project.image} alt={project.imageAlt} />
          {project.imageNote && (
            <p className="project-modal-image-note">{project.imageNote}</p>
          )}
        </div>
        <div className="project-modal-body">
          <h3 id="project-modal-title">{project.title}</h3>
          <p className="project-modal-desc">{project.description}</p>
          <div className="project-modal-outcome">
            <small>WHAT IT DELIVERS</small>
            <p>{project.outcome}</p>
          </div>
          <div className="project-modal-meta">
            <div>
              <small>GOAL</small>
              <p>{project.goal}</p>
            </div>
            <div>
              <small>HOW TO EXPLORE</small>
              <ol>
                {project.highlights.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
          {project.caseStudy && (
            <div className="project-case-study">
              <div>
                <small>CHALLENGE</small>
                <p>{project.caseStudy.challenge}</p>
              </div>
              <div>
                <small>APPROACH</small>
                <p>{project.caseStudy.approach}</p>
              </div>
              <div className="project-case-study-note">
                <small>RESPONSIBLE USE</small>
                <p>{project.caseStudy.responsibleUse}</p>
              </div>
            </div>
          )}
          <div className="project-modal-footer">
            <div className="project-modal-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {project.url ? (
              <a
                className="button button-lime"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkLabel ?? "Open live project"} <ArrowUpRight />
              </a>
            ) : (
              <span className="project-modal-unavailable">
                Source code is not published online.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
