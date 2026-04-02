"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const menuIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const closeIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const header = document.querySelector(".header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("header--scrolled", window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="header" id="header">
        <div className="header__inner">
          <Link href="/" className="header__logo">
            <span className="header__logo-icon">S</span>
            Summit Studios
          </Link>
          <nav className="header__nav" aria-label="Primary">
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={pathname === href ? "active" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="btn btn--primary btn--sm header__cta">
            Get Started
          </Link>
          <button
            type="button"
            className="header__menu-btn"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? closeIcon : menuIcon}
          </button>
        </div>
      </header>
      <nav
        className={`mobile-nav${open ? " active" : ""}`}
        id="mobileNav"
        aria-hidden={!open}
      >
        {nav.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={pathname === href ? "active" : undefined}
          >
            {label}
          </Link>
        ))}
        <Link href="/contact" className="btn btn--primary">
          Get Started
        </Link>
      </nav>
    </>
  );
}
