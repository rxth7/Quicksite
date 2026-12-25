"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { Brace } from "@/components/icons";

const FLAIRS = [
  { id: "flair-1", fill: "url(#heroGradViolet)", d: 0.9 },
  { id: "flair-2", fill: "url(#heroGradPink)", d: 1.05 },
  { id: "flair-3", fill: "url(#heroGradPinkLight)", d: 0.85 },
  { id: "flair-flower", fill: "url(#heroGradPinkLight)", d: 1.1 },
  { id: "flair-sphere", fill: "url(#heroGradSphere)", d: 1 },
  { id: "flair-6", fill: "url(#heroGradLilacPill)", d: 0.95 },
  { id: "flair-long", fill: "url(#heroGradLongPill)", d: 1.15 },
  { id: "flair-right", fill: "url(#heroGradRight)", d: 1 },
];

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .from(".hero__title", { y: 110, opacity: 0, scale: 0.94, duration: 1.1 })
        .from(
          ".flair",
          {
            scale: 0.2,
            opacity: 0,
            transformOrigin: "50% 50%",
            duration: 1.25,
            ease: "elastic.out(1, 0.58)",
            stagger: 0.06,
          },
          0.2,
        )
        .from(".hero__brace", { opacity: 0, scale: 0.7, duration: 0.6, stagger: 0.08 }, "-=0.7")
        .from(".hero__subtitle p", { y: 24, opacity: 0, duration: 0.8 }, "-=0.7");

      gsap.to("#flair-sphere", {
        y: -14,
        duration: 2.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to("#flair-flower", {
        rotate: 360,
        duration: 46,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        })
        .to(".hero__title", { y: -90, scale: 1.08, opacity: 0, ease: "none" }, 0)
        .to(".hero__art", { xPercent: -4, rotate: -1.4, ease: "none" }, 0)
        .to(".hero__subtitle", { y: 90, opacity: 0, ease: "none" }, 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={rootRef} aria-labelledby="hero-title">
      <div className="hero__inner">
        <h1 id="hero-title" className="h-xl grad-text hero__title">
          Scroll
        </h1>

        <div className="hero__art" aria-hidden="true">
          <svg viewBox="0 -18 1440 262" role="presentation">
            <defs>
              <linearGradient id="heroGradViolet" gradientUnits="userSpaceOnUse" x1="-60" y1="260" x2="280" y2="0">
                <stop offset="0" stopColor="#6a5cff" />
                <stop offset="0.35" stopColor="#9d8dff" />
                <stop offset="0.68" stopColor="#ff9ff5" />
                <stop offset="1" stopColor="#ffe4fd" />
              </linearGradient>
              <linearGradient id="heroGradPink" gradientUnits="userSpaceOnUse" x1="100" y1="240" x2="330" y2="40">
                <stop offset="0" stopColor="#ffd0fb" />
                <stop offset="0.4" stopColor="#ffb0f6" />
                <stop offset="0.78" stopColor="#ffdff4" />
                <stop offset="1" stopColor="#fffaf4" />
              </linearGradient>
              <linearGradient id="heroGradPinkLight" gradientUnits="userSpaceOnUse" x1="220" y1="250" x2="440" y2="50">
                <stop offset="0" stopColor="#ff9ff3" />
                <stop offset="0.45" stopColor="#ffc2f8" />
                <stop offset="1" stopColor="#fff6fb" />
              </linearGradient>
              <linearGradient id="heroGradLilacPill" gradientUnits="userSpaceOnUse" x1="606" y1="160" x2="830" y2="50">
                <stop offset="0" stopColor="#ffb3f7" />
                <stop offset="0.35" stopColor="#b9a4ff" />
                <stop offset="0.75" stopColor="#7f8dff" />
                <stop offset="1" stopColor="#6c6eff" />
              </linearGradient>
              <linearGradient id="heroGradLongPill" gradientUnits="userSpaceOnUse" x1="720" y1="240" x2="1140" y2="150">
                <stop offset="0" stopColor="#ffe9fe" />
                <stop offset="0.3" stopColor="#ffc0f9" />
                <stop offset="0.65" stopColor="#ff9cf3" />
                <stop offset="1" stopColor="#ff8bf0" />
              </linearGradient>
              <linearGradient id="heroGradRight" gradientUnits="userSpaceOnUse" x1="1140" y1="250" x2="1450" y2="40">
                <stop offset="0" stopColor="#5f66ff" />
                <stop offset="0.4" stopColor="#9d8dff" />
                <stop offset="0.74" stopColor="#ff9ff5" />
                <stop offset="1" stopColor="#ffe4fd" />
              </linearGradient>
              <radialGradient id="heroGradSphere" cx="0.36" cy="0.3" r="0.82">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.28" stopColor="#ffe9fe" />
                <stop offset="0.6" stopColor="#ffb6f7" />
                <stop offset="1" stopColor="#c3a2ff" />
              </radialGradient>
            </defs>

            <g id="flair-1" className="flair" data-depth="0.9">
              <rect x="-44" y="56" width="144" height="188" rx="68" fill="url(#heroGradViolet)" />
            </g>

            <g id="flair-2" className="flair" data-depth="1.05">
              <rect x="96" y="56" width="220" height="164" rx="76" fill="url(#heroGradPink)" />
            </g>

            <g id="flair-3" className="flair" data-depth="0.85">
              <rect x="224" y="56" width="106" height="122" rx="50" fill="url(#heroGradPinkLight)" />
              <rect x="292" y="142" width="128" height="106" rx="48" fill="url(#heroGradPinkLight)" />
            </g>

            <g id="flair-flower" className="flair" data-depth="1.1">
              <circle cx="474" cy="128" r="54" fill="url(#heroGradPinkLight)" />
              <circle cx="542" cy="128" r="54" fill="url(#heroGradPinkLight)" />
              <circle cx="474" cy="196" r="54" fill="url(#heroGradPinkLight)" />
              <circle cx="542" cy="196" r="54" fill="url(#heroGradPinkLight)" />
            </g>

            <g id="flair-sphere" className="flair" data-depth="1">
              <circle cx="716" cy="34" r="48" fill="url(#heroGradSphere)" />
            </g>

            <g id="flair-6" className="flair" data-depth="0.95">
              <rect x="604" y="58" width="226" height="90" rx="45" fill="url(#heroGradLilacPill)" />
            </g>

            <g id="flair-long" className="flair" data-depth="1.15">
              <rect x="718" y="152" width="418" height="88" rx="44" fill="url(#heroGradLongPill)" />
            </g>

            <g id="flair-right" className="flair" data-depth="1">
              <rect x="1140" y="58" width="112" height="166" rx="54" fill="url(#heroGradRight)" />
              <rect x="1244" y="144" width="98" height="96" rx="48" fill="url(#heroGradRight)" />
              <rect x="1338" y="58" width="106" height="182" rx="53" fill="url(#heroGradRight)" />
            </g>
          </svg>
        </div>

        <div className="hero__subtitle">
          <Brace className="hero__brace" />
          <p>
            <span className="block">QuickSite Technologies allows you to create jaw dropping scroll effects</span>{" "}
            <span className="block">with minimal code for maximum impact.</span>
          </p>
          <Brace className="hero__brace" flip />
        </div>
      </div>
    </section>
  );
}
