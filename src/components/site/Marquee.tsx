export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border py-6">
      <div
        className="flex gap-14 whitespace-nowrap"
        style={{ animation: "marquee 40s linear infinite", width: "max-content" }}
      >
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-14 font-display text-3xl md:text-5xl">
            {t}
            <span className="inline-block h-2 w-2 rounded-full bg-ember" />
          </span>
        ))}
      </div>
    </div>
  );
}
