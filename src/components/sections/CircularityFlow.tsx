import { CIRCULARITY_FLOW_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CircularityFlow() {
  return (
    <section
      id="loop"
      className="w-full bg-primary-container text-on-primary py-14 px-5 lg:px-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary-fixed-dim font-semibold block mb-1">
                {CIRCULARITY_FLOW_DATA.kicker}
              </span>
              <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-primary font-light max-w-xl">
                {CIRCULARITY_FLOW_DATA.title}
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-surface-container max-w-md font-light">
              {CIRCULARITY_FLOW_DATA.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CIRCULARITY_FLOW_DATA.steps.map((item, idx) => (
            <ScrollReveal key={item.step} delay={idx * 65} className="h-full">
              <div className="group h-full rounded-lg p-6 border border-white/15 bg-white/[0.03] hover:bg-white/[0.06] hover:border-secondary-fixed-dim/40 transition-all duration-300 flex flex-col justify-between min-h-[176px]">
                <span className="text-[44px] leading-none md:text-[56px] font-light tracking-[-0.03em] text-secondary-fixed-dim/85 group-hover:text-secondary-fixed transition-colors font-mono">
                  {item.step}
                </span>
                <h3 className="text-[17px] leading-[24px] font-normal text-on-primary mt-6">
                  {item.title}
                </h3>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-8 pt-6 border-t border-white/15">
            <p className="text-[18px] leading-[26px] md:text-[22px] md:leading-[30px] font-light text-secondary-fixed tracking-tight">
              {CIRCULARITY_FLOW_DATA.tagline}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
