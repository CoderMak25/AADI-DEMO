import { ATELIER_CONFIG, FOOTER_DATA } from "@/data/atelier";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/Icons";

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
    <footer className="w-full bg-surface-container-low mt-8 border-t border-surface-container-high">
      <div className="w-full px-5 lg:px-16 py-14 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 flex flex-col justify-between pr-0 md:pr-8">
          <div className="space-y-2">
            <div className="text-[22px] leading-[30px] text-on-surface tracking-tight uppercase font-normal">
              {ATELIER_CONFIG.brand} — {ATELIER_CONFIG.subtitle}
            </div>
            <p className="text-[12px] leading-[18px] tracking-[0.02em] text-on-surface-variant max-w-sm font-light">
              {FOOTER_DATA.description}
            </p>
          </div>
          <div className="pt-4">
            <span className="text-[10px] leading-[14px] font-semibold uppercase tracking-widest text-on-surface-variant">
              {ATELIER_CONFIG.location}
            </span>
          </div>
        </div>

        <div className="md:col-span-3 space-y-2">
          <div className="text-[12px] leading-[16px] uppercase tracking-wider text-on-surface font-medium">
            Explore
          </div>
          <ul className="space-y-1.5 font-light">
            {FOOTER_DATA.exploreLinks.map((item) => (
              <li
                key={item.label}
                className="text-[12px] leading-[18px] text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2">
          <div className="text-[12px] leading-[16px] uppercase tracking-wider text-on-surface font-medium">
            Work with us
          </div>
          <ul className="space-y-1.5 font-light">
            {FOOTER_DATA.workLinks.map((item) => (
              <li
                key={item.label}
                className="text-[12px] leading-[18px] text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${ATELIER_CONFIG.email}`}
              className="text-[10px] leading-[14px] font-semibold uppercase tracking-widest text-on-surface underline underline-offset-4 decoration-outline-variant hover:decoration-primary transition-all font-mono"
            >
              {ATELIER_CONFIG.email}
            </a>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AADI on ${item.label}`}
                  title={item.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-variant/60 bg-surface text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors text-[11px] font-medium"
                >
                  {item.icon === "linkedin" ? (
                    <LinkedInIcon className="w-3.5 h-3.5" />
                  ) : (
                    <InstagramIcon className="w-3.5 h-3.5" />
                  )}
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-5 lg:px-16 py-4 bg-surface-container flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-on-surface-variant text-xs">
        <span className="text-[10px] leading-[14px] font-semibold tracking-wider shrink-0">
          © 2026 {ATELIER_CONFIG.brand}. ALL RIGHTS RESERVED.
        </span>
        <p className="text-[10px] leading-[15px] font-light max-w-2xl">
          {FOOTER_DATA.legal}
        </p>
      </div>
    </footer>
  );
}
