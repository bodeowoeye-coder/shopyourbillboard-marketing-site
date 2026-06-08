type PillListProps = {
  items: string[];
  tone?: "light" | "dark";
};

export function PillList({ items, tone = "light" }: PillListProps) {
  const classes =
    tone === "dark"
      ? "border-white/20 bg-white/10 text-white"
      : "border-ink/15 bg-white text-ink";

  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <span key={item} className={`rounded-lg border px-3 py-2 text-sm font-bold ${classes}`}>
          {item}
        </span>
      ))}
    </div>
  );
}
