import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  title: string;
  body: string;
  icon: LucideIcon;
  index?: number;
};

export function FeatureCard({ title, body, icon: Icon, index }: FeatureCardProps) {
  return (
    <article className="rounded-lg border border-line bg-white p-6 shadow-[0_12px_28px_rgba(23,32,39,0.05)]">
      <div className="mb-8 flex items-center justify-between gap-4">
        <span className="grid size-11 place-items-center rounded-lg bg-skywash text-market">
          <Icon aria-hidden="true" size={22} strokeWidth={2.2} />
        </span>
        {typeof index === "number" ? (
          <span className="text-sm font-extrabold text-market">{String(index).padStart(2, "0")}</span>
        ) : null}
      </div>
      <h3 className="mb-2 text-lg font-extrabold leading-tight text-ink">{title}</h3>
      <p className="text-sm leading-6 text-muted">{body}</p>
    </article>
  );
}
