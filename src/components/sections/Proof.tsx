"use client";

import { PROOF_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function Proof() {
  return (
    <section
      id="proof"
      style={{
        background: "var(--cream)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <div
          className="proof-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(40px, 6vw, 80px)",
            alignItems: "center",
          }}
        >
          {/* Editorial copy */}
          <div>
            <ScrollReveal>
              <p className="kicker" style={{ color: "var(--blue)", marginBottom: "18px" }}>
                {PROOF_DATA.kicker}
              </p>
            </ScrollReveal>

            <LineReveal
              lines={PROOF_DATA.headingLines}
              className="display-lg proof-heading"
              as="h2"
            />

            <ScrollReveal delay={120}>
              <p
                style={{
                  marginTop: "24px",
                  marginBottom: "28px",
                  fontSize: "1.06rem",
                  lineHeight: 1.68,
                  color: "var(--slate)",
                  maxWidth: "520px",
                }}
              >
                {PROOF_DATA.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <blockquote
                className="display-md"
                style={{
                  margin: 0,
                  paddingLeft: "20px",
                  borderLeft: "3px solid var(--acid)",
                  fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)",
                  color: "var(--ink)",
                  maxWidth: "480px",
                }}
              >
                “{PROOF_DATA.quote}”
              </blockquote>
            </ScrollReveal>
          </div>

          {/* Clean DPP Specimen Card */}
          <ScrollReveal delay={160}>
            <div
              style={{
                background: "var(--ink)",
                color: "var(--paper)",
                borderRadius: "14px",
                padding: "clamp(28px, 4vw, 44px)",
                boxShadow: "0 24px 64px rgba(8, 26, 46, 0.14)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                  marginBottom: "28px",
                }}
              >
                <div>
                  <p className="kicker" style={{ color: "var(--acid)", marginBottom: "10px" }}>
                    {PROOF_DATA.passport.eyebrow}
                  </p>
                  <h3
                    className="display-md"
                    style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)", margin: "0 0 6px" }}
                  >
                    {PROOF_DATA.passport.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.9rem", color: "rgba(251, 250, 246, 0.62)" }}>
                    {PROOF_DATA.passport.subtitle}
                  </p>
                </div>

                {/* Minimal geometric QR emblem */}
                <div
                  aria-hidden="true"
                  style={{
                    width: "64px",
                    height: "64px",
                    flexShrink: 0,
                    borderRadius: "8px",
                    background: "var(--paper)",
                    padding: "8px",
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "4px",
                  }}
                >
                  <span style={{ background: "var(--ink)" }} />
                  <span style={{ background: "var(--acid)" }} />
                  <span style={{ background: "var(--ink)" }} />
                  <span style={{ background: "var(--ink)" }} />
                  <span style={{ background: "transparent" }} />
                  <span style={{ background: "var(--ink)" }} />
                  <span style={{ background: "var(--acid)" }} />
                  <span style={{ background: "var(--ink)" }} />
                  <span style={{ background: "var(--ink)" }} />
                </div>
              </div>

              <ScrollReveal stagger>
                <div style={{ borderTop: "1px solid var(--line-light)" }}>
                  {PROOF_DATA.passport.data.map((row) => (
                    <div
                      key={row.label}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "16px 0",
                        borderBottom: "1px solid var(--line-light)",
                      }}
                    >
                      <span style={{ fontSize: "0.94rem", color: "rgba(251, 250, 246, 0.72)" }}>
                        {row.label}
                      </span>
                      <span
                        className="kicker"
                        style={{ color: "var(--acid)", fontSize: "0.78rem" }}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <style>{`
        .proof-heading {
          font-size: clamp(2rem, 4.6vw, 3.85rem);
        }
        @media (min-width: 920px) {
          .proof-split {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
