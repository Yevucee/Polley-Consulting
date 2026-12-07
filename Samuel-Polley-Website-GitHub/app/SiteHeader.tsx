"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import type { BrandAssets } from "./siteAssets";

const REVEAL_START = 20;
const REVEAL_END = 170;

export type NavLink = { href: string; label: string };

export const homeNavLinks: NavLink[] = [
  { href: "#work", label: "Work" },
  { href: "/rental", label: "Stay" },
  { href: "#contact", label: "Contact" },
  { href: "#about", label: "About" },
  { href: "#alice", label: "Alice" },
];

type SiteHeaderProps = {
  brand: BrandAssets;
  variant?: "hero" | "static";
  homeHref?: string;
  navLinks?: NavLink[];
  reversed?: boolean;
};

function HeaderContent({
  brand,
  floating,
  reversed,
  homeHref,
  navLinks,
}: {
  brand: BrandAssets;
  floating?: boolean;
  reversed?: boolean;
  homeHref: string;
  navLinks: NavLink[];
}) {
  return (
    <>
      <BrandLogo brand={brand} reversed={reversed} href={homeHref} />
      <nav aria-label={floating ? "Primary navigation (floating)" : "Primary navigation"}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </>
  );
}

function getReveal(scrollY: number, reducedMotion: boolean) {
  if (reducedMotion) {
    return scrollY > 100 ? 1 : 0;
  }

  const progress = (scrollY - REVEAL_START) / (REVEAL_END - REVEAL_START);
  return Math.min(1, Math.max(0, progress));
}

export default function SiteHeader({
  brand,
  variant = "hero",
  homeHref = "/",
  navLinks = homeNavLinks,
  reversed = false,
}: SiteHeaderProps) {
  const [reveal, setReveal] = useState(variant === "static" ? 1 : 0);

  useEffect(() => {
    if (variant === "static") {
      return undefined;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setReveal(getReveal(window.scrollY, media.matches));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    media.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      media.removeEventListener("change", update);
    };
  }, [variant]);

  const heroStyle = {
    opacity: 1 - reveal,
    transform: `translateY(${-reveal * 10}px)`,
  };

  const floatStyle = {
    opacity: reveal,
    transform: `translateY(${(1 - reveal) * -100}%)`,
    boxShadow: `0 ${6 + reveal * 10}px ${24 + reveal * 28}px rgba(12, 12, 10, ${0.08 + reveal * 0.1})`,
    pointerEvents: reveal > 0.4 ? ("auto" as const) : ("none" as const),
  };

  if (variant === "static") {
    return (
      <header className="siteHeader siteHeaderFloating siteHeaderStatic">
        <HeaderContent
          brand={brand}
          floating={!reversed}
          reversed={reversed}
          homeHref={homeHref}
          navLinks={navLinks}
        />
      </header>
    );
  }

  return (
    <>
      <header
        className="siteHeader siteHeaderHero"
        style={heroStyle}
        aria-hidden={reveal > 0.85}
      >
        <HeaderContent
          brand={brand}
          reversed
          homeHref={homeHref}
          navLinks={navLinks}
        />
      </header>
      <header
        className="siteHeader siteHeaderFloating"
        style={floatStyle}
        aria-hidden={reveal < 0.15}
      >
        <HeaderContent
          brand={brand}
          floating
          homeHref={homeHref}
          navLinks={navLinks}
        />
      </header>
    </>
  );
}
