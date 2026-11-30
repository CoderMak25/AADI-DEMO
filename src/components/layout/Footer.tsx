import { ATELIER_CONFIG, FOOTER_DATA } from "@/data/atelier";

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
          <div className="pt-2">
            <a
              href={`mailto:${ATELIER_CONFIG.email}`}
              className="text-[10px] leading-[14px] font-semibold uppercase tracking-widest text-on-surface underline underline-offset-4 decoration-outline-variant hover:decoration-primary transition-all font-mono"
            >
              {ATELIER_CONFIG.email}
            </a>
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
