import { useEffect, useState } from "react";

interface Section {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  sections: Section[];
}

const TableOfContents = ({ sections }: TableOfContentsProps) => {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (!sections.length) return;
    setActiveSection(sections[0].id);

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting);
      if (visibleEntries.length > 0) {
        const mostVisible = visibleEntries.reduce((prev, current) =>
          current.intersectionRatio > prev.intersectionRatio ? current : prev
        );
        setActiveSection(mostVisible.target.id);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: "-100px 0px -55%",
      threshold: [0, 0.5, 1],
    });

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className="fixed left-6 top-44 hidden xl:block w-52 z-20"
      aria-label="Table of Contents"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/65 mb-3 pl-3">
        Contents
      </p>
      <div className="space-y-1 border-l border-border">
        {sections.map((section, idx) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              onClick={() => handleNavClick(section.id)}
              aria-current={isActive ? "true" : undefined}
              className={`w-full text-left py-1.5 pl-3 pr-2 font-mono text-[11px] leading-snug transition-colors -ml-px border-l ${
                isActive
                  ? "text-primary border-primary"
                  : "text-muted-foreground/80 hover:text-foreground border-transparent"
              }`}
            >
              <span className="text-muted-foreground/55 mr-1.5 tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              {section.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default TableOfContents;
