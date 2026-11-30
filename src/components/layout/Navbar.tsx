"use client";

import { useState } from "react";
import { ATELIER_CONFIG, ATELIER_NAV } from "@/data/atelier";
import { TextureIcon } from "@/components/ui/Icons";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-surface-container-high/60 shadow-[0_1px_8px_rgba(0,0,0,0.02)]">
      <div className="h-20 w-full px-5 lg:px-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="flex flex-col tracking-widest group">
            <span className="text-[28px] leading-[36px] uppercase text-on-surface tracking-[0.2em] font-normal">
              {ATELIER_CONFIG.brand}
            </span>
            <span className="text-[10px] leading-[14px] text-on-surface-variant uppercase tracking-[0.2em] font-semibold">
              {ATELIER_CONFIG.subtitle}
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-outline-variant/30 text-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-live-dot" />
            <span className="text-[10px] leading-[14px] font-semibold uppercase tracking-widest">
              {ATELIER_CONFIG.coordinates}
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-7">
          {ATELIER_NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] leading-[16px] font-medium uppercase tracking-[0.12em] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full border border-outline-variant hover:border-primary text-on-surface transition-all text-[12px] leading-[16px] font-medium uppercase tracking-wider bg-surface/50"
          >
            Develop with us ↗
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Atelier Menu"
            aria-expanded={open}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-sm cursor-pointer md:cursor-default active:scale-95 transition-transform duration-200"
          >
            {/* Mobile animated 3-dots -> X */}
            <span className="md:hidden relative w-4 h-4 flex items-center justify-center">
              <span
                className={`absolute w-1 h-1 rounded-full bg-on-primary transition-all duration-300 ease-out ${
                  open
                    ? "w-3.5 h-[1.5px] rounded-full rotate-45 translate-x-0"
                    : "-translate-x-1.5"
                }`}
              />
              <span
                className={`absolute w-1 h-1 rounded-full bg-on-primary transition-all duration-200 ease-out ${
                  open ? "opacity-0 scale-0" : "opacity-100 scale-100"
                }`}
              />
              <span
                className={`absolute w-1 h-1 rounded-full bg-on-primary transition-all duration-300 ease-out ${
                  open
                    ? "w-3.5 h-[1.5px] rounded-full -rotate-45 translate-x-0"
                    : "translate-x-1.5"
                }`}
              />
            </span>

            {/* Desktop texture mark */}
            <TextureIcon className="hidden md:block w-[18px] h-[18px] text-on-primary" />
          </button>
        </div>
      </div>

      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-surface border-t border-surface-container-high px-5 py-6 flex flex-col gap-4">
            {ATELIER_NAV.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${idx * 45}ms` : "0ms" }}
                className={`text-sm font-medium uppercase tracking-[0.12em] text-on-surface transition-all duration-300 ${
                  open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open ? `${ATELIER_NAV.length * 45}ms` : "0ms",
              }}
              className={`inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-medium uppercase tracking-wider self-start transition-all duration-300 ${
                open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
              }`}
            >
              Develop with us ↗
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
