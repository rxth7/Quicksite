"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function ScrollPlugins() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 68%",
          end: "bottom 50%",
          scrub: 1,
        },
      });

      tl.fromTo(
        "#ring-enter",
        { scale: 0.62, opacity: 0, rotate: -14, transformOrigin: "50% 50%" },
        { scale: 1, opacity: 1, rotate: 0, ease: "power2.out", duration: 1.4 },
        0,
      )
        .fromTo("#ring-spin", { rotate: -10 }, { rotate: 24, ease: "none" }, 0)
        .fromTo("#ring-main", { attr: { ry: 160 } }, { attr: { ry: 182 }, ease: "sine.inOut" }, 0)
        .from(".plugins-copy .eyebrow", { y: 24, opacity: 0, duration: 0.5 }, 0)
        .from(".plugins-copy .h-l", { y: 60, opacity: 0, duration: 0.8 }, 0.05)
        .from(".plugins-lower > .lede", { y: 36, opacity: 0, duration: 0.6 }, 0.25)
        .from(".plugins-note", { y: 30, opacity: 0, duration: 0.6 }, 0.4);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section plugins-section" id="plugins" ref={rootRef} aria-labelledby="plugins-heading">
      <div className="shell">
        <div className="plugins-copy">
          <span className="eyebrow">Scroll Plugins</span>
          <h2 id="plugins-heading" className="h-l">
            Infinitely Flexible,
            <br />
            Highly Optimised
          </h2>
        </div>

        <div className="plugins-lower">
          <p className="lede">
            Debounced events, pre-calculated intersection points, synced updates and throttled
            resize recalculations. We tackle performance headaches so you can focus on the fun
            stuff.
          </p>

          <div className="plugins-lower__art">
            <div className="ring-wrap">
              <svg
                className="ring-art"
                viewBox="0 0 529 534"
                role="img"
                aria-label="A glossy ring that twists in 3D as you scroll"
              >
                <defs>
                  <linearGradient id="ringGradMain" gradientUnits="userSpaceOnUse" x1="58" y1="452" x2="472" y2="72">
                    <stop offset="0" stopColor="#00bae2" />
                    <stop offset="0.3" stopColor="#48b8f5" />
                    <stop offset="0.58" stopColor="#a79cff" />
                    <stop offset="0.82" stopColor="#ffc9fa" />
                    <stop offset="1" stopColor="#ffe9fe" />
                  </linearGradient>
                  <linearGradient id="ringGradInner" gradientUnits="userSpaceOnUse" x1="130" y1="400" x2="420" y2="110">
                    <stop offset="0" stopColor="#1cbde6" />
                    <stop offset="0.32" stopColor="#9ad6ff" />
                    <stop offset="0.62" stopColor="#dcb9ff" />
                    <stop offset="1" stopColor="#ffd7fd" />
                  </linearGradient>
                </defs>

                <g id="ring-enter">
                  <g id="ring-spin">
                    <g transform="rotate(-22 265 268)">
                      <ellipse
                        id="ring-main"
                        cx="265"
                        cy="268"
                        rx="202"
                        ry="182"
                        fill="none"
                        stroke="url(#ringGradMain)"
                        strokeWidth="104"
                      />
                    </g>
                    <g transform="rotate(-22 252 258)">
                      <ellipse
                        cx="252"
                        cy="258"
                        rx="136"
                        ry="116"
                        fill="none"
                        stroke="url(#ringGradInner)"
                        strokeWidth="62"
                      />
                    </g>
                    <path
                      d="M92 210c34-72 118-118 214-108"
                      fill="none"
                      stroke="rgba(255,255,255,0.5)"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              </svg>
            </div>
            <p className="lede plugins-note">
              Slide, zoom, morph, draw. Link any QuickSite Technologies animation to scroll — it&apos;s completely
              framework agnostic.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
