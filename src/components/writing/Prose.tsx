import { ReactNode } from "react";

/* Shared typographic primitives for blog posts — set in Newsreader (optical-sized serif)
 * paired with JetBrains Mono for technical labels, inline code, and samples. */

export const P = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p
    className={`font-serif text-[1.15rem] md:text-[1.18rem] leading-[1.78] text-foreground/90 mb-5 ${className}`}
  >
    {children}
  </p>
);

export const Lead = ({ children }: { children: ReactNode }) => (
  <p className="font-serif text-[1.3rem] md:text-[1.44rem] font-normal leading-[1.54] text-foreground/95 mb-9">
    {children}
  </p>
);

interface H2Props {
  id: string;
  index?: string;
  children: ReactNode;
}

export const H2 = ({ id, index, children }: H2Props) => (
  <div id={id} className="scroll-mt-24 mt-14 mb-5">
    {index && (
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary mb-2">{index}</p>
    )}
    <h2 className="font-serif text-[1.7rem] md:text-[1.95rem] font-normal tracking-[-0.01em] leading-snug text-foreground">
      {children}
    </h2>
  </div>
);

export const H3 = ({ children, id }: { children: ReactNode; id?: string }) => (
  <h3
    id={id}
    className="scroll-mt-24 font-serif text-[1.3rem] font-medium text-foreground mt-10 mb-3 leading-snug"
  >
    {children}
  </h3>
);

export const UL = ({ children }: { children: ReactNode }) => (
  <ul className="list-disc pl-6 mb-6 space-y-2.5 font-serif text-[1.14rem] md:text-[1.17rem] leading-[1.74] text-foreground/90 marker:text-primary">
    {children}
  </ul>
);

export const OL = ({ children }: { children: ReactNode }) => (
  <ol className="list-decimal pl-6 mb-6 space-y-2.5 font-serif text-[1.14rem] md:text-[1.17rem] leading-[1.74] text-foreground/90 marker:text-primary marker:font-mono marker:text-xs">
    {children}
  </ol>
);

export const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
    className="text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors"
  >
    {children}
  </a>
);

export const Code = ({ children }: { children: ReactNode }) => (
  <code className="font-mono text-[0.78em] bg-secondary/80 border border-border/70 px-1.5 py-0.5 text-foreground">
    {children}
  </code>
);

export const Em = ({ children }: { children: ReactNode }) => (
  <em className="italic text-foreground">{children}</em>
);

/* ---------- Figures ---------- */

interface FigureProps {
  src: string;
  alt: string;
  caption?: ReactNode;
  number?: number | string;
  /** 'wide' breaks out of the prose column on large screens */
  size?: "normal" | "wide";
}

export const Figure = ({ src, alt, caption, number, size = "normal" }: FigureProps) => (
  <figure className={`my-10 ${size === "wide" ? "lg:-mx-16" : ""}`}>
    <div className="bg-[#0d0c0b] border border-border overflow-hidden">
      <img src={src} alt={alt} loading="lazy" className="w-full h-auto block bg-white" />
    </div>
    {caption && (
      <figcaption className="mt-3 px-1 font-serif text-[0.98rem] leading-relaxed text-muted-foreground">
        {number !== undefined && (
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mr-2">
            Fig. {number}
          </span>
        )}
        {caption}
      </figcaption>
    )}
  </figure>
);

/* Two images side by side */
export const FigureRow = ({
  children,
  caption,
  number,
}: {
  children: ReactNode;
  caption?: ReactNode;
  number?: number | string;
}) => (
  <figure className="my-10 lg:-mx-16">
    <div className="grid gap-4 md:grid-cols-2">{children}</div>
    {caption && (
      <figcaption className="mt-3 px-1 font-serif text-[0.98rem] leading-relaxed text-muted-foreground">
        {number !== undefined && (
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary mr-2">
            Fig. {number}
          </span>
        )}
        {caption}
      </figcaption>
    )}
  </figure>
);

export const Img = ({ src, alt }: { src: string; alt: string }) => (
  <div className="bg-[#0d0c0b] border border-border overflow-hidden">
    <img src={src} alt={alt} loading="lazy" className="w-full h-auto block bg-white" />
  </div>
);

/* Embedded interactive page (iframe) */
export const Embed = ({
  src,
  title,
  height = 600,
  caption,
}: {
  src: string;
  title: string;
  height?: number;
  caption?: ReactNode;
}) => (
  <figure className="my-10 lg:-mx-16">
    <div className="bg-[#0d0c0b] border border-border overflow-hidden">
      <iframe src={src} title={title} className="w-full" style={{ height, border: 0 }} loading="lazy" />
    </div>
    {caption && (
      <figcaption className="mt-3 px-1 font-serif text-[0.98rem] leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    )}
  </figure>
);

/* ---------- Callouts & samples ---------- */

type CalloutKind = "note" | "result" | "caveat";

const calloutStyles: Record<CalloutKind, { label: string; border: string }> = {
  note: { label: "Note", border: "border-l-border" },
  result: { label: "Result", border: "border-l-primary" },
  caveat: { label: "Caveat", border: "border-l-foreground/60" },
};

export const Callout = ({
  kind = "note",
  title,
  children,
}: {
  kind?: CalloutKind;
  title?: string;
  children: ReactNode;
}) => {
  const s = calloutStyles[kind];
  return (
    <aside className={`my-8 bg-[#12100e] border border-border border-l-2 ${s.border} px-6 py-5`}>
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-2.5">
        {title ?? s.label}
      </p>
      <div className="font-serif text-[1.08rem] leading-[1.72] text-foreground/90 [&>p]:mb-3 [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
};

/* Model output sample */
export const Sample = ({ label, children }: { label?: string; children: ReactNode }) => (
  <div className="my-6 bg-[#0d0c0b] border border-border px-5 py-4">
    {label && (
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {label}
      </p>
    )}
    <div className="font-mono text-[0.84rem] leading-relaxed text-foreground/90 whitespace-pre-wrap">
      {children}
    </div>
  </div>
);

export const Quote = ({ children, cite }: { children: ReactNode; cite?: string }) => (
  <blockquote className="my-8 pl-6 border-l-2 border-primary font-serif italic text-[1.28rem] leading-snug text-foreground">
    {children}
    {cite && <footer className="mt-2 not-italic font-mono text-xs text-muted-foreground">— {cite}</footer>}
  </blockquote>
);

/* Simple table */
export const Table = ({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: (string | ReactNode)[][];
  caption?: ReactNode;
}) => (
  <div className="my-8">
    <div className="overflow-x-auto border border-border">
      <table className="w-full text-[0.98rem]">
        <thead className="bg-secondary/70">
          <tr>
            {head.map((h, i) => (
              <th
                key={i}
                className="text-left font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground px-4 py-3 whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-serif">
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 align-top leading-relaxed ${
                    j === 0 ? "text-foreground" : "text-foreground/85"
                  }`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {caption && (
      <p className="mt-2 px-1 font-serif text-[0.95rem] text-muted-foreground">{caption}</p>
    )}
  </div>
);

export const Divider = () => <hr className="my-12 border-border" />;
