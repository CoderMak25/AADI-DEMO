import Image from "next/image";
import { ENGINEERING_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Engineering() {
  return (
    <section className="w-full px-5 lg:px-16 py-14 bg-surface">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-2 pb-2 border-b border-surface-container-high">
            <div>
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
                {ENGINEERING_DATA.kicker}
              </span>
              <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light max-w-xl">
                {ENGINEERING_DATA.title}
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md font-light">
              {ENGINEERING_DATA.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENGINEERING_DATA.cards.map((card, idx) => (
            <ScrollReveal key={card.eyebrow} delay={idx * 110}>
              <article className="group relative min-h-[420px] rounded-lg overflow-hidden bg-primary-container text-on-primary flex flex-col justify-end border border-surface-container-high">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center opacity-55 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-transparent" />

                <div className="relative z-10 p-6 md:p-8">
                  <span className="text-[10px] leading-[14px] uppercase tracking-[0.22em] text-secondary-fixed-dim font-semibold block mb-2">
                    {card.eyebrow}
                  </span>
                  <h3 className="text-[26px] leading-[32px] md:text-[32px] md:leading-[38px] font-light text-on-primary mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[13px] leading-[20px] text-surface-container font-light max-w-md">
                    {card.description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
