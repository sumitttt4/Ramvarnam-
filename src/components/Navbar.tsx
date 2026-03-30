"use client";

import { useState, useEffect } from "react";

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

const HamburgerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const navLinks = [
  { label: "Shop", href: "#shop" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-200 ${scrolled ? "bg-cream-bg/95 backdrop-blur-md shadow-sm" : "bg-cream-bg"}`}>
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
        {/* Aggressively scale the logo to counteract massive built-in PNG padding */}
        <a href="#" className="flex items-center group shrink-0 -my-8 md:-my-16" aria-label="Ramvarnam Home">
          <img src="/logo.png" alt="Ramvarnam Logo" className="h-[140px] md:h-[240px] w-auto object-contain mix-blend-multiply pointer-events-none" />
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="font-display text-[14px] uppercase tracking-[1px] text-maroon-deep hover:text-gold-primary transition-colors duration-200">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-5">
          <button className="text-maroon-deep hover:text-gold-primary transition-colors duration-200" aria-label="Search"><SearchIcon /></button>
          <button className="text-maroon-deep hover:text-gold-primary transition-colors duration-200" aria-label="Account"><UserIcon /></button>
          <button className="relative text-maroon-deep hover:text-gold-primary transition-colors duration-200" aria-label="Cart">
            <CartIcon />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold-primary text-maroon-deep text-[10px] font-body font-bold rounded-full flex items-center justify-center">2</span>
          </button>
        </div>

        <button className="lg:hidden text-maroon-deep" onClick={() => setMobileOpen(true)}><HamburgerIcon /></button>
      </nav>

      {/* Mobile menu overlay */}
      <div className={`fixed inset-0 bg-maroon-deep/40 z-50 transition-opacity duration-300 lg:hidden ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} onClick={() => setMobileOpen(false)} />

      {/* Mobile drawer */}
      <div className={`fixed top-0 right-0 h-full w-[300px] bg-cream-bg z-50 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between p-5 border-b border-gold-pale/40 overflow-hidden">
          <div className="-my-10 -ml-4">
            <img src="/logo.png" alt="Ramvarnam" className="h-[140px] w-auto object-contain mix-blend-multiply pointer-events-none" />
          </div>
          <button onClick={() => setMobileOpen(false)} className="text-maroon-deep hover:text-gold-primary transition-colors"><CloseIcon /></button>
        </div>
        <nav className="p-6">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMobileOpen(false)} className="font-display text-[16px] uppercase tracking-[1px] text-maroon-deep hover:text-gold-primary transition-colors duration-200">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
