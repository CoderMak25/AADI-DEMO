"use client";

import { PORTFOLIO_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Portfolio() {
  return (
    <section
      style={{
        background: "var(--cream)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div style={{ maxWidth: "740px", marginBottom: "clamp(48px, 6vw, 72px)" }}>
          <ScrollReveal>
            <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
              {PORTFOLIO_DATA.kicker}
            </p>
          </ScrollReveal>
          <LineReveal
            lines={PORTFOLIO_DATA.headingLines}
            className="display-lg portfolio-heading"
            as="h2"
          />
          <ScrollReveal delay={120}>
            <p
              style={{
                marginTop: "22px",
                fontSize: "1.02rem",
                lineHeight: 1.65,
                color: "var(--slate)",
                maxWidth: "580px",
              }}
            >
              {PORTFOLIO_DATA.description}
            </p>
          </ScrollReveal>
        </div>

        <div>
          {PORTFOLIO_DATA.items.map((item, idx) => (
            <ScrollReveal key={item.number} delay={idx * 100}>
              <div
                className="portfolio-row"
                style={{
                  borderTop: "1px solid var(--line)",
                  padding: "clamp(28px, 4vw, 44px) 0",
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "18px",
                  alignItems: "start",
                }}
              >
                <span className="kicker" style={{ color: "var(--blue)", paddingTop: "6px" }}>
                  {item.number}
                </span>

                <h3
                  className="display-md"
                  style={{
                    fontSize: "clamp(1.6rem, 3vw, 2.35rem)",
                    margin: 0,
                  }}
                >
                  {item.titleLines.map((line) => (
                    <span key={line} style={{ display: "block" }}>
                      {line}
                    </span>
                  ))}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "0.96rem",
                    lineHeight: 1.7,
                    color: "var(--slate)",
                    maxWidth: "480px",
                  }}
                >
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
          <div style={{ borderTop: "1px solid var(--line)" }} />
        </div>
      </div>

      <style>{`
        .portfolio-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 860px) {
          .portfolio-row {
            grid-template-columns: 200px 1fr 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
}
