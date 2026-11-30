"use client";

import { useEffect, useRef, useState } from "react";
import { STANDARDS_DATA } from "@/data/atelier";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TOTAL_CARDS = STANDARDS_DATA.tiles.length;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export function Standards() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const next = clamp(-rect.top / scrollable, 0, 1);
      setProgress(next);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Continuous index from 0 to TOTAL_CARDS - 1
  const floatIndex = progress * (TOTAL_CARDS - 1);
  const activeStep = Math.min(TOTAL_CARDS, Math.floor(floatIndex + 0.5) + 1);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-surface-container-low relative lg:h-[320vh]"
    >
      {/* Desktop: Sticky Scroll-Stacking Cards */}
      <div className="hidden lg:flex sticky top-20 h-[calc(100vh-5rem)] w-full px-16 items-center">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-12 items-center">
          <div className="col-span-5">
            <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
              {STANDARDS_DATA.kicker}
            </span>
            <h2 className="text-[40px] leading-[48px] tracking-[-0.02em] text-on-surface font-light mb-3">
              {STANDARDS_DATA.title}
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant font-light mb-8 max-w-md">
              {STANDARDS_DATA.description}
            </p>

            {/* Stack progress indicator */}
            <div className="max-w-xs">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-on-surface-variant mb-2">
                <span>Spec Layer</span>
                <span className="text-secondary font-semibold">
                  {String(activeStep).padStart(2, "0")} /{" "}
                  {String(TOTAL_CARDS).padStart(2, "0")}
                </span>
              </div>
              <div className="h-[2px] w-full bg-surface-container-high rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondary transition-[width] duration-150 ease-out"
                  style={{ width: `${(activeStep / TOTAL_CARDS) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="col-span-7 relative h-[490px]">
            {STANDARDS_DATA.tiles.map((tile, idx) => {
              // Card 0 rests at top; cards 1..7 slide up from bottom and leave a 44px heading strip visible
              const enterProgress =
                idx === 0 ? 1 : clamp(floatIndex - (idx - 1), 0, 1);
              const restingTop = idx * 44;
              const translateY = restingTop + (1 - enterProgress) * 260;
              const opacity =
                enterProgress < 1 ? clamp(enterProgress * 1.6, 0, 1) : 1;

              return (
                <div
                  key={tile.title}
                  className="absolute inset-x-0 top-0 h-[168px] bg-surface rounded-xl px-6 py-3.5 border border-surface-container-high shadow-[0_-6px_20px_-8px_rgba(12,25,44,0.12)] flex flex-col justify-between"
                  style={{
                    zIndex: idx + 1,
                    opacity,
                    transform: `translate3d(0, ${translateY}px, 0)`,
                    willChange: "transform, opacity",
                  }}
                >
                  <div className="flex items-center justify-between gap-4 min-h-[24px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[11px] font-mono font-semibold text-secondary uppercase tracking-widest shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[14px] leading-[20px] font-medium uppercase tracking-wider text-on-surface truncate">
                        {tile.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-on-surface-variant/60 shrink-0">
                      Spec
                    </span>
                  </div>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant font-light max-w-xl pb-2">
                    {tile.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean stacked list with ScrollReveal */}
      <div className="lg:hidden px-5 py-14 max-w-7xl mx-auto">
        <ScrollReveal className="mb-8">
          <span className="text-[10px] leading-[14px] uppercase tracking-[0.25em] text-secondary font-semibold block mb-1">
            {STANDARDS_DATA.kicker}
          </span>
          <h2 className="text-[28px] leading-[36px] tracking-[-0.02em] text-on-surface font-light mb-3">
            {STANDARDS_DATA.title}
          </h2>
          <p className="text-[14px] leading-[22px] text-on-surface-variant font-light">
            {STANDARDS_DATA.description}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STANDARDS_DATA.tiles.map((tile, idx) => (
            <ScrollReveal key={tile.title} delay={idx * 50} className="h-full">
              <div className="h-full bg-surface rounded-lg p-5 border border-surface-container-high">
                <span className="text-[10px] font-mono font-semibold text-secondary uppercase tracking-widest block mb-2">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[14px] leading-[20px] font-medium uppercase tracking-wider text-on-surface mb-1.5">
                  {tile.title}
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant font-light">
                  {tile.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
