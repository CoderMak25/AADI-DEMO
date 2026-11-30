"use client";

import { CERTIFICATIONS_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Certifications() {
  const verified = CERTIFICATIONS_DATA.items.filter((i) => i.status === "verified");
  const inProgress = CERTIFICATIONS_DATA.items.filter((i) => i.status === "in-progress");

  return (
    <section
      style={{
        background: "var(--paper)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div style={{ maxWidth: "720px", marginBottom: "clamp(44px, 6vw, 72px)" }}>
          <ScrollReveal>
            <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
              {CERTIFICATIONS_DATA.kicker}
            </p>
          </ScrollReveal>
          <LineReveal
            lines={[CERTIFICATIONS_DATA.heading]}
            className="display-lg cert-heading"
            as="h2"
          />
          <ScrollReveal delay={120}>
            <p
              style={{
                marginTop: "20px",
                fontSize: "1.02rem",
                lineHeight: 1.65,
                color: "var(--slate)",
              }}
            >
              {CERTIFICATIONS_DATA.description}
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <p className="kicker" style={{ color: "var(--denim)", marginBottom: "18px" }}>
            Verified / Current
          </p>
        </ScrollReveal>

        <ScrollReveal stagger>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              borderTop: "1px solid var(--line)",
              marginBottom: "44px",
            }}
          >
            {verified.map((item) => (
              <div
                key={item.name}
                style={{
                  padding: "26px 24px 26px 0",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <h3
                  className="display-md"
                  style={{ fontSize: "1.2rem", margin: "0 0 8px" }}
                >
                  {item.name}
                </h3>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--slate)", lineHeight: 1.55 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {inProgress.length > 0 && (
          <ScrollReveal delay={140}>
            <p className="kicker" style={{ color: "var(--slate)", marginBottom: "18px" }}>
              In Progress
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                borderTop: "1px dashed rgba(8, 26, 46, 0.25)",
              }}
            >
              {inProgress.map((item) => (
                <div
                  key={item.name}
                  style={{
                    padding: "26px 24px 26px 0",
                    borderBottom: "1px dashed rgba(8, 26, 46, 0.25)",
                  }}
                >
                  <h3
                    className="display-md"
                    style={{ fontSize: "1.2rem", margin: "0 0 8px" }}
                  >
                    {item.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--slate)", lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        <ScrollReveal delay={200}>
          <p
            style={{
              marginTop: "28px",
              fontSize: "0.78rem",
              color: "var(--slate)",
              maxWidth: "600px",
            }}
          >
            {CERTIFICATIONS_DATA.note}
          </p>
        </ScrollReveal>
      </div>

      <style>{`
        .cert-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
      `}</style>
    </section>
  );
}
