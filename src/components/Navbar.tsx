"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımızda", href: "#about" },
  { label: "Hizmetler", href: "#services" },
  { label: "Yorumlar", href: "#reviews" },
  { label: "İletişim", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-[12px] shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#hero"
          className="font-heading text-xl font-bold tracking-tight"
        >
          <span className={scrolled ? "text-primary" : "text-white"}>
            Flexy
          </span>
          <span className="text-accent"> .</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`hover-underline text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-primary/70 hover:text-primary"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="inline-block bg-accent text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium px-7 py-2.5 rounded-full hover:bg-accent-dark hover:scale-[1.02] hover:shadow-lg transition-all duration-200"
            >
              İletişim
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 z-60"
          aria-label="Menüyü aç"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "rotate-45 translate-y-[5px] bg-white"
                : scrolled
                ? "bg-primary"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "opacity-0"
                : scrolled
                ? "bg-primary"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "-rotate-45 -translate-y-[5px] bg-white"
                : scrolled
                ? "bg-primary"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-primary/95 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              className={mobileOpen ? "stagger-item" : "opacity-0"}
              style={{ animationDelay: `${i * 100 + 200}ms` }}
            >
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-white text-lg uppercase tracking-[0.2em] font-medium hover-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li
            className={mobileOpen ? "stagger-item" : "opacity-0"}
            style={{ animationDelay: `${navLinks.length * 100 + 200}ms` }}
          >
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-block bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-3.5 rounded-full mt-4"
            >
              İletişim
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
