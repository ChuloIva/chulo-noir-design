import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SiteNav from "@/components/SiteNav";
import { posts } from "@/data/writing";

const Writing = () => {
  return (
    <div className="min-h-screen bg-background font-roboto">
      <SiteNav />
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <header className="mb-12 animate-fade-in bg-grid-paper border border-border rounded-lg p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-serif font-normal mb-3 text-foreground">Writing</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Research notes and essays — what the experiments actually showed, with the figures.
          </p>
        </header>

        <div className="space-y-6 animate-fade-in">
          {posts.map(({ meta }, i) => (
            <Link
              key={meta.slug}
              to={`/writing/${meta.slug}`}
              className="group block bg-gradient-card border border-border rounded-lg shadow-card hover:shadow-glow transition-all duration-300 overflow-hidden"
            >
              <div className="grid md:grid-cols-[1fr_280px]">
                <div className="p-6 md:p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">
                    {String(i + 1).padStart(2, "0")} · {meta.kind} · {meta.date}
                    {meta.draft && " · draft"}
                  </p>
                  <h2 className="text-2xl md:text-3xl font-serif font-normal text-foreground group-hover:text-primary transition-colors mb-2 leading-tight">
                    {meta.title}
                  </h2>
                  {meta.subtitle && (
                    <p className="text-muted-foreground mb-4 leading-snug">{meta.subtitle}</p>
                  )}
                  <p className="text-foreground/80 text-[0.95rem] leading-relaxed mb-5">{meta.teaser}</p>
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex flex-wrap gap-2">
                      {meta.tags?.map((t) => (
                        <span key={t} className="font-mono text-xs text-muted-foreground border border-border rounded px-2 py-0.5">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                      {meta.readingTime} min read <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
                {meta.cover && (
                  <div className="hidden md:block border-l border-border bg-white">
                    <img src={meta.cover} alt="" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        <footer className="text-center py-8 mt-16 border-t border-border">
          <p className="text-muted-foreground">&copy; 2026 Ivan Chulo</p>
        </footer>
      </div>
    </div>
  );
};

export default Writing;
