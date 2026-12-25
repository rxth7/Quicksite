"use client";

import { useState } from "react";

const FOOTER_COLUMNS = [
  {
    title: "QuickSite Technologies",
    color: "#0ae448",
    links: [
      { label: "Core", href: "https://gsap.com/docs/v3/GSAP/" },
      { label: "Docs", href: "https://gsap.com/docs/v3/" },
      { label: "All Plugins", href: "https://gsap.com/docs/v3/Plugins/" },
    ],
  },
  {
    title: "Scroll",
    color: "#ff96f9",
    links: [
      { label: "ScrollTrigger", href: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/" },
      { label: "ScrollSmoother", href: "https://gsap.com/docs/v3/Plugins/ScrollSmoother/" },
      { label: "ScrollTo", href: "https://gsap.com/docs/v3/Plugins/ScrollToPlugin/" },
    ],
  },
  {
    title: "SVG",
    color: "#ff8709",
    links: [
      { label: "DrawSVG", href: "https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/" },
      { label: "MorphSVG", href: "https://gsap.com/docs/v3/Plugins/MorphSVGPlugin/" },
      { label: "MotionPath", href: "https://gsap.com/docs/v3/Plugins/MotionPathPlugin/" },
      { label: "MotionPathHelper", href: "https://gsap.com/docs/v3/Plugins/MotionPathHelper/" },
    ],
  },
  {
    title: "UI",
    color: "#00bae2",
    links: [
      { label: "Flip", href: "https://gsap.com/docs/v3/Plugins/Flip/" },
      { label: "Draggable", href: "https://gsap.com/docs/v3/Plugins/Draggable/" },
      { label: "Inertia", href: "https://gsap.com/docs/v3/Plugins/InertiaPlugin/" },
      { label: "Observer", href: "https://gsap.com/docs/v3/Plugins/Observer/" },
    ],
  },
  {
    title: "Text",
    color: "#b3a4ff",
    links: [
      { label: "SplitText", href: "https://gsap.com/docs/v3/Plugins/SplitText/" },
      { label: "ScrambleText", href: "https://gsap.com/docs/v3/Plugins/ScrambleTextPlugin/" },
      { label: "Text Replace", href: "https://gsap.com/docs/v3/Plugins/TextPlugin/" },
    ],
  },
  {
    title: "Other",
    color: "#abff84",
    links: [
      { label: "Physics2D", href: "https://gsap.com/docs/v3/Plugins/Physics2DPlugin/" },
      { label: "PhysicsProps", href: "https://gsap.com/docs/v3/Plugins/PhysicsPropsPlugin/" },
      { label: "GSDevTools", href: "https://gsap.com/docs/v3/Plugins/GSDevTools/" },
    ],
  },
];

const LINK_COLUMNS = [
  {
    title: "QuickSite Technologies",
    links: [
      { label: "Blog", href: "https://gsap.com/blog/" },
      { label: "Showcase", href: "https://gsap.com/showcase/" },
      { label: "Learn QuickSite", href: "https://gsap.com/resources/" },
      { label: "QuickSite Technologies", href: "https://gsap.com/webflow/" },
      { label: "Contact Us", href: "https://gsap.com/contact/" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Forums", href: "https://gsap.com/community/forums/" },
      { label: "Discord", href: "https://gsap.com/community/" },
      { label: "Codepen", href: "https://codepen.io/GreenSock" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/greensock/" },
      { label: "Bluesky", href: "https://bsky.app/profile/gsap.com" },
      { label: "GitHub", href: "https://github.com/greensock/GSAP" },
      { label: "X", href: "https://x.com/gsap" },
    ],
  },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-links">
        <div className="shell">
          <div className="footer-cols">
            {FOOTER_COLUMNS.map((column) => (
              <div className="footer-col" key={column.title}>
                <h3 className="footer-col__title" style={{ color: column.color }}>
                  {column.title}
                </h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} target="_blank" rel="noreferrer noopener">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-news">
        <div className="shell">
          <div className="footer-news__grid">
            <div>
              <h2 className="footer-news__title">
                Keep in the loop with the QuickSite Technologies newsletter.
              </h2>
              <form
                className="newsletter"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!email.trim()) return;
                  setSubscribed(true);
                  setEmail("");
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email Address
                </label>
                <div className="newsletter__field">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="newsletter__input"
                    placeholder="Email Address"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                  />
                  <button type="submit" className="newsletter__submit" aria-label="Subscribe to the newsletter">
                    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      <path
                        d="M5 16h21m0 0-8.4-8.4M26 16l-8.4 8.4"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <p className="newsletter__status" role="status">
                  {subscribed ? "Thanks — you're on the list." : ""}
                </p>
              </form>
            </div>

            {LINK_COLUMNS.map((column) => (
              <div className="footer-news__col" key={column.title}>
                <h3 className="footer-news__col-title">{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} target="_blank" rel="noreferrer noopener">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <p>&copy;2026 QuickSite Technologies. All rights reserved.</p>
            <img
              src="/quicksite-logo.png"
              alt="QuickSite Technologies"
              className="h-7 w-auto rounded bg-white px-2 py-0.5"
            />
            <p className="footer-bottom__legal">
              <a href="https://gsap.com/community/standard-license/" target="_blank" rel="noreferrer noopener">
                Privacy Policy
              </a>
              <span aria-hidden="true">.</span>
              <a href="https://gsap.com/community/standard-license/" target="_blank" rel="noreferrer noopener">
                Terms of Use
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
