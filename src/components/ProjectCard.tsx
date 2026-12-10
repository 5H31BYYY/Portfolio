import type { CSSProperties } from "react"
import type { Project } from "../data/portfolio"
import { ArrowUpRight, Expand } from "./Icons"

type ProjectCardProps = {
  project: Project
  variant?: "personal" | "collaboration"
  onSelect: (project: Project) => void
}

export function ProjectCard({
  project,
  variant = "personal",
  onSelect,
}: ProjectCardProps) {
  const isCollaboration = variant === "collaboration"
  const tags = project.cardTags ?? project.tags
  const metric = project.cardMetric ?? project.metric
  const metricLabel = project.cardMetricLabel ?? project.metricLabel
  const detailLabel = project.caseStudy ? "Case study" : "Walkthrough"

  return (
    <article
      className={
        isCollaboration
          ? "project-card collaboration-project-card"
          : "project-card"
      }
      style={{ "--accent": project.color } as CSSProperties}
    >
      <div className="project-top">
        <span>{project.cardNumber ?? project.id}</span>
        <span>{project.eyebrow ?? project.type}</span>
      </div>
      <div className="project-visual">
        <button
          type="button"
          className="shot-button"
          onClick={() => onSelect(project)}
          aria-label={`Preview ${project.title} image and ${detailLabel.toLowerCase()}`}
        >
          <div className="shot-chrome" aria-hidden="true">
            <div className="shot-dots">
              <i />
              <i />
              <i />
            </div>
            <span className="shot-badge">
              <Expand /> Preview
            </span>
          </div>
          <div className="shot-media">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </button>
        {project.cardImageNote && (
          <span className="project-visual-note">{project.cardImageNote}</span>
        )}
      </div>
      <div className="project-content">
        <div>
          <h3>{project.title}</h3>
          <p>{project.cardDescription ?? project.description}</p>
          {project.roleSection && (
            <p className="collaboration-my-role">
              <span>{project.roleSection.label}</span>
              {project.roleSection.text}
            </p>
          )}
          {project.contributors && (
            <ul
              className="collaboration-contributors"
              aria-label="Team contributions"
            >
              {project.contributors.map((member) => (
                <li key={member.name}>
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="project-actions">
          <button
            type="button"
            className="project-details-btn"
            onClick={() => onSelect(project)}
          >
            {detailLabel}
          </button>
          {project.url ? (
            <a
              className="project-ext-link"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                project.linkLabel
                  ? `${project.linkLabel} for ${project.title}`
                  : `Open ${project.title}`
              }
            >
              <ArrowUpRight />
            </a>
          ) : project.askHref ? (
            <a className="project-ask-link" href={project.askHref}>
              Ask about it
            </a>
          ) : null}
        </div>
      </div>
      <div className="project-bottom">
        <div>
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p>
          <strong>{metric}</strong>
          {metricLabel}
        </p>
      </div>
    </article>
  )
}
