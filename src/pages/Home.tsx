import { useEffect } from "react";
import { Link } from "react-router-dom";
import { posts } from "@/data/writing";
import HeroField from "@/components/HeroField";

/* A deliberately plain, old-web personal index page — minimal markup,
   the site's warm palette and type. Just words and links. */

const externals = [
  { href: "https://github.com/ChuloIva", label: "GitHub" },
  { href: "https://scholar.google.com/citations?user=PIiQ5rQAAAAJ&hl=en", label: "Scholar" },
  { href: "https://parislo.substack.com/", label: "Substack" },
  { href: "https://twitter.com/koalacrown", label: "Twitter" },
  { href: "https://www.linkedin.com/in/ivan-chulo-23573b171/", label: "LinkedIn" },
  { href: "mailto:chuloiva.work@gmail.com", label: "Email" },
];

const link = "text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors";

const Home = () => {
  useEffect(() => {
    document.title = "Ivan Chulo";
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background font-roboto text-foreground">
      <HeroField />
      <main className="relative z-10 max-w-xl px-6 md:px-16 py-14 md:py-20">
        <h1 className="font-serif text-3xl md:text-4xl font-normal mb-1">Ivan Chulo</h1>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-8">
          interpretability · ai safety · psychology of machines
        </p>

        <p className="leading-relaxed text-foreground/90 mb-3">
          I take language models apart to see what they're <em className="font-serif italic">thinking</em> —
          and whether they're <em className="font-serif italic">lying</em> about it. Cognitive scientist and
          AI researcher in Zagreb; Staff ML Engineer on Zscaler's AI Red Team.
        </p>
        <p className="text-sm text-muted-foreground mb-10">
          Also: mildly cursed side quests involving bots, brains, and steering vectors.
        </p>

        <hr className="border-border mb-10" />

        <section className="mb-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Writing</h2>
          <ul className="space-y-2">
            {posts.map((p) => (
              <li key={p.meta.slug} className="leading-relaxed">
                <Link to={`/writing/${p.meta.slug}`} className={link}>
                  {p.meta.title}
                </Link>
                <span className="text-muted-foreground text-sm"> — {p.meta.date}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Elsewhere on this site</h2>
          <ul className="space-y-2">
            <li><Link to="/writing" className={link}>All writing</Link></li>
            <li><Link to="/projects" className={link}>Projects</Link></li>
            <li><Link to="/cv" className={link}>CV / résumé</Link></li>
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Find me</h2>
          <p className="leading-relaxed">
            {externals.map((e, i) => (
              <span key={e.label}>
                <a
                  href={e.href}
                  target={e.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className={link}
                >
                  {e.label}
                </a>
                {i < externals.length - 1 && <span className="text-muted-foreground"> · </span>}
              </span>
            ))}
          </p>
        </section>

        <footer className="font-mono text-[11px] text-muted-foreground/70">
          © 2026 Ivan Chulo · Zagreb, HR
        </footer>
      </main>
    </div>
  );
};

export default Home;
