import type { ReactNode } from "react";

export function Divider({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "ink" }) {
  const c = tone === "gold" ? "#c9a24a" : "#6b4416";
  return (
    <svg viewBox="0 0 400 24" className={`mx-auto h-5 w-64 max-w-full ${className}`} aria-hidden>
      <path d="M10 12 H160 M240 12 H390" stroke={c} strokeWidth="1.5" />
      <path d="M160 12 q20 -14 40 0 q20 14 40 0" fill="none" stroke={c} strokeWidth="1.5" />
      <path d="M200 4 l6 8 l-6 8 l-6 -8z" fill={c} />
      <circle cx="170" cy="12" r="2.5" fill={c} />
      <circle cx="230" cy="12" r="2.5" fill={c} />
      <path d="M10 12 l-6 -4 v8z M390 12 l6 -4 v8z" fill={c} />
    </svg>
  );
}

export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <path d="M4 56 V20 C4 10 10 4 20 4 H56" fill="none" stroke="#a07c2e" strokeWidth="2" />
      <path d="M10 50 V24 C10 16 16 10 24 10 H50" fill="none" stroke="#a07c2e" strokeWidth="1" />
      <path d="M18 18 c8 -2 12 4 8 8 c-4 4 -10 0 -6 -4" fill="none" stroke="#a07c2e" strokeWidth="1.5" />
      <circle cx="4" cy="56" r="2.5" fill="#a07c2e" />
      <circle cx="56" cy="4" r="2.5" fill="#a07c2e" />
    </svg>
  );
}

/** A parchment panel with ornamental corners. */
export function Parchment({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "article" }) {
  return (
    <Tag className={`parchment ornate-frame relative ${className}`}>
      <CornerFlourish className="pointer-events-none absolute left-1 top-1 h-10 w-10" />
      <CornerFlourish className="pointer-events-none absolute right-1 top-1 h-10 w-10 -scale-x-100" />
      <CornerFlourish className="pointer-events-none absolute bottom-1 left-1 h-10 w-10 -scale-y-100" />
      <CornerFlourish className="pointer-events-none absolute bottom-1 right-1 h-10 w-10 -scale-100" />
      {children}
    </Tag>
  );
}
