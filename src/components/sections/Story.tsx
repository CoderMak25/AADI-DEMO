"use client";

import { STORY_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Story() {
  return (
    <section
      id="story"
      style={{
        background: "var(--obsidian)",
        color: "var(--paper)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="story-split"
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
                {STORY_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={STORY_DATA.headingLines}
              className="display-lg story-heading"
              as="h2"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <ScrollReveal delay={100}>
              <p
                style={{
                  margin: 0,
                  fontSize: "clamp(1.02rem, 1.4vw, 1.2rem)",
                  lineHeight: 1.68,
                  color: "rgba(251, 250, 246, 0.74)",
                }}
              >
                {STORY_DATA.leadParagraph}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <p
                style={{
                  margin: 0,
                  fontSize: "clamp(1.02rem, 1.4vw, 1.2rem)",
                  lineHeight: 1.68,
                  color: "rgba(251, 250, 246, 0.74)",
                }}
              >
                {STORY_DATA.originParagraphPrefix}
                <strong style={{ color: "var(--acid)", fontWeight: 700 }}>
                  {STORY_DATA.originHighlight}
                </strong>
              </p>
            </ScrollReveal>

            <ScrollReveal delay={260}>
              <p
                className="display-md"
                style={{
                  margin: "10px 0 0",
                  fontSize: "clamp(1.4rem, 2.5vw, 2.05rem)",
                  color: "var(--paper)",
                }}
              >
                {STORY_DATA.statement}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={340}>
              <p
                className="kicker"
                style={{
                  margin: "12px 0 0",
                  paddingTop: "18px",
                  borderTop: "1px solid var(--line-light)",
                  color: "rgba(251, 250, 246, 0.62)",
                  fontSize: "0.78rem",
                }}
              >
                {STORY_DATA.closing}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <style>{`
        .story-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 920px) {
          .story-split {
            grid-template-columns: 0.95fr 1.05fr !important;
          }
        }
      `}</style>
    </section>
  );
}
