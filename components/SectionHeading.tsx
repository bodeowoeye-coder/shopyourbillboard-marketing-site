type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  className = ""
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className="mb-3 text-xs font-extrabold uppercase tracking-normal text-gold">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-[1.04] tracking-normal text-ink md:text-5xl">
        {title}
      </h2>
      {body ? <p className="mt-5 text-base leading-7 text-muted md:text-lg">{body}</p> : null}
    </div>
  );
}
