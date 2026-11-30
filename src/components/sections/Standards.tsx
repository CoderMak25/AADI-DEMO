"use client";

import { STANDARDS_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Standards() {
  return (
    <section
      style={{
        background: "var(--paper)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="standards-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(40px, 5vw, 72px)",
            alignItems: "start",
          }}
        >
          <div>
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
            <div
              className="standards-list"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                borderTop: "1px solid var(--line)",
              }}
            >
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
        @media (min-width: 960px) {
          .standards-split {
            grid-template-columns: 0.8fr 1.2fr !important;
          }
          .standards-list {
            grid-template-columns: 1fr 1fr !important;
            column-gap: 44px;
          }
        }
      `}</style>
    </section>
  );
}
