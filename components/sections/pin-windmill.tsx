"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { CodeBlock, type Token } from "@/components/code-block";

const CODE: Token[][] = [
  [["const", "fn"], [" tl ", "base"], ["=", "punct"], [" gsap", "base"], [".", "punct"], ["timeline", "fn"], ["({", "punct"]],
  [["  scrollTrigger", "prop"], [": {", "punct"]],
  [["    scrub", "key"], [": ", "punct"], ["1", "num"], [",", "punct"]],
  [["    pin", "key"], [": ", "punct"], ["true", "num"], [",", "punct"]],
  [["    trigger", "key"], [": ", "punct"], ['"#pin-windmill"', "str"], [",", "punct"]],
  [["    start", "key"], [": ", "punct"], ['"50% 50%"', "str"], [",", "punct"]],
  [["    endTrigger", "key"], [": ", "punct"], ['"#pin-windmill-wrap"', "str"], [",", "punct"]],
  [["    end", "key"], [": ", "punct"], ['"bottom 50%"', "str"], [",", "punct"]],
  [["  },", "punct"]],
  [["});", "punct"]],
  [["tl", "base"], [".", "punct"], ["to", "fn"], ["(", "punct"], ['"#pin-windmill-svg"', "str"], [", {", "punct"]],
  [["  rotateZ", "key"], [": ", "punct"], ["900", "num"], [",", "punct"]],
  [["});", "punct"]],
];

const BLADE = "M 200 200 L 200 70 A 130 130 0 0 1 320 151 Z";

export function PinWindmill() {
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const stage = stageRef.current;
    const wrap = wrapRef.current;
    if (!stage || !wrap) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 56rem)", () => {
      gsap.from(".pin-copy > *", {
        y: 54,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: wrap, start: "top 70%" },
      });

      gsap.from(".pin-markers", {
        opacity: 0,
        x: 24,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: stage, start: "top 65%" },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          endTrigger: wrap,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        "#pin-windmill-svg",
        { rotate: 0, transformOrigin: "50% 50%" },
        { rotate: 900, ease: "none", duration: 1 },
        0,
      )
        .fromTo("#pin-marker-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: 0.94 }, 0.03)
        .fromTo("#pin-marker-start", { scaleX: 0.2 }, { scaleX: 1, ease: "power1.out", duration: 0.08 }, 0)
        .fromTo("#pin-marker-end", { scaleX: 0.2 }, { scaleX: 1, ease: "power1.out", duration: 0.08 }, 0.92)
        .fromTo(
          "#pin-windmill-svg",
          { scale: 0.92 },
          { scale: 1.06, ease: "sine.inOut", duration: 1 },
          0,
        );
    });

    // Small screens can't hold a full-viewport pinned stage, so the pinwheel
    // simply spins in place while the section scrolls past.
    mm.add("(max-width: 55.99rem)", () => {
      gsap.from(".pin-copy > *", {
        y: 44,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: wrap, start: "top 78%" },
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 80%",
            end: "bottom 35%",
            scrub: 1,
          },
        })
        .fromTo(
          "#pin-windmill-svg",
          { rotate: -40, scale: 0.86, transformOrigin: "50% 50%" },
          { rotate: 680, scale: 1, ease: "none" },
          0,
        )
        .fromTo("#pin-marker-fill", { scaleY: 0 }, { scaleY: 1, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="pin-wrap" id="pin-windmill-wrap" ref={wrapRef} aria-labelledby="pin-heading">
      <div className="pin-stage" id="pin-windmill" ref={stageRef}>
        <div className="shell pin-grid">
          <div className="pin-copy">
            <h2 id="pin-heading" className="h-l">
              Pin, Scrub,
              <br />
              Debug
            </h2>
            <p className="lede">
              Pin sections in place, scrub through animations with the scrollbar, and debug easily
              by enabling visual markers.
            </p>
            <CodeBlock lines={CODE} />
          </div>

          <div className="pin-art">
            <svg
              className="windmill"
              viewBox="0 0 400 400"
              role="img"
              aria-label="A four-blade windmill pinwheel spinning as the section stays pinned"
            >
              <defs>
                <linearGradient id="windmillGrad" gradientUnits="userSpaceOnUse" x1="52" y1="352" x2="348" y2="48">
                  <stop offset="0" stopColor="#00bae2" />
                  <stop offset="0.3" stopColor="#5ec6ff" />
                  <stop offset="0.55" stopColor="#a09dff" />
                  <stop offset="0.78" stopColor="#ffb4f8" />
                  <stop offset="1" stopColor="#fff2fb" />
                </linearGradient>
              </defs>
              <g id="pin-windmill-svg">
                <path d={BLADE} fill="url(#windmillGrad)" transform="rotate(-8 200 200)" />
                <path d={BLADE} fill="url(#windmillGrad)" transform="rotate(84 200 200)" />
                <path d={BLADE} fill="url(#windmillGrad)" transform="rotate(176 200 200)" />
                <path d={BLADE} fill="url(#windmillGrad)" transform="rotate(268 200 200)" />
                <circle cx="200" cy="200" r="19" fill="#ffe9fe" opacity="0.95" />
              </g>
            </svg>

            <div className="pin-markers" aria-hidden="true">
              <span>Start</span>
              <span className="pin-markers__tick" id="pin-marker-start" />
              <span className="pin-markers__line">
                <i className="pin-markers__fill" id="pin-marker-fill" />
              </span>
              <span className="pin-markers__tick" id="pin-marker-end" />
              <span>End</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
