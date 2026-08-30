import { ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import TableOfContents from "@/components/TableOfContents";
import type { PostMeta } from "@/data/writing";

interface PostLayoutProps {
  meta: PostMeta;
  children: ReactNode;
}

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
    <div className="min-h-screen bg-background font-roboto">
      <SiteNav />
      {meta.sections && meta.sections.length > 0 && <TableOfContents sections={meta.sections} />}

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <Link
          to="/writing"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> All writing
        </Link>

        <header className="mb-14 animate-fade-in bg-grid-paper border border-border rounded-lg p-8 md:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-4">
            {meta.kind} · {meta.date} · {meta.readingTime} min read
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-normal leading-[1.1] text-foreground mb-4 max-w-3xl">
            {meta.title}
          </h1>
          {meta.subtitle && (
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-snug">{meta.subtitle}</p>
          )}
          {meta.tags && (
            <div className="flex flex-wrap gap-2 mt-6">
              {meta.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs text-muted-foreground border border-border rounded px-2 py-1 bg-background/60"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </header>

        <article className="mx-auto max-w-3xl animate-fade-in">{children}</article>

        <footer className="mt-20 text-center py-8 border-t border-border">
          <Link to="/writing" className="text-primary hover:text-accent transition-colors">
            ← Back to all writing
          </Link>
          <p className="text-muted-foreground mt-4">&copy; 2026 Ivan Chulo</p>
        </footer>
      </div>
    </div>
  );
};

export default PostLayout;
