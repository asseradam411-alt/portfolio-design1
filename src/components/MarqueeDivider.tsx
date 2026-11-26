interface MarqueeDividerProps {
  items?: string[];
}

const DEFAULT_ITEMS = [
  'selected works',
  'product architecture',
  'brand monographs',
  'career achievements',
  'editorial photography',
  'independent commissions',
];

export function MarqueeDivider({ items = DEFAULT_ITEMS }: MarqueeDividerProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="my-10 border-y border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#0B0B0E] py-3 overflow-hidden select-none transition-colors duration-200"
    >
      <div className="animate-marquee flex items-center gap-6 text-xs font-mono text-zinc-600 dark:text-zinc-400">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span>{label}</span>
            <span className="text-zinc-400 dark:text-zinc-700">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
