"use client";

import { FACILITY_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";
import { CountUp } from "@/components/animations/CountUp";

export function Facility() {
  return (
    <section
      id="factory"
      style={{
        background: "var(--denim)",
        color: "var(--paper)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="facility-top"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "32px",
            marginBottom: "clamp(48px, 6vw, 84px)",
            alignItems: "end",
          }}
        >
          <div>
            <ScrollReveal>
              <p className="kicker" style={{ color: "var(--acid)", marginBottom: "18px" }}>
                {FACILITY_DATA.kicker}
              </p>
            </ScrollReveal>
            <LineReveal
              lines={FACILITY_DATA.headingLines}
              className="display-lg facility-heading"
              as="h2"
            />
          </div>

          <ScrollReveal delay={140}>
            <div>
              <p
                style={{
                  margin: "0 0 12px",
                  fontSize: "1.05rem",
                  lineHeight: 1.65,
                  color: "rgba(251, 250, 246, 0.8)",
                }}
              >
                {FACILITY_DATA.lead}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.78rem",
                  color: "rgba(251, 250, 246, 0.52)",
                }}
              >
                *{FACILITY_DATA.note}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal stagger>
          <div
            className="facility-metrics"
            style={{
              display: "grid",
              columnGap: "36px",
              borderTop: "1px solid var(--line-light)",
            }}
          >
            {FACILITY_DATA.metrics.map((metric) => (
              <div
                key={metric.label}
                style={{
                  padding: "clamp(28px, 3.5vw, 42px) 0",
                  borderBottom: "1px solid var(--line-light)",
                }}
              >
                <p
                  className="display-lg"
                  style={{
                    fontSize: "clamp(2.2rem, 4.2vw, 3.4rem)",
                    color: "var(--acid)",
                    margin: "0 0 10px",
                  }}
                >
                  <CountUp value={metric.value} />
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.86rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "rgba(251, 250, 246, 0.74)",
                  }}
                >
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        .facility-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        .facility-metrics {
          grid-template-columns: 1fr;
        }
        @media (min-width: 600px) {
          .facility-metrics {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 920px) {
          .facility-top {
            grid-template-columns: 1.1fr 0.9fr !important;
            gap: 64px !important;
          }
          .facility-metrics {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
