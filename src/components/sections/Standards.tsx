"use client";

import { useEffect, useRef, useState } from "react";
import { STANDARDS_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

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

  const floatIndex = progress * (TOTAL_CARDS - 1);
  const activeStep = Math.min(TOTAL_CARDS, Math.floor(floatIndex + 0.5) + 1);

  return (
    <section
      ref={sectionRef}
      className="standards-section"
      style={{
        background: "var(--paper)",
        color: "var(--ink)",
        position: "relative",
      }}
    >
      {/* Desktop: Sticky Scroll-Stacking Cards with visible 44px headings */}
      <div className="standards-desktop" style={{ width: "100%" }}>
        <div className="container-site">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.85fr 1.15fr",
              gap: "clamp(40px, 5vw, 72px)",
              alignItems: "center",
            }}
          >
            <div>
              <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
                {STANDARDS_DATA.kicker}
              </p>
              <h2 className="display-lg standards-heading" style={{ margin: 0 }}>
                {STANDARDS_DATA.headingLines.map((line) => (
                  <span key={line} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </h2>
              <p
                style={{
                  marginTop: "22px",
                  fontSize: "1.02rem",
                  lineHeight: 1.65,
                  color: "var(--slate)",
                  maxWidth: "420px",
                  marginBottom: "32px",
                }}
              >
                {STANDARDS_DATA.description}
              </p>

              {/* Spec Stack Progress */}
              <div style={{ maxWidth: "300px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "var(--slate)",
                    marginBottom: "8px",
                  }}
                >
                  <span>Spec Layer</span>
                  <span style={{ color: "var(--blue)" }}>
                    {String(activeStep).padStart(2, "0")} /{" "}
                    {String(TOTAL_CARDS).padStart(2, "0")}
                  </span>
                </div>
                <div
                  style={{
                    height: "2px",
                    width: "100%",
                    background: "var(--line)",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${(activeStep / TOTAL_CARDS) * 100}%`,
                      background: "var(--blue)",
                      transition: "width 0.15s ease-out",
                    }}
                  />
                </div>
              </div>
            </div>

            <div style={{ position: "relative", height: "496px", overflow: "hidden" }}>
              {STANDARDS_DATA.tiles.map((tile, idx) => {
                const enterProgress =
                  idx === 0 ? 1 : clamp(floatIndex - (idx - 1), 0, 1);
                const restingTop = idx * 44;
                const translateY = restingTop + (1 - enterProgress) * 260;
                const opacity =
                  enterProgress < 1 ? clamp(enterProgress * 1.6, 0, 1) : 1;

                return (
                  <div
                    key={tile.title}
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 0,
                      height: "172px",
                      background: idx % 2 === 0 ? "var(--paper)" : "var(--cream)",
                      borderRadius: "12px",
                      padding: "14px 24px",
                      border: "1px solid var(--line)",
                      boxShadow: "0 -6px 22px -8px rgba(8, 26, 46, 0.12)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      zIndex: idx + 1,
                      opacity,
                      transform: `translate3d(0, ${translateY}px, 0)`,
                      willChange: "transform, opacity",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "16px",
                        minHeight: "24px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "14px",
                          minWidth: 0,
                        }}
                      >
                        <span
                          className="display-md"
                          style={{
                            fontSize: "0.85rem",
                            color: "var(--blue)",
                            flexShrink: 0,
                          }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className="display-md"
                          style={{
                            fontSize: "1rem",
                            margin: 0,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {tile.title}
                        </h3>
                      </div>
                      <span
                        className="kicker"
                        style={{
                          fontSize: "0.62rem",
                          color: "var(--slate)",
                          opacity: 0.7,
                          flexShrink: 0,
                        }}
                      >
                        Spec
                      </span>
                    </div>

                    <p
                      style={{
                        margin: 0,
                        paddingBottom: "8px",
                        fontSize: "0.94rem",
                        lineHeight: 1.55,
                        color: "var(--slate)",
                        maxWidth: "560px",
                      }}
                    >
                      {tile.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet fallback */}
      <div className="standards-mobile">
        <div className="container-site">
          <div style={{ marginBottom: "36px" }}>
            <ScrollReveal>
              <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
                {STANDARDS_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={STANDARDS_DATA.headingLines}
              className="display-lg standards-heading"
              as="h2"
            />
            <ScrollReveal delay={120}>
              <p
                style={{
                  marginTop: "22px",
                  fontSize: "1.02rem",
                  lineHeight: 1.65,
                  color: "var(--slate)",
                  maxWidth: "420px",
                }}
              >
                {STANDARDS_DATA.description}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal stagger>
            <div style={{ borderTop: "1px solid var(--line)" }}>
              {STANDARDS_DATA.tiles.map((tile, idx) => (
                <div
                  key={tile.title}
                  style={{
                    padding: "24px 0",
                    borderBottom: "1px solid var(--line)",
                    display: "grid",
                    gridTemplateColumns: "42px 1fr",
                    gap: "16px",
                    alignItems: "start",
                  }}
                >
                  <span
                    className="display-md"
                    style={{ fontSize: "0.85rem", color: "var(--blue)", paddingTop: "3px" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3
                      className="display-md"
                      style={{ fontSize: "1.08rem", margin: "0 0 6px" }}
                    >
                      {tile.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.9rem",
                        lineHeight: 1.6,
                        color: "var(--slate)",
                      }}
                    >
                      {tile.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        .standards-heading {
          font-size: clamp(2rem, 4.4vw, 3.6rem);
        }
        .standards-desktop {
          display: none;
        }
        .standards-mobile {
          padding: var(--section-pad) 0;
        }
        @media (min-width: 960px) {
          .standards-section {
            height: 320vh;
          }
          .standards-desktop {
            display: flex;
            align-items: center;
            position: sticky;
            top: 84px;
            height: calc(100vh - 84px);
          }
          .standards-mobile {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
