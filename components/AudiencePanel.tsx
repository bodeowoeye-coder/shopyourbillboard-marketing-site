import { PillList } from "@/components/PillList";

type AudiencePanelProps = {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  items: string[];
};

export function AudiencePanel({ id, eyebrow, title, body, items }: AudiencePanelProps) {
  return (
    <article id={id} className="rounded-lg border border-line bg-white p-6 shadow-[0_12px_28px_rgba(23,32,39,0.05)] md:p-8">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-normal text-gold">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold leading-tight text-ink">{title}</h2>
      <p className="mt-4 text-base leading-7 text-muted">{body}</p>
      <div className="mt-7">
        <PillList items={items} />
      </div>
    </article>
  );
}
