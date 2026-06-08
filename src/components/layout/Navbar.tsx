"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.98)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(175,141,44,0.2)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center leading-none gap-1">
            <span
              className="font-display font-bold"
              style={{
                fontSize: "1.9rem",
                letterSpacing: "0.08em",
                color: scrolled ? "#1B2D4F" : "white",
                transition: "color 0.3s",
              }}
            >
              EKŞİOĞLU
            </span>
            <span
              className="font-display font-semibold uppercase text-center w-full"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.35em",
                color: "#AF8D2C",
              }}
            >
              TEKNİK İNŞAAT
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-display font-bold tracking-widest uppercase transition-colors hover:text-gold"
                style={{ color: scrolled ? "#1B2D4F" : "white" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <Link
            href="/iletisim"
            className="hidden md:inline-block font-display font-semibold text-xs tracking-widest uppercase px-6 py-3 transition-colors"
            style={{ background: "#AF8D2C", color: "white" }}
          >
            İletişim
          </Link>

          {/* Mobile button */}
          <button className="md:hidden p-2 flex flex-col gap-1.5" onClick={() => setOpen(!open)}>
            <span className="block w-6 h-px bg-white" />
            <span className="block w-6 h-px bg-white" />
            <span className="block w-6 h-px bg-white" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t" style={{ background: "rgba(27,45,79,0.98)", borderColor: "rgba(175,141,44,0.2)" }}>
          <nav className="flex flex-col px-8 py-6 gap-5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-display font-bold tracking-widest uppercase text-white py-2 border-b"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
