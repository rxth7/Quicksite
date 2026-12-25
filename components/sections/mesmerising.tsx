"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { CodeBlock, type Token } from "@/components/code-block";

const CODE: Token[][] = [
  [["<", "punct"], ["div", "tag"], [" ", "punct"], ["data-speed", "attr"], ["=", "punct"], ['"0.8"', "str"], ["></", "punct"], ["div", "tag"], [">", "punct"]],
  [["<", "punct"], ["div", "tag"], [" ", "punct"], ["data-speed", "attr"], ["=", "punct"], ['"2.0"', "str"], ["></", "punct"], ["div", "tag"], [">", "punct"]],
  [["<", "punct"], ["div", "tag"], [" ", "punct"], ["data-speed", "attr"], ["=", "punct"], ['"1.2"', "str"], ["></", "punct"], ["div", "tag"], [">", "punct"]],
];

type Floater = {
  top: string;
  left: string;
  width: string;
  height: string;
  speed: number;
  tone?: "pink" | "dot";
  label?: string;
  lag?: number;
  hideOnMobile?: boolean;
};

const FLOATERS: Floater[] = [
  { top: "5%", left: "20%", width: "1.6rem", height: "6rem", speed: 0.8, label: "0.8" },
  { top: "9%", left: "68%", width: "1.2rem", height: "4.6rem", speed: 1.25, tone: "pink" },
  { top: "16%", left: "84%", width: "1rem", height: "4rem", speed: 0.85 },
  { top: "7%", left: "45%", width: "0.7rem", height: "2.8rem", speed: 1.6, hideOnMobile: true },
  { top: "36%", left: "8%", width: "1.1rem", height: "4.4rem", speed: 1.15, tone: "pink" },
  { top: "50%", left: "4%", width: "1.3rem", height: "5rem", speed: 0.8, tone: "pink", lag: 0.3 },
  { top: "62%", left: "23%", width: "0.7rem", height: "2.5rem", speed: 1.35, tone: "pink", hideOnMobile: true },
  { top: "40%", left: "90%", width: "1.4rem", height: "5.4rem", speed: 2, label: "2.0" },
  { top: "68%", left: "86%", width: "1.2rem", height: "4.6rem", speed: 0.8, label: "0.8", tone: "pink" },
  { top: "79%", left: "67%", width: "0.8rem", height: "3.2rem", speed: 1.4, hideOnMobile: true },
  { top: "84%", left: "41%", width: "1.5rem", height: "5.4rem", speed: 1.2, label: "1.2" },
  { top: "72%", left: "11%", width: "2.1rem", height: "2.1rem", speed: 1.25, tone: "dot" },
  { top: "30%", left: "34%", width: "0.6rem", height: "0.6rem", speed: 1.1, tone: "dot", hideOnMobile: true },
  { top: "90%", left: "79%", width: "1.2rem", height: "1.2rem", speed: 0.9, tone: "dot" },
];

export function Mesmerising() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".mesmerise__content > *", {
        y: 48,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 60%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mesmerise" ref={rootRef} aria-labelledby="mesmerise-heading">
      {FLOATERS.map((floater, index) => (
        <div
          key={index}
          className={`floater${floater.hideOnMobile ? " floater--hide-mobile" : ""}`}
          data-speed={floater.speed}
          data-lag={floater.lag}
          style={{ top: floater.top, left: floater.left, width: floater.width, height: floater.height }}
          aria-hidden="true"
        >
          <div
            className={`floater__shape${floater.tone === "pink" ? " floater__shape--pink" : ""}${
              floater.tone === "dot" ? " floater__shape--dot" : ""
            }`}
            style={{ animationDelay: `${(index % 5) * 0.7}s` }}
          />
          {floater.label ? <span className="floater__label">{floater.label}</span> : null}
        </div>
      ))}

      <div className="mesmerise__content shell">
        <h2 id="mesmerise-heading" className="h-l">
          Create
          <br />
          mesmerising effects
        </h2>
        <p className="lede">
          Add gorgeous parallax and trailing effects by simply adding a data attribute
        </p>
        <CodeBlock lines={CODE} />
      </div>
    </section>
  );
}
