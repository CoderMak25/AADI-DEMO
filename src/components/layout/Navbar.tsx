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
        padding: scrolled ? "14px 0" : "22px 0",
        background: scrolled ? "rgba(8, 26, 46, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(251, 250, 246, 0.08)" : "none",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div
        className="container-site"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        <a
          href="#"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            textDecoration: "none",
            color: "var(--paper)",
          }}
        >
          <span
            style={{
              width: "36px",
              height: "36px",
              border: "1.5px solid rgba(251, 250, 246, 0.7)",
              borderRadius: "4px",
              display: "grid",
              placeItems: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.9rem",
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
                color: "var(--acid)",
                marginTop: "2px",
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
                color: "rgba(251, 250, 246, 0.76)",
                textDecoration: "none",
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--acid)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(251, 250, 246, 0.76)")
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
            border: "1px solid rgba(251, 250, 246, 0.28)",
            borderRadius: "999px",
            padding: "8px 14px",
            color: "var(--paper)",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(8, 26, 46, 0.98)",
            backdropFilter: "blur(16px)",
            padding: "28px 24px 36px",
            borderBottom: "1px solid rgba(251, 250, 246, 0.1)",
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
                  color: "var(--paper)",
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
