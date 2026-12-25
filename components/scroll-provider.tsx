"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollSmoother, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { setSmoother } from "@/lib/smoother";
import { SiteHeader } from "@/components/site-header";

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const [ready, setReady] = useState(false);

  // Sections mount one render after the smoother exists, so ScrollTrigger creates
  // every pin with the transform-based pinType that ScrollSmoother requires.
  useLayoutEffect(() => {
    const reduce = prefersReducedMotion();
    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current!,
      content: contentRef.current!,
      smooth: reduce ? 0 : 1.15,
      smoothTouch: reduce ? 0 : 0.12,
      effects: false,
      normalizeScroll: false,
    });
    smootherRef.current = smoother;
    setSmoother(smoother);
    setReady(true);

    return () => {
      setSmoother(null);
      smootherRef.current = null;
      smoother.kill();
    };
  }, []);

  // Content renders after the smoother is created, so parallax effects and
  // trigger measurements are wired up once the sections are in the DOM.
  useEffect(() => {
    if (!ready) return;
    const smoother = smootherRef.current;
    if (!smoother) return;

    smoother.effects("[data-speed], [data-lag]");
    ScrollTrigger.refresh();

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, [ready]);

  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          {ready ? children : null}
        </div>
      </div>
    </>
  );
}
