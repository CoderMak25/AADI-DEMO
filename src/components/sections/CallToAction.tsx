"use client";

import { CTA_DATA } from "@/data/site";
import { ScrollReveal, LineReveal } from "@/components/animations/ScrollReveal";

export function CallToAction() {
  return (
    <section
      id="contact"
      style={{
        background: "var(--acid)",
        color: "var(--ink)",
        padding: "var(--section-pad) 0",
      }}
    >
      <div className="container-site">
        <ScrollReveal>
          <p className="kicker" style={{ color: "var(--denim)", marginBottom: "20px" }}>
            {CTA_DATA.kicker}
          </p>
        </ScrollReveal>

        <div style={{ maxWidth: "940px", marginBottom: "40px" }}>
          <LineReveal
            lines={[CTA_DATA.heading]}
            className="display-xl cta-heading"
            as="h2"
          />
        </div>

        <ScrollReveal delay={160}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            {CTA_DATA.actions.map((action, idx) => (
              <a
                key={action.label}
                href={action.href}
                className={idx === 0 ? "pill-btn pill-btn--dark" : "pill-btn pill-btn--outline-dark"}
              >
                {action.label}
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        .cta-heading {
          font-size: clamp(2.5rem, 6.2vw, 5.25rem);
        }
      `}</style>
    </section>
  );
}
