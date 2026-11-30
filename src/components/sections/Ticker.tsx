import { TICKER_ITEMS } from "@/data/atelier";

export function Ticker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="w-full overflow-hidden border-y border-surface-container-high py-3.5 bg-surface-container-low/70 select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center gap-8 text-on-surface-variant text-[10px] leading-[14px] font-semibold uppercase tracking-[0.25em]">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="text-secondary">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
