"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SpatialCorridor({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });

      const sections = gsap.utils.toArray<HTMLElement>(
        ".spatial-section",
        container
      );
      const isMobile = window.innerWidth < 768;
      const depthZ = isMobile ? -120 : -220;
      const minScale = isMobile ? 0.93 : 0.9;

      sections.forEach((section, index) => {
        const plane = section.querySelector<HTMLElement>(".spatial-plane");
        if (!plane) return;

        const isFirst = index === 0;
        const isLast = index === sections.length - 1;

        // Static perspective on outer section + single GPU-composited origin on plane
        gsap.set(section, { perspective: 1200 });
        gsap.set(plane, {
          transformOrigin: "50% 50%",
          force3D: true,
          backfaceVisibility: "hidden",
        });

        // 1. Arrival from behind in 3D space (for every chapter after Hero)
        if (!isFirst) {
          gsap.fromTo(
            plane,
            {
              z: depthZ,
              scale: minScale,
              opacity: 0.2,
            },
            {
              z: 0,
              scale: 1,
              opacity: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "top 20%",
                scrub: 0.5,
                fastScrollEnd: true,
              },
            }
          );
        }

        // 2. Departure receding backward in 3D space (for every chapter before the last)
        if (!isLast) {
          gsap.fromTo(
            plane,
            {
              z: 0,
              scale: 1,
              opacity: 1,
            },
            {
              z: depthZ,
              scale: minScale,
              opacity: 0.12,
              ease: "none",
              force3D: true,
              immediateRender: false,
              scrollTrigger: {
                trigger: section,
                start: isFirst ? "top top" : "bottom 82%",
                end: "bottom top",
                scrub: 0.5,
                fastScrollEnd: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, containerRef);

    // Exact anchor navigation targeting the un-transformed outer .spatial-section
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest("a[href^='#']");
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const rect = target.getBoundingClientRect();
      const targetTop = Math.max(0, rect.top + window.scrollY);
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-x-clip">
      {children}
    </div>
  );
}
