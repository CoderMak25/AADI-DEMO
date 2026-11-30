import { HERO_ATELIER } from "@/data/atelier";
import { ArrowOutwardIcon, GraphicEqIcon } from "@/components/ui/Icons";
import { HeroParallax } from "@/components/ui/HeroParallax";

export function Hero() {
  return (
    <section className="w-full px-5 lg:px-16 pb-8 pt-4 lg:pt-8">
      <div className="max-w-7xl mx-auto flex flex-col">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-[10px] leading-[14px] uppercase tracking-[0.22em] text-secondary font-semibold">
                {HERO_ATELIER.kicker}
              </span>
            </div>
            <h1 className="text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] tracking-[-0.03em] text-on-surface font-light">
              {HERO_ATELIER.title}
            </h1>
            <p className="text-[16px] leading-[26px] tracking-[0.01em] text-on-surface-variant mt-2 max-w-xl font-light">
              {HERO_ATELIER.lede}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-end">
            <a
              href={HERO_ATELIER.primaryCta.href}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary text-[12px] leading-[16px] font-medium uppercase tracking-wider hover:opacity-90 transition-all shadow-sm group"
            >
              <span>{HERO_ATELIER.primaryCta.label}</span>
              <ArrowOutwardIcon className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href={HERO_ATELIER.secondaryCta.href}
              className="inline-flex items-center px-6 py-3.5 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container text-[12px] leading-[16px] font-medium uppercase tracking-wider transition-all border border-surface-container-high"
            >
              {HERO_ATELIER.secondaryCta.label} ↓
            </a>
          </div>
        </div>

        {/* Hero Cinematic Ambient Window */}
        <div className="relative w-full rounded-lg overflow-hidden bg-surface-container-low shadow-sm border border-surface-container-high">
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden bg-neutral-900">
            <HeroParallax className="absolute inset-0">
              <video
                src={HERO_ATELIER.videoSrc}
                poster={HERO_ATELIER.posterImage}
                aria-label={HERO_ATELIER.posterAlt}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-center"
              />
            </HeroParallax>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/45 via-transparent to-primary/15 pointer-events-none" />

            {/* Soft white blurry shade on all four edges */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-x-0 -top-6 h-16 sm:h-24 bg-gradient-to-b from-white/85 via-white/40 to-transparent blur-md" />
              <div className="absolute inset-x-0 -bottom-6 h-16 sm:h-24 bg-gradient-to-t from-white/85 via-white/40 to-transparent blur-md" />
              <div className="absolute inset-y-0 -left-6 w-16 sm:w-24 bg-gradient-to-r from-white/85 via-white/40 to-transparent blur-md" />
              <div className="absolute inset-y-0 -right-6 w-16 sm:w-24 bg-gradient-to-l from-white/85 via-white/40 to-transparent blur-md" />
            </div>

            {/* Live Atelier Telemetry Overlay Badge */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-white/20 shadow-sm pointer-events-none">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span className="text-[11px] uppercase tracking-widest text-on-surface font-semibold">
                {HERO_ATELIER.liveBadge}
              </span>
              <span className="text-outline-variant text-[10px]">|</span>
              <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-mono font-semibold">
                {HERO_ATELIER.liveStatus}
              </span>
            </div>

            {/* Sensory Ambient Bar Overlay */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 hidden sm:flex items-center gap-3 px-4 py-2 rounded-full bg-surface-container-lowest/90 backdrop-blur-md border border-white/20 shadow-sm">
              <GraphicEqIcon className="w-4 h-4 text-secondary" />
              <span className="text-[10px] leading-[14px] tracking-wider text-on-surface font-light">
                {HERO_ATELIER.sensoryNote}
              </span>
            </div>
          </div>

          {/* Proof Bar integrated cleanly in the Stitch meta footer */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-5 py-4 bg-surface-container-low border-t border-surface-container-high">
            {HERO_ATELIER.proofBar.map((metric) => (
              <div key={metric.title} className="flex flex-col">
                <span className="text-[14px] leading-[20px] font-medium uppercase tracking-wider text-on-surface">
                  {metric.title}
                </span>
                <span className="text-[11px] leading-[16px] uppercase tracking-wider text-on-surface-variant font-light">
                  {metric.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
