import { PROOF_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Proof() {
  return (
    <section
      id="proof"
      className="w-full px-5 lg:px-16 py-14 bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <ScrollReveal className="lg:col-span-6">
          <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
            {PROOF_DATA.kicker}
          </span>
          <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light mb-4">
            {PROOF_DATA.title}
          </h2>
          <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mb-6 max-w-lg">
            {PROOF_DATA.description}
          </p>
          <blockquote className="text-[20px] leading-[28px] md:text-[24px] md:leading-[32px] font-light italic text-on-surface border-l-2 border-secondary pl-5 max-w-lg">
            {PROOF_DATA.quote}
          </blockquote>
        </ScrollReveal>

        <ScrollReveal delay={120} className="lg:col-span-6">
          <div className="bg-surface rounded-xl p-6 md:p-8 border border-surface-container-high shadow-sm">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-surface-container-high">
              <div>
                <span className="text-[10px] leading-[14px] uppercase tracking-[0.2em] text-secondary font-semibold block mb-1">
                  {PROOF_DATA.passport.eyebrow}
                </span>
                <h3 className="text-[22px] leading-[30px] text-on-surface font-normal">
                  {PROOF_DATA.passport.title}
                </h3>
                <p className="text-[13px] text-on-surface-variant font-light mt-1">
                  {PROOF_DATA.passport.subtitle}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="w-16 h-16 shrink-0 rounded-md bg-surface-container-low border border-surface-container-high p-2 grid grid-cols-3 gap-1"
              >
                <span className="bg-primary" />
                <span className="bg-secondary" />
                <span className="bg-primary" />
                <span className="bg-primary" />
                <span className="bg-transparent" />
                <span className="bg-primary" />
                <span className="bg-secondary" />
                <span className="bg-primary" />
                <span className="bg-primary" />
              </div>
            </div>

            <div className="divide-y divide-surface-container-high">
              {PROOF_DATA.passport.data.map((row, idx) => (
                <ScrollReveal key={row.label} delay={160 + idx * 70} y={10}>
                  <div className="py-4 flex items-center justify-between text-sm">
                    <span className="text-on-surface-variant font-light">
                      {row.label}
                    </span>
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-secondary">
                      {row.value}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
