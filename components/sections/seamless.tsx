"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function Seamless() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".seamless-copy > *", {
        y: 54,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".seamless__art",
          start: "top 82%",
          end: "bottom 45%",
          scrub: 1,
        },
      });

      tl.fromTo(
        ".bars",
        { yPercent: 14, scaleY: 0.55, opacity: 0, transformOrigin: "50% 100%" },
        { yPercent: 0, scaleY: 1, opacity: 1, ease: "power2.out", duration: 0.6 },
        0,
      )
        .fromTo(
          ".bar-outline",
          { rotateX: 72, opacity: 0, y: 26 },
          { rotateX: 0, opacity: 0.85, y: 0, ease: "power2.out", duration: 0.55, stagger: 0.08 },
          0.2,
        )
        .to(
          ".bar--rect",
          { borderRadius: 999, height: "88%", ease: "power1.inOut", duration: 0.6 },
          0.55,
        )
        .to(
          ".bar--pill",
          { borderRadius: 18, height: "96%", ease: "power1.inOut", duration: 0.6 },
          0.55,
        )
        .fromTo(
          ".bar--rect",
          { width: "clamp(3.6rem, 8.4vw, 7.6rem)" },
          { width: "clamp(4.6rem, 11vw, 10rem)", ease: "power1.inOut", duration: 0.6 },
          0.55,
        )
        .fromTo(
          ".bar--pill",
          { width: "clamp(3.6rem, 8.4vw, 7.6rem)" },
          { width: "clamp(3rem, 6.4vw, 5.6rem)", ease: "power1.inOut", duration: 0.6 },
          0.55,
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section seamless" ref={rootRef} aria-labelledby="seamless-heading">
      <div className="shell split">
        <div className="seamless-copy">
          <h2 id="seamless-heading" className="h-l">
            Seamlessly
            <br />
            integrated
          </h2>
          <p className="lede">
            Get all the capabilities of QuickSite Technologies and ScrollTrigger with the added benefits of smooth
            scrolling. With tight integration across the whole ecosystem, even the most complex
            animations look flawless.
          </p>
        </div>

        <div className="seamless__art" role="img" aria-label="Two gradient bars morph between a rounded rectangle and a capsule as you scroll">
          <div className="bars" aria-hidden="true">
            <div className="bar bar--rect" />
            <div className="bar bar--pill" />
          </div>
          <div className="bars__outlines" aria-hidden="true">
            <div className="bar-outline bar-outline--rect" />
            <div className="bar-outline bar-outline--pill" />
          </div>
        </div>
      </div>
    </section>
  );
}
