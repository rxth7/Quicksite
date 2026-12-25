"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const TRAIL =
  "M 232 566 C 296 430 356 296 520 214 C 668 140 872 160 966 302 C 1034 404 986 512 872 556";

export function SmootherBreeze() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".breeze__heading > *", {
        y: 56,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
      });

      gsap.set("#breeze-plane", {
        motionPath: {
          path: "#breeze-trail-path",
          align: "#breeze-trail-path",
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".breeze__stage",
          start: "top 82%",
          end: "bottom 45%",
          scrub: 1,
        },
      });

      tl.fromTo(
        "#breeze-trail-mask",
        { drawSVG: "0%" },
        { drawSVG: "100%", ease: "none", duration: 1 },
        0,
      )
        .to(
          "#breeze-plane",
          {
            motionPath: {
              path: "#breeze-trail-path",
              align: "#breeze-trail-path",
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            ease: "none",
            duration: 1,
          },
          0,
        )
        .fromTo(
          "#breeze-plane",
          { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" },
          { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(2)" },
          0,
        );

      gsap.from(".breeze__effortless", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".breeze__effortless", start: "top 85%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="breeze" id="scroll-smoother" ref={rootRef} aria-labelledby="breeze-heading">
      <div className="shell breeze__heading">
        <span className="eyebrow">ScrollSmoother</span>
        <h2 id="breeze-heading" className="h-l">
          It&apos;s like a<br />
          gentle breeze
        </h2>
      </div>

      <div className="breeze__stage">
        <svg
          className="breeze__trail"
          viewBox="0 0 1240 600"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="A paper plane gliding along a dotted arc as the page scrolls"
        >
          <defs>
            <linearGradient id="planeWingTop" gradientUnits="userSpaceOnUse" x1="0" y1="-30" x2="64" y2="16">
              <stop offset="0" stopColor="#ffe9fe" />
              <stop offset="0.55" stopColor="#c3b1ff" />
              <stop offset="1" stopColor="#8f93ff" />
            </linearGradient>
            <linearGradient id="planeWingBottom" gradientUnits="userSpaceOnUse" x1="-10" y1="40" x2="64" y2="10">
              <stop offset="0" stopColor="#00bae2" />
              <stop offset="0.55" stopColor="#7fb6ff" />
              <stop offset="1" stopColor="#c9a4ff" />
            </linearGradient>
            <linearGradient id="planeKeel" gradientUnits="userSpaceOnUse" x1="6" y1="26" x2="62" y2="10">
              <stop offset="0" stopColor="#6a5cff" />
              <stop offset="1" stopColor="#b7a1ff" />
            </linearGradient>
            <mask id="breezeTrailMask" maskUnits="userSpaceOnUse">
              <path
                id="breeze-trail-mask"
                d={TRAIL}
                fill="none"
                stroke="#ffffff"
                strokeWidth="18"
                strokeLinecap="round"
              />
            </mask>
          </defs>

          <path
            id="breeze-trail-path"
            d={TRAIL}
            fill="none"
            stroke="#ffd7fd"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="0.1 13"
            mask="url(#breezeTrailMask)"
          />

          <g id="breeze-plane">
            <polygon points="64,10 0,-28 20,6" fill="url(#planeWingTop)" />
            <polygon points="0,-28 20,6 -14,10" fill="#f7c8ff" opacity="0.9" />
            <polygon points="64,10 20,6 -10,40" fill="url(#planeWingBottom)" />
            <polygon points="64,10 20,6 8,24" fill="url(#planeKeel)" />
          </g>
        </svg>

        <p className="breeze__effortless">
          Effortlessly guiding your users from one section to another.
        </p>
      </div>
    </section>
  );
}
