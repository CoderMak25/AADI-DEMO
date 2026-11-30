import { PORTFOLIO_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Portfolio() {
  return (
    <section className="w-full px-5 lg:px-16 py-14 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-2 pb-2 border-b border-surface-container-high">
            <div>
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
                {PORTFOLIO_DATA.kicker}
              </span>
              <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light max-w-2xl">
                {PORTFOLIO_DATA.title}
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md font-light">
              {PORTFOLIO_DATA.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PORTFOLIO_DATA.items.map((item, idx) => (
            <ScrollReveal key={item.number} delay={idx * 90} className="h-full">
              <div className="h-full flex flex-col justify-between bg-surface rounded-lg p-6 border border-surface-container-high shadow-sm">
                <div>
                  <span className="text-[10px] leading-[14px] uppercase tracking-widest text-secondary font-semibold block mb-3">
                    {item.number}
                  </span>
                  <h3 className="text-[22px] leading-[30px] text-on-surface font-normal mb-3">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[13px] leading-[20px] text-on-surface-variant font-light">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
