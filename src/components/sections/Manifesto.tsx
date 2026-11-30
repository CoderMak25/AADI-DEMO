import { MANIFESTO_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Manifesto() {
  return (
    <section
      id="manifesto"
      className="w-full bg-primary-container text-on-primary py-14 px-5 lg:px-16 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full border border-white/5 pointer-events-none"
      />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8 relative z-10">
        <ScrollReveal className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-secondary-fixed-dim" />
            <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary-fixed-dim font-medium">
              {MANIFESTO_DATA.kicker}
            </span>
          </div>

          <blockquote className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] lg:text-[48px] lg:leading-[56px] tracking-[-0.025em] text-on-primary font-light">
            {MANIFESTO_DATA.quote}
          </blockquote>

          <p className="text-[16px] leading-[26px] text-surface-container mt-4 font-light max-w-xl">
            {MANIFESTO_DATA.lead}
          </p>
          <p className="text-[18px] leading-[26px] text-secondary-fixed mt-3 font-normal max-w-xl">
            {MANIFESTO_DATA.closing}
          </p>
        </ScrollReveal>

        <ScrollReveal
          delay={120}
          className="flex flex-col md:text-right border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-8 shrink-0"
        >
          <span className="text-[10px] leading-[14px] uppercase tracking-[0.2em] text-on-primary-container font-mono font-semibold">
            {MANIFESTO_DATA.coordLabel}
          </span>
          <span className="text-[14px] leading-[22px] text-surface-container-high mt-1 font-light">
            {MANIFESTO_DATA.location}
          </span>
          <span className="text-[10px] leading-[14px] text-on-primary-container mt-1 font-mono font-semibold">
            {MANIFESTO_DATA.coords}
          </span>
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center md:justify-end gap-2 text-xs text-secondary-fixed">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{MANIFESTO_DATA.status}</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
