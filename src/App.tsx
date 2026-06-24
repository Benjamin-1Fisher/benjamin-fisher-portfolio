import { useEffect, useMemo, useState, type ReactNode } from "react";
import { profile, type Project, type ProjectLink } from "./data/profile";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function App() {
  const isHomePath = window.location.pathname === "/" || window.location.pathname === "/index.html";

  if (!isHomePath) {
    return <NotFound />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <LanguagesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#main" aria-label="Benjamin Fisher home">
          <span className="brand-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero section-pad">
      <div className="hero-grid container">
        <div className="hero-copy entrance">
          <p className="eyebrow">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="hero-title">{profile.headline}</p>
          <p className="hero-subtitle">{profile.subheadline}</p>
          <p className="hero-intro">
            {profile.currentGoal}. I build clear, practical software projects and keep improving
            through academic work, personal projects, and collaboration.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#projects">
              View Projects
            </a>
            <a className="button button-secondary" href="#contact">
              Contact Me
            </a>
            {profile.resumeUrl ? (
              <ExternalLink className="button button-ghost" href={profile.resumeUrl}>
                Download Resume
              </ExternalLink>
            ) : null}
          </div>
        </div>
        <ProfileVisual />
      </div>
    </section>
  );
}

function ProfileVisual() {
  const [hasPhoto, setHasPhoto] = useState(false);
  const [checkedPhoto, setCheckedPhoto] = useState(false);
  const photoUrl = useMemo(() => {
    const base = import.meta.env.BASE_URL || "/";
    return `${base.endsWith("/") ? base : `${base}/`}profile.jpg`;
  }, []);

  useEffect(() => {
    let isMounted = true;

    fetch(photoUrl, { method: "HEAD" })
      .then((response) => {
        if (!isMounted) {
          return;
        }
        const contentType = response.headers.get("content-type") ?? "";
        setHasPhoto(response.ok && contentType.startsWith("image/"));
      })
      .catch(() => {
        if (isMounted) {
          setHasPhoto(false);
        }
      })
      .finally(() => {
        if (isMounted) {
          setCheckedPhoto(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [photoUrl]);

  return (
    <div className="profile-panel entrance" aria-label="Profile photo area">
      <div className="profile-card">
        {checkedPhoto && hasPhoto ? (
          <img src={photoUrl} alt="Portrait of Benjamin Fisher" className="profile-photo" />
        ) : (
          <div className="profile-placeholder" aria-label="Benjamin Fisher initials">
            {profile.initials}
          </div>
        )}
      </div>
      <div className="status-card" aria-label="Current professional goal">
        <span>Current goal</span>
        <strong>{profile.currentGoal}</strong>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section className="section-pad section-muted" id="about" aria-labelledby="about-title">
      <div className="container two-column">
        <SectionIntro
          eyebrow="About"
          title="Practical, motivated, and learning by building."
          description="A concise overview for recruiters and engineering managers."
        />
        <div className="copy-block">
          <p>{profile.summary}</p>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section-pad" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionIntro
          headingId="projects-title"
          eyebrow="Selected Projects"
          title="Academic and personal software projects."
          description="Project links appear only when real URLs are configured."
        />
        <div className="project-grid">
          {profile.projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className={`project-visual project-visual-${project.accent}`} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul>
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
      <ProjectLinks links={project.links} />
    </article>
  );
}

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) {
    return <p className="quiet-label">More details available upon request</p>;
  }

  return (
    <div className="project-links">
      {links.map((link) => (
        <ExternalLink key={`${link.label}-${link.url}`} className="text-link" href={link.url}>
          {link.label}
        </ExternalLink>
      ))}
    </div>
  );
}

function SkillsSection() {
  return (
    <section className="section-pad section-muted" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionIntro
          eyebrow="Skills"
          title="Core strengths and working tools."
          description="A focused skill set without inflated ratings or percentages."
        />
        <div className="skill-list" aria-label="Skills">
          {profile.skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="section-pad" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionIntro
          eyebrow="Experience"
          title="Leadership, responsibility, and service."
          description="Work experience that supports dependable team contribution."
        />
        <div className="timeline">
          {profile.experience.map((item) => (
            <article className="timeline-item" key={`${item.role}-${item.period}`}>
              <div>
                <p className="timeline-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p>{item.organization}</p>
              </div>
              <ul>
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="section-pad section-muted" id="education" aria-labelledby="education-title">
      <div className="container education-band">
        <SectionIntro
          eyebrow="Education"
          title={profile.education.school}
          description={profile.education.program}
        />
      </div>
    </section>
  );
}

function LanguagesSection() {
  return (
    <section className="section-pad" id="languages" aria-labelledby="languages-title">
      <div className="container">
        <SectionIntro
          eyebrow="Languages"
          title="Communication across three languages."
          description="Language abilities for academic, workplace, and team settings."
        />
        <div className="language-grid">
          {profile.languages.map((language) => (
            <article key={language.name} className="language-card">
              <h3>{language.name}</h3>
              <p>{language.level}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const hasSocialLinks = Boolean(profile.githubUrl || profile.linkedinUrl);

  return (
    <section className="section-pad contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <SectionIntro
          eyebrow="Contact"
          title="Available for student software engineering opportunities."
          description="Use the configured email link or professional profile links."
        />
        <div className="contact-actions">
          {profile.email ? (
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              Email Benjamin
            </a>
          ) : (
            <span className="contact-placeholder">Email placeholder not configured</span>
          )}
          {profile.githubUrl ? (
            <ExternalLink className="button button-secondary" href={profile.githubUrl}>
              GitHub
            </ExternalLink>
          ) : null}
          {profile.linkedinUrl ? (
            <ExternalLink className="button button-secondary" href={profile.linkedinUrl}>
              LinkedIn
            </ExternalLink>
          ) : null}
          {!hasSocialLinks ? <span className="quiet-label">Profile links can be added in the data file</span> : null}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>Copyright {new Date().getFullYear()} {profile.name}</p>
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <section className="container not-found-panel" aria-labelledby="not-found-title">
        <p className="eyebrow">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p>This portfolio is a single-page website. Return home to view Benjamin Fisher's profile.</p>
        <a className="button button-primary" href="/">
          Back to portfolio
        </a>
      </section>
    </main>
  );
}

function SectionIntro({
  eyebrow,
  title,
  description,
  headingId,
}: {
  eyebrow: string;
  title: string;
  description: string;
  headingId?: string;
}) {
  const resolvedHeadingId = headingId ?? `${eyebrow.toLowerCase().replace(/\s+/g, "-")}-title`;

  return (
    <div className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={resolvedHeadingId}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  );
}

export default App;
