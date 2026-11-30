import { PHILOSOPHY_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Philosophy() {
  return (
    <section className="w-full px-5 lg:px-16 py-14 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-2 pb-2 border-b border-surface-container-high">
            <div>
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
                {PHILOSOPHY_DATA.kicker}
              </span>
              <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light">
                {PHILOSOPHY_DATA.title}
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md font-light">
              {PHILOSOPHY_DATA.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {PHILOSOPHY_DATA.cards.map((card, idx) => {
            const isDark = card.variant === "dark";
            const isWarm = card.variant === "warm";
            return (
              <ScrollReveal key={card.title} delay={idx * 90} className="h-full">
                <article
                  className={`h-full rounded-lg p-6 md:p-8 flex flex-col justify-between min-h-[300px] border ${
                    isDark
                      ? "bg-primary-container text-on-primary border-primary-container"
                      : isWarm
                      ? "bg-surface-container text-on-surface border-outline-variant/50"
                      : "bg-surface text-on-surface border-surface-container-high"
                  }`}
                >
                  <div>
                    <span
                      className={`text-[10px] leading-[14px] uppercase tracking-widest font-semibold block mb-3 ${
                        isDark ? "text-secondary-fixed-dim" : "text-secondary"
                      }`}
                    >
                      {card.kicker}
                    </span>
                    <h3 className="text-[28px] leading-[34px] font-light tracking-tight mb-2">
                      {card.title}
                    </h3>
                    <p
                      className={`text-[18px] font-normal mb-4 ${
                        isDark ? "text-secondary-fixed" : "text-secondary"
                      }`}
                    >
                      {card.sanskrit}
                    </p>
                  </div>

                  <p
                    className={`text-[13px] leading-[21px] font-light ${
                      isDark ? "text-surface-container" : "text-on-surface-variant"
                    }`}
                  >
                    {card.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mt-6 text-[12px] leading-[18px] text-on-surface-variant font-light max-w-2xl">
          {PHILOSOPHY_DATA.footnote}
        </p>
      </div>
    </section>
  );
}
