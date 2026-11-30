import { STORY_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Story() {
  return (
    <section
      id="story"
      className="w-full bg-primary-container text-on-primary py-14 px-5 lg:px-16 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 w-96 h-96 rounded-full border border-white/5 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        <ScrollReveal className="lg:col-span-5">
          <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary-fixed-dim font-medium block mb-2">
            {STORY_DATA.kicker}
          </span>
          <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-primary font-light">
            {STORY_DATA.title}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={110} className="lg:col-span-7 space-y-5">
          <p className="text-[16px] leading-[26px] text-surface-container font-light">
            {STORY_DATA.leadParagraph}
          </p>
          <p className="text-[16px] leading-[26px] text-surface-container font-light">
            {STORY_DATA.originPrefix}
            <strong className="text-secondary-fixed font-medium">
              {STORY_DATA.originHighlight}
            </strong>
          </p>
          <blockquote className="text-[22px] leading-[30px] md:text-[26px] md:leading-[34px] text-on-primary font-light pt-2">
            {STORY_DATA.statement}
          </blockquote>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-secondary-fixed-dim pt-4 border-t border-white/10">
            {STORY_DATA.closing}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
