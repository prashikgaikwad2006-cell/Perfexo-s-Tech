"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  Cpu,
  Compass,
  ArrowRight,
  CheckCircle2,
  Atom,
  Binary,
  Layers,
} from "lucide-react";
import { useTechContext } from "@/context/TechContext";

export default function LearnPage() {
  const { technologies } = useTechContext();
  const [activeTrack, setActiveTrack] = useState<"foundational" | "student" | "researcher" | "engineer">("foundational");

  const tracks = [
    {
      id: "foundational",
      name: "Foundational & Curious Inquirers",
      subtitle: "For beginners, young students, and curious generalists",
      description:
        "Understand the intuition and physics of technologies without dense mathematical jargon. Why does an airplane stay aloft? How does a computer store a photograph? How does an MRI see inside the brain?",
      topics: [
        {
          title: "The Mechanics of Flight & Propulsion",
          summary: "Bernoulli principle, aerodynamic lift, and chemical rocket reaction forces.",
          slug: "staged-combustion-rocket-engine",
          domain: "aerospace-space",
        },
        {
          title: "Peering Inside the Human Body",
          summary: "How magnetic resonance and X-rays reveal bone and tissue non-invasively.",
          slug: "magnetic-resonance-imaging",
          domain: "medical-technology",
        },
        {
          title: "Harvesting the Energy of the Sun & Wind",
          summary: "Photovoltaic silicon cells and giant aerodynamic wind turbine blades.",
          slug: "photovoltaic-solar-cell",
          domain: "energy-technology",
        },
      ],
      milestones: [
        "Master the 7 fundamental physical quantities (mass, length, time, current, temp, amount, luminosity)",
        "Understand the laws of thermodynamics (Conservation of Energy & Entropy)",
        "Differentiate between chemical, mechanical, electrical, and nuclear processes",
      ],
    },
    {
      id: "student",
      name: "Academic Students Track",
      subtitle: "For high school and university STEM students",
      description:
        "Rigorous exploration of scientific and engineering laws: Maxwell's equations in electromagnetism, Carnot thermal cycles, semiconductor band theory, and mechanical kinematics.",
      topics: [
        {
          title: "Fourier Transform in Signal Processing & Medical Tomography",
          summary: "2D and 3D inverse fast Fourier transforms in k-space data reconstruction.",
          slug: "magnetic-resonance-imaging",
          domain: "medical-technology",
        },
        {
          title: "De Laval Supersonic Nozzle Gas Dynamics",
          summary: "Choked flow, Mach expansion, and staged combustion turbopump cycles.",
          slug: "staged-combustion-rocket-engine",
          domain: "aerospace-space",
        },
        {
          title: "Deep Learning Attention Mathematics",
          summary: "Scaled dot-product attention, quadratic complexity, and backpropagation.",
          slug: "deep-learning-transformers",
          domain: "artificial-intelligence",
        },
      ],
      milestones: [
        "Calculate ideal rocket delta-v using the Tsiolkovsky equation",
        "Derive the Shockley-Queisser theoretical efficiency limit for solar cells",
        "Formulate the Radon transform for projection tomography reconstruction",
      ],
    },
    {
      id: "researcher",
      name: "Frontier Researchers & Scientists",
      subtitle: "For graduate researchers, PhDs, and laboratory scientists",
      description:
        "Cutting-edge research frontiers, peer-reviewed citations, unsolved thermodynamic and plasma instabilities, quantum coherence limits, and material synthesis.",
      topics: [
        {
          title: "Lawson Criterion & Tokamak Magnetic Confinement",
          summary: "Grad-Shafranov equilibrium, gyrokinetic turbulence, and divertor heat loads.",
          slug: "tokamak-nuclear-fusion",
          domain: "nuclear-technology",
        },
        {
          title: "Synchrotron Micro-Diffraction of Ancient Mineral Cements",
          summary: "Al-tobermorite and phillipsite crystal growth via Roman hot-mixing.",
          slug: "pozzolanic-roman-concrete",
          domain: "archaeological-ancient",
        },
      ],
      milestones: [
        "Evaluate plasma edge localized modes (ELMs) in magnetic confinement fusion",
        "Analyze high-temperature superconducting (HTS) REBCO tape flux pinning",
        "Investigate non-linear flash attention CUDA kernel memory hierarchies",
      ],
    },
    {
      id: "engineer",
      name: "Professional Systems Engineers",
      subtitle: "For practicing aerospace, mechanical, and electrical engineers",
      description:
        "Tolerances, failure mode and effects analysis (FMEA), ISO/IEC standards, manufacturing metallurgy, thermal cooling loops, and operational safety architecture.",
      topics: [
        {
          title: "Single-Crystal Superalloy Turbine Metallurgy",
          summary: "Oxidizer-rich staged combustion turbine blades surviving 30 MPa at 900 K.",
          slug: "staged-combustion-rocket-engine",
          domain: "aerospace-space",
        },
        {
          title: "Cryostat Vacuum Hermetics & Quench Exhaust Management",
          summary: "Designing cryogenic systems with zero helium boil-off and passive rupture discs.",
          slug: "magnetic-resonance-imaging",
          domain: "medical-technology",
        },
      ],
      milestones: [
        "Audit ISO 14971 medical device risk management and IEC 60601 electrical standards",
        "Design regenerative copper-alloy cooling channels withstanding gigawatt/m² heat flux",
        "Implement redundant voting flight computer architectures for automated orbital launch",
      ],
    },
  ];

  const currentTrack = tracks.find((t) => t.id === activeTrack) || tracks[0];

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-4">
          <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>EDUCATIONAL PATHWAYS</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            Curated Technological Curriculum
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-2xl leading-relaxed">
            Systematic learning tracks designed for four distinct levels of technological inquiry
            — from intuitive introductory principles to peer-reviewed academic frontiers.
          </p>

          {/* Track Switcher Pills */}
          <div className="pt-6 flex flex-wrap gap-2">
            {tracks.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTrack(t.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                  activeTrack === t.id
                    ? "bg-white text-black font-medium"
                    : "bg-[#111111] text-neutral-400 hover:text-white border border-neutral-800"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Active Track Overview */}
        <div className="space-y-4 mb-12 max-w-3xl">
          <span className="font-mono text-xs tracking-widest text-neutral-500 uppercase block">
            {currentTrack.subtitle}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal">
            {currentTrack.name}
          </h2>
          <p className="font-sans text-sm text-neutral-300 font-light leading-relaxed">
            {currentTrack.description}
          </p>
        </div>

        {/* Recommended Core Technology Modules */}
        <div className="space-y-6 mb-16">
          <h3 className="font-serif text-xl sm:text-2xl text-white">
            Core Curriculum Technology Modules
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentTrack.topics.map((top, idx) => (
              <Link
                key={idx}
                href={`/technologies/${top.domain}/${top.slug}`}
                className="group p-6 rounded-xl bg-[#0f0f0f] hover:bg-[#141414] border border-neutral-800 hover:border-neutral-600 transition-all flex flex-col justify-between shadow-subtle-card hover:shadow-glow"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
                    MODULE 0{idx + 1}
                  </span>
                  <h4 className="font-serif text-lg text-white group-hover:text-neutral-100 transition-colors">
                    {top.title}
                  </h4>
                  <p className="font-sans text-xs text-neutral-400 leading-relaxed">
                    {top.summary}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-neutral-850 flex items-center justify-between text-xs font-mono text-neutral-400 group-hover:text-white">
                  <span>Open Deep Documentation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Pedagogical Competency Milestones */}
        <div className="p-8 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-4 max-w-4xl">
          <h3 className="font-serif text-xl text-white">
            Curriculum Competency Checklist
          </h3>
          <p className="font-sans text-xs text-neutral-400">
            A student or researcher progressing through this track should be capable of solving
            and explaining the following concepts:
          </p>
          <ul className="space-y-3 pt-2">
            {currentTrack.milestones.map((m, i) => (
              <li key={i} className="flex items-start text-xs sm:text-sm text-neutral-300">
                <CheckCircle2 className="w-4 h-4 text-neutral-400 mr-3 mt-0.5 shrink-0" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

