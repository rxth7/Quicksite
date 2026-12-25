"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { scrollToSelector } from "@/lib/smoother";
import { Megaphone } from "@/components/icons";

const NAV_LINKS = [
  { label: "Tools", target: "#tools" },
  { label: "Showcase", target: "#showcase" },
  { label: "Community", target: "#community" },
  { label: "Learn QuickSite", target: "#scroll-smoother" },
  { label: "Docs", target: "#plugins" },
  { label: "Demos", target: "#community" },
];

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const header = headerRef.current;
    const banner = bannerRef.current;
    if (!header || !banner) return;

    const bannerHeight = banner.offsetHeight;
    const rowHeight = header.querySelector(".header-row")?.clientHeight ?? 84;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const pastBanner = self.scroll() > bannerHeight;
        const hide = self.direction === 1 && self.scroll() > 480;
        if (hide !== hiddenRef.current) {
          hiddenRef.current = hide;
          gsap.to(header, {
            y: hide ? -(bannerHeight + rowHeight) : pastBanner ? -bannerHeight : 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          });
        } else if (!hide) {
          gsap.to(header, {
            y: pastBanner ? -bannerHeight : 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      },
    });

    return () => trigger.kill();
  }, []);

  const handleNav = (target: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToSelector(target);
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="promo-banner" ref={bannerRef}>
        <Megaphone />
        <p>
          QuickSite Technologies is now{" "}
          <a href="#plugins" onClick={handleNav("#plugins")}>
            free for everyone
          </a>
          !
        </p>
      </div>
      <div className="shell">
        <div className="header-row">
          <a href="#top" className="header-logo" aria-label="QuickSite Technologies home" onClick={handleNav("#top")}>
            <img
              src="/quicksite-logo.png"
              alt="QuickSite Technologies"
              className="header-logo__img"
            />
          </a>
          <nav className="header-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.target} onClick={handleNav(link.target)}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href="#plugins" className="header-login" onClick={handleNav("#plugins")}>
              Login/Create Account
            </a>
            <a
              href="#plugins"
              className="btn btn--outline header-cta"
              onClick={handleNav("#plugins")}
            >
              Get QuickSite
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
