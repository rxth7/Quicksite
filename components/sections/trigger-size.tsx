"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function TriggerSize() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 78%",
          end: "bottom 60%",
          scrub: 1,
        },
      });

      tl.from(".size-word", { y: 46, opacity: 0, duration: 0.5, stagger: 0.1 }, 0)
        .fromTo(
          ".size-device--desktop",
          { scaleX: 0.35, opacity: 0, transformOrigin: "50% 100%" },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" },
          0.15,
        )
        .fromTo(
          ".size-device--tablet",
          { scaleX: 0.35, opacity: 0, transformOrigin: "50% 100%" },
          { scaleX: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" },
          0.28,
        )
        .fromTo(
          ".size-device--phone",
          { scaleX: 0.35, opacity: 0, transformOrigin: "50% 100%" },
          { scaleX: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" },
          0.4,
        )
        .from(".size-note", { opacity: 0, y: 22, duration: 0.4 }, 0.55);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="size-section" ref={rootRef} aria-labelledby="size-heading">
      <div className="shell">
        <h2 id="size-heading" className="size-row">
          <span className="size-word">Any</span>
          <span className="size-devices" aria-hidden="true">
            <svg className="size-device--desktop" viewBox="0 0 130 84" fill="none">
              <rect x="5" y="4" width="120" height="76" rx="10" stroke="url(#sizeGrad)" strokeWidth="5" />
              <rect x="18" y="18" width="46" height="9" rx="4.5" fill="url(#sizeGrad)" />
              <rect x="18" y="34" width="76" height="7" rx="3.5" fill="url(#sizeGrad)" opacity="0.65" />
              <rect x="18" y="48" width="58" height="7" rx="3.5" fill="url(#sizeGrad)" opacity="0.4" />
            </svg>
            <svg className="size-device--tablet" viewBox="0 0 76 84" fill="none">
              <rect x="5" y="4" width="66" height="76" rx="12" stroke="url(#sizeGrad)" strokeWidth="5" />
              <rect x="16" y="20" width="34" height="7" rx="3.5" fill="url(#sizeGrad)" />
              <rect x="16" y="34" width="44" height="6" rx="3" fill="url(#sizeGrad)" opacity="0.6" />
            </svg>
            <svg className="size-device--phone" viewBox="0 0 46 84" fill="none">
              <rect x="5" y="4" width="36" height="76" rx="10" stroke="url(#sizeGrad)" strokeWidth="5" />
              <rect x="13" y="22" width="20" height="6" rx="3" fill="url(#sizeGrad)" />
              <rect x="13" y="34" width="14" height="6" rx="3" fill="url(#sizeGrad)" opacity="0.55" />
            </svg>
          </span>
          <span className="size-word">Size</span>
        </h2>

        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <linearGradient id="sizeGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#00bae2" />
              <stop offset="0.5" stopColor="#a79cff" />
              <stop offset="1" stopColor="#ffd7fd" />
            </linearGradient>
          </defs>
        </svg>

        <p className="size-note">
          Craft animations for any viewport size with <code>gsap.matchMedia()</code>
        </p>
      </div>
    </section>
  );
}
