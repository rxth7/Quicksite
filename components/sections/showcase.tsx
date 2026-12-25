"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { SmoothLink } from "@/components/smooth-link";

const ITEMS = [
  {
    name: "QuickSite Technologies Showreel 2025",
    credit: "{ Watch Previous Showreels }",
    img: "/showcase/showreel.webp",
    alt: "Colourful collage cover with a chrome eye on a lime background",
  },
  {
    name: "Autopilot / OFF+BRAND.",
    credit: "{ Watch the case study }",
    img: "/showcase/autopilot.webp",
    alt: "Dark futuristic interface with a monochrome vehicle",
  },
  {
    name: "Butter / ToyFight",
    credit: "{ Watch the case study }",
    img: "/showcase/butter.webp",
    alt: "Glossy melting butter on a yellow pedestal",
  },
  {
    name: "Nocturnal Dream / Liubomyr Ulytskyi",
    credit: "{ Watch the case study }",
    img: "/showcase/nocturnal.webp",
    alt: "Twilight desert scene with a giant moon",
  },
];

export function Showcase() {
  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const [index, setIndex] = useState(0);

  const place = useCallback((animate: boolean) => {
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!items.length) return;
    const spacing = items[0].offsetWidth * 0.86;
    const reduce = prefersReducedMotion();

    items.forEach((el, i) => {
      let offset = i - index;
      const half = items.length / 2;
      if (offset > half) offset -= items.length;
      if (offset < -half) offset += items.length;
      const abs = Math.abs(offset);
      gsap.to(el, {
        x: offset * spacing,
        y: abs === 0 ? 0 : 18,
        scale: abs === 0 ? 1 : 0.82,
        opacity: abs > 1 ? 0 : abs === 0 ? 1 : 0.34,
        zIndex: 10 - abs,
        duration: animate && !reduce ? 0.85 : 0,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
  }, [index]);

  useLayoutEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    items.forEach((el) => gsap.set(el, { xPercent: -50 }));
  }, []);

  useLayoutEffect(() => {
    place(!firstRun.current);
    firstRun.current = false;

    if (captionRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        captionRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
      );
    }
  }, [index, place]);

  useEffect(() => {
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [place]);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".showcase__heading", {
        y: 56,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 74%" },
      });
      gsap.from(".showcase__footer", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 60%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const current = ITEMS[index];

  return (
    <section className="section showcase" id="showcase" ref={rootRef} aria-labelledby="showcase-heading">
      <div className="shell">
        <h2 id="showcase-heading" className="h-l showcase__heading">
          Showcase
        </h2>
      </div>

      <div
        className="showcase__viewport"
        ref={viewportRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="QuickSite Technologies showcase"
      >
        {ITEMS.map((item, i) => (
          <div
            key={item.name}
            className="showcase__item"
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            aria-hidden={i !== index}
          >
            <div className="showcase__frame">
              <Image
                src={item.img}
                alt={item.alt}
                width={1600}
                height={900}
                sizes="(max-width: 768px) 72vw, 830px"
                priority={i === 0}
              />
              <span className="showcase__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="shell">
        <div className="showcase__footer">
          <div className="showcase__caption" ref={captionRef} aria-live="polite">
            <p className="showcase__name">{current.name}</p>
            <span className="showcase__sub">{current.credit}</span>
            <div>
              <SmoothLink href="#community" className="btn btn--outline">
                Explore All Showcases
              </SmoothLink>
            </div>
          </div>

          <div className="showcase__nav">
            <button
              type="button"
              className="showcase__arrow"
              aria-label="Previous showcase"
              onClick={() => setIndex((i) => (i - 1 + ITEMS.length) % ITEMS.length)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 12H4m0 0 6.2-6.2M4 12l6.2 6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="showcase__arrow"
              aria-label="Next showcase"
              onClick={() => setIndex((i) => (i + 1) % ITEMS.length)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 12h16m0 0-6.2-6.2M20 12l-6.2 6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
