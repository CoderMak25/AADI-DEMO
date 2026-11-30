"use client";

import { PHILOSOPHY_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Philosophy() {
  const palette = {
    light: {
      bg: "var(--paper)",
      fg: "var(--ink)",
      kicker: "var(--blue)",
      body: "var(--slate)",
      border: "1px solid var(--line)",
    },
    dark: {
      bg: "var(--ink)",
      fg: "var(--paper)",
      kicker: "var(--acid)",
      body: "rgba(251, 250, 246, 0.78)",
      border: "1px solid var(--ink)",
    },
    green: {
      bg: "var(--acid-soft)",
      fg: "var(--ink)",
      kicker: "var(--denim)",
      body: "rgba(8, 26, 46, 0.78)",
      border: "1px solid rgba(8, 26, 46, 0.12)",
    },
  };

  return (
    <section
      style={{
        background: "var(--cream)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="ppp-header"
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
              <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
                {PHILOSOPHY_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={PHILOSOPHY_DATA.headingLines}
              className="display-lg ppp-heading"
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
              {PHILOSOPHY_DATA.description}
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal stagger>
          <div
            className="ppp-cards"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "20px",
            }}
          >
            {PHILOSOPHY_DATA.cards.map((card) => {
              const style = palette[card.variant];
              return (
                <article
                  key={card.title}
                  style={{
                    background: style.bg,
                    color: style.fg,
                    border: style.border,
                    borderRadius: "10px",
                    padding: "clamp(28px, 4vw, 40px)",
                    minHeight: "330px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <p className="kicker" style={{ color: style.kicker, marginBottom: "18px" }}>
                      {card.kicker}
                    </p>
                    <h3
                      className="display-md"
                      style={{
                        fontSize: "clamp(2rem, 3.2vw, 2.75rem)",
                        margin: "0 0 12px",
                      }}
                    >
                      {card.title}
                    </h3>
                    <p
                      style={{
                        margin: "0 0 22px",
                        fontSize: "1.12rem",
                        fontWeight: 700,
                      }}
                    >
                      {card.sanskrit}
                    </p>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.96rem",
                      lineHeight: 1.65,
                      color: style.body,
                    }}
                  >
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p
            style={{
              marginTop: "28px",
              fontSize: "0.78rem",
              color: "var(--slate)",
              maxWidth: "640px",
            }}
          >
            {PHILOSOPHY_DATA.footnote}
          </p>
        </ScrollReveal>
      </div>

      <style>{`
        .ppp-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 920px) {
          .ppp-header {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
          .ppp-cards {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
