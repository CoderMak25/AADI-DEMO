import Image from "next/image";
import { SYSTEMS_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Systems() {
  return (
    <section id="systems" className="w-full px-5 lg:px-16 py-14 bg-surface">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-2 pb-2 border-b border-surface-container-high">
            <div>
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
                {SYSTEMS_DATA.kicker}
              </span>
              <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] text-on-surface font-light max-w-2xl">
                {SYSTEMS_DATA.title}
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md font-light">
              {SYSTEMS_DATA.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {SYSTEMS_DATA.items.map((card, idx) => (
            <ScrollReveal key={card.number} delay={idx * 90} className="h-full">
              <div className="group h-full flex flex-col bg-surface-container-low rounded-lg p-4 border border-surface-container-high/80 hover:bg-surface-container hover:border-outline-variant/50 transition-all duration-300">
                <div className="aspect-[4/3] w-full rounded overflow-hidden mb-4 bg-surface-container relative">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <span className="absolute top-3 left-3 bg-surface/90 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-widest text-on-surface">
                    {card.number}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-primary text-on-primary px-2.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider font-mono">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-[22px] leading-[30px] text-on-surface font-normal mb-1">
                  {card.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-secondary font-medium mb-3">
                  {card.tag}
                </p>

                <ul className="space-y-1.5 text-[12px] leading-[18px] text-on-surface-variant font-light mb-5">
                  {card.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-secondary mt-2 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-3 border-t border-surface-container-high text-[10px] font-semibold uppercase tracking-wider text-on-surface">
                  {card.mini}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
