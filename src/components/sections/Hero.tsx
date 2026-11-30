"use client";

import Image from "next/image";
import { HERO_DATA } from "@/data/site";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { HeroParallax } from "@/components/animations/HeroParallax";

export function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        background: "#fbfaf6",
        color: "var(--ink)",
        paddingTop: "clamp(112px, 14vw, 152px)",
        paddingBottom: "48px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      {/* Subtle radial atmospheric glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-18%",
          right: "-10%",
          width: "680px",
          height: "680px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(14,60,114,0.06) 0%, rgba(251,250,246,0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-site" style={{ position: "relative", zIndex: 2 }}>
        <div
          className="hero-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(36px, 5vw, 64px)",
            alignItems: "center",
          }}
        >
          {/* Left editorial column */}
          <div>
            <ScrollReveal>
              <p className="kicker" style={{ color: "#3a7d26", marginBottom: "22px" }}>
                {HERO_DATA.kicker}
              </p>
            </ScrollReveal>

            <h1
              className="display-xl"
              style={{
                fontSize: "clamp(3.25rem, 7.6vw, 6.75rem)",
                margin: "0 0 28px",
              }}
            >
              <ScrollReveal delay={70}>
                <span style={{ display: "block" }}>{HERO_DATA.titleStart}</span>
              </ScrollReveal>
              <ScrollReveal delay={140}>
                <span style={{ display: "block", color: "#3a7d26" }}>
                  {HERO_DATA.titleAccent}
                </span>
              </ScrollReveal>
              <ScrollReveal delay={210}>
                <span style={{ display: "block" }}>{HERO_DATA.titleEnd}</span>
              </ScrollReveal>
            </h1>

            <ScrollReveal delay={280}>
              <p
                style={{
                  fontSize: "clamp(1rem, 1.35vw, 1.18rem)",
                  lineHeight: 1.65,
                  color: "rgba(8, 26, 46, 0.72)",
                  maxWidth: "540px",
                  marginBottom: "34px",
                }}
              >
                {HERO_DATA.lede}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={350}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <a href={HERO_DATA.primaryCta.href} className="pill-btn pill-btn--acid">
                  {HERO_DATA.primaryCta.label}
                </a>
                <a
                  href={HERO_DATA.secondaryCta.href}
                  className="pill-btn pill-btn--outline-dark"
                >
                  {HERO_DATA.secondaryCta.label}
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right photography + Recyclr circular seal */}
          <ScrollReveal delay={180}>
            <div style={{ position: "relative" }}>
              <div
                className="media-zoom"
                style={{
                  position: "relative",
                  aspectRatio: "4 / 4.4",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid var(--line)",
                }}
              >
                <HeroParallax>
                  <Image
                    src={HERO_DATA.mainImage.src}
                    alt={HERO_DATA.mainImage.alt}
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 45vw"
                    style={{ objectFit: "cover" }}
                  />
                </HeroParallax>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(11,25,39,0.05) 35%, rgba(11,25,39,0.72) 100%)",
                  }}
                />
              </div>

              {/* Circular motif inspired by recyclr.org */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-20px",
                  left: "-18px",
                  width: "152px",
                  height: "152px",
                  borderRadius: "50%",
                  background: "var(--acid)",
                  color: "var(--ink)",
                  display: "grid",
                  placeItems: "center",
                  textAlign: "center",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
                  padding: "16px",
                }}
              >
                <div
                  className="spin-slow"
                  style={{
                    position: "absolute",
                    inset: "8px",
                    borderRadius: "50%",
                    border: "1px dashed rgba(8, 26, 46, 0.35)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 2 }}>
                  <p
                    className="display-md"
                    style={{ fontSize: "0.95rem", lineHeight: 1.05, margin: 0 }}
                  >
                    {HERO_DATA.loopBadge.lines.map((line) => (
                      <span key={line} style={{ display: "block" }}>
                        {line}
                      </span>
                    ))}
                  </p>
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: "0.58rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                    }}
                  >
                    {HERO_DATA.loopBadge.sub}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Proof Bar (tcedenim.com pattern) */}
        <ScrollReveal delay={420}>
          <div
            style={{
              marginTop: "clamp(52px, 7vw, 88px)",
              borderTop: "1px solid var(--line)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "24px",
              paddingTop: "24px",
            }}
          >
            {HERO_DATA.proofBar.map((metric) => (
              <div key={metric.title}>
                <p
                  className="display-md"
                  style={{
                    fontSize: "1.25rem",
                    color: "#3a7d26",
                    margin: "0 0 4px",
                  }}
                >
                  {metric.title}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "rgba(8, 26, 46, 0.62)",
                  }}
                >
                  {metric.subtitle}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .hero-split {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
}
