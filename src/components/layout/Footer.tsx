import { FOOTER_DATA, SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--ink)",
        color: "var(--paper)",
        padding: "72px 0 40px",
      }}
    >
      <div className="container-site">
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "44px",
            paddingBottom: "52px",
            borderBottom: "1px solid var(--line-light)",
          }}
        >
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
              <span
                style={{
                  width: "36px",
                  height: "36px",
                  border: "1.5px solid var(--paper)",
                  borderRadius: "4px",
                  display: "grid",
                  placeItems: "center",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                }}
              >
                A
              </span>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    letterSpacing: "0.08em",
                  }}
                >
                  {SITE_CONFIG.name}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    color: "var(--acid)",
                  }}
                >
                  {SITE_CONFIG.subtitle}
                </p>
              </div>
            </div>
            <p
              style={{
                maxWidth: "400px",
                fontSize: "0.9rem",
                lineHeight: 1.65,
                color: "rgba(251, 250, 246, 0.62)",
                margin: 0,
              }}
            >
              {FOOTER_DATA.description}
            </p>
          </div>

          <div>
            <p className="kicker" style={{ color: "var(--acid)", marginBottom: "16px" }}>
              Explore
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {FOOTER_DATA.exploreLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(251, 250, 246, 0.72)",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="kicker" style={{ color: "var(--acid)", marginBottom: "16px" }}>
              Work with us
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {FOOTER_DATA.workLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(251, 250, 246, 0.72)",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p style={{ margin: 0, fontSize: "0.78rem", color: "rgba(251, 250, 246, 0.42)" }}>
            © 2026 {SITE_CONFIG.name} — {SITE_CONFIG.location}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: "0.72rem",
              lineHeight: 1.55,
              maxWidth: "560px",
              color: "rgba(251, 250, 246, 0.42)",
            }}
          >
            {FOOTER_DATA.legal}
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 820px) {
          .footer-grid {
            grid-template-columns: 1.4fr 0.8fr 0.8fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
