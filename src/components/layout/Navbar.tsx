"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        inset: "0 0 auto 0",
        zIndex: 60,
        padding: scrolled ? "12px clamp(12px, 3vw, 28px)" : "22px 0",
        pointerEvents: "none",
        transition: "padding 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div
        className={scrolled ? "" : "container-site"}
        style={{
          pointerEvents: "auto",
          width: scrolled ? "min(1180px, 100%)" : undefined,
          marginLeft: "auto",
          marginRight: "auto",
          padding: scrolled ? "8px 10px 8px 20px" : undefined,
          borderRadius: scrolled ? "9999px" : "0px",
          background: scrolled ? "rgba(255, 255, 255, 0.78)" : "transparent",
          backdropFilter: scrolled ? "blur(18px) saturate(160%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(18px) saturate(160%)" : "none",
          border: scrolled
            ? "1px solid rgba(8, 26, 46, 0.12)"
            : "1px solid transparent",
          boxShadow: scrolled
            ? "0 14px 36px -10px rgba(8, 26, 46, 0.16)"
            : "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            textDecoration: "none",
            color: "var(--ink)",
            transition: "color 0.3s ease",
          }}
        >
          <span
            style={{
              width: "36px",
              height: "36px",
              border: "1.5px solid rgba(8, 26, 46, 0.75)",
              borderRadius: "4px",
              display: "grid",
              placeItems: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.9rem",
              transition: "border-color 0.3s ease",
            }}
          >
            A
          </span>
          <span>
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.05rem",
                letterSpacing: "0.08em",
                lineHeight: 1.05,
              }}
            >
              {SITE_CONFIG.name}
            </span>
            <span
              style={{
                display: "block",
                fontSize: "0.52rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: "#3a7d26",
                marginTop: "2px",
                transition: "color 0.3s ease",
              }}
            >
              {SITE_CONFIG.subtitle}
            </span>
          </span>
        </a>

        <nav className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: "0.78rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(8, 26, 46, 0.78)",
                textDecoration: "none",
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(8, 26, 46, 0.78)")
              }
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="pill-btn pill-btn--acid"
            style={{ padding: "11px 20px", fontSize: "0.75rem" }}
          >
            Develop with us ↗
          </a>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
          style={{
            display: "none",
            background: "transparent",
            border: "1px solid rgba(8, 26, 46, 0.25)",
            borderRadius: "999px",
            padding: "8px 14px",
            color: "var(--ink)",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "color 0.3s ease, border-color 0.3s ease",
          }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div
          style={{
            pointerEvents: "auto",
            width: scrolled ? "min(1180px, 100%)" : "100%",
            margin: scrolled ? "10px auto 0" : "12px 0 0",
            background: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            padding: "28px 24px 36px",
            borderRadius: scrolled ? "24px" : "0px",
            border: scrolled
              ? "1px solid rgba(8, 26, 46, 0.12)"
              : "none",
            borderBottom: scrolled
              ? "1px solid rgba(8, 26, 46, 0.12)"
              : "1px solid rgba(8, 26, 46, 0.1)",
            boxShadow: scrolled
              ? "0 20px 48px -12px rgba(8, 26, 46, 0.18)"
              : "0 12px 32px -10px rgba(8, 26, 46, 0.1)",
          }}
        >
          <div className="container-site" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="display-md"
                style={{
                  fontSize: "1.4rem",
                  color: "var(--ink)",
                  textDecoration: "none",
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="pill-btn pill-btn--acid"
              style={{ alignSelf: "flex-start", marginTop: "8px" }}
            >
              Develop with us ↗
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-toggle { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
