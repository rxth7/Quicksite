"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

function SmoothArchArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="archGrad" x1="30" y1="150" x2="170" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8e7dff" />
          <stop offset="0.55" stopColor="#b7a1ff" />
          <stop offset="1" stopColor="#e4c8ff" />
        </linearGradient>
        <radialGradient id="archBall" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffe9fe" />
          <stop offset="0.45" stopColor="#c3a9ff" />
          <stop offset="1" stopColor="#7c6cff" />
        </radialGradient>
      </defs>
      <path d="M64 136V82a44 44 0 0 1 88 0v54" stroke="url(#archGrad)" strokeWidth="42" strokeLinecap="round" transform="translate(-12 0)" />
      <circle cx="56" cy="126" r="34" fill="url(#archBall)" />
    </svg>
  );
}

function CapsuleArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="capGrad" x1="30" y1="100" x2="180" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd7fd" />
          <stop offset="0.5" stopColor="#d9b6ff" />
          <stop offset="1" stopColor="#ffb7f8" />
        </linearGradient>
        <radialGradient id="capBall" cx="0.32" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#f4feff" />
          <stop offset="0.4" stopColor="#7fe0ff" />
          <stop offset="1" stopColor="#00a3d6" />
        </radialGradient>
      </defs>
      <rect x="34" y="56" width="140" height="56" rx="28" fill="url(#capGrad)" />
      <circle cx="64" cy="84" r="28" fill="url(#capBall)" />
    </svg>
  );
}

function HashArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hashGrad" x1="40" y1="140" x2="170" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7f8dff" />
          <stop offset="0.55" stopColor="#a79bff" />
          <stop offset="1" stopColor="#e2b8ff" />
        </linearGradient>
      </defs>
      <g transform="rotate(-7 100 84)" fill="url(#hashGrad)">
        <rect x="66" y="22" width="24" height="116" rx="12" />
        <rect x="110" y="22" width="24" height="116" rx="12" />
        <rect x="42" y="52" width="116" height="24" rx="12" />
        <rect x="42" y="88" width="116" height="24" rx="12" />
      </g>
    </svg>
  );
}

function PairArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="pairLeft" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#fff5fe" />
          <stop offset="0.4" stopColor="#ffb4f6" />
          <stop offset="1" stopColor="#9b8dff" />
        </radialGradient>
        <radialGradient id="pairRight" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#f4feff" />
          <stop offset="0.4" stopColor="#8ee4ff" />
          <stop offset="1" stopColor="#6f7dff" />
        </radialGradient>
      </defs>
      <circle cx="70" cy="86" r="40" fill="url(#pairLeft)" />
      <circle cx="132" cy="86" r="40" fill="url(#pairRight)" />
    </svg>
  );
}

const CARDS = [
  {
    name: "ScrollSmoother",
    description: "The easiest way to make buttery smooth work of scrolling.",
    art: <SmoothArchArt />,
  },
  {
    name: "ScrollTrigger",
    description: "Jaw-dropping scroll-based animations with minimal code.",
    art: <CapsuleArt />,
  },
  {
    name: "ScrollTo",
    description: "Take your users on a wild scroll ride to wherever they need to go.",
    art: <HashArt />,
  },
  {
    name: "Observer",
    description: "Tell Observer which event types to watch and it will collect delta values.",
    art: <PairArt />,
  },
];

export function PluginCards() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".plugin-cards__title", {
        y: 56,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 76%" },
      });

      gsap.from(".plugin-card", {
        y: 70,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".plugin-grid", start: "top 80%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="plugin-cards" ref={rootRef} aria-labelledby="plugin-cards-heading">
      <div className="shell">
        <h2 id="plugin-cards-heading" className="plugin-cards__title">
          Buttery Smooth Scrolling With QuickSite Technologies Scroll Plugins
        </h2>

        <ul className="plugin-grid">
          {CARDS.map((card) => (
            <li key={card.name} className="plugin-card">
              <span className="plugin-card__name">
                <span className="plugin-card__brace" aria-hidden="true">
                  &#123;
                </span>
                {card.name}
                <span className="plugin-card__brace" aria-hidden="true">
                  &#125;
                </span>
              </span>
              <span className="plugin-card__art" aria-hidden="true">
                {card.art}
              </span>
              <p className="plugin-card__desc">{card.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
