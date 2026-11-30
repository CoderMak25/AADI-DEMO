"use client";

import Image from "next/image";
import { SYSTEMS_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Systems() {
  return (
    <section
      id="systems"
      style={{
        background: "var(--paper)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="systems-header"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "24px",
            marginBottom: "clamp(48px, 6vw, 80px)",
            alignItems: "end",
          }}
        >
          <div>
            <ScrollReveal>
              <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
                {SYSTEMS_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={SYSTEMS_DATA.headingLines}
              className="display-lg systems-heading"
              as="h2"
            />
          </div>

          <ScrollReveal delay={120}>
            <p
              style={{
                margin: 0,
                fontSize: "1.02rem",
                lineHeight: 1.65,
                color: "var(--slate)",
                maxWidth: "460px",
              }}
            >
              {SYSTEMS_DATA.description}
            </p>
          </ScrollReveal>
        </div>

        {/* 3 borderless editorial photography columns */}
        <ScrollReveal stagger>
          <div
            className="systems-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "clamp(28px, 3vw, 40px)",
            }}
          >
            {SYSTEMS_DATA.cards.map((card) => (
              <article
                key={card.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "1px solid var(--line)",
                  paddingTop: "24px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <span className="kicker" style={{ color: "var(--blue)" }}>
                    {card.number}
                  </span>
                </div>

                <div
                  className="media-zoom"
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    borderRadius: "8px",
                    overflow: "hidden",
                    marginBottom: "24px",
                    background: "var(--mist)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 920px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <h3
                  className="display-md"
                  style={{
                    fontSize: "clamp(1.65rem, 2.5vw, 2.15rem)",
                    margin: "0 0 10px",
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
                    margin: "0 0 18px",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "var(--denim)",
                  }}
                >
                  {card.tag}
                </p>

                <ul
                  style={{
                    margin: "0 0 24px",
                    paddingLeft: "18px",
                    color: "var(--slate)",
                    fontSize: "0.9rem",
                    lineHeight: 1.75,
                  }}
                >
                  {card.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <p
                  style={{
                    marginTop: "auto",
                    paddingTop: "14px",
                    borderTop: "1px solid var(--line)",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "var(--ink)",
                  }}
                >
                  {card.mini}
                </p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        .systems-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 920px) {
          .systems-header {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
          .systems-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
