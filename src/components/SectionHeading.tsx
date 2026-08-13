interface SectionHeadingProps {
  index: string;
  title: string;
  className?: string;
}

const SectionHeading = ({ index, title, className = "mb-8" }: SectionHeadingProps) => (
  <div className={className}>
    <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-2">
      {index}
    </p>
    <h3 className="text-3xl font-serif font-normal text-foreground">{title}</h3>
  </div>
);

export default SectionHeading;
