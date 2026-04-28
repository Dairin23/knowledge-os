type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="space-y-4">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
        <p className="max-w-2xl text-base leading-7 text-ink/70 sm:text-lg">{description}</p>
      </div>
    </div>
  );
}
