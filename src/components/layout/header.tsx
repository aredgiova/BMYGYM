"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/arrow";
import { partnershipPath } from "@/config/partnership";
import { LanguageSelector } from "./language-selector";
import { localePath, type Locale } from "@/i18n/config";
import type { CommonCopy } from "@/i18n/types";

export function Header({ isHome = true, locale, copy }: { isHome?: boolean; locale: Locale; copy: CommonCopy["nav"] }) {
  const prefix = isHome ? "" : localePath(locale);
  const links = [
    { href: `${prefix}#philosophy`, label: copy.philosophy },
    { href: `${prefix}#environments`, label: copy.environments },
    { href: `${prefix}#approach`, label: copy.approach },
    { href: `${prefix}#vision`, label: copy.vision },
    {
      href: localePath(locale, partnershipPath),
      label: copy.partnerships,
      // Allow a break at the German compound boundary on narrow screens.
      mobileLabel: copy.partnerships.replace(/^Architektur/, "Architektur\u00ad"),
    },
    { href: localePath(locale, "retreats"), label: copy.retreats },
  ];
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setOpen(false);
    }
    const media = window.matchMedia("(min-width: 1440px)");
    const onResize = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    media.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      media.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="header-inner">
        <a
          className="wordmark"
          dir="ltr"
          href={`${prefix}#home`}
          aria-label={copy.home}
          onClick={() => setOpen(false)}
        >
          <bdi lang="en" dir="ltr">BMYGYM</bdi>
        </a>
        <nav className="desktop-nav" aria-label={copy.main}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSelector locale={locale} label={copy.language} />
          <a
            className="header-enquiry"
            href={`${prefix}#enquiry`}
            onClick={() => setOpen(false)}
          >
            {copy.enquiry}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`menu-toggle${open ? " is-open" : ""}`}
            aria-label={open ? copy.close : copy.open}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label={copy.mobile}
        hidden={!open}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.mobileLabel ?? link.label}
            <Arrow />
          </a>
        ))}
        <a href={`${prefix}#enquiry`} onClick={() => setOpen(false)}>
          {copy.enquiry}
          <Arrow diagonal />
        </a>
        <p>
          {copy.tagline}
        </p>
      </nav>
    </header>
  );
}
