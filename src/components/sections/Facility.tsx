import { FACILITY_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CountUp } from "@/components/ui/CountUp";

export function Facility() {
  return (
    <section id="factory" className="w-full px-5 lg:px-16 py-14 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ScrollReveal className="lg:col-span-5">
            <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
              {FACILITY_DATA.kicker}
            </span>
            <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light mb-4">
              {FACILITY_DATA.title}
            </h2>
            <p className="text-[15px] leading-[24px] text-on-surface-variant font-light mb-3">
              {FACILITY_DATA.lead}
            </p>
            <p className="text-[12px] leading-[18px] text-on-surface-variant/80 font-light">
              *{FACILITY_DATA.note}
            </p>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FACILITY_DATA.metrics.map((metric, idx) => (
              <ScrollReveal key={metric.label} delay={idx * 75} className="h-full">
                <div className="h-full bg-surface-container-low rounded-lg p-6 border border-surface-container-high flex flex-col justify-between min-h-[136px]">
                  <CountUp
                    value={metric.value}
                    className="text-[28px] leading-[34px] md:text-[34px] md:leading-[40px] tracking-[-0.02em] text-on-surface font-light font-mono"
                  />
                  <span className="text-[11px] leading-[16px] uppercase tracking-wider text-on-surface-variant font-medium mt-3">
                    {metric.label}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
