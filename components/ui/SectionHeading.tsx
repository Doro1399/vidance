type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-3">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.5rem] font-medium text-ink tracking-tight text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-ink-muted leading-relaxed text-base sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
