"use client";
import { useEffect, useRef } from "react";

/*
  Replicates the original site's scroll-driven hero animation:
  - The illustration stays pinned (position:sticky via parent) while scrolling
    through the hero + "Tout simplement" rows.
  - .stepInit elements (rocket, clouds, bag) slide out to the right when the
    user scrolls past ~35% of the merged section.
  - .stepNext elements (bank, phone) fade/slide in at the same moment.
  Classes .stepInit/.stepNext already exist in the extracted SVG markup.
*/
export default function HeroIllustration({ svg }: { svg: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest(".section-wave") as HTMLElement | null;
    if (!el || !section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight * 0.4, 1);
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      el.classList.toggle("is-active", progress > 0.35);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="hero-svg"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
