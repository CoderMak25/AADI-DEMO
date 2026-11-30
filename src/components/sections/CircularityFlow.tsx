"use client";

import { CIRCULARITY_FLOW_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function CircularityFlow() {
  return (
    <section
      id="loop"
      style={{
        background: "var(--obsidian)",
        color: "var(--paper)",
        padding: "var(--section-pad) 0",
        borderTop: "1px solid var(--line-light)",
      }}
    >
      <div className="container-site">
        <div
          className="loop-header"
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
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              borderTop: "1px solid var(--line-light)",
            }}
          >
            {CIRCULARITY_FLOW_DATA.steps.map((item) => (
              <div
                key={item.step}
                style={{
                  padding: "30px 24px 30px 0",
                  borderBottom: "1px solid var(--line-light)",
                }}
              >
                <span
                  className="display-md"
                  style={{
                    display: "block",
                    fontSize: "2rem",
                    color: "var(--acid)",
                    marginBottom: "16px",
                  }}
                >
                  {item.step}
                </span>
                <h3
                  className="display-md"
                  style={{
                    fontSize: "1.15rem",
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
              marginTop: "42px",
              fontSize: "clamp(1.1rem, 2.2vw, 1.65rem)",
              color: "var(--acid)",
            }}
          >
            {CIRCULARITY_FLOW_DATA.tagline}
          </p>
        </ScrollReveal>
      </div>

      <style>{`
        .loop-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 920px) {
          .loop-header {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
