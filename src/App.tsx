import { useEffect, useState } from 'react'

const navItems = ['About', 'Education', 'Skills', 'Projects', 'Career', 'Contact']

const skills = [
  'Next.js',
  'React',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'Responsive UI',
  'Git & GitHub',
  'REST APIs',
  'SEO',
  'Vercel',
]

const education = [
  {
    qualification: 'Bachelor of Computer Applications',
    short: 'BCA',
    institute: 'CASET College of Computer Science',
    location: 'Srinagar',
  },
  {
    qualification: 'Higher Secondary Education',
    short: '12th',
    institute: 'Government Higher Secondary School',
    location: 'Aragam',
  },
  {
    qualification: 'Secondary Education',
    short: '10th',
    institute: 'Government High School',
    location: 'Chanpal',
  },
]

const projects = [
  {
    number: '01',
    title: 'Modern web experiences',
    url: 'https://bandipora-com.vercel.app/',
    domain: 'bandipora-com.vercel.app',
    accent: 'blue',
    description:
      'Fast, accessible interfaces designed around clear hierarchy, thoughtful interactions, and responsive behavior.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    number: '02',
    title: 'Full-stack foundations',
    url: 'https://wellcome-beta.vercel.app/',
    domain: 'wellcome-beta.vercel.app',
    accent: 'purple',
    description:
      'Reliable application architecture connecting polished frontends with practical APIs and maintainable data flows.',
    tags: ['React', 'REST APIs', 'Vercel'],
  },
  {
    number: '03',
    title: 'Open-source journey',
    url: 'https://muzamil-introduction.vercel.app/',
    domain: 'muzamil-introduction.vercel.app',
    accent: 'cyan',
    description:
      'A growing collection of experiments, utilities, and learnings shared publicly through GitHub.',
    tags: ['GitHub', 'JavaScript', 'Learning'],
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5m0 0H7m8 0v8" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.57 9.57 0 0 1 12 6.82c.85 0 1.71.12 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 8.25H3.25V21H6.5V8.25ZM4.88 3A1.88 1.88 0 1 0 4.87 6.75 1.88 1.88 0 0 0 4.88 3ZM21 13.69c0-3.84-2.05-5.63-4.79-5.63-2.2 0-3.19 1.21-3.74 2.06V8.25H9.22V21h3.25v-6.31c0-1.66.31-3.27 2.37-3.27 2.02 0 2.05 1.89 2.05 3.38V21H21v-7.31Z" />
    </svg>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        }),
      { threshold: 0.14 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0)

      const sections = ['home', ...navItems.map((item) => item.toLowerCase())]
      const current = sections
        .map((id) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? 0 }))
        .filter((section) => section.top <= 180)
        .at(-1)
      if (current) setActiveSection(current.id)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div className="site-shell">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="ambient-grid" aria-hidden="true" />
      <header className="nav-wrap">
        <nav className="container nav" aria-label="Primary navigation">
          <a className="logo" href="#home" aria-label="Muzamil Ahmad Mir, home">
            M<span>.</span>
          </a>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map((item) => (
              <a
                className={activeSection === item.toLowerCase() ? 'active' : ''}
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <ArrowIcon />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span />
              Available for opportunities
            </div>
            <h1>
              Building digital
              <br />
              experiences that <em>matter.</em>
            </h1>
            <p className="hero-intro">
              I&apos;m <strong>Muzamil Ahmad Mir</strong>, a software developer from Bandipora,
              Jammu &amp; Kashmir, focused on creating fast, thoughtful, and beautifully engineered
              products for the web.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-ghost" href="#about">
                More about me
              </a>
            </div>
            <div className="hero-proof">
              <div>
                <strong>10+</strong>
                <span>Core skills</span>
              </div>
              <i />
              <div>
                <strong>BCA</strong>
                <span>Computer science</span>
              </div>
              <i />
              <div>
                <strong>IN</strong>
                <span>Kashmir based</span>
              </div>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="monogram">M</div>
            <div className="code-card">
              <div className="code-dots"><i /><i /><i /></div>
              <code>
                <span>const</span> developer = {'{'}
                <br />
                &nbsp;&nbsp;craft: <b>&apos;thoughtful&apos;</b>,
                <br />
                &nbsp;&nbsp;location: <b>&apos;Kashmir&apos;</b>
                <br />
                {'}'}
              </code>
            </div>
            <span className="visual-label label-top">Design driven</span>
            <span className="visual-label label-bottom">Code focused</span>
          </div>
          <a className="scroll-cue" href="#about">
            <span>Scroll to discover</span>
            <i />
          </a>
        </section>

        <div className="stack-ribbon" aria-label="Technology stack">
          <div className="ribbon-track">
            {[...skills, ...skills].map((skill, index) => (
              <span key={`${skill}-${index}`}>
                {skill} <i />
              </span>
            ))}
          </div>
        </div>

        <section className="section container about-grid" id="about">
          <div>
            <SectionHeading eyebrow="01 / About" title="Curious by nature. Intentional by design." />
          </div>
          <div className="about-copy reveal">
            <p className="lead">
              I turn ideas into digital products that feel simple, useful, and distinctly human.
            </p>
            <p>
              Based in the beautiful valley of Kashmir, I&apos;m a software developer who cares
              about the details—from clean, maintainable code to the final pixel a user sees.
              I&apos;m driven by continuous learning and the belief that technology is at its best
              when it makes life easier.
            </p>
            <div className="about-facts">
              <div><span>Based in</span><strong>Bandipora, J&amp;K</strong></div>
              <div><span>Focus</span><strong>Web development</strong></div>
              <div><span>Approach</span><strong>Build. Learn. Refine.</strong></div>
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="container">
            <SectionHeading
              eyebrow="02 / Education"
              title="A foundation built through learning."
              description="Each step shaped how I think, solve problems, and approach technology."
            />
            <div className="education-list">
              {education.map((item, index) => (
                <article className="education-row reveal" key={item.short}>
                  <span className="row-number">0{index + 1}</span>
                  <div className="education-main">
                    <span className="education-short">{item.short}</span>
                    <h3>{item.qualification}</h3>
                  </div>
                  <div className="education-place">
                    <strong>{item.institute}</strong>
                    <span>{item.location}, Jammu &amp; Kashmir</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="skills">
          <SectionHeading
            eyebrow="03 / Skills"
            title="Tools I use to turn ideas into reality."
            description="A modern toolkit for building performant, accessible, and maintainable web products."
          />
          <div className="skills-layout">
            <div className="skill-orb reveal" aria-hidden="true">
              <div className="orb-ring" />
              <span>Think</span>
              <strong>Build</strong>
              <span>Refine</span>
            </div>
            <div className="skill-list reveal">
              {skills.map((skill, index) => (
                <div className="skill-pill" key={skill}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading
              eyebrow="04 / Projects"
              title="What I’m building toward."
              description="Selected areas of craft, experimentation, and ongoing development."
            />
            <div className="project-grid">
              {projects.map((project) => (
                <a
                  className="project-card reveal"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} project`}
                  key={project.number}
                >
                  <div className={`project-preview preview-${project.accent}`}>
                    <div className="browser-bar">
                      <span /><span /><span />
                      <i>{project.domain}</i>
                    </div>
                    <div className="preview-content">
                      <div className="preview-nav">
                        <i />
                        <span /><span /><span />
                      </div>
                      <div className="preview-heading" />
                      <div className="preview-line short" />
                      <div className="preview-line" />
                      <div className="preview-button" />
                      <div className="preview-glow" />
                    </div>
                  </div>
                  <div className="project-top">
                    <span>{project.number}</span>
                    <span className="project-live">Live project <ArrowIcon /></span>
                  </div>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </a>
              ))}
            </div>
            <a className="text-link" href="https://github.com/muzamilmeerdev" target="_blank" rel="noreferrer">
              Follow the journey on GitHub <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="section container career-section" id="career">
          <div className="career-card reveal">
            <div className="career-copy">
              <p className="eyebrow">05 / Career</p>
              <h2>Ready for the next meaningful challenge.</h2>
              <p>
                I&apos;m building a career around thoughtful software, strong fundamentals, and
                consistent growth. I&apos;m open to developer roles, collaborations, and teams
                where curiosity and craft are valued.
              </p>
              <a className="button button-primary" href="https://www.linkedin.com/in/muzamilmeerdev" target="_blank" rel="noreferrer">
                Connect on LinkedIn <ArrowIcon />
              </a>
            </div>
            <div className="career-status">
              <span className="status-pulse" />
              <p>Current status</p>
              <strong>Open to work</strong>
              <span>Software development · Web · Remote</span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <p className="eyebrow reveal">06 / Contact</p>
            <h2 className="reveal">Have an idea?<br /><em>Let&apos;s make it real.</em></h2>
            <p className="contact-note reveal">
              Whether it&apos;s a role, a project, or just a good conversation about technology,
              my inbox on LinkedIn is open.
            </p>
            <div className="contact-links reveal">
              <a href="https://www.linkedin.com/in/muzamilmeerdev" target="_blank" rel="noreferrer">
                <LinkedInIcon /> LinkedIn <ArrowIcon />
              </a>
              <a href="https://github.com/muzamilmeerdev" target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a className="logo" href="#home">M<span>.</span></a>
          <p>Designed &amp; built by Muzamil Ahmad Mir</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}
