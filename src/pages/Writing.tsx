import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MarginPattern, ScaleRule } from "@/components/RawGlyphs";
import { posts } from "@/data/writing";

const linkClass =
  "text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors";

const Writing = () => {
  useEffect(() => {
    document.title = "Writing — Ivan Chulo";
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
              <span className="text-foreground">writing</span>
              <span>/</span>
              <Link to="/projects" className={linkClass}>
                projects
              </Link>
              <span>/</span>
              <Link to="/cv" className={linkClass}>
                cv
              </Link>
            </nav>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 mb-6">
            writing · research notes and essays, with the figures
          </p>
          <ScaleRule />
        </header>

        <section className="divide-y divide-border mb-12">
          {posts.map(({ meta }, i) => (
            <article key={meta.slug} className={i === 0 ? "pb-8" : "py-8"}>
              <Link to={`/writing/${meta.slug}`} className="group block">
                <div className="grid sm:grid-cols-[1fr_8.5rem] gap-5 items-start">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-2">
                      <span className="text-primary/85">{String(i + 1).padStart(2, "0")}</span>
                      <span className="mx-2">·</span>
                      {meta.kind}
                      <span className="mx-2">·</span>
                      {meta.date}
                      <span className="mx-2">·</span>
                      {meta.readingTime} min
                      {meta.draft && <span className="ml-2 text-primary">[draft]</span>}
                    </p>

                    <h2 className="font-serif text-2xl font-normal leading-snug text-primary underline decoration-primary/40 underline-offset-[4px] group-hover:decoration-primary group-hover:text-accent transition-colors">
                      {meta.title}
                    </h2>

                    {meta.subtitle && (
                      <p className="text-sm text-foreground/85 leading-relaxed mt-2">
                        {meta.subtitle}
                      </p>
                    )}
                  </div>

                  {meta.cover && (
                    <div className="hidden sm:block w-full h-20 border border-border bg-[#0d0c0b] overflow-hidden shrink-0 mt-1">
                      <img
                        src={meta.cover}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover invert hue-rotate-180 opacity-75 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  )}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                  {meta.teaser}
                </p>

                {meta.tags && meta.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-y-1 font-mono text-[11px] text-muted-foreground/75 mt-3">
                    {meta.tags.map((t, idx) => (
                      <span key={t} className="inline-flex items-center">
                        {t}
                        {idx < meta.tags!.length - 1 && <span className="mx-1.5">·</span>}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </article>
          ))}
        </section>

        <footer className="border-t border-border pt-7 font-mono text-[11px] text-muted-foreground/70">
          © 2026 Ivan Chulo · Zagreb, HR
        </footer>
      </main>
    </div>
  );
};

export default Writing;
