import { FOOTER_DATA, SITE_CONFIG } from "@/data/site";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/aadi-sustainability-solutions-pvt-ltd/",
    icon: "linkedin" as const,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/aadi_sspl?hvrq=N2UzMmJucWt0dW1o",
    icon: "instagram" as const,
  },
];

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

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AADI on ${item.label}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    border: "1px solid rgba(251, 250, 246, 0.22)",
                    color: "var(--paper)",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                  }}
                >
                  {item.icon === "linkedin" ? (
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 11v5M8 8v.01M12 16v-5m0 2a2.5 2.5 0 0 1 5 0v3"
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                    </svg>
                  )}
                  <span>{item.label}</span>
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
