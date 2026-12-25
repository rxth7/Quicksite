import { cn } from "@/lib/utils";

export function Brace({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={cn("brace", className)}
      viewBox="0 0 36 92"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M32 3C20 3 23 13 23 27c0 11-3 16-17 19 14 3 17 8 17 19 0 14-3 24 9 24"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={cn("btn__arrow", className)} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 10h13m0 0-5.2-5.2M16 10l-5.2 5.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Megaphone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 9.5v4a1.5 1.5 0 0 0 1.5 1.5h1.6l8.4 4.2V4.8L6.6 9H5a1.5 1.5 0 0 0-1.5 1.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M15 7.4c2.2.9 3.5 2.1 3.5 4.1s-1.3 3.3-3.5 4.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m8.6 15 .9 4.2h1.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FeaturedBraces({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Brace className="!h-[1.9em] !w-auto" />
      <span>{children}</span>
      <Brace className="!h-[1.9em] !w-auto" flip />
    </span>
  );
}
