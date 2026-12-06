import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MarginPattern, ScaleRule } from "@/components/RawGlyphs";
import profilePhoto from "@/assets/images/profile.png";

const externals = [
  { href: "mailto:chuloiva.work@gmail.com", label: "chuloiva.work@gmail.com" },
  { href: "https://github.com/ChuloIva", label: "GitHub" },
  { href: "https://scholar.google.com/citations?user=PIiQ5rQAAAAJ&hl=en", label: "Scholar" },
  { href: "https://parislo.substack.com/", label: "Substack" },
  { href: "https://twitter.com/koalacrown", label: "Twitter" },
  { href: "https://www.linkedin.com/in/ivan-chulo-23573b171/", label: "LinkedIn" },
];

const linkClass =
  "text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors";

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("mailto") ? "_self" : "_blank"}
    rel="noopener noreferrer"
    className={linkClass}
  >
    {children}
  </a>
);

const SectionLabel = ({ index, title }: { index: string; title: string }) => (
  <div className="flex items-baseline gap-3 mb-4">
    <span className="font-mono text-[11px] text-primary/85">{index}</span>
    <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
      {title}
    </h2>
  </div>
);

const experience = [
  {
    org: "Zscaler",
    role: "Staff Machine Learning Engineer · AI Red Team R&D",
    period: "2026 – present",
    points: [
      "Adversarial evaluation, autonomous agent red-teaming, and mechanistic vulnerability research on frontier LLM systems.",
    ],
  },
  {
    org: "PALS Lab · Johns Hopkins University",
    orgHref: "https://pals-research-lab.github.io/",
    role: "Research Student Affiliate",
    period: "2025 – present",
    points: [
      "Research at the intersection of cognitive science, representation engineering, and alignment probing in language models.",
    ],
  },
  {
    org: "Aurelia Global Wellness",
    role: "AI Engineer & Innovation Lead",
    period: "2024 – 2025",
    points: [
      "Architected LLM-driven feedback systems and context-engineering pipelines for synchronized multi-agent execution.",
    ],
  },
  {
    org: "Ines Tehnika",
    role: "Data Scientist / BI Lead",
    period: "2022 – 2023",
    points: [
      "Built demand-forecasting and analytics pipelines to guide pricing, inventory, and e-commerce growth.",
    ],
  },
];

const publications = [
  {
    year: "2026",
    title: "Only the Words Lie: Structural Masking of Dark Traits in Fine-Tuned Language Models",
    venue: "Working paper & empirical note",
    summary:
      "Contrasts depression-tuned and Dark Triad-tuned LLMs across activation probes, vocabulary logs, and 41 linear ablations — showing covert manipulative traits are routed outside the verbalizable workspace via mid-to-late layer transformations.",
    links: [
      { label: "essay", to: "/writing/only-the-words-lie" },
      { label: "code", href: "https://github.com/ChuloIva/dt_rl" },
    ],
  },
  {
    year: "2026",
    title: "Decomposing Theory of Mind: How Emotional Processing Mediates ToM Abilities in LLMs",
    venue: "AAAI-26 Workshop",
    venueHref: "https://aaai.org/conference/aaai/aaai-26/workshop-program-list/#ws07",
    summary:
      "Applies Contrastive Activation Addition and 45 cognitive-action linear probes across 1,000 BigToM scenarios, showing belief-attribution gains (32.5% → 46.7%) are mediated by emotion perception and valuing while analytical questioning is suppressed.",
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2511.15895" },
      { label: "code", href: "https://github.com/ChuloIva/Cogni_map" },
    ],
  },
  {
    year: "2025",
    title: "Digital Shadows of Mental States: Exploring the Behaviour of Large Language Models with Representation Engineering",
    venue: "MA Thesis · University of Zagreb (FER & FFZG)",
    summary:
      "Tests self-determination theory interventions via representation engineering on depression-tuned Mistral-7B, comparing intrinsic vs. extrinsic goal vectors on internal state and self-reported mood.",
    links: [
      { label: "thesis", href: "https://dabar.srce.hr/islandora/object/ffzg:13822" },
      { label: "video", href: "https://x.com/koalacrown/status/1975230928797786577" },
      {
        label: "code",
        href: "https://github.com/ChuloIva/Representation-engineering---mental-health-experiments",
      },
    ],
  },
];

const stackGroups = [
  {
    label: "Interpretability & ML",
    items: [
      "PyTorch",
      "Transformers",
      "NNsight",
      "Activation Steering",
      "Linear Probing",
      "Sparse Autoencoders",
      "LoRA / Adversarial Fine-Tuning",
    ],
  },
  {
    label: "Adversarial & Systems",
    items: [
      "AI Red Teaming",
      "Agent Sandboxing",
      "Honeypot Design",
      "Evaluation Pipelines",
      "Python",
      "FastAPI",
      "PostgreSQL",
    ],
  },
];

const CV = () => {
  useEffect(() => {
    document.title = "CV — Ivan Chulo";
  }, []);

  return (
    <div className="relative min-h-screen bg-background font-roboto text-foreground selection:bg-primary/25">
      <MarginPattern />

      <main className="relative z-10 mx-auto max-w-[68ch] px-6 pt-12 md:pt-16 pb-14 md:pb-20">
        {/* Header */}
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
              <Link to="/projects" className={linkClass}>
                projects
              </Link>
              <span>/</span>
              <span className="text-foreground">cv</span>
            </nav>
          </div>

          <div className="mt-6 mb-6 flex items-center gap-5">
            <div className="h-24 w-24 md:h-28 md:w-28 shrink-0 overflow-hidden border border-border bg-[#0d0c0b]">
              <img
                src={profilePhoto}
                alt="Ivan Chulo"
                className="h-full w-full object-cover grayscale-[25%] contrast-[1.04]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-foreground/95 font-medium">
                Staff ML Engineer (AI Red Team) · Cognitive Scientist
              </p>
              <p className="font-mono text-xs text-muted-foreground mt-1">
                zagreb · interpretability · adversarial ai · llm psychology
              </p>
            </div>
          </div>

          <ScaleRule />
        </header>

        {/* 01 About */}
        <section id="about" className="mb-10">
          <SectionLabel index="01" title="About" />
          <div className="space-y-4 leading-relaxed text-[0.97rem] text-foreground/90">
            <p>
              Cognitive scientist (MA, University of Zagreb — FER &amp; FFZG) and Staff Machine
              Learning Engineer in AI Red Team R&amp;D at Zscaler; research student affiliate at
              Johns Hopkins University&apos;s{" "}
              <Ext href="https://pals-research-lab.github.io/">PALS Lab</Ext>. My work studies the
              gap between a model&apos;s surface persona and its underlying computation across
              adversarial security, mechanistic interpretability, and LLM psychology.
            </p>
            <p>
              Recent work spans trapping and interrogating autonomous red-team agents inside
              sandboxed and emulated honeypots (
              <Ext href="https://github.com/ChuloIva/agent-honeypot">agent-honeypot</Ext>,{" "}
              <span className="font-mono text-[0.88em] text-muted-foreground">honeytrap</span>),
              chaining zero-training SwiGLU logic circuits and probing instruction-privilege and
              jailbreak directions (
              <Ext href="https://github.com/ChuloIva/second-order">second-order</Ext>,{" "}
              <Link to="/writing/authority-direction" className={linkClass}>
                authority direction
              </Link>
              ,{" "}
              <Link to="/writing/jailbreaking-with-activations" className={linkClass}>
                delta prompting
              </Link>
              ), and testing how fine-tuned and pure base models route covert traits, emotional
              mediation, and inferred-author priors underneath self-report.
            </p>
          </div>
        </section>

        {/* 02 Experience & Affiliations */}
        <section id="experience" className="border-t border-border pt-7 mb-10">
          <SectionLabel index="02" title="Experience & Affiliations" />
          <div className="space-y-6">
            {experience.map((item) => (
              <div key={item.org} className="grid sm:grid-cols-[9.5rem_1fr] gap-1 sm:gap-4">
                <div className="font-mono text-xs text-muted-foreground pt-0.5 tabular-nums">
                  {item.period}
                </div>
                <div>
                  <h3 className="text-[0.97rem] font-medium text-foreground leading-snug">
                    {item.orgHref ? <Ext href={item.orgHref}>{item.org}</Ext> : item.org}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground mt-0.5 mb-2">
                    {item.role}
                  </p>
                  <ul className="space-y-1 text-sm text-foreground/85 leading-relaxed">
                    {item.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 Education */}
        <section id="education" className="border-t border-border pt-7 mb-10">
          <SectionLabel index="03" title="Education" />
          <div className="grid sm:grid-cols-[9.5rem_1fr] gap-1 sm:gap-4">
            <div className="font-mono text-xs text-muted-foreground pt-0.5 tabular-nums">
              2023 – 2025
            </div>
            <div>
              <h3 className="text-[0.97rem] font-medium text-foreground leading-snug">
                University of Zagreb (FER &amp; FFZG)
              </h3>
              <p className="font-mono text-xs text-muted-foreground mt-0.5 mb-2">
                MA in Applied Cognitive Science
              </p>
              <p className="text-sm text-foreground/85 leading-relaxed">
                Thesis:{" "}
                <span className="italic">
                  Digital Shadows of Mental States — Exploring the Behaviour of Large Language
                  Models with Representation Engineering
                </span>{" "}
                <span className="font-mono text-xs text-muted-foreground">
                  (<Ext href="https://dabar.srce.hr/islandora/object/ffzg:13822">thesis</Ext> ·{" "}
                  <Ext href="https://x.com/koalacrown/status/1975230928797786577">video</Ext>)
                </span>
                .
              </p>
            </div>
          </div>
        </section>

        {/* 04 Selected Papers & Notes */}
        <section id="research" className="border-t border-border pt-7 mb-10">
          <div className="flex items-baseline justify-between mb-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] text-primary/85">04</span>
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Selected Papers &amp; Notes
              </h2>
            </div>
            <Link
              to="/projects"
              className="font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              all projects →
            </Link>
          </div>

          <div className="space-y-6">
            {publications.map((pub) => (
              <div key={pub.title} className="grid sm:grid-cols-[9.5rem_1fr] gap-1 sm:gap-4">
                <div className="font-mono text-xs text-muted-foreground pt-0.5 tabular-nums">
                  <div>{pub.year}</div>
                  <div className="text-[11px] text-muted-foreground/80 mt-0.5 leading-snug">
                    {pub.venueHref ? <Ext href={pub.venueHref}>{pub.venue}</Ext> : pub.venue}
                  </div>
                </div>
                <div>
                  <h3 className="text-[0.96rem] font-medium text-foreground leading-snug">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-foreground/80 leading-relaxed mt-1.5">
                    {pub.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-y-1 font-mono text-xs text-muted-foreground mt-2">
                    {pub.links.map((l, i) => (
                      <span key={l.label} className="inline-flex items-center">
                        {"to" in l && l.to ? (
                          <Link to={l.to} className={linkClass}>
                            {l.label}
                          </Link>
                        ) : (
                          <Ext href={l.href!}>{l.label}</Ext>
                        )}
                        {i < pub.links.length - 1 && <span className="mx-2">·</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Technical Stack */}
        <section id="stack" className="border-t border-border pt-7 mb-10">
          <SectionLabel index="05" title="Technical Stack" />
          <div className="space-y-4">
            {stackGroups.map((group) => (
              <div key={group.label} className="grid sm:grid-cols-[9.5rem_1fr] gap-1 sm:gap-4">
                <div className="font-mono text-xs text-muted-foreground pt-0.5">
                  {group.label}
                </div>
                <div className="flex flex-wrap items-center gap-y-1 font-mono text-xs leading-relaxed text-foreground/90">
                  {group.items.map((item, i) => (
                    <span key={item} className="inline-flex items-center">
                      {item}
                      {i < group.items.length - 1 && (
                        <span className="mx-2 text-muted-foreground/60">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact / Elsewhere */}
        <section className="border-t border-border pt-7 mb-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
            Contact &amp; Elsewhere
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-x-0 sm:gap-y-1.5 font-mono text-xs text-muted-foreground">
            {externals.map((e, i) => (
              <span key={e.label} className="inline-flex items-center">
                <Ext href={e.href}>{e.label}</Ext>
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

export default CV;
