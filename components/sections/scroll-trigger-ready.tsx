"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { CodeBlock, type Token } from "@/components/code-block";
import { SmoothLink } from "@/components/smooth-link";
import { ArrowRight } from "@/components/icons";

const CODE: Token[][] = [
  [["gsap", "base"], [".", "punct"], ["timeline", "fn"], ["({", "punct"]],
  [["  scrollTrigger", "prop"], [": {", "punct"]],
  [["    scrub", "key"], [": ", "punct"], ["1", "num"], [",", "punct"]],
  [["    trigger", "key"], [": ", "punct"], ['".scroll-trigger-ready__worm-wrap"', "str"], [",", "punct"]],
  [["    start", "key"], [": ", "punct"], ['"top 90%"', "str"], [",", "punct"]],
  [["    end", "key"], [": ", "punct"], ['"bottom 30%"', "str"], [",", "punct"]],
  [["  },", "punct"]],
  [["});", "punct"]],
];

const WORM_PATH =
  "M 846 128 C 660 128 590 196 592 286 C 594 384 700 408 806 430 C 916 454 926 566 800 596 L 520 632 C 330 654 236 726 268 800 C 296 862 428 872 566 852 L 800 816";

export function ScrollTriggerReady() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const path = rootRef.current?.querySelector<SVGPathElement>("#worm-path");
      const sheen = rootRef.current?.querySelector<SVGPathElement>("#worm-sheen");
      if (!path) return;
      const length = path.getTotalLength();

      [path, sheen].forEach((el) => {
        if (!el) return;
        gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap.set("#worm-ball-2", { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 72%",
          end: "bottom 55%",
          scrub: 1,
        },
      });

      tl.to([path, sheen], { strokeDashoffset: 0, ease: "none", duration: 1 }, 0)
        .to("#worm-ball-2", { opacity: 1, duration: 0.04 }, 0)
        .to(
          "#worm-ball-2",
          {
            motionPath: {
              path: "#worm-path",
              align: "#worm-path",
              alignOrigin: [0.5, 0.5],
            },
            ease: "none",
            duration: 0.96,
          },
          0.04,
        )
        .fromTo(
          "#worm-ball-1",
          { scale: 0.4, opacity: 0, transformOrigin: "50% 50%" },
          { scale: 1, opacity: 1, duration: 0.12, ease: "back.out(2)" },
          0,
        );

      gsap.from(".ready-copy > *", {
        y: 48,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: ".ready-copy", start: "top 78%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section ready" id="scroll-trigger" ref={rootRef} aria-labelledby="ready-heading">
      <div className="shell split">
        <div className="ready-copy">
          <span className="eyebrow">ScrollTrigger</span>
          <h2 id="ready-heading" className="h-l">
            Ready, Set,
            <br />
            Scroll
          </h2>
          <p className="lede">
            Tell stunning and interactive stories. Give any tween or timeline a ScrollTrigger with
            just one line of code or customise as needed.
          </p>
          <CodeBlock lines={CODE} />
          <div className="btn-row">
            <SmoothLink href="#community" className="btn btn--outline">
              Demos <ArrowRight />
            </SmoothLink>
            <SmoothLink href="#plugins" className="btn btn--solid">
              Docs
            </SmoothLink>
          </div>
        </div>

        <div className="worm-wrap">
          <svg
            className="worm-art"
            viewBox="0 0 900 880"
            role="img"
            aria-label="A gradient tube that wriggles into view as you scroll, carrying two glossy spheres"
          >
            <defs>
              <linearGradient id="wormGrad" gradientUnits="userSpaceOnUse" x1="820" y1="80" x2="180" y2="880">
                <stop offset="0" stopColor="#4cc6f4" />
                <stop offset="0.3" stopColor="#8ea6ff" />
                <stop offset="0.58" stopColor="#c9a4ff" />
                <stop offset="0.8" stopColor="#ffb3f7" />
                <stop offset="1" stopColor="#ffd7fd" />
              </linearGradient>
              <linearGradient id="wormGradSheen" gradientUnits="userSpaceOnUse" x1="820" y1="80" x2="180" y2="880">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0.1" />
              </linearGradient>
              <radialGradient id="wormBall" cx="0.36" cy="0.3" r="0.82">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.32" stopColor="#ffe9fe" />
                <stop offset="0.66" stopColor="#ffb0f6" />
                <stop offset="1" stopColor="#b3a0ff" />
              </radialGradient>
              <radialGradient id="wormBallTwo" cx="0.36" cy="0.3" r="0.82">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.3" stopColor="#e8f8ff" />
                <stop offset="0.66" stopColor="#9cdcff" />
                <stop offset="1" stopColor="#7f8dff" />
              </radialGradient>
            </defs>

            <path
              id="worm-path"
              d={WORM_PATH}
              fill="none"
              stroke="url(#wormGrad)"
              strokeWidth="112"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              id="worm-sheen"
              d={WORM_PATH}
              fill="none"
              stroke="url(#wormGradSheen)"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(-10 -22)"
            />
            <g id="worm-ball-2">
              <circle cx="0" cy="0" r="66" fill="url(#wormBallTwo)" />
            </g>
            <g id="worm-ball-1">
              <circle cx="846" cy="128" r="62" fill="url(#wormBall)" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
