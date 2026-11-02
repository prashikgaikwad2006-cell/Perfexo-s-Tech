"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Mail,
  ArrowRight,
  Globe,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Editorial Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-4">
          <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            <Globe className="w-3.5 h-3.5" />
            <span>INSTITUTIONAL CHARTER</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            About PERFEXO&apos;S TECH
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-2xl leading-relaxed">
            The mission, editorial philosophy, content quality standards, and founding charter
            of the Global Technology Encyclopedia.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* Founder & Founding Vision */}
        <section className="p-8 sm:p-10 rounded-2xl bg-[#0e0e0e] border border-neutral-800 space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase block">
              FOUNDING & CREATION
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-white font-normal">
              Founded & Created by Gaikwad Prashik
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
            <strong>PERFEXO&apos;S TECH</strong> was conceived and established by{" "}
            <strong>Gaikwad Prashik</strong> as an independent, rigorous, open-access
            technology encyclopedia. Recognizing that existing digital knowledge bases either
            diluted scientific rigor with oversimplified generalities or fragmented technologies
            into isolated, paywalled academic silos, the platform was established to assemble
            a unified, universal compendium of human technological achievement.
          </p>

          <p className="font-sans text-sm text-neutral-400 font-light leading-relaxed">
            Crucially, PERFEXO&apos;S TECH is not solely a computer science or software portal.
            Human technological civilization is anchored in physical mechanics, chemistry,
            civil architecture, agriculture, medical devices, metallurgy, and energy systems.
            Every era of human innovation is documented with equal intellectual solemnity.
          </p>

          <div className="pt-2 border-t border-neutral-850 flex items-center space-x-6 text-xs font-mono text-neutral-500">
            <span>Motto: &ldquo;Knowledge Without Boundaries&rdquo;</span>
            <span>&bull;</span>
            <span>Global Technology Encyclopedia</span>
          </div>
        </section>

        {/* 6 Eras of Human Invention */}
        <section className="space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              UNIVERSAL SCOPE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Covering All Eras of Human Civilization
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              {
                title: "Ancient Technologies",
                desc: "Hydraulic Roman concrete, Hellenistic Antikythera mechanisms, Persian Qanat subterranean aqueducts, Archimedes screws.",
              },
              {
                title: "Traditional Technologies",
                desc: "Post windmills, blast furnaces, movable metal type printing, mariner's compasses, damascus wootz crucible steel.",
              },
              {
                title: "Modern Technologies",
                desc: "Superconducting MRI, liquid-fueled staged combustion rocketry, crystalline silicon photovoltaics, high-speed rail.",
              },
              {
                title: "Emerging Technologies",
                desc: "Transformer large language models, CRISPR-Cas9 genome editing, extreme ultraviolet (EUV) photolithography.",
              },
              {
                title: "Experimental Technologies",
                desc: "Tokamak magnetic confinement fusion, solid-state lithium batteries, deep space ion propulsion thrusters.",
              },
              {
                title: "Future Technologies",
                desc: "Speculative Dyson swarm energy collectors, room-temperature superconductor lattices, antimatter containment.",
              },
            ].map((era, i) => (
              <div key={i} className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-2">
                <h3 className="font-serif text-base text-white">{era.title}</h3>
                <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                  {era.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Content Quality Standards */}
        <section id="standards" className="scroll-mt-32 space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase">
              EDITORIAL INTEGRITY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Content Quality Standards & Scientific Methodology
            </h2>
          </div>

          <div className="p-8 rounded-2xl bg-[#0e0e0e] border border-neutral-800 space-y-6">
            <p className="font-sans text-sm text-neutral-300 leading-relaxed font-light">
              Every published technology entry in PERFEXO&apos;S TECH is subject to strict verification
              guidelines to maintain the credibility of an international scientific journal:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-serif text-base text-white flex items-center">
                  <ShieldCheck className="w-4 h-4 text-white mr-2" />
                  Mandatory Verification Protocols
                </h3>
                <ul className="space-y-2 text-xs font-sans text-neutral-400">
                  <li className="flex items-start">
                    <span className="font-mono text-neutral-500 mr-2">&bull;</span>
                    <span><strong>Scientifically Accurate:</strong> Equations and physical laws must conform to verified thermodynamic and quantum principles.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-mono text-neutral-500 mr-2">&bull;</span>
                    <span><strong>Primary Citations:</strong> Peer-reviewed citations from journals (Nature, Science, IEEE, ASME, AIAA), universities, or standards organizations (ISO, IEC).</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-mono text-neutral-500 mr-2">&bull;</span>
                    <span><strong>Strict Categorization:</strong> Clear demarcation between established commercial technologies, laboratory prototypes, and speculative horizons.</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-base text-white flex items-center">
                  <AlertTriangle className="w-4 h-4 text-neutral-500 mr-2" />
                  Strict Prohibitions
                </h3>
                <ul className="space-y-2 text-xs font-sans text-neutral-400">
                  <li className="flex items-start">
                    <span className="font-mono text-neutral-500 mr-2">&bull;</span>
                    <span><strong>Zero Fictional Data:</strong> Never fabricate statistics, component tolerances, manufacturing procedures, or bibliography citations.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-mono text-neutral-500 mr-2">&bull;</span>
                    <span><strong>Anti-Sensationalism:</strong> Avoid hyperbole, marketing hype, or unverified claims regarding perpetual motion or pseudoscientific devices.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-mono text-neutral-500 mr-2">&bull;</span>
                    <span><strong>No Commercial Bias:</strong> Impartial evaluation of advantages, drawbacks, toxicities, lifecycle hazards, and real capital economics.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-32 p-8 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-4">
          <div className="flex items-center space-x-2 text-neutral-400">
            <Mail className="w-4 h-4" />
            <span className="font-mono text-xs tracking-widest uppercase">
              EDITORIAL INQUIRIES & ACADEMIC COLLABORATION
            </span>
          </div>
          <h2 className="font-serif text-2xl text-white">
            Connect with the Editorial Board
          </h2>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
            Researchers, university faculty, engineers, and curators who wish to submit corrections,
            suggest omitted historical technologies, or contribute peer-reviewed articles are welcomed
            to correspond with the platform.
          </p>
          <div className="pt-2 font-mono text-xs text-neutral-300">
            Founder & Editor-in-Chief: <span className="text-white font-medium">Gaikwad Prashik</span>
            <br />
            Platform: <span className="text-neutral-400">PERFEXO&apos;S TECH &bull; A Global Technology Encyclopedia</span>
          </div>
        </section>
      </div>
    </div>
  );
}

