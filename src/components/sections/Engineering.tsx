"use client";

import { ENGINEERING_DATA } from "@/data/site";
import { ScrollReveal, LineReveal, ParallaxImage } from "@/components/animations/ScrollReveal";

export function Engineering() {
  return (
    <section
      style={{
        background: "var(--ink)",
        color: "var(--paper)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="eng-header"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "24px",
            marginBottom: "clamp(48px, 6vw, 72px)",
            alignItems: "end",
          }}
        >
          <div>
            <ScrollReveal>
              <p className="kicker" style={{ color: "var(--acid)", marginBottom: "18px" }}>
                {ENGINEERING_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={ENGINEERING_DATA.headingLines}
              className="display-lg eng-heading"
              as="h2"
            />
          </div>
          <ScrollReveal delay={120}>
            <p
              style={{
                margin: 0,
                fontSize: "1.02rem",
                lineHeight: 1.65,
                color: "rgba(251, 250, 246, 0.68)",
                maxWidth: "460px",
              }}
            >
              {ENGINEERING_DATA.description}
            </p>
          </ScrollReveal>
        </div>

        <div
          className="eng-cards"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "24px",
          }}
        >
          {ENGINEERING_DATA.cards.map((card, idx) => (
            <ScrollReveal key={card.eyebrow} delay={idx * 140}>
              <article
                className="media-zoom"
                style={{
                  position: "relative",
                  minHeight: "480px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  border: "1px solid var(--line-light)",
                }}
              >
                <div style={{ position: "absolute", inset: 0 }}>
                  <ParallaxImage src={card.image} alt={card.imageAlt} speed={0.12} />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(8,26,46,0.18) 0%, rgba(8,26,46,0.92) 85%)",
                    }}
                  />
                </div>

                <div style={{ position: "relative", zIndex: 2, padding: "clamp(26px, 4vw, 40px)" }}>
                  <p className="kicker" style={{ color: "var(--acid)", marginBottom: "12px" }}>
                    {card.eyebrow}
                  </p>
                  <h3
                    className="display-md"
                    style={{
                      fontSize: "clamp(1.75rem, 3.2vw, 2.6rem)",
                      margin: "0 0 14px",
                    }}
                  >
                    {card.titleLines.map((line) => (
                      <span key={line} style={{ display: "block" }}>
                        {line}
                      </span>
                    ))}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.95rem",
                      lineHeight: 1.65,
                      color: "rgba(251, 250, 246, 0.78)",
                      maxWidth: "460px",
                    }}
                  >
                    {card.description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .eng-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 900px) {
          .eng-header {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
          .eng-cards {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
