"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { StripeLogo } from "./icons";

const navLinks = [
  { label: "Products", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Developers", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Pricing", href: "#" },
];

export default function StripeNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/stripe" className="flex items-center shrink-0">
          <StripeLogo className="h-6 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-[#425466] hover:text-[#0a2540] transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="#"
            className="text-sm text-[#425466] hover:text-[#0a2540] transition-colors font-medium"
          >
            Sign in
          </Link>
          <Link
            href="#"
            className="text-sm bg-[#635bff] text-white font-medium px-4 py-2 rounded-full hover:bg-[#4f46e5] transition-colors"
          >
            Start now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-[#0a2540] mb-1" />
          <div className="w-5 h-0.5 bg-[#0a2540] mb-1" />
          <div className="w-5 h-0.5 bg-[#0a2540]" />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-[#425466] hover:text-[#0a2540] py-1 font-medium"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2">
            <Link href="#" className="text-sm text-[#425466]">Sign in</Link>
            <Link href="#" className="text-sm bg-[#635bff] text-white font-medium px-4 py-1.5 rounded-full">Start now</Link>
          </div>
        </div>
      )}
    </header>
  );
}
