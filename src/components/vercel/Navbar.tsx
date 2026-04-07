"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { VercelLogo } from "./icons";

const navLinks = [
  { label: "Products", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Enterprise", href: "#" },
  { label: "Docs", href: "#" },
  { label: "Pricing", href: "#" },
];

export default function VercelNavbar() {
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
          ? "bg-black/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/vercel" className="flex items-center gap-2 shrink-0">
          <VercelLogo className="w-5 h-5 text-white" />
          <span className="text-white font-semibold text-sm tracking-tight">Vercel</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-[#888] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="#"
            className="text-sm text-[#888] hover:text-white transition-colors duration-200"
          >
            Log In
          </Link>
          <Link
            href="#"
            className="text-sm bg-white text-black font-medium px-4 py-1.5 rounded-md hover:bg-gray-100 transition-colors duration-200"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-white mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-white mb-1 transition-all" />
          <div className="w-5 h-0.5 bg-white transition-all" />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10 px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-[#888] hover:text-white transition-colors py-1"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 pt-2">
            <Link href="#" className="text-sm text-[#888] hover:text-white">Log In</Link>
            <Link href="#" className="text-sm bg-white text-black font-medium px-4 py-1.5 rounded-md">Sign Up</Link>
          </div>
        </div>
      )}
    </header>
  );
}
