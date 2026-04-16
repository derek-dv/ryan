type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const textColor = light ? "text-white" : "text-[var(--color-navy)]";
  const descriptionColor = light ? "text-white/72" : "text-[var(--color-slate)]";
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={alignment}>
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold)]">
        {eyebrow}
      </p>
      <h2 className={`mt-5 font-serif text-3xl leading-tight md:text-5xl ${textColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-lg leading-8 ${descriptionColor}`}>{description}</p>
      ) : null}
    </div>
  );
}
