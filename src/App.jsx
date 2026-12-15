import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { siteContent } from "./content.js";

function SiteLink({ href, onClick, ...props }) {
  const handleClick = (event) => {
    onClick?.(event);
    if (
      event.defaultPrevented
      || event.button !== 0
      || event.metaKey
      || event.ctrlKey
      || event.shiftKey
      || event.altKey
    ) return;

    event.preventDefault();
    const target = new URL(href, window.location.origin);
    const currentLocation = `${window.location.pathname}${window.location.hash}`;
    const targetLocation = `${target.pathname}${target.hash}`;

    if (currentLocation !== targetLocation) {
      window.history.pushState({}, "", href);
      window.dispatchEvent(new PopStateEvent("popstate"));
    }

    if (target.hash) {
      window.setTimeout(() => {
        document.querySelector(target.hash)?.scrollIntoView({ behavior: "smooth" });
      }, 0);
    } else if (currentLocation === targetLocation) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return <a href={href} onClick={handleClick} {...props} />;
}

function Header({ pathname }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const links = [
    ["Home", "/"],
    ["Projects", "/projects"],
    ["Experiences", "/experiences"],
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex w-full items-center justify-between border-b border-forest/20 bg-cream/95 px-5 py-3 shadow-[0_10px_30px_rgba(39,56,44,0.08)] backdrop-blur-xl sm:px-8 lg:px-12">
        <nav className="hidden items-center gap-2 text-lg md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <SiteLink
              aria-current={pathname === href ? "page" : undefined}
              className={`nav-link inline-flex min-h-11 items-center px-3 ${pathname === href ? "text-rose" : ""}`}
              href={href}
              key={href}
            >
              {label}
            </SiteLink>
          ))}
        </nav>

        <SiteLink
          className="hidden min-h-11 items-center rounded-full border border-forest/30 bg-linen px-6 py-2.5 text-lg text-forest transition hover:bg-forest hover:text-cream md:inline-flex"
          href="/#contact"
        >
          Contact
        </SiteLink>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="ml-auto grid size-12 place-items-center border border-forest/25 text-forest md:hidden"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-2">
            <span className={`h-px w-full bg-current transition ${menuOpen ? "translate-y-[4.5px] rotate-45" : ""}`} />
            <span className={`h-px w-full bg-current transition ${menuOpen ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="flex w-full flex-col border-b border-forest/20 bg-cream p-3 text-xl shadow-xl md:hidden"
          aria-label="Mobile navigation"
        >
          {links.map(([label, href]) => (
            <SiteLink
              aria-current={pathname === href ? "page" : undefined}
              key={href}
              className={`min-h-14 px-5 py-4 hover:bg-linen ${pathname === href ? "text-rose" : ""}`}
              href={href}
              onClick={closeMenu}
            >
              {label}
            </SiteLink>
          ))}
          <SiteLink className="min-h-14 px-5 py-4 hover:bg-linen" href="/#contact" onClick={closeMenu}>
            Contact
          </SiteLink>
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

      {isOpen && createPortal(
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
        </div>,
        document.body,
      )}
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-2rem)] overflow-hidden px-5 pb-24 pt-24 sm:px-8 sm:pt-24 lg:px-12">
      <div className="pointer-events-none absolute -left-28 top-36 size-72 rounded-full bg-sage/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 size-80 rounded-full bg-rose/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.62fr)] lg:items-center">
        <div className="relative z-10 pt-2">
          <h1 className="display-font max-w-4xl text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.86] tracking-[-0.06em] text-forest">
            Hello, I&apos;m <br></br><span className="text-rose">{siteContent.name}</span>
          </h1>

          <div className="mt-5 max-w-xl border-l-2 border-moss/45 pl-5">
            <p className="text-lg leading-relaxed text-forest/80">{siteContent.introduction}</p>
            <p className="mt-2 text-base leading-relaxed text-forest/60">{siteContent.personalNote}</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <SiteLink className="button-primary" href="/projects">Explore my work</SiteLink>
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

    </section>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="project-card relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-forest/20 bg-cream p-4 sm:p-5 lg:p-6">
      <span aria-hidden="true" className="absolute -right-7 -top-7 rotate-12 font-serif text-[8rem] leading-none text-moss/10">❦</span>
      <div className="relative flex h-full flex-col">
        <h3 className="display-font text-3xl leading-[0.98] tracking-[-0.04em] text-forest sm:text-4xl">{project.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-forest/70">{project.description}</p>

        <div className="notebook-card mt-5 rounded-[1.25rem] border border-moss/25 bg-linen p-4 sm:p-5">
          <ul className="space-y-2">
            {project.learnings.map((learning) => (
              <li key={learning} className="flex gap-4 leading-relaxed text-forest/70">
                <span aria-hidden="true" className="mt-0.5 font-serif text-lg text-rose">✿</span>
                {learning}
              </li>
            ))}
          </ul>
        </div>

        {project.href && (
          <a className="button-primary mt-5 self-start" href={project.href} target="_blank" rel="noreferrer">
            View project
          </a>
        )}
      </div>
    </article>
  );
}

function Work() {
  const projects = siteContent.projects;

  return (
    <section className="paper-texture min-h-screen px-5 pb-14 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 grid gap-3 lg:grid-cols-[1fr_26rem] lg:items-end">
          <div>
            <h2 className="display-font max-w-4xl text-3xl leading-[0.95] tracking-[-0.04em] text-forest sm:text-5xl">
              Projects
            </h2>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ experience }) {
  const finalProject = experience.finalProject;

  return (
    <article className="project-card flex h-full flex-col rounded-[1.5rem] border border-forest/20 bg-cream p-5 sm:p-6">
      <div className="flex flex-col gap-3 border-b border-moss/25 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="display-font text-3xl leading-tight text-forest sm:text-4xl">{experience.program}</h3>
          <p className="mt-1 text-forest/60">{experience.organization}</p>
        </div>
        <span className="w-fit shrink-0 rounded-full border border-moss/25 bg-linen px-4 py-2 font-serif text-sm text-forest">
          {experience.date}
        </span>
      </div>

      <div className="grid gap-4 pt-4">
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
        <div className="mt-5 rounded-[1.25rem] border border-moss/25 bg-linen/70 p-4 sm:p-5">
          <p className="eyebrow">Final project</p>
          <div className="mt-2 grid gap-4">
            <div>
              <h4 className="display-font text-2xl text-forest sm:text-3xl">{finalProject.title}</h4>
              <p className="mt-1 font-serif font-bold text-rose">{finalProject.role}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-forest/65">{finalProject.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {finalProject.technologies.map((technology) => (
                <span key={technology} className="rounded-full border border-moss/25 bg-cream px-3 py-1.5 text-sm text-forest/70">
                  {technology}
                </span>
              ))}
            </div>
          </div>
          {finalProject.href && (
            <SiteLink
              className="button-secondary mt-5"
              href={finalProject.href}
            >
              See project details
            </SiteLink>
          )}
        </div>
      )}
    </article>
  );
}

function Experiences() {
  return (
    <section className="paper-texture min-h-screen px-5 pb-14 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5">
          <h2 className="display-font max-w-4xl text-3xl leading-[0.95] tracking-[-0.04em] text-forest sm:text-5xl">
            Experiences
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {siteContent.experiences.map((experience) => (
            <ExperienceCard
              key={`${experience.program}-${experience.organization}-${experience.date}`}
              experience={experience}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative z-10 -mt-14 scroll-mt-24 px-5 pb-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[1.75rem] border border-forest/20 bg-cream/90 p-6 text-center shadow-[0_18px_60px_rgba(39,56,44,0.1)] backdrop-blur-sm sm:p-8">
          <h2 className="display-font mx-auto max-w-5xl text-[clamp(3rem,7vw,5rem)] leading-[0.9] tracking-[-0.055em] text-forest">
            Contact
          </h2>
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

function Home() {
  return (
    <div className="paper-texture">
      <Hero />
      <Contact />
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-cream px-5 pb-6 text-forest sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-moss/25 pt-5 text-sm text-forest/55 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {siteContent.name}</span>
        <SiteLink className="transition hover:text-forest" href="/">Back to home</SiteLink>
      </div>
    </footer>
  );
}

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const updatePathname = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", updatePathname);
    return () => window.removeEventListener("popstate", updatePathname);
  }, []);

  const normalizedPathname = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const pages = {
    "/": { title: "Home", component: <Home /> },
    "/projects": { title: "Projects", component: <Work /> },
    "/experiences": { title: "Experiences", component: <Experiences /> },
  };
  const currentPage = pages[normalizedPathname] ?? pages["/"];

  useEffect(() => {
    document.title = `${currentPage.title} | ${siteContent.name}`;
    if (window.location.hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [normalizedPathname, currentPage.title]);

  return (
    <>
      <Header pathname={normalizedPathname} />
      <main>{currentPage.component}</main>
      <Footer />
    </>
  );
}
