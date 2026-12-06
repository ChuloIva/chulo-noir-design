import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MarginPattern, ScaleRule } from "@/components/RawGlyphs";
import { publishedResearch, research, devProjects, type ProjectEntry } from "@/data/projects";

const linkClass =
  "text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors";

const SectionLabel = ({ index, title }: { index: string; title: string }) => (
  <div className="flex items-baseline gap-3 mb-5">
    <span className="font-mono text-[11px] text-primary/85">{index}</span>
    <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
      {title}
    </h2>
  </div>
);

const ProjectList = ({ items }: { items: ProjectEntry[] }) => (
  <div className="space-y-7">
    {items.map((item) => (
      <article key={item.title}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-serif text-xl font-normal text-foreground leading-snug">
            {item.title}
          </h3>
          {item.tag && (
            <span className="font-mono text-[11px] text-muted-foreground/80 shrink-0">
              {item.tag}
            </span>
          )}
        </div>

        <p className="text-sm text-foreground/85 leading-relaxed mt-2">
          {item.description}
        </p>

        <div className="flex flex-wrap items-center gap-y-1 font-mono text-xs text-muted-foreground mt-2.5">
          {item.links.map((l, i) => (
            <span key={l.label} className="inline-flex items-center">
              {l.to ? (
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              ) : (
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {l.label}
                </a>
              )}
              {i < item.links.length - 1 && <span className="mx-2">·</span>}
            </span>
          ))}
        </div>
      </article>
    ))}
  </div>
);

const Projects = () => {
  useEffect(() => {
    document.title = "Projects — Ivan Chulo";
  }, []);

  return (
    <div className="relative min-h-screen bg-background font-roboto text-foreground selection:bg-primary/25">
      <MarginPattern />

      <main className="relative z-10 mx-auto max-w-[68ch] px-6 pt-12 md:pt-16 pb-14 md:pb-20">
        <header className="pb-6 mb-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <Link
              to="/"
              className="font-serif text-3xl md:text-4xl font-normal tracking-tight hover:text-primary transition-colors"
            >
              Ivan Chulo
            </Link>
            <nav className="font-mono text-xs text-muted-foreground flex items-center gap-2">
              <Link to="/" className={linkClass}>
                home
              </Link>
              <span>/</span>
              <Link to="/writing" className={linkClass}>
                writing
              </Link>
              <span>/</span>
              <span className="text-foreground">projects</span>
              <span>/</span>
              <Link to="/cv" className={linkClass}>
                cv
              </Link>
            </nav>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 mb-6">
            projects · papers, interpretability experiments, and adversarial harnesses
          </p>
          <ScaleRule />
        </header>

        <section id="published-research" className="mb-11">
          <SectionLabel index="01" title="Published & Working Papers" />
          <ProjectList items={publishedResearch} />
        </section>

        <section id="research-projects" className="border-t border-border pt-8 mb-11">
          <SectionLabel index="02" title="Research, Harnesses & Tooling" />
          <ProjectList items={research} />
        </section>

        <section id="applied-projects" className="border-t border-border pt-8 mb-12">
          <SectionLabel index="03" title="Earlier Applied Systems" />
          <ProjectList items={devProjects} />
          <p className="font-mono text-xs text-muted-foreground mt-6">
            Older experiments and smaller repositories on{" "}
            <a
              href="https://github.com/ChuloIva"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              github.com/ChuloIva
            </a>
            .
          </p>
        </section>

        <footer className="border-t border-border pt-7 font-mono text-[11px] text-muted-foreground/70">
          © 2026 Ivan Chulo · Zagreb, HR
        </footer>
      </main>
    </div>
  );
};

export default Projects;
