"use client";

import { useEffect, useRef, useState } from "react";
import { CIRCULARITY_FLOW_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

const TOTAL_STEPS = CIRCULARITY_FLOW_DATA.steps.length;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export function CircularityFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(raf);
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      setProgress(clamp(-rect.top / scrollable, 0, 1));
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

  // Journey progress across steps 1..8
  const journeyFloat = progress * TOTAL_STEPS;
  const activeCount = Math.min(TOTAL_STEPS, Math.max(1, Math.ceil(journeyFloat)));
  const taglineReady = progress >= 0.9;

  return (
    <section
      ref={sectionRef}
      id="loop"
      className="loop-section"
      style={{
        background: "var(--obsidian)",
        color: "var(--paper)",
        borderTop: "1px solid var(--line-light)",
        position: "relative",
      }}
    >
      {/* Desktop: Sticky Scroll-Driven Journey */}
      <div className="loop-desktop">
        <div className="container-site">
          <div
            className="loop-header"
            style={{
              display: "grid",
              gridTemplateColumns: "1.15fr 0.85fr",
              gap: "32px",
              marginBottom: "clamp(28px, 4vw, 48px)",
              alignItems: "end",
            }}
          >
            <div>
              <p className="kicker" style={{ color: "var(--acid)", marginBottom: "14px" }}>
                {CIRCULARITY_FLOW_DATA.kicker}
              </p>
              <h2 className="display-lg loop-heading" style={{ margin: 0 }}>
                {CIRCULARITY_FLOW_DATA.headingLines.map((line) => (
                  <span key={line} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </h2>
            </div>

            <div>
              <p
                style={{
                  margin: "0 0 18px",
                  fontSize: "0.98rem",
                  lineHeight: 1.6,
                  color: "rgba(251, 250, 246, 0.72)",
                  maxWidth: "480px",
                }}
              >
                {CIRCULARITY_FLOW_DATA.description}
              </p>

              {/* Journey Progress Bar */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "rgba(251, 250, 246, 0.56)",
                    marginBottom: "8px",
                  }}
                >
                  <span>Loop Progress</span>
                  <span style={{ color: "var(--acid)" }}>
                    {String(activeCount).padStart(2, "0")} /{" "}
                    {String(TOTAL_STEPS).padStart(2, "0")}
                  </span>
                </div>
                <div
                  style={{
                    height: "2px",
                    width: "100%",
                    background: "var(--line-light)",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${Math.max(12.5, progress * 100)}%`,
                      background: "var(--acid)",
                      transition: "width 0.12s linear",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              borderTop: "1px solid var(--line-light)",
            }}
          >
            {CIRCULARITY_FLOW_DATA.steps.map((item, idx) => {
              // Step 0 starts lit; steps 1..7 illuminate sequentially as journeyFloat advances
              const stepProgress =
                idx === 0 ? 1 : clamp(journeyFloat - idx + 0.35, 0, 1);
              const isReached = stepProgress > 0.35;
              const isCurrent = idx === activeCount - 1;

              return (
                <div
                  key={item.step}
                  style={{
                    position: "relative",
                    padding: "24px 20px 24px 0",
                    borderBottom: "1px solid var(--line-light)",
                    opacity: 0.14 + stepProgress * 0.86,
                    transform: `translate3d(0, ${(1 - stepProgress) * 14}px, 0)`,
                    transition: "opacity 0.25s ease-out, transform 0.35s ease-out",
                  }}
                >
                  {/* Animated acid top border showing completed/active stage */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "-1px",
                      left: 0,
                      right: "16px",
                      height: "2px",
                      background: "var(--acid)",
                      transform: `scaleX(${isReached ? 1 : 0})`,
                      transformOrigin: "left center",
                      transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />

                  <span
                    className="display-md"
                    style={{
                      display: "block",
                      fontSize: "2rem",
                      color: isReached ? "var(--acid)" : "rgba(251, 250, 246, 0.35)",
                      marginBottom: "14px",
                      textShadow: isCurrent
                        ? "0 0 24px rgba(118, 200, 91, 0.4)"
                        : "none",
                      transition: "color 0.3s ease, text-shadow 0.3s ease",
                    }}
                  >
                    {item.step}
                  </span>
                  <h3
                    className="display-md"
                    style={{
                      fontSize: "1.05rem",
                      lineHeight: 1.25,
                      margin: 0,
                    }}
                  >
                    {item.titleLines.map((line) => (
                      <span key={line} style={{ display: "block" }}>
                        {line}
                      </span>
                    ))}
                  </h3>
                </div>
              );
            })}
          </div>

          <p
            className="display-md"
            style={{
              marginTop: "28px",
              fontSize: "clamp(1.05rem, 2vw, 1.5rem)",
              color: "var(--acid)",
              opacity: taglineReady ? 1 : 0.28,
              transform: taglineReady ? "translate3d(0, 0, 0)" : "translate3d(0, 8px, 0)",
              transition: "opacity 0.45s ease, transform 0.45s ease",
            }}
          >
            {CIRCULARITY_FLOW_DATA.tagline}
          </p>
        </div>
      </div>

      {/* Mobile / Tablet fallback */}
      <div className="loop-mobile">
        <div className="container-site">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px",
              marginBottom: "48px",
            }}
          >
            <div>
              <ScrollReveal>
                <p className="kicker" style={{ color: "var(--acid)", marginBottom: "18px" }}>
                  {CIRCULARITY_FLOW_DATA.kicker}
                </p>
              </ScrollReveal>
              <LineReveal
                lines={CIRCULARITY_FLOW_DATA.headingLines}
                className="display-lg loop-heading"
                as="h2"
              />
            </div>

            <ScrollReveal delay={120}>
              <p
                style={{
                  margin: 0,
                  fontSize: "1.02rem",
                  lineHeight: 1.65,
                  color: "rgba(251, 250, 246, 0.72)",
                  maxWidth: "480px",
                }}
              >
                {CIRCULARITY_FLOW_DATA.description}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal stagger>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                borderTop: "1px solid var(--line-light)",
              }}
            >
              {CIRCULARITY_FLOW_DATA.steps.map((item) => (
                <div
                  key={item.step}
                  style={{
                    padding: "28px 20px 28px 0",
                    borderBottom: "1px solid var(--line-light)",
                  }}
                >
                  <span
                    className="display-md"
                    style={{
                      display: "block",
                      fontSize: "2rem",
                      color: "var(--acid)",
                      marginBottom: "14px",
                    }}
                  >
                    {item.step}
                  </span>
                  <h3
                    className="display-md"
                    style={{
                      fontSize: "1.1rem",
                      lineHeight: 1.25,
                      margin: 0,
                    }}
                  >
                    {item.titleLines.map((line) => (
                      <span key={line} style={{ display: "block" }}>
                        {line}
                      </span>
                    ))}
                  </h3>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p
              className="display-md"
              style={{
                marginTop: "36px",
                fontSize: "clamp(1.1rem, 2.2vw, 1.5rem)",
                color: "var(--acid)",
              }}
            >
              {CIRCULARITY_FLOW_DATA.tagline}
            </p>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        .loop-heading {
          font-size: clamp(2rem, 4.4vw, 3.6rem);
        }
        .loop-desktop {
          display: none;
        }
        .loop-mobile {
          padding: var(--section-pad) 0;
        }
        @media (min-width: 920px) {
          .loop-section {
            height: 280vh;
          }
          .loop-desktop {
            display: flex;
            align-items: center;
            position: sticky;
            top: 84px;
            height: calc(100vh - 84px);
          }
          .loop-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
