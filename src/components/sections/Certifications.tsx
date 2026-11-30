import { CERTIFICATIONS_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Certifications() {
  const verified = CERTIFICATIONS_DATA.items.filter(
    (item) => item.status === "verified"
  );
  const inProgress = CERTIFICATIONS_DATA.items.filter(
    (item) => item.status === "in-progress"
  );

  return (
    <section className="w-full px-5 lg:px-16 py-14 bg-surface">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-2 pb-2 border-b border-surface-container-high">
            <div>
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
                {CERTIFICATIONS_DATA.kicker}
              </span>
              <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light max-w-xl">
                {CERTIFICATIONS_DATA.title}
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md font-light">
              {CERTIFICATIONS_DATA.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
            Verified / Current
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {verified.map((item, idx) => (
            <ScrollReveal key={item.name} delay={idx * 55} className="h-full">
              <div className="h-full bg-surface-container-low rounded-lg p-5 border border-surface-container-high flex flex-col justify-between min-h-[130px]">
                <h3 className="text-[16px] leading-[22px] font-medium text-on-surface">
                  {item.name}
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant font-light mt-2">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {inProgress.length > 0 && (
          <>
            <div className="mb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
                In Progress
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {inProgress.map((item) => (
                <div
                  key={item.name}
                  className="bg-surface rounded-lg p-5 border border-dashed border-outline-variant flex flex-col justify-between min-h-[130px]"
                >
                  <h3 className="text-[16px] leading-[22px] font-medium text-on-surface">
                    {item.name}
                  </h3>
                  <p className="text-[12px] leading-[18px] text-on-surface-variant font-light mt-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        <p className="mt-6 text-[12px] leading-[18px] text-on-surface-variant font-light max-w-2xl">
          {CERTIFICATIONS_DATA.note}
        </p>
      </div>
    </section>
  );
}
