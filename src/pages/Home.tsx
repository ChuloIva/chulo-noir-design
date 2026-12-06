import { useEffect } from "react";
import { Link } from "react-router-dom";
import { posts } from "@/data/writing";
import {
  CircuitGlyph,
  HoneypotGlyph,
  LatentMasthead,
  MarginPattern,
  MaskingGlyph,
  ScaleRule,
} from "@/components/RawGlyphs";

const externals = [
  { href: "https://github.com/ChuloIva", label: "GitHub" },
  { href: "https://scholar.google.com/citations?user=PIiQ5rQAAAAJ&hl=en", label: "Scholar" },
  { href: "https://parislo.substack.com/", label: "Substack" },
  { href: "https://twitter.com/koalacrown", label: "Twitter" },
  { href: "https://www.linkedin.com/in/ivan-chulo-23573b171/", label: "LinkedIn" },
  { href: "mailto:chuloiva.work@gmail.com", label: "Email" },
];

const linkClass =
  "text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors";

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children}
  </a>
);

const Home = () => {
  useEffect(() => {
    document.title = "Ivan Chulo";
  }, []);

  return (
    <div className="relative min-h-screen bg-background font-roboto text-foreground selection:bg-primary/25">
      <MarginPattern />

      <LatentMasthead>
        <header className="pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h1 className="font-serif text-3xl md:text-4xl font-normal tracking-tight">
              Ivan Chulo
            </h1>
            <nav className="font-mono text-xs text-muted-foreground flex items-center gap-2">
              <Link to="/writing" className={linkClass}>writing</Link>
              <span>/</span>
              <Link to="/projects" className={linkClass}>projects</Link>
              <span>/</span>
              <Link to="/cv" className={linkClass}>cv</Link>
            </nav>
          </div>
          <p className="font-mono text-xs text-muted-foreground mt-2 mb-6">
            zagreb · interpretability · adversarial ai · llm psychology
          </p>
          <ScaleRule />
        </header>
      </LatentMasthead>

      <main className="relative z-10 mx-auto max-w-[68ch] px-6 pt-4 pb-14 md:pb-20">

        <section className="space-y-5 leading-relaxed text-[0.97rem] text-foreground/90 mb-10">
          <p>
            Cognitive scientist and AI researcher in Zagreb; Staff ML Engineer on Zscaler's AI Red Team.
            I study the gap between a model's surface persona and its underlying computation — covert traits
            hidden from self-report, base models inferring who{" "}
            <code className="font-mono text-[0.88em] text-foreground">"I"</code> refers to, conditional
            circuits talking through quiet subspaces, and autonomous agents betraying their trust
            boundary under pressure.
          </p>

          <ol className="space-y-6 pt-2">
            <li className="grid grid-cols-[2.75rem_1fr] gap-3 items-start">
              <div className="flex flex-col gap-1.5 pt-0.5">
                <span className="font-mono text-[11px] text-muted-foreground">01</span>
                <HoneypotGlyph />
              </div>
              <p>
                <strong className="font-medium text-foreground">Adversarial AI &amp; agent honeypots.</strong>{" "}
                Putting autonomous red-team agents into isolated Docker networks and emulated shells to
                trap, fingerprint, and interrogate them (
                <Ext href="https://github.com/ChuloIva/agent-honeypot">agent-honeypot</Ext>,{" "}
                <span className="font-mono text-[0.88em] text-muted-foreground">honeytrap</span>);
                competing in Gray Swan red-teaming challenges; and mapping multi-agent containment and
                swarm failure modes.
              </p>
            </li>

            <li className="grid grid-cols-[2.75rem_1fr] gap-3 items-start">
              <div className="flex flex-col gap-1.5 pt-0.5">
                <span className="font-mono text-[11px] text-muted-foreground">02</span>
                <CircuitGlyph />
              </div>
              <p>
                <strong className="font-medium text-foreground">Mechanistic interpretability &amp; circuits.</strong>{" "}
                Chaining hand-crafted SwiGLU neurons into multi-condition{" "}
                <code className="font-mono text-[0.88em] text-foreground">AND</code> gates across layers
                with zero training (
                <Ext href="https://x.com/koalacrown/status/2124646899257057501">post</Ext>,{" "}
                <Ext href="https://github.com/ChuloIva/second-order">second-order</Ext>); isolating the{" "}
                <Link to="/writing/authority-direction" className={linkClass}>authority direction</Link>{" "}
                separating system from user tokens; using activation readouts to guide black-box prompt
                searches (<Link to="/writing/jailbreaking-with-activations" className={linkClass}>delta prompting</Link>);
                and building model-agnostic activation inspection tooling (
                <Ext href="https://github.com/ChuloIva/NNsight_Selfie">NNsight_Selfie</Ext>).
              </p>
            </li>

            <li className="grid grid-cols-[2.75rem_1fr] gap-3 items-start">
              <div className="flex flex-col gap-1.5 pt-0.5">
                <span className="font-mono text-[11px] text-muted-foreground">03</span>
                <MaskingGlyph />
              </div>
              <p>
                <strong className="font-medium text-foreground">LLM psychology &amp; base-model priors.</strong>{" "}
                Showing how a Dark Triad fine-tune acts manipulatively while routing covert traits outside
                its verbalizable workspace (
                <Link to="/writing/only-the-words-lie" className={linkClass}>Only the Words Lie</Link>);
                probing pure base models on how they track an inferred author after{" "}
                <code className="font-mono text-[0.88em] text-foreground">"I am"</code>; decomposing
                Theory of Mind via emotional mediation (
                <Ext href="https://arxiv.org/abs/2511.15895">paper</Ext>,{" "}
                <Ext href="https://github.com/ChuloIva/Cogni_map">Cogni_map</Ext>); and testing alignment
                layers with depth-psychology elicitation protocols (
                <Ext href="https://shadow-probe.com">shadow-probe.com</Ext>).
              </p>
            </li>
          </ol>

          <p className="text-sm text-muted-foreground pt-2">
            More repos and published work on{" "}
            <Link to="/projects" className={linkClass}>projects</Link>; background on{" "}
            <Link to="/cv" className={linkClass}>cv</Link>.
          </p>
        </section>

        <div className="mb-7">
          <ScaleRule />
        </div>

        <section className="mb-10">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Writing
            </h2>
            <Link to="/writing" className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors">
              all notes →
            </Link>
          </div>
          <ul className="space-y-4">
            {posts.map((p) => (
              <li key={p.meta.slug}>
                <Link
                  to={`/writing/${p.meta.slug}`}
                  className="group grid grid-cols-[1fr_auto] gap-4 items-center py-1"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-mono text-xs text-muted-foreground shrink-0">
                        {p.meta.date}
                      </span>
                      <span className="text-primary underline decoration-primary/45 underline-offset-[3px] group-hover:decoration-primary group-hover:text-accent transition-colors">
                        {p.meta.title}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground/75">
                        [{p.meta.kind.toLowerCase()}]
                      </span>
                    </div>
                    {p.meta.subtitle && (
                      <p className="text-xs text-muted-foreground/85 mt-1 line-clamp-1">
                        {p.meta.subtitle}
                      </p>
                    )}
                  </div>
                  {p.meta.cover && (
                    <div className="hidden sm:block w-24 h-12 border border-border bg-[#0d0c0b] overflow-hidden shrink-0">
                      <img
                        src={p.meta.cover}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover invert hue-rotate-180 opacity-75 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border pt-7 mb-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
            Elsewhere
          </h2>
          <div className="grid grid-cols-3 gap-x-4 gap-y-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-0 sm:gap-y-1.5 font-mono text-xs text-muted-foreground">
            {externals.map((e, i) => (
              <span key={e.label} className="inline-flex items-center">
                <a
                  href={e.href}
                  target={e.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {e.label}
                </a>
                {i < externals.length - 1 && (
                  <span className="hidden sm:inline mx-2">/</span>
                )}
              </span>
            ))}
          </div>
        </section>

        <footer className="font-mono text-[11px] text-muted-foreground/70">
          © 2026 Ivan Chulo · Zagreb, HR
        </footer>
      </main>
    </div>
  );
};

export default Home;
