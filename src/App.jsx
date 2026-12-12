import { useEffect, useState } from "react";
import { siteContent } from "./content.js";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const links = [
    ["Projects", "#projects"],
    ["Experiences", "#experience"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-forest/20 bg-cream/90 px-4 py-2 shadow-[0_10px_30px_rgba(39,56,44,0.08)] backdrop-blur-xl">
        <a
          href="#top"
          aria-label={`${siteContent.name}, home`}
          className="seal grid size-9 place-items-center rounded-full bg-forest font-serif text-xs font-bold tracking-wide text-cream"
          onClick={closeMenu}
        >
          {siteContent.initials}
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a className="nav-link" href={href} key={href}>{label}</a>
          ))}
        </nav>

        <a
          className="hidden rounded-full border border-forest/30 bg-linen px-4 py-2 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream md:block"
          href={`mailto:${siteContent.email}`}
        >
          Send a note
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="grid size-9 place-items-center rounded-full border border-forest/25 text-forest md:hidden"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-4 flex-col gap-1.5">
            <span className={`h-px w-full bg-current transition ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-full bg-current transition ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="mx-auto mt-2 flex max-w-screen-2xl flex-col rounded-[1.25rem] border border-forest/20 bg-cream p-3 font-serif text-xl shadow-xl md:hidden"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href]) => (
            <a key={href} className="rounded-xl px-4 py-3 hover:bg-linen" href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function ResumeViewer() {
  const [isOpen, setIsOpen] = useState(false);
  const hasResume = Boolean(siteContent.resumeUrl);

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button className="button-secondary" type="button" onClick={() => setIsOpen(true)}>
        View résumé
      </button>

      {isOpen && (
        <div
          className="resume-backdrop fixed inset-0 z-[100] grid place-items-center bg-forest/65 p-3 backdrop-blur-sm sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            aria-label={`${siteContent.name} résumé viewer`}
            aria-modal="true"
            role="dialog"
            className="flex h-[min(92vh,58rem)] w-full max-w-5xl flex-col overflow-hidden rounded-[1.5rem] border border-cream/30 bg-cream shadow-[0_28px_90px_rgba(20,35,24,0.35)]"
          >
            <header className="flex items-center justify-between gap-5 border-b border-moss/25 bg-linen px-5 py-4 sm:px-7">
              <div>
                <p className="eyebrow">Résumé</p>
                <h2 className="display-font mt-1 text-2xl text-forest sm:text-3xl">{siteContent.name}</h2>
              </div>
              <button
                type="button"
                className="rounded-full border border-forest/25 px-4 py-2 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream"
                onClick={() => setIsOpen(false)}
              >
                Close
              </button>
            </header>

            {hasResume ? (
              <iframe
                className="min-h-0 flex-1 bg-white"
                src={siteContent.resumeUrl}
                title={`${siteContent.name} résumé`}
              />
            ) : (
              <div className="paper-texture grid flex-1 place-items-center p-8 text-center">
                <div className="max-w-lg">
                  <span aria-hidden="true" className="font-serif text-5xl text-rose">❦</span>
                  <h3 className="display-font mt-5 text-4xl text-forest">Résumé coming soon</h3>
                  <p className="mt-4 text-lg leading-relaxed text-forest/65">
                    I am giving my résumé one last polish. In the meantime, feel free to reach out by email.
                  </p>
                  <a className="button-primary mt-7" href={`mailto:${siteContent.email}`}>Email me</a>
                </div>
              </div>
            )}

            {hasResume && (
              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-moss/25 bg-linen px-5 py-3 text-sm sm:px-7">
                <span className="text-forest/55">Having trouble with the embedded viewer?</span>
                <div className="flex flex-wrap gap-2">
                  <a className="resume-link" href={siteContent.resumeUrl} target="_blank" rel="noopener noreferrer">Open PDF</a>
                  <a className="resume-link" href={siteContent.resumeUrl} download>Download PDF</a>
                </div>
              </footer>
            )}
          </section>
        </div>
      )}
    </>
  );
}

function Hero() {
  return (
    <section id="top" className="paper-texture relative overflow-hidden px-5 pb-5 pt-24 sm:px-8 sm:pt-24 lg:px-12">
      <div className="pointer-events-none absolute -left-28 top-36 size-72 rounded-full bg-sage/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 size-80 rounded-full bg-rose/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.62fr)] lg:items-center">
        <div className="relative z-10 pt-2">
          <p className="eyebrow mb-4">{siteContent.role} · {siteContent.location}</p>
          <h1 className="display-font max-w-4xl text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.86] tracking-[-0.06em] text-forest">
            Hello, I&apos;m <br></br><span className="text-rose italic">{siteContent.name}.</span>
          </h1>

          <div className="mt-5 max-w-xl border-l-2 border-moss/45 pl-5">
            <p className="text-lg leading-relaxed text-forest/80">{siteContent.introduction}</p>
            <p className="mt-2 text-base leading-relaxed text-forest/60">{siteContent.personalNote}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a className="button-primary" href="#projects">Explore my work</a>
            <ResumeViewer />
          </div>
        </div>

        <div className="botanical-frame relative mx-auto min-h-[18rem] w-full max-w-[24rem] sm:min-h-[22rem] lg:min-h-[26rem]">
          <div className="absolute inset-x-[8%] bottom-[4%] top-[5%] rounded-[50%_48%_52%_46%/44%_52%_48%_56%] border border-moss/25 bg-linen/70 shadow-[inset_0_0_70px_rgba(102,120,95,0.12)]" />
          <img
            src="/assets/botanical-cottagecore.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_28px_rgba(39,56,44,0.16)]"
          />
        </div>
      </div>

      <div className="garden-rule relative mx-auto mt-2 max-w-7xl py-2 text-center font-serif text-sm italic text-forest/55">
        A small digital garden of projects, notes, and things I am learning
      </div>
    </section>
  );
}

function ProjectArrow({ direction }) {
  const isPrevious = direction === "previous";

  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 20 20" fill="none">
      <path
        d={isPrevious ? "M16 10H4m5-5-5 5 5 5" : "M4 10h12m-5-5 5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="project-card relative overflow-hidden rounded-[1.5rem] border border-forest/20 bg-cream p-4 sm:p-5 lg:p-6">
      <span aria-hidden="true" className="absolute -right-7 -top-7 rotate-12 font-serif text-[8rem] leading-none text-moss/10">❦</span>
      <div className="relative grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-7">
        <div>
          <p className="eyebrow">{project.type}</p>
          <h3 className="display-font mt-2 text-3xl leading-[0.98] tracking-[-0.04em] text-forest sm:text-4xl">{project.title}</h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-forest/70">{project.description}</p>
          {project.href && (
            <a className="button-primary mt-5" href={project.href}>View project</a>
          )}
        </div>

        <div className="notebook-card rotate-[0.6deg] rounded-[1.25rem] border border-moss/25 bg-linen p-4 sm:p-5">
          <p className="font-serif text-lg font-bold italic text-forest">What took root</p>
          <div className="mt-3 h-px bg-moss/25" />
          <ul className="mt-3 space-y-2">
            {project.learnings.map((learning) => (
              <li key={learning} className="flex gap-4 leading-relaxed text-forest/70">
                <span aria-hidden="true" className="mt-0.5 font-serif text-lg text-rose">✿</span>
                {learning}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function Work() {
  const [currentProject, setCurrentProject] = useState(0);
  const projects = siteContent.projects;
  const project = projects[currentProject];

  useEffect(() => {
    const selectLinkedProject = (event) => {
      const linkedProjectIndex = projects.findIndex(({ id }) => id === event.detail);
      if (linkedProjectIndex >= 0) setCurrentProject(linkedProjectIndex);
    };

    window.addEventListener("portfolio:select-project", selectLinkedProject);
    return () => window.removeEventListener("portfolio:select-project", selectLinkedProject);
  }, [projects]);

  const showPrevious = () => {
    setCurrentProject((current) => (current - 1 + projects.length) % projects.length);
  };

  const showNext = () => {
    setCurrentProject((current) => (current + 1) % projects.length);
  };

  return (
    <section id="projects" className="scroll-mt-24 bg-linen px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_26rem] lg:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="display-font mt-2 max-w-4xl text-3xl leading-[0.95] tracking-[-0.04em] text-forest sm:text-5xl">
              Things I&apos;ve been <span className="italic text-rose">growing.</span>
            </h2>
          </div>
          <div>
            <p className="max-w-md text-base leading-relaxed text-forest/60">
              Projects, experiments, and the lessons that came from making them one careful step at a time.
            </p>
          </div>
        </div>

        <div
          className="project-carousel relative px-5 sm:px-8 lg:px-10"
          tabIndex={0}
          aria-label="Project carousel"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
        >
          <button
            type="button"
            className="project-control absolute left-5 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 sm:left-8 lg:left-10"
            aria-label="Previous project"
            onClick={showPrevious}
            disabled={projects.length < 2}
          >
            <ProjectArrow direction="previous" />
          </button>

          <div className="project-slide" key={project.title}>
            <FeaturedProject project={project} />
          </div>

          <button
            type="button"
            className="project-control absolute right-5 top-1/2 z-10 translate-x-1/2 -translate-y-1/2 sm:right-8 lg:right-10"
            aria-label="Next project"
            onClick={showNext}
            disabled={projects.length < 2}
          >
            <ProjectArrow direction="next" />
          </button>
        </div>

        <p className="mt-4 text-center text-sm font-semibold tabular-nums text-forest/55" aria-live="polite">
          {currentProject + 1} / {projects.length}
        </p>
      </div>
    </section>
  );
}

function ExperienceCard({ experience }) {
  const finalProject = experience.finalProject;

  return (
    <article className="rounded-[1.5rem] border border-forest/20 bg-cream p-5 shadow-[10px_10px_0_rgba(102,120,95,0.14)] sm:p-6">
      <div className="flex flex-col gap-3 border-b border-moss/25 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="display-font text-3xl leading-tight text-forest sm:text-4xl">{experience.program}</h3>
          <p className="mt-1 text-forest/60">{experience.organization}</p>
        </div>
        <span className="w-fit shrink-0 rounded-full border border-moss/25 bg-linen px-4 py-2 font-serif text-sm italic text-forest">
          {experience.date}
        </span>
      </div>

      <div className="grid gap-5 pt-4 md:grid-cols-[1fr_0.9fr]">
        <p className="text-base leading-relaxed text-forest/70">{experience.description}</p>
        <ul className="space-y-2">
          {experience.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 leading-relaxed text-forest/65">
              <span aria-hidden="true" className="font-serif text-rose">✦</span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {finalProject && (
        <div className="mt-4 rounded-[1.25rem] border border-moss/25 bg-linen/70 p-4 sm:p-5">
          <p className="eyebrow">Final project</p>
          <div className="mt-2 grid gap-4 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <h4 className="display-font text-2xl text-forest sm:text-3xl">{finalProject.title}</h4>
              <p className="mt-1 font-serif font-bold italic text-rose">{finalProject.role}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-forest/65">{finalProject.description}</p>
            </div>
            <div className="flex max-w-sm flex-wrap gap-2 md:justify-end">
              {finalProject.technologies.map((technology) => (
                <span key={technology} className="rounded-full border border-moss/25 bg-cream px-3 py-1.5 text-sm text-forest/70">
                  {technology}
                </span>
              ))}
            </div>
          </div>
          {finalProject.href && (
            <a
              className="button-secondary mt-5"
              href={finalProject.href}
              onClick={() => {
                if (finalProject.projectId) {
                  window.dispatchEvent(new CustomEvent("portfolio:select-project", { detail: finalProject.projectId }));
                }
              }}
            >
              See project details
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function Experiences() {
  return (
    <section id="experience" className="paper-texture scroll-mt-24 px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.58fr_1.42fr] lg:gap-8">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">Experiences</p>
            <h2 className="display-font mt-2 max-w-md text-3xl leading-[0.95] tracking-[-0.04em] text-forest sm:text-5xl">
              Seasons of <span className="italic text-rose">learning.</span>
            </h2>
            <p className="mt-3 max-w-sm leading-relaxed text-forest/60">
              The programs, collaborations, and projects that have shaped how I approach my work.
            </p>
          </div>

          <div className="space-y-6">
            {siteContent.experiences.map((experience) => (
              <ExperienceCard
                key={`${experience.program}-${experience.organization}-${experience.date}`}
                experience={experience}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-forest px-5 py-12 text-cream sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="eyebrow text-cream/55">A field note</p>
            <h2 className="display-font mt-2 max-w-sm text-3xl leading-[0.95] tracking-[-0.04em] sm:text-5xl">
              A little more <span className="italic text-marigold">about me.</span>
            </h2>
          </div>
          <div>
            {siteContent.about.map((paragraph) => (
              <p key={paragraph} className="mb-3 max-w-4xl text-lg leading-[1.4] tracking-[-0.02em] text-cream/82 sm:text-2xl">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {siteContent.personalDetails.map((detail, index) => (
            <article key={detail.title} className={`about-card rounded-[1.5rem] border border-cream/15 bg-cream/8 p-5 ${index === 1 ? "md:-translate-y-1" : ""}`}>
              <span aria-hidden="true" className="font-serif text-2xl text-marigold">{index === 0 ? "❦" : index === 1 ? "✿" : "☼"}</span>
              <h3 className="display-font mt-3 text-2xl">{detail.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-cream/60">{detail.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="paper-texture scroll-mt-20 px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[1.75rem] border border-forest/20 bg-cream/75 p-6 text-center shadow-[0_18px_60px_rgba(39,56,44,0.08)] sm:p-8">
          <p className="eyebrow">Contact</p>
          <h2 className="display-font mx-auto mt-2 max-w-5xl text-[clamp(3rem,7vw,5rem)] leading-[0.9] tracking-[-0.055em] text-forest">
            Get in <span className="italic text-rose">contact.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-forest/65">
            If you would like to ask about my work, share an idea, or simply introduce yourself, my inbox is open.
          </p>
          <a className="button-primary mt-5" href={`mailto:${siteContent.email}`}>{siteContent.email}</a>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {siteContent.socialLinks.map((link) => (
              <a
                key={link.label}
                className="rounded-full border border-forest/25 px-5 py-2.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cream px-5 pb-6 text-forest sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-moss/25 pt-5 text-sm text-forest/55 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {siteContent.name}</span>
        <a className="transition hover:text-forest" href="#top">Back to the beginning</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Experiences />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
