"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { ArrowRight } from "@/components/icons";

const DEMOS = [
  { title: "QuickSite Technologies ScrollSmoother + Three.js", author: "Malven", img: "/demos/blackbird.webp" },
  { title: "Airplanes.", author: "Steve Gardner", img: "/demos/airplanes.webp" },
  { title: "On-Scroll Gooey Overlay", author: "Ksenia Kondrashova", img: "/demos/gooey.webp" },
  { title: "Disintegration Effect", author: "Sikriti Dakua", img: "/demos/disintegration.webp" },
  { title: "Infinite Cover Flow", author: "Jhey", img: "/demos/coverflow.webp" },
  { title: "Poster Randomizer", author: "Eric Van Holtz", img: "/demos/poster.webp" },
  { title: "Scroll Through WebGL Tunnel/Tube", author: "Motion Harvest", img: "/demos/tunnel.webp" },
  { title: "Weird Fishes", author: "Michelle Barker", img: "/demos/fishes.webp" },
];

export function CommunityDemos() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".community__eyebrow, .community__cta", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: rootRef.current, start: "top 78%" },
      });

      gsap.from(".demo-card", {
        x: 90,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: ".demo-rail", start: "top 82%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="community" id="community" ref={rootRef} aria-labelledby="community-heading">
      <div className="shell">
        <h2 id="community-heading" className="community__eyebrow">
          <span className="plugin-card__brace" aria-hidden="true">
            &#123;
          </span>
          Featured Community Demos
          <span className="plugin-card__brace" aria-hidden="true">
            &#125;
          </span>
        </h2>

        <ul className="demo-rail" aria-label="Featured community demos">
          {DEMOS.map((demo) => (
            <li key={demo.title} className="demo-card">
              <div className="demo-card__thumb">
                <Image
                  src={demo.img}
                  alt={`Preview artwork for the demo ${demo.title}`}
                  width={1120}
                  height={700}
                  sizes="(max-width: 768px) 90vw, 560px"
                />
              </div>
              <h3 className="demo-card__title">{demo.title}</h3>
              <p className="demo-card__author">
                <span className="plugin-card__brace" aria-hidden="true">
                  &#123;
                </span>
                {demo.author}
                <span className="plugin-card__brace" aria-hidden="true">
                  &#125;
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div className="community__cta">
          <a
            href="https://codepen.io/collection/DrwRwy"
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn--dark"
          >
            Demos on Codepen <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
