import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex items-center space-x-2 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase mb-3">
          <Link href="/" className="hover:text-white transition-colors">EXPLORE</Link>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300">{title.toUpperCase()}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white mb-6">
          {title}
        </h1>
        <div className="border-l border-neutral-400/80 pl-4 sm:pl-5 mb-10">
          <p className="font-sans text-xs sm:text-sm text-neutral-300/90 font-light leading-relaxed">
            {intro}
          </p>
        </div>

        <div className="space-y-4">
          {sections.map((section) => (
            <section key={section.heading} className="rounded-xl bg-[#0e0e0e] border border-neutral-800 p-6 sm:p-8 shadow-subtle-card">
              <h2 className="font-serif text-2xl text-white mb-4">{section.heading}</h2>
              <div className="space-y-3">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="font-sans text-sm text-neutral-400 font-light leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center space-x-2 font-mono text-xs tracking-widest uppercase text-neutral-300 hover:text-white border-b border-neutral-600 pb-0.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return home</span>
        </Link>
      </div>
    </div>
  );
}
