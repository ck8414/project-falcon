"use client";
import { useEffect, useRef } from "react";
import "@/app/gc-v3.css";

// Wraps markup ported from the v3 mock-up. Styles in gc-v3.css only apply inside .gcx,
// so they never leak into the Tailwind-built sections. Also runs the mock-up's
// scroll-reveal: .fade-up elements get .visible when they enter the viewport.
export default function GcxScope({ children, as = "div" }: { children: React.ReactNode; as?: "div" | "main" }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".fade-up");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    root.classList.add("js"); // enable hide-until-revealed only once JS is running
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className="gcx" id={as === "main" ? "main" : undefined}>
      {children}
    </Tag>
  );
}
