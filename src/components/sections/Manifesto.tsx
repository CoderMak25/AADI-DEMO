"use client";

import { MANIFESTO_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Manifesto() {
  return (
    <section
      style={{
        background: "var(--ink)",
        color: "var(--paper)",
        padding: "var(--section-pad) 0",
        borderTop: "1px solid var(--line-light)",
      }}
    >
      <div className="container-site">
        <div
          className="manifesto-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(36px, 5vw, 80px)",
            alignItems: "start",
          }}
        >
          <div>
            <ScrollReveal>
              <p className="kicker" style={{ color: "var(--acid)", marginBottom: "20px" }}>
                {MANIFESTO_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={[...MANIFESTO_DATA.headingLines, MANIFESTO_DATA.headingEmphasis]}
              className="display-lg manifesto-heading"
              as="h2"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px", paddingTop: "8px" }}>
            {MANIFESTO_DATA.paragraphs.map((p, idx) => (
              <ScrollReveal key={idx} delay={idx * 140}>
                <p
                  style={{
                    margin: 0,
                    fontSize: idx === 1 ? "clamp(1.35rem, 2.3vw, 1.95rem)" : "clamp(1.05rem, 1.5vw, 1.35rem)",
                    fontWeight: idx === 1 ? 700 : 400,
                    lineHeight: idx === 1 ? 1.25 : 1.65,
                    color: idx === 1 ? "var(--paper)" : "rgba(251, 250, 246, 0.76)",
                    fontFamily: idx === 1 ? "var(--font-display)" : "var(--font-body)",
                  }}
                >
                  {p.prefix}
                  {p.strong && (
                    <strong style={{ color: "var(--acid)", fontWeight: 700 }}>
                      {p.strong}
                    </strong>
                  )}
                  {p.suffix}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .manifesto-heading {
          font-size: clamp(2.1rem, 4.6vw, 4rem);
        }
        .manifesto-heading span:last-child {
          color: var(--acid);
        }
        @media (min-width: 920px) {
          .manifesto-split {
            grid-template-columns: 1.05fr 0.95fr !important;
          }
        }
      `}</style>
    </section>
  );
}
