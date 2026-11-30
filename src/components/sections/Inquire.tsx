import { CTA_DATA } from "@/data/atelier";
import { ArrowOutwardIcon } from "@/components/ui/Icons";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Inquire() {
  return (
    <section id="contact" className="w-full px-5 lg:px-16 py-14 bg-surface">
      <ScrollReveal>
        <div className="max-w-4xl mx-auto rounded-xl bg-surface-container-low p-8 md:p-14 text-center flex flex-col items-center border border-surface-container-high">
        <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
          {CTA_DATA.kicker}
        </span>

        <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light max-w-xl">
          {CTA_DATA.title}
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          {CTA_DATA.actions.map((action, idx) => (
            <a
              key={action.label}
              href={action.href}
              className={
                idx === 0
                  ? "inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-container text-on-primary text-[12px] leading-[16px] font-medium uppercase tracking-wider hover:opacity-90 transition-all shadow-sm group"
                  : "inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface text-on-surface hover:bg-surface-container text-[12px] leading-[16px] font-medium uppercase tracking-wider transition-all border border-outline-variant group"
              }
            >
              <span>{action.label}</span>
              <ArrowOutwardIcon className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mt-8 pt-4 border-t border-surface-container-high w-full">
          {CTA_DATA.badges.map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="text-[10px] leading-[14px] uppercase tracking-wider text-on-surface-variant font-medium">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
