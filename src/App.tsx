import { useCallback, useEffect, useRef, useState } from "react"
import {
  ArrowUpRight,
  Close,
  Document,
  Expand,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Telegram,
  WhatsApp,
} from "./components/Icons"
import { CertificateModal } from "./components/CertificateModal"
import { ProjectCard } from "./components/ProjectCard"
import { ProjectModal } from "./components/ProjectModal"
import {
  COLLABORATION_FILTERS,
  CONTACT_EMAIL,
  CV_URL,
  MARQUEE_SKILLS,
  NAV_ITEMS,
  PROJECT_FILTERS,
  WHATSAPP_NUMBER,
  certifications,
  collaborations,
  experience,
  projects,
  techGroups,
  type Certification,
  type CollaborationFilter,
  type Project,
  type ProjectFilter,
  type Theme,
} from "./data/portfolio"

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<ProjectFilter>("All")
  const [collaborationFilter, setCollaborationFilter] =
    useState<CollaborationFilter>("All")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certification | null>(null)
  const [activeSection, setActiveSection] = useState<string>("")
  const [copied, setCopied] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("theme")
      if (saved === "light" || saved === "dark") return saved
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
    return "dark"
  })

  const portraitRef = useRef<HTMLImageElement | null>(null)
  const copyTimeoutRef = useRef<number | null>(null)

  const closeModal = useCallback(() => setSelectedProject(null), [])
  const closeCertModal = useCallback(() => setSelectedCertificate(null), [])

  useEffect(() => {
    const updateHeaderState = () => {
      setScrolled(window.scrollY > 24)

      const sectionIds = [...NAV_ITEMS.map((item) => item.id), "contact"]
      const active = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null)
        .filter((section) => section.getBoundingClientRect().top <= 150)
        .at(-1)

      setActiveSection(active?.id ?? "")
    }

    updateHeaderState()
    window.addEventListener("scroll", updateHeaderState, { passive: true })
    window.addEventListener("resize", updateHeaderState)
    return () => {
      window.removeEventListener("scroll", updateHeaderState)
      window.removeEventListener("resize", updateHeaderState)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem("theme", theme)
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, [theme])

  useEffect(() => {
    const img = portraitRef.current
    if (img?.complete && img.naturalWidth > 0) {
      setPhotoLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const revealNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    )
    if (!("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-visible"))
      return
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    )

    revealNodes.forEach((node) => revealObserver.observe(node))

    return () => {
      revealObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  const copyEmail = async () => {
    let success = false
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      success = true
    } catch {
      try {
        const textarea = document.createElement("textarea")
        textarea.value = CONTACT_EMAIL
        textarea.style.position = "fixed"
        textarea.style.opacity = "0"
        document.body.appendChild(textarea)
        textarea.select()
        success = document.execCommand("copy")
        document.body.removeChild(textarea)
      } catch {
        success = false
      }
    }

    if (success) {
      setCopied(true)
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current)
      }
      copyTimeoutRef.current = window.setTimeout(() => setCopied(false), 1800)
    }
  }

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.type === filter)

  const visibleCollaborations =
    collaborationFilter === "All"
      ? collaborations
      : collaborations.filter((project) => project.type === collaborationFilter)

  const currentYear = new Date().getFullYear()

  return (
    <div className="site-shell">
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <a className="logo" href="#top" aria-label="PHAUT Sovannvatanak home">
          PSV<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.id ? "is-active" : undefined}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme((current) => (current === "light" ? "dark" : "light"))
            }
            aria-label={`Switch to ${
              theme === "light" ? "dark" : "light"
            } theme`}
          >
            {theme === "light" ? <Moon /> : <Sun />}
          </button>
          <a
            className={`nav-cta${activeSection === "contact" ? " is-active" : ""}`}
            href="#contact"
            onClick={() => setActiveSection("contact")}
          >
            Let’s talk <ArrowUpRight />
          </a>
        </div>
        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <Close /> : <Menu />}
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {[
              ...NAV_ITEMS,
              { id: "contact", href: "#contact", label: "Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.id ? "is-active" : undefined}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                onClick={() => {
                  setActiveSection(item.id)
                  setMenuOpen(false)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow">
                <span className="status-dot" aria-hidden="true" /> AI student ·
                Data explorer · Builder
              </div>
              <h1>
                I turn data into
                <br />
                <em>clear stories.</em>
              </h1>
              <p className="hero-intro">
                I’m Sovannvatanak, an AI and English Literature student in Phnom
                Penh. I build practical data analysis and machine-learning
                projects with clarity at their core.
              </p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">
                  Explore my work <ArrowUpRight />
                </a>
                <a
                  className="text-link"
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link" href="#about">
                  More about me <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="hero-art reveal-delay" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="code-card">
                <div className="code-head">
                  <div>
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>craft.tsx</span>
                </div>
                <div className="code-body">
                  <p>
                    <b>01</b>
                    <span className="pink">const</span>{" "}
                    <span className="blue">developer</span> = {"{"}
                  </p>
                  <p>
                    <b>02</b>&nbsp;&nbsp;name:{" "}
                    <span className="green">&apos;Sovannvatanak&apos;</span>,
                  </p>
                  <p>
                    <b>03</b>&nbsp;&nbsp;focus:{" "}
                    <span className="green">&apos;AI + analytics&apos;</span>,
                  </p>
                  <p>
                    <b>04</b>&nbsp;&nbsp;tools: [
                    <span className="green">&apos;Python&apos;</span>,{" "}
                    <span className="green">&apos;R&apos;</span>,{" "}
                    <span className="green">&apos;SQL&apos;</span>],
                  </p>
                  <p>
                    <b>05</b>&nbsp;&nbsp;curiosity:{" "}
                    <span className="pink">Infinity</span>,
                  </p>
                  <p>
                    <b>06</b>
                    {"}"}
                  </p>
                </div>
                <div className="code-foot">
                  <span>● main*</span>
                  <span>Ln 6, Col 2</span>
                </div>
              </div>
              <div className="floating-pill pill-one">AI EXPLORER</div>
              <div className="floating-pill pill-two">DATA STORYTELLER</div>
              <div className="spark spark-one">✦</div>
              <div className="spark spark-two">✦</div>
            </div>
          </div>

          <div className="hero-meta">
            <span>PHNOM PENH, CAMBODIA</span>
            <span>
              SCROLL TO EXPLORE <i aria-hidden="true">↓</i>
            </span>
          </div>
        </section>

        <section className="marquee" aria-label="Skills">
          <div className="marquee-track">
            {Array.from({ length: 4 }, (_, repeat) =>
              MARQUEE_SKILLS.map((skill) => (
                <span
                  key={`${repeat}-${skill}`}
                  aria-hidden={repeat > 0 || undefined}
                >
                  {skill}
                  <i aria-hidden="true">✦</i>
                </span>
              )),
            )}
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-number light">01 / ABOUT ME</div>
          <div className="about-grid" data-reveal>
            <div className="about-lead">
              <h2>
                Curious by default.
                <br />
                <em>Deliberate by habit.</em>
              </h2>
              <div className="portrait-frame">
                {!photoLoaded && (
                  <div className="portrait-fallback" aria-hidden="true">
                    <span>PSV</span>
                    <small>PHNOM PENH</small>
                  </div>
                )}
                <img
                  ref={portraitRef}
                  className={photoLoaded ? "is-loaded" : undefined}
                  src="/hero-photo.webp"
                  alt="PHAUT Sovannvatanak"
                  decoding="async"
                  onLoad={() => setPhotoLoaded(true)}
                  onError={() => setPhotoLoaded(false)}
                />
                <div className="portrait-caption">
                  <span>PHAUT SOVANNVATANAK</span>
                  <i aria-hidden="true">✦</i>
                </div>
              </div>
            </div>
            <div className="about-copy">
              <p className="large-copy">
                I’m learning across disciplines—technology, language, and
                everything between.
              </p>
              <p>
                I’m working toward a B.S. in Artificial Intelligence at AUPP and
                a B.A. in English Literature at IFL, RUPP, splitting my time
                between coursework, side projects, and figuring out how the
                systems I use every day work under the hood.
              </p>
              <p>
                I’m Cambodian, Khmer-English bilingual, and a French beginner.
                Outside of code, you’ll usually find me around football, music,
                or travel—and most things I build become an excuse to combine
                those interests with technology.
              </p>
              <a className="text-link light-link" href="#experience">
                See my journey <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="skill-list">
            {techGroups.map((group) => (
              <article className="skill-group" key={group.number} data-reveal>
                <header className="skill-group-head">
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                  <i aria-hidden="true">✦</i>
                </header>
                <div className="tech-grid">
                  {group.items.map(([name, icon]) => (
                    <div className="tech-item" key={name}>
                      <span className="tech-icon">
                        <img
                          src={`/tech-icons/${icon}`}
                          alt=""
                          loading="lazy"
                        />
                      </span>
                      <strong>{name}</strong>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-heading" data-reveal>
            <div>
              <span className="section-number">02 / SELECTED WORK</span>
              <h2>
                Data explored.
                <br />
                <em>Insights made clear.</em>
              </h2>
            </div>
            <p>
              Explore independent projects in analytics and AI, with a separate
              space for collaborative course work. Click a preview to explore a
              project walkthrough.
            </p>
          </div>

          <div className="project-subsection-heading" data-reveal>
            <div>
              <span className="section-number">02A / PERSONAL PROJECTS</span>
              <h3>Built independently.</h3>
            </div>
            <p>
              Personal experiments and projects across data, analytics, and AI.
            </p>
          </div>
          <div
            className="filters"
            role="group"
            aria-label="Filter personal projects"
          >
            {PROJECT_FILTERS.map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "active" : undefined}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="project-grid" data-reveal>
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          <div
            className="project-subsection-heading collaboration-heading"
            data-reveal
          >
            <div>
              <span className="section-number">
                02B / COLLABORATION PROJECTS
              </span>
              <h3>Built together.</h3>
            </div>
            <p>
              University course projects and teamwork, with each contributor’s
              role credited.
            </p>
          </div>
          <div
            className="filters collaboration-filters"
            role="group"
            aria-label="Filter collaboration projects"
          >
            {COLLABORATION_FILTERS.map((item) => (
              <button
                type="button"
                key={item}
                className={collaborationFilter === item ? "active" : undefined}
                aria-pressed={collaborationFilter === item}
                onClick={() => setCollaborationFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div
            className="project-grid collaboration-project-grid"
            data-reveal
          >
            {visibleCollaborations.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="collaboration"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="experience-top">
            <div className="experience-intro" data-reveal>
              <span className="section-number">03 / LEARNING JOURNEY</span>
              <h2>
                Learning across
                <br />
                disciplines.
              </h2>
            </div>
            <div className="timeline">
              {experience.map((job, index) => (
                <article
                  className="timeline-row"
                  key={`${job.company}-${job.role}`}
                  data-reveal
                >
                  <span className="timeline-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <small>{job.period}</small>
                    <h3>{job.role}</h3>
                    <div className="timeline-institution">
                      {job.logo && <img src={job.logo} alt="" loading="lazy" />}
                      <strong>{job.company}</strong>
                    </div>
                  </div>
                  <p>{job.note}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="certifications">
            <div
              className="project-subsection-heading certifications-heading"
              data-reveal
            >
              <div>
                <span className="section-number">03B / CERTIFICATIONS</span>
                <h3>Verified credentials.</h3>
              </div>
              <p>
                Selected Coursera specializations and technical courses backing
                up my work in AI, SQL, and Python.
              </p>
            </div>
            <div className="cert-grid" data-reveal>
              {certifications.map((cert) => (
                <article className="cert-card" key={cert.id}>
                  <div className="cert-top">
                    <span>{cert.id}</span>
                    <span>{cert.date}</span>
                  </div>
                  <button
                    type="button"
                    className="cert-thumb-button"
                    onClick={() => setSelectedCertificate(cert)}
                    aria-label={`Preview ${cert.title} certificate`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="cert-thumb-badge" aria-hidden="true">
                      <Expand /> Preview
                    </span>
                  </button>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <h4>{cert.title}</h4>
                  <p className="cert-summary">{cert.summary}</p>
                  <div className="cert-footer">
                    <div className="cert-tags">
                      {cert.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      className="cert-verify"
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} certificate`}
                    >
                      Verify <ArrowUpRight />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="orbit contact-orbit orbit-a" aria-hidden="true" />
          <div className="orbit contact-orbit orbit-b" aria-hidden="true" />
          <div className="contact-copy" data-reveal>
            <span className="section-number light">04 / GET IN TOUCH</span>
            <h2>
              Have a project
              <br />
              in mind? <em>Say hello.</em>
            </h2>
            <p>
              <span className="contact-availability">
                Seeking internships in AI, data analytics, or machine learning
                in Phnom Penh, Cambodia, or remotely.
              </span>
              Open to collaborations too. Reach out—I reply fast.
            </p>
            <div className="contact-actions">
              <a
                className="button button-lime"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                Start a conversation <ArrowUpRight />
              </a>
            </div>
            <nav
              className="contact-methods"
              aria-label="Contact and profile links"
            >
              <button
                type="button"
                className="contact-method"
                onClick={copyEmail}
                aria-live="polite"
              >
                <Mail /> {copied ? "Email copied!" : "Email"}
              </button>
              <a
                className="contact-method"
                href="https://t.me/SH3LBYYYY"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Telegram /> Telegram
              </a>
              {WHATSAPP_NUMBER && (
                <a
                  className="contact-method"
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp /> WhatsApp
                </a>
              )}
              <a
                className="contact-method"
                href="https://github.com/5H31BYYY/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github /> GitHub
              </a>
              <a
                className="contact-method"
                href="https://www.linkedin.com/in/sovannvatanak-p-aa9743400"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin /> LinkedIn
              </a>
              <a
                className="contact-method contact-method-cv"
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Document /> Download CV
              </a>
            </nav>
          </div>
          <div className="contact-badge" aria-hidden="true">
            <span>AVAILABLE FOR WORK</span>
            <b>✦</b>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo footer-logo" href="#top">
          PSV<span>.</span>
        </a>
        <div className="footer-note">
          <p>Exploring AI, analytics, and literature.</p>
        </div>
        <div className="footer-links">
          <a href="#top" className="back-top">
            <span>Back to top</span>
            <span className="back-top-arrow" aria-hidden="true">↑</span>
          </a>
        </div>
        <small>© {currentYear} PHAUT SOVANNVATANAK</small>
      </footer>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={closeModal} />
      )}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={closeCertModal}
        />
      )}
    </div>
  )
}
