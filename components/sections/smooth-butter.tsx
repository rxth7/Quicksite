"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { SmoothLink } from "@/components/smooth-link";
import { ArrowRight } from "@/components/icons";

const CENTER = 280;

const RINGS = [
  { r: 234, w: 42, paint: "url(#swirlBlue)", dash: 0.7, rot: -24 },
  { r: 188, w: 42, paint: "url(#swirlPink)", dash: 0.6, rot: 52 },
  { r: 142, w: 40, paint: "url(#swirlLilac)", dash: 0.72, rot: 128 },
  { r: 98, w: 38, paint: "url(#swirlCream)", dash: 0.62, rot: 214 },
  { r: 58, w: 34, paint: "url(#swirlBlue)", dash: 0.78, rot: 292 },
  { r: 22, w: 24, paint: "url(#swirlPink)", dash: 1, rot: 0 },
];

export function SmoothButter() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
          end: "bottom 45%",
          scrub: 1,
        },
      });

      tl.from(".butter-copy > *", { y: 54, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0)
        .fromTo(
          "#swirl-enter",
          { scale: 0.58, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: 0.9, ease: "power2.out" },
          0.05,
        )
        .fromTo(
          "#swirl-spin",
          { rotate: -45, transformOrigin: "50% 50%" },
          { rotate: 215, ease: "none", duration: 1.3 },
          0,
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section butter" ref={rootRef} aria-labelledby="butter-heading">
      <div className="shell split">
        <div className="butter-copy">
          <h2 id="butter-heading" className="h-l">
            It&apos;s smooth
            <br />
            like butter
          </h2>
          <p className="lede">
            ScrollSmoother leverages the native scroll mechanics meaning you can deliver a fluid
            and immersive experience for everyone, no matter the device or user input.
          </p>
          <div className="btn-row">
            <SmoothLink href="#community" className="btn btn--outline">
              Demos <ArrowRight />
            </SmoothLink>
            <SmoothLink href="#plugins" className="btn btn--solid">
              Docs
            </SmoothLink>
          </div>
        </div>

        <div className="swirl-wrap">
          <svg
            className="swirl-art"
            viewBox="0 0 560 560"
            role="img"
            aria-label="A soft swirl of blue, pink and cream ribbons slowly turning as you scroll"
          >
            <defs>
              <linearGradient id="swirlBlue" gradientUnits="userSpaceOnUse" x1="60" y1="500" x2="500" y2="60">
                <stop offset="0" stopColor="#00bae2" />
                <stop offset="0.45" stopColor="#7e9bff" />
                <stop offset="1" stopColor="#ffd7fd" />
              </linearGradient>
              <linearGradient id="swirlPink" gradientUnits="userSpaceOnUse" x1="40" y1="80" x2="520" y2="480">
                <stop offset="0" stopColor="#fff3fb" />
                <stop offset="0.5" stopColor="#ffb8f8" />
                <stop offset="1" stopColor="#c0a4ff" />
              </linearGradient>
              <linearGradient id="swirlLilac" gradientUnits="userSpaceOnUse" x1="480" y1="60" x2="80" y2="500">
                <stop offset="0" stopColor="#ffe9fe" />
                <stop offset="0.45" stopColor="#b3a2ff" />
                <stop offset="1" stopColor="#5f7bd6" />
              </linearGradient>
              <linearGradient id="swirlCream" gradientUnits="userSpaceOnUse" x1="60" y1="60" x2="500" y2="500">
                <stop offset="0" stopColor="#fffce1" />
                <stop offset="0.5" stopColor="#ffd7fd" />
                <stop offset="1" stopColor="#7fa3ff" />
              </linearGradient>
            </defs>

            <g id="swirl-enter">
              <g id="swirl-spin">
                {RINGS.map((ring) => {
                  const circumference = 2 * Math.PI * ring.r;
                  return (
                    <circle
                      key={ring.r}
                      cx={CENTER}
                      cy={CENTER}
                      r={ring.r}
                      fill="none"
                      stroke={ring.paint}
                      strokeWidth={ring.w}
                      strokeLinecap="round"
                      strokeDasharray={`${circumference * ring.dash} ${circumference}`}
                      transform={`rotate(${ring.rot} ${CENTER} ${CENTER})`}
                    />
                  );
                })}
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
