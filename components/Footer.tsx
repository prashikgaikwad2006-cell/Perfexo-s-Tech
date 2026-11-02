import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-[#222222] text-neutral-400 font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-14 border-b border-[#1b1b1b]">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="space-y-1">
              <span className="font-serif text-xl sm:text-2xl font-normal tracking-widest text-white uppercase block">
                PERFEXO&apos;S TECH
              </span>
              <p className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
                A Global Technology Encyclopedia
              </p>
            </div>
            <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-sm">
              Documenting, explaining, and classifying the monumental technologies developed
              throughout human civilization — from ancient hydraulic engineering to quantum computing
              and future interplanetary systems.
            </p>
            <div className="pt-2 text-xs font-mono text-neutral-500">
              <span className="text-neutral-400">Created & Founded by:</span>{" "}
              <strong className="text-white font-medium">Gaikwad Prashik</strong>
            </div>
          </div>

          {/* Column 1: Explore Technologies */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs tracking-[0.2em] text-white uppercase font-semibold">
              Explore Domains
            </h4>
            <ul className="space-y-2 text-xs font-mono text-neutral-400">
              <li>
                <Link href="/technologies#aerospace-space" className="hover:text-white transition-colors">
                  01 / Aerospace & Space
                </Link>
              </li>
              <li>
                <Link href="/technologies#robotics-automation" className="hover:text-white transition-colors">
                  02 / Robotics & Automation
                </Link>
              </li>
              <li>
                <Link href="/technologies#artificial-intelligence" className="hover:text-white transition-colors">
                  03 / Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link href="/technologies#medical-technology" className="hover:text-white transition-colors">
                  04 / Medical Technology
                </Link>
              </li>
              <li>
                <Link href="/technologies#energy-technology" className="hover:text-white transition-colors">
                  05 / Energy Technology
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="text-neutral-200 hover:text-white flex items-center pt-1 underline underline-offset-4">
                  View All 25 Domains <ArrowUpRight className="w-3 h-3 ml-0.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Learning & Discovery */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs tracking-[0.2em] text-white uppercase font-semibold">
              Encyclopedia
            </h4>
            <ul className="space-y-2 text-xs font-mono text-neutral-400">
              <li>
                <Link href="/discover" className="hover:text-white transition-colors">
                  Technology Discovery
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-white transition-colors">
                  Side-by-Side Comparison
                </Link>
              </li>
              <li>
                <Link href="/learn" className="hover:text-white transition-colors">
                  Learning Pathways
                </Link>
              </li>
              <li>
                <Link href="/welcome" className="hover:text-white transition-colors">
                  Welcome Screen
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Content Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Standards & About */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs tracking-[0.2em] text-white uppercase font-semibold">
              Research & Mission
            </h4>
            <ul className="space-y-2 text-xs font-mono text-neutral-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <Link href="/about#standards" className="hover:text-white transition-colors">
                  Content Quality Standards
                </Link>
              </li>
              <li>
                <Link href="/about#methodology" className="hover:text-white transition-colors">
                  Curation Methodology
                </Link>
              </li>
              <li>
                <Link href="/about#contact" className="hover:text-white transition-colors">
                  Academic Editorial Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-500 space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} PERFEXO&apos;S TECH. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span>Knowledge Without Boundaries.</span>
            <span>•</span>
            <span className="text-neutral-400">Founded by Gaikwad Prashik</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

