"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** On desktop, turns vertical wheel movement into eased horizontal scrolling. */
export function HorizontalScroll({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let target = 0;
    let raf = 0;
    const tick = () => {
      const d = target - el.scrollLeft;
      if (Math.abs(d) < 1.5) { el.scrollLeft = target; raf = 0; return; }
      el.scrollLeft += d * 0.14 + Math.sign(d);
      raf = requestAnimationFrame(tick);
    };
    const wheel = (e: WheelEvent) => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0 || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      target = Math.max(0, Math.min(max, (raf ? target : el.scrollLeft) + dy));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) el.scrollLeft = target;
      else if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => { el.removeEventListener("wheel", wheel); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="rail" role="region" tabIndex={0} aria-label={label}>{children}</div>;
}
