"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  className?: string;
  duration?: number;
}

const SINGLE_NUMBER_RE = /^([<~+]?)([\d,]+)(\s*[A-Za-z%]+)?$/;

export function CountUp({
  value,
  className = "",
  duration = 1100,
}: CountUpProps) {
  const parsed = useMemo(() => {
    const match = value.trim().match(SINGLE_NUMBER_RE);
    if (!match) return null;
    const [, prefix = "", numStr, suffix = ""] = match;
    const target = Number.parseInt(numStr.replace(/,/g, ""), 10);
    if (Number.isNaN(target)) return null;
    return {
      prefix,
      target,
      useCommas: numStr.includes(","),
      suffix,
    };
  }, [value]);

  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!parsed) return;
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.unobserve(entry.target);

            const startTime = performance.now();
            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(parsed.target * eased);
              const formatted = parsed.useCommas
                ? current.toLocaleString("en-US")
                : String(current);
              setDisplayValue(`${parsed.prefix}${formatted}${parsed.suffix}`);

              if (progress < 1) {
                rafId = requestAnimationFrame(tick);
              } else {
                setDisplayValue(value);
              }
            };

            rafId = requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [parsed, duration, value]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
