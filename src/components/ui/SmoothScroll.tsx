"use client";

import { useEffect } from "react";

const NAVBAR_OFFSET = 80;

export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isAnimating = false;
      document.documentElement.style.scrollBehavior = "";
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        window.scrollTo(0, targetY);
        stopAnimation();
        return;
      }

      currentY += diff * 0.11;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (!isAnimating) {
        isAnimating = true;
        currentY = window.scrollY;
        document.documentElement.style.scrollBehavior = "auto";
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      // Ignore horizontal-only gestures
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

      e.preventDefault();
      if (!isAnimating) {
        targetY = window.scrollY;
      }
      const multiplier = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + e.deltaY * multiplier));
      startAnimation();
    };

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href === "#") {
        e.preventDefault();
        targetY = 0;
        startAnimation();
        return;
      }

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
      targetY = Math.max(0, Math.min(getMaxScroll(), top));
      startAnimation();
      history.pushState(null, "", href);
    };

    const onUserInterrupt = () => {
      if (isAnimating) {
        stopAnimation();
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("click", onAnchorClick);
    window.addEventListener("touchstart", onUserInterrupt, { passive: true });
    window.addEventListener("pointerdown", onUserInterrupt, { passive: true });
    window.addEventListener("keydown", onUserInterrupt, { passive: true });

    return () => {
      stopAnimation();
      window.removeEventListener("wheel", onWheel);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("touchstart", onUserInterrupt);
      window.removeEventListener("pointerdown", onUserInterrupt);
      window.removeEventListener("keydown", onUserInterrupt);
    };
  }, []);

  return null;
}
