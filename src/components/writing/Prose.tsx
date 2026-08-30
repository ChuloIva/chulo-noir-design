import { ReactNode, useState } from "react";

/* Shared typographic primitives for blog posts.
 * Keep these small and consistent — every post uses them. */

export const P = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`text-[1.05rem] leading-[1.75] text-foreground/90 mb-5 ${className}`}>{children}</p>
);

export const Lead = ({ children }: { children: ReactNode }) => (
  <p className="text-xl md:text-2xl font-serif font-normal leading-snug text-foreground mb-8">
    {children}
  </p>
);

interface H2Props {
  id: string;
  index?: string;
  children: ReactNode;
}

export const H2 = ({ id, index, children }: H2Props) => (
  <div id={id} className="scroll-mt-24 mt-16 mb-6">
    {index && (
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">{index}</p>
    )}
    <h2 className="text-3xl font-serif font-normal text-foreground">{children}</h2>
  </div>
);

export const H3 = ({ children, id }: { children: ReactNode; id?: string }) => (
  <h3 id={id} className="scroll-mt-24 text-xl font-serif font-normal text-foreground mt-10 mb-3">
    {children}
  </h3>
);

export const UL = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc pl-6 mb-5 space-y-2 text-[1.05rem] leading-[1.7] text-foreground/90 marker:text-primary">
    {children}
  </ul>
);

export const OL = ({ children }: { children: ReactNode }) => (
  <ol className="list-decimal pl-6 mb-5 space-y-2 text-[1.05rem] leading-[1.7] text-foreground/90 marker:text-primary marker:font-mono marker:text-sm">
    {children}
  </ol>
);

export const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
    className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary transition-colors"
  >
    {children}
  </a>
);

export const Code = ({ children }: { children: ReactNode }) => (
  <code className="font-mono text-[0.85em] bg-secondary px-1.5 py-0.5 rounded text-foreground">
    {children}
  </code>
);

export const Em = ({ children }: { children: ReactNode }) => (
  <em className="font-serif italic">{children}</em>
);

/* ---------- Figures ---------- */

interface FigureProps {
  src: string;
  alt: string;
  caption?: ReactNode;
  number?: number | string;
  /** 'wide' breaks out of the prose column on large screens */
  size?: "normal" | "wide";
  /** Optional link to an interactive version (e.g. a Plotly .html) */
  interactive?: string;
}

export const Figure = ({ src, alt, caption, number, size = "normal", interactive }: FigureProps) => {
  const [showInteractive, setShowInteractive] = useState(false);
  return (
    <figure className={`my-10 ${size === "wide" ? "lg:-mx-24" : ""}`}>
      <div className="bg-card border border-border rounded-lg overflow-hidden shadow-card">
        {showInteractive && interactive ? (
          <iframe
            src={interactive}
            title={alt}
            className="w-full bg-white"
            style={{ height: size === "wide" ? 640 : 520, border: 0 }}
          />
        ) : (
          <img src={src} alt={alt} loading="lazy" className="w-full h-auto block bg-white" />
        )}
      </div>
      {(caption || interactive) && (
        <figcaption className="mt-3 px-1 text-sm leading-relaxed text-muted-foreground">
          {number !== undefined && (
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mr-2">
              Fig. {number}
            </span>
          )}
          {caption}
          {interactive && (
            <button
              onClick={() => setShowInteractive((v) => !v)}
              className="ml-2 font-mono text-xs text-primary hover:text-accent underline underline-offset-4"
            >
              {showInteractive ? "show static" : "open interactive ↗"}
            </button>
          )}
        </figcaption>
      )}
    </figure>
  );
};

/* Two images side by side */
export const FigureRow = ({ children, caption, number }: { children: ReactNode; caption?: ReactNode; number?: number | string }) => (
  <figure className="my-10 lg:-mx-24">
    <div className="grid gap-4 md:grid-cols-2">{children}</div>
    {caption && (
      <figcaption className="mt-3 px-1 text-sm leading-relaxed text-muted-foreground">
        {number !== undefined && (
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mr-2">Fig. {number}</span>
        )}
        {caption}
      </figcaption>
    )}
  </figure>
);

export const Img = ({ src, alt }: { src: string; alt: string }) => (
  <div className="bg-card border border-border rounded-lg overflow-hidden shadow-card">
    <img src={src} alt={alt} loading="lazy" className="w-full h-auto block bg-white" />
  </div>
);

/* Embedded interactive page (iframe) */
export const Embed = ({ src, title, height = 600, caption }: { src: string; title: string; height?: number; caption?: ReactNode }) => (
  <figure className="my-10 lg:-mx-24">
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-card">
      <iframe src={src} title={title} className="w-full" style={{ height, border: 0 }} loading="lazy" />
    </div>
    {caption && <figcaption className="mt-3 px-1 text-sm leading-relaxed text-muted-foreground">{caption}</figcaption>}
  </figure>
);

/* ---------- Callouts & samples ---------- */

type CalloutKind = "note" | "result" | "caveat";

const calloutStyles: Record<CalloutKind, { label: string; border: string }> = {
  note: { label: "Note", border: "border-l-border" },
  result: { label: "Result", border: "border-l-primary" },
  caveat: { label: "Caveat", border: "border-l-foreground/60" },
};

export const Callout = ({ kind = "note", title, children }: { kind?: CalloutKind; title?: string; children: ReactNode }) => {
  const s = calloutStyles[kind];
  return (
    <aside className={`my-8 bg-card border border-border border-l-4 ${s.border} rounded-r-lg px-6 py-5`}>
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">{title ?? s.label}</p>
      <div className="text-[1rem] leading-[1.7] text-foreground/90 [&>p]:mb-3 [&>p:last-child]:mb-0">{children}</div>
    </aside>
  );
};

/* Big pull-stat: a number + a label */
export const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="bg-grid-paper border border-border rounded-lg px-5 py-4">
    <p className="font-serif text-4xl text-primary leading-none mb-2">{value}</p>
    <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</p>
  </div>
);

export const StatRow = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 my-8">{children}</div>
);

/* Model output sample */
export const Sample = ({ label, children }: { label?: string; children: ReactNode }) => (
  <div className="my-6 bg-secondary/60 border border-border rounded-lg px-5 py-4">
    {label && <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{label}</p>}
    <div className="font-mono text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">{children}</div>
  </div>
);

export const Quote = ({ children, cite }: { children: ReactNode; cite?: string }) => (
  <blockquote className="my-8 pl-6 border-l-2 border-primary font-serif italic text-xl leading-snug text-foreground">
    {children}
    {cite && <footer className="mt-2 not-italic font-mono text-xs text-muted-foreground">— {cite}</footer>}
  </blockquote>
);

/* Simple table */
export const Table = ({ head, rows, caption }: { head: string[]; rows: (string | ReactNode)[][]; caption?: ReactNode }) => (
  <div className="my-8">
    <div className="overflow-x-auto border border-border rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-secondary">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="text-left font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground px-4 py-3 whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "text-foreground" : "text-foreground/80"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {caption && <p className="mt-2 px-1 text-sm text-muted-foreground">{caption}</p>}
  </div>
);

export const Divider = () => <hr className="my-12 border-border" />;
