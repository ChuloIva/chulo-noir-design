import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { MarginPattern, ScaleRule } from "@/components/RawGlyphs";
import TableOfContents from "@/components/TableOfContents";
import type { PostMeta } from "@/data/writing";

interface PostLayoutProps {
  meta: PostMeta;
  children: ReactNode;
}

const linkClass =
  "text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors";

const PostLayout = ({ meta, children }: PostLayoutProps) => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${meta.title} — Ivan Chulo`;
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, [meta.title]);

  return (
    <div className="relative min-h-screen bg-background font-roboto text-foreground selection:bg-primary/25">
      <MarginPattern />
      {meta.sections && meta.sections.length > 0 && <TableOfContents sections={meta.sections} />}

      <main className="relative z-10 mx-auto max-w-[68ch] px-6 pt-12 md:pt-16 pb-14 md:pb-20">
        {/* Top Masthead */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-8 mb-6 border-b border-border">
          <Link
            to="/"
            className="font-serif text-2xl md:text-3xl font-normal tracking-tight hover:text-primary transition-colors"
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
            <Link to="/projects" className={linkClass}>
              projects
            </Link>
            <span>/</span>
            <Link to="/cv" className={linkClass}>
              cv
            </Link>
          </nav>
        </div>

        {/* Essay Header */}
        <header className="pb-7 mb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              {meta.kind} · {meta.date} · {meta.readingTime} min read
            </p>
            <Link
              to="/writing"
              className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              ← all writing
            </Link>
          </div>

          <h1 className="font-serif text-3xl md:text-[2.65rem] font-normal leading-[1.12] tracking-[-0.015em] text-foreground mb-4">
            {meta.title}
          </h1>

          {meta.subtitle && (
            <p className="font-serif text-[1.14rem] md:text-[1.24rem] text-muted-foreground leading-[1.5]">
              {meta.subtitle}
            </p>
          )}

          {meta.tags && meta.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-y-1 font-mono text-[11px] text-muted-foreground/80 mt-5 mb-7">
              {meta.tags.map((t, i) => (
                <span key={t} className="inline-flex items-center">
                  {t}
                  {i < meta.tags!.length - 1 && <span className="mx-1.5">·</span>}
                </span>
              ))}
            </div>
          )}

          <ScaleRule />
        </header>

        <article>{children}</article>

        <footer className="mt-16 pt-7 border-t border-border flex flex-wrap items-baseline justify-between gap-4 font-mono text-[11px] text-muted-foreground/75">
          <Link to="/writing" className={linkClass}>
            ← back to writing
          </Link>
          <span>© 2026 Ivan Chulo · Zagreb, HR</span>
        </footer>
      </main>
    </div>
  );
};

export default PostLayout;
