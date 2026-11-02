"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Sparkles, History, Zap, Shield, Globe } from "lucide-react";
import { useTechContext } from "@/context/TechContext";

interface DiscoveryStory {
  id: string;
  category: "civilization" | "ancient" | "modern" | "future" | "unusual" | "everyday";
  categoryLabel: string;
  title: string;
  headline: string;
  summary: string;
  keyInsight: string;
  imageUrl: string;
  techSlug?: string;
  domainId?: string;
}

const DISCOVERY_STORIES: DiscoveryStory[] = [
  {
    id: "d1",
    category: "ancient",
    categoryLabel: "Ancient Engineering Achievement",
    title: "Roman Hot-Mixed Pozzolanic Concrete",
    headline: "The 2,000-Year-Old Underwater Binder That Heals Its Own Fractures",
    summary:
      "Modern Portland cement often cracks and degrades within 50 to 100 years, particularly in corrosive saltwater environments. Yet ancient Roman marine breakwaters and the monolithic dome of the Pantheon (126 CE) have stood intact for two millennia under turbulent tides.",
    keyInsight:
      "Recent synchrotron X-ray mapping revealed that Romans utilized 'hot mixing' with quicklime, leaving macroscopic lime clasts that dissolve during cracking to autonomously seal fissures with interlocking aluminous tobermorite crystals.",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    techSlug: "pozzolanic-roman-concrete",
    domainId: "archaeological-ancient",
  },
  {
    id: "d2",
    category: "civilization",
    categoryLabel: "Changed Civilization",
    title: "The Haber-Bosch Nitrogen Fixation Process",
    headline: "The Chemical Synthesis That Feeds Nearly Half the Human Population",
    summary:
      "Before Fritz Haber and Carl Bosch perfected high-pressure catalytic synthesis in 1909, terrestrial crop yields were strictly limited by natural nitrogen fixing in soil. By fixing atmospheric nitrogen (N2) into ammonia (NH3) under 200 atmospheres of pressure with iron catalysts, human agriculture decoupled from ecological constraints.",
    keyInsight:
      "Over 40% of the nitrogen atoms in the tissues of living human beings today were synthesized through the Haber-Bosch reaction.",
    imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    techSlug: "staged-combustion-rocket-engine",
    domainId: "chemical-technology",
  },
  {
    id: "d3",
    category: "future",
    categoryLabel: "Future Innovation",
    title: "Tokamak Thermonuclear Magnetic Fusion",
    headline: "Confining a 150-Million-Degree Miniature Star Within Magnetic Fields",
    summary:
      "Thermonuclear fusion represents the holy grail of clean baseload power. By heating deuterium and tritium to 10 times the temperature of the core of the Sun inside a magnetic doughnut, fusion releases clean gigawatts without carbon or long-lived high-level radioactive waste.",
    keyInsight:
      "The fuel contained in one glass of seawater and a laptop battery can produce equivalent energy to burning 250 tons of coal.",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    techSlug: "tokamak-nuclear-fusion",
    domainId: "nuclear-technology",
  },
  {
    id: "d4",
    category: "modern",
    categoryLabel: "Modern Breakthrough",
    title: "Superconducting Magnetic Resonance Imaging",
    headline: "Peering Deep into Living Human Tissue Without Ionizing Radiation",
    summary:
      "Exploiting the quantum precession of hydrogen nuclear protons immersed in a 3-Tesla superconducting magnetic field, MRI transforms faint radio echoes into sub-millimeter diagnostic images of the brain, beating heart, and neural synapses.",
    keyInsight:
      "By utilizing liquid helium at 4.2 Kelvin to achieve zero electrical resistance, MRI generates magnetic fields 60,000 times stronger than Earth's magnetic field.",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    techSlug: "magnetic-resonance-imaging",
    domainId: "medical-technology",
  },
  {
    id: "d5",
    category: "ancient",
    categoryLabel: "Unusual & Obscure Inventions",
    title: "The Antikythera Astronomical Calculator",
    headline: "A 37-Gear Precision Clockwork Computer From 150 BCE",
    summary:
      "Discovered in an Aegean shipwreck, the Antikythera Mechanism contained intricate epicyclic bronze differential gear trains calculating lunar anomalies, planetary positions, and Saros eclipse cycles 1,400 years before European mechanical clocks.",
    keyInsight:
      "An ingenious pin-and-slot gear mechanism modulated the Moon's variable speed across its elliptical orbit, approximating Kepler's second law in antiquity.",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    techSlug: "antikythera-mechanism",
    domainId: "archaeological-ancient",
  },
  {
    id: "d6",
    category: "modern",
    categoryLabel: "Technologies in Everyday Life",
    title: "Photovoltaic Silicon & Bandgap Semiconductors",
    headline: "How Sunlight Directly Produces Continuous Electrical Currents",
    summary:
      "From desert solar installations generating gigawatts to residential rooftop panels, modern silicon cells have dropped in cost by 99% through Swanson's law, converting incident solar photons into electricity with zero moving parts.",
    keyInsight:
      "Modern TOPCon and Perovskite tandem cells are pushing past 25% to 33% thermodynamic efficiency, generating the cheapest bulk electricity in history.",
    imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
    techSlug: "photovoltaic-solar-cell",
    domainId: "energy-technology",
  },
];

export default function DiscoverPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Discoveries" },
    { id: "civilization", label: "Changed Civilization" },
    { id: "ancient", label: "Ancient Engineering" },
    { id: "modern", label: "Modern Breakthroughs" },
    { id: "future", label: "Future Horizons" },
    { id: "unusual", label: "Unusual Inventions" },
    { id: "everyday", label: "Everyday Technologies" },
  ];

  const filteredStories =
    selectedFilter === "all"
      ? DISCOVERY_STORIES
      : DISCOVERY_STORIES.filter((s) => s.category === selectedFilter);

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Editorial Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 space-y-4">
          <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>DISCOVERY & PERSPECTIVES</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
            Curated Technological Discoveries
          </h1>
          <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-2xl leading-relaxed">
            Uncover inventions that altered human history, forgotten ancient feats of engineering,
            and experimental breakthroughs redefining what is physically achievable.
          </p>

          {/* Filter Pills */}
          <div className="pt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                  selectedFilter === cat.id
                    ? "bg-white text-black font-medium"
                    : "bg-[#111111] text-neutral-400 hover:text-white border border-neutral-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Discovery Feed Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="group bg-[#0e0e0e] hover:bg-[#131313] border border-[#222222] hover:border-[#383838] rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-subtle-card hover:shadow-glow"
            >
              {/* Image banner */}
              <div className="relative w-full h-56 sm:h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center filter grayscale contrast-130 brightness-85 group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url('${story.imageUrl}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-black/30" />
                <span className="absolute top-4 left-4 font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded bg-black/80 backdrop-blur border border-neutral-700 text-neutral-200">
                  {story.categoryLabel}
                </span>
              </div>

              {/* Story Content */}
              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h2 className="font-serif text-2xl sm:text-3xl text-white group-hover:text-neutral-100 transition-colors leading-tight">
                    {story.title}
                  </h2>
                  <h3 className="font-serif italic text-sm sm:text-base text-neutral-300">
                    &ldquo;{story.headline}&rdquo;
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                    {story.summary}
                  </p>

                  {/* Key Insight Block */}
                  <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800 text-xs font-sans text-neutral-300 leading-relaxed">
                    <span className="font-mono text-[10px] text-neutral-500 uppercase block mb-1 tracking-wider">
                      Scientific & Historical Insight:
                    </span>
                    {story.keyInsight}
                  </div>
                </div>

                {/* Bottom link to deep technology article */}
                {story.techSlug && (
                  <div className="pt-6 border-t border-neutral-850 mt-4 flex items-center justify-between">
                    <Link
                      href={`/technologies/${story.domainId}/${story.techSlug}`}
                      className="font-mono text-xs text-white hover:text-neutral-300 inline-flex items-center space-x-2"
                    >
                      <span>Read Complete Technical Documentation</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

