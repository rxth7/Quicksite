"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, Observer, prefersReducedMotion } from "@/lib/gsap";
import { SmoothLink } from "@/components/smooth-link";
import { ArrowRight } from "@/components/icons";

export function ObserverSection() {
  const rootRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    const orb = orbRef.current;
    if (!heading || !orb) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.from(".observer-reveal", {
        y: 54,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
      });

      gsap.fromTo(
        orb,
        { scale: 0.2, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "elastic.out(1, 0.55)",
          scrollTrigger: { trigger: heading, start: "top 78%" },
        },
      );

      const xTo = gsap.quickTo(orb, "x", { duration: 0.55, ease: "power3.out" });
      const yTo = gsap.quickTo(orb, "y", { duration: 0.55, ease: "power3.out" });
      const scaleTo = gsap.quickTo(orb, "scale", { duration: 0.4, ease: "power3.out" });

      const observer = Observer.create({
        target: window,
        type: "pointer,touch",
        onMove: (self) => {
          const rect = heading.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
          const event = self.event as PointerEvent;
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          xTo(gsap.utils.clamp(-16, 16, dx / 34));
          yTo(gsap.utils.clamp(-12, 12, dy / 40));
        },
        onPress: () => {
          scaleTo(1.18);
          gsap.to(orb, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)", delay: 0.12 });
        },
      });

      return () => observer.kill();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="observer" id="observer" ref={rootRef} aria-labelledby="observer-heading">
      <div className="shell">
        <h2
          id="observer-heading"
          className="h-l observer-reveal"
          ref={headingRef}
          aria-label="Back to Basics with Observer"
        >
          <span aria-hidden="true">
            Back to Bas
            <span className="orb-letter">
              <span className="orb" ref={orbRef} />
            </span>
            s
            <br />
            with Observer
          </span>
        </h2>
        <p className="lede observer-reveal">
          Need more low-level control? Easily detect scroll and other events without wrestling with
          implementation details.
        </p>
        <div className="btn-row observer-reveal">
          <SmoothLink href="#community" className="btn btn--outline">
            Demos <ArrowRight />
          </SmoothLink>
          <SmoothLink href="#plugins" className="btn btn--solid">
            Docs
          </SmoothLink>
        </div>
      </div>
    </section>
  );
}
