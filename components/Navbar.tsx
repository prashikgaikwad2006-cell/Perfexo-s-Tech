"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ShieldCheck, Trophy, Layers, Sparkles } from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export function Navbar() {
  const pathname = usePathname();
  const { openSearch } = useTechContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "TECHNOLOGIES", href: "/technologies" },
    { label: "SPORTS TECH", href: "/sports", highlight: true },
    { label: "TAXONOMY", href: "/taxonomy" },
    { label: "DISCOVER", href: "/discover" },
    { label: "COMPARE", href: "/compare" },
    { label: "LEARN", href: "/learn" },
    { label: "ABOUT", href: "/about" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050505]/90 backdrop-blur-md border-b border-[#202020] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Typographic Branding */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link
            href="/"
            className="flex items-center space-x-3 group"
          >
            <span className="font-serif text-lg sm:text-xl font-medium tracking-widest text-white group-hover:text-neutral-200 transition-colors uppercase">
              PERFEXO&apos;S TECH
            </span>
            <span className="hidden sm:inline-block text-neutral-600 font-light">
              |
            </span>
            <span className="hidden md:inline-block font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-neutral-400 uppercase">
              A Global Technology Encyclopedia
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-6">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? "text-white font-semibold"
                    : link.highlight
                    ? "text-neutral-200 hover:text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {link.label}
                {link.highlight && !active && (
                  <span className="ml-1 w-1.5 h-1.5 rounded-full bg-white inline-block align-middle" />
                )}
                {active && (
                  <span className="absolute bottom-[-16px] left-0 right-0 h-[2px] bg-white rounded-full transition-all" />
                )}
              </Link>
            );
          })}

          {/* Search Trigger Button */}
          <button
            onClick={openSearch}
            className="flex items-center justify-center p-2 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-900 border border-transparent hover:border-neutral-800 transition-all ml-1"
            title="Search encyclopedia (Ctrl+K)"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Kadak Intro Page Pill */}
          <Link
            href="/welcome"
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full border border-neutral-700 text-[10px] font-mono tracking-wider text-neutral-200 hover:text-black hover:bg-white hover:border-white transition-all bg-neutral-900/90 shadow-glow"
            title="Experience the Cinematic Welcome Screen"
          >
            <Sparkles className="w-3 h-3" />
            <span>INTRO</span>
          </Link>

          {/* Admin link */}
          <Link
            href="/admin"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-neutral-800 text-[10px] font-mono tracking-wider text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors bg-neutral-950/60"
            title="Content Management Dashboard"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
            <span>ADMIN</span>
          </Link>
        </nav>

        {/* Mobile / Tablet menu trigger */}
        <div className="flex xl:hidden items-center space-x-3">
          <Link
            href="/welcome"
            className="px-2.5 py-1 rounded-full border border-neutral-700 text-[10px] font-mono text-neutral-200 flex items-center space-x-1"
          >
            <Sparkles className="w-3 h-3" />
            <span>INTRO</span>
          </Link>
          <button
            onClick={openSearch}
            className="p-2 text-neutral-400 hover:text-white"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-400 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#080808] border-b border-neutral-800 px-6 py-6 space-y-4">
          <div className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-2">
            Navigation Menu
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-mono text-xs tracking-widest uppercase py-2 transition-colors ${
                isActive(link.href) ? "text-white font-bold" : "text-neutral-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-neutral-800 flex justify-between items-center">
            <Link
              href="/welcome"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-1.5 text-xs font-mono tracking-wider text-white"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>✦ KADAK INTRO SCREEN</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center space-x-2 text-xs font-mono tracking-wider text-neutral-400 hover:text-white"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>ADMIN</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
