"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  RotateCcw,
  Search,
  CheckCircle,
  Layers,
  BookOpen,
  FileText,
  AlertCircle,
  X,
} from "lucide-react";
import { useTechContext } from "@/context/TechContext";
import { TechnologyArticle } from "@/data/technologies";

export default function AdminPage() {
  const {
    technologies,
    domains,
    addTechnology,
    updateTechnology,
    deleteTechnology,
    resetToDefaults,
  } = useTechContext();

  const [searchFilter, setSearchFilter] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState<TechnologyArticle | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Form State for Adding / Editing
  const [formSlug, setFormSlug] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formDomainId, setFormDomainId] = useState("aerospace-space");
  const [formEra, setFormEra] = useState<any>("Modern");
  const [formStatus, setFormStatus] = useState<any>("Established");
  const [formDifficulty, setFormDifficulty] = useState<any>("Intermediate");
  const [formInventor, setFormInventor] = useState("");
  const [formTagline, setFormTagline] = useState("");
  const [formHeroImage, setFormHeroImage] = useState(
    "https://images.unsplash.com/photo-1517976487507-5b3a32f50438?auto=format&fit=crop&w=1200&q=80"
  );
  const [formOverview, setFormOverview] = useState("");
  const [formDefinition, setFormDefinition] = useState("");
  const [formHistory, setFormHistory] = useState("");
  const [formWhyInvented, setFormWhyInvented] = useState("");
  const [formHowItWorks, setFormHowItWorks] = useState("");
  const [formPrincipleName, setFormPrincipleName] = useState("");
  const [formPrincipleExpl, setFormPrincipleExpl] = useState("");
  const [formAdvantage, setFormAdvantage] = useState("");
  const [formLimitation, setFormLimitation] = useState("");
  const [formRefTitle, setFormRefTitle] = useState("");
  const [formRefAuthor, setFormRefAuthor] = useState("");

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleOpenAdd = () => {
    setEditingTech(null);
    setFormSlug("");
    setFormTitle("");
    setFormDomainId("aerospace-space");
    setFormEra("Modern");
    setFormStatus("Established");
    setFormDifficulty("Intermediate");
    setFormInventor("");
    setFormTagline("");
    setFormOverview("");
    setFormDefinition("");
    setFormHistory("");
    setFormWhyInvented("");
    setFormHowItWorks("");
    setFormPrincipleName("");
    setFormPrincipleExpl("");
    setFormAdvantage("");
    setFormLimitation("");
    setFormRefTitle("");
    setFormRefAuthor("");
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (tech: TechnologyArticle) => {
    setEditingTech(tech);
    setFormSlug(tech.slug);
    setFormTitle(tech.title);
    setFormDomainId(tech.domainId);
    setFormEra(tech.era);
    setFormStatus(tech.status);
    setFormDifficulty(tech.difficulty);
    setFormInventor(tech.inventorOrigins);
    setFormTagline(tech.tagline);
    setFormHeroImage(tech.heroImageUrl);
    setFormOverview(tech.overview);
    setFormDefinition(tech.definition);
    setFormHistory(tech.historyAndOrigin);
    setFormWhyInvented(tech.whyInvented);
    setFormHowItWorks(tech.howItWorks);
    setFormPrincipleName(tech.scientificPrinciples[0]?.principle || "");
    setFormPrincipleExpl(tech.scientificPrinciples[0]?.explanation || "");
    setFormAdvantage(tech.advantages[0] || "");
    setFormLimitation(tech.limitations[0] || "");
    setFormRefTitle(tech.references[0]?.title || "");
    setFormRefAuthor(tech.references[0]?.authors || "");
    setIsAddModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      alert("Please provide a Technology Title.");
      return;
    }

    const calculatedSlug =
      formSlug.trim() ||
      formTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const domainObj = domains.find((d) => d.id === formDomainId);

    const articlePayload: TechnologyArticle = {
      slug: calculatedSlug,
      title: formTitle,
      domainId: formDomainId,
      domainName: domainObj?.name || "General Technology",
      era: formEra,
      status: formStatus,
      difficulty: formDifficulty,
      inventorOrigins: formInventor || "Global Research Consortium",
      tagline: formTagline || "Scientific breakthrough entry.",
      heroImageUrl: formHeroImage,
      quickStats: [
        { label: "Classification", value: formDomainId.toUpperCase() },
        { label: "Status Tier", value: formStatus },
        { label: "Target Era", value: formEra },
        { label: "Difficulty", value: formDifficulty },
      ],
      overview:
        formOverview ||
        "Comprehensive documentation currently undergoing peer-review verification.",
      definition: formDefinition || "Formal engineering system specification.",
      historyAndOrigin: formHistory || "Developed through international engineering milestones.",
      whyInvented: formWhyInvented || "Engineered to overcome prior thermodynamic limitations.",
      purposeAndObjectives: [
        "Enable scalable technological capability.",
        "Improve efficiency and reduce system footprint.",
      ],
      scientificPrinciples: [
        {
          principle: formPrincipleName || "Thermodynamic & Physical Law",
          explanation:
            formPrincipleExpl ||
            "Governed by fundamental physical conservation laws and material mechanics.",
        },
      ],
      engineeringPrinciples: [
        {
          principle: "Precision Manufacturing & Tolerancing",
          explanation: "High-spec tolerances ensuring multi-year continuous operation.",
        },
      ],
      howItWorks:
        formHowItWorks ||
        "Operates through coupled physical and electrical sub-assemblies converting energy efficiently.",
      workingProcessSteps: [
        { step: 1, title: "Input Induction", description: "System initialization and energy input phase." },
        { step: 2, title: "Transformation", description: "Core mechanical or chemical process execution." },
        { step: 3, title: "Target Output", description: "Generation of directed kinetic, electrical, or structural output." },
      ],
      mainComponents: [
        { name: "Primary Chassis", function: "Structural load-bearing frame", material: "High-Strength Alloy" },
        { name: "Core Actuator / Sensor", function: "Executes fundamental transformation", material: "Semiconductor / Composite" },
      ],
      materialsUsed: ["Precision Steel Alloys", "Semiconductor Silicon", "Technical Ceramics"],
      designMethodology: "Finite element modeling and empirical test-stand validation.",
      manufacturingProcess: "CNC 5-axis machining and automated assembly.",
      installationDeployment: "Installed on calibrated vibration-damped foundation.",
      operationProcedure: "Operated through digital automated control console.",
      maintenanceRequirements: ["Quarterly calibration inspection", "Sensor drift monitoring"],
      whereUsed: ["Industrial facilities", "Advanced research laboratories"],
      industryApplications: [
        { industry: "High-Technology Engineering", useCase: "Optimizing operational performance." },
      ],
      realWorldExamples: [
        { name: `${formTitle} Benchmark Model`, description: "Standard operational architecture." },
      ],
      classifications: [
        { type: "Standard Unit", description: "Baseline industrial implementation." },
      ],
      advantages: [
        formAdvantage || "High efficiency and reproducible operation.",
        "Robust design with predictable lifecycle.",
      ],
      limitations: [
        formLimitation || "High initial capital development expenditure.",
        "Requires certified specialist operation.",
      ],
      safetyRequirements: ["Emergency shutdown fail-safes", "Regular pressure seal testing"],
      environmentalImpact: "Low operational emissions with high material recyclability at end of life.",
      economicConsiderations: "Initial capital cost offset by multi-decade operational yield.",
      historicalEvolution: [
        { yearOrEra: "Origins", milestone: "Conception and theoretical validation." },
        { yearOrEra: "Modern", milestone: "Commercialization and standards ratification." },
      ],
      currentDevelopments: "Continuous optimization through sensor integration and digital twinning.",
      futurePossibilities: ["Next-generation autonomous self-calibration."],
      learningRoadmap: [
        {
          level: "Foundational",
          topics: ["Core Physics Principles", "System Components"],
          recommendedResources: ["Introductory Technology Blueprints"],
        },
      ],
      references: [
        {
          title: formRefTitle || `Engineering Treatise on ${formTitle}`,
          authors: formRefAuthor || "International Society of Engineers",
          publisherOrJournal: "Journal of Applied Technology",
          year: 2024,
        },
      ],
    };

    if (editingTech) {
      updateTechnology(editingTech.slug, articlePayload);
      showNotification(`Updated technology "${formTitle}" successfully.`);
    } else {
      addTechnology(articlePayload);
      showNotification(`Added new technology "${formTitle}" to encyclopedia.`);
    }

    setIsAddModalOpen(false);
  };

  const handleDelete = (slug: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteTechnology(slug);
      showNotification(`Deleted "${title}".`);
    }
  };

  const handleReset = () => {
    if (
      confirm(
        "Are you sure you want to reset the encyclopedia database to default verified articles? Any newly drafted entries will be reverted."
      )
    ) {
      resetToDefaults();
      showNotification("Encyclopedia database restored to verified default articles.");
    }
  };

  const filteredList = technologies.filter((t) => {
    const q = searchFilter.toLowerCase().trim();
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.domainName.toLowerCase().includes(q) ||
      t.era.toLowerCase().includes(q) ||
      t.status.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-28">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 bg-white text-black px-5 py-3 rounded-xl font-mono text-xs shadow-2xl flex items-center space-x-2 border border-neutral-300 animate-fadeIn">
          <CheckCircle className="w-4 h-4 text-green-700" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-[#202020] bg-[#080808]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>CONTENT MANAGEMENT SYSTEM</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-white font-normal tracking-tight">
              Encyclopedia Admin Dashboard
            </h1>
            <p className="font-sans text-xs sm:text-sm text-neutral-400 font-light max-w-xl">
              Curate, edit, and publish technology articles. Changes persist directly
              in your browser storage and synchronize across the entire encyclopedia.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleReset}
              className="px-4 py-2.5 rounded-full border border-neutral-800 hover:border-neutral-600 bg-neutral-900 text-neutral-400 hover:text-white font-mono text-xs flex items-center space-x-1.5 transition-colors"
              title="Reset data to default verified records"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              onClick={handleOpenAdd}
              className="px-6 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 font-mono text-xs uppercase font-semibold flex items-center space-x-2 transition-colors shadow-glow"
            >
              <Plus className="w-4 h-4" />
              <span>Draft Technology</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Registered Technologies
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              {technologies.length}
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Active Domains
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              {domains.length}
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Documented Eras
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-white font-medium">
              6 Epochs
            </span>
          </div>

          <div className="p-5 rounded-xl bg-[#0f0f0f] border border-neutral-800 space-y-1">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block">
              Database Sync
            </span>
            <span className="font-serif text-base sm:text-lg text-green-400 font-medium flex items-center pt-1">
              <CheckCircle className="w-4 h-4 mr-1.5" /> Synchronized
            </span>
          </div>
        </div>

        {/* Search & Manage Table */}
        <div className="bg-[#0e0e0e] border border-neutral-800 rounded-2xl overflow-hidden shadow-subtle-card">
          {/* Table Header controls */}
          <div className="p-5 border-b border-neutral-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#121212]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter entries by title, domain, or era..."
                className="w-full bg-[#181818] border border-neutral-750 rounded-lg pl-10 pr-4 py-2 text-xs font-sans text-white outline-none focus:border-neutral-500"
              />
            </div>
            <div className="text-xs font-mono text-neutral-400">
              Showing {filteredList.length} of {technologies.length} articles
            </div>
          </div>

          {/* Table Body */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#151515] border-b border-neutral-800 font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                <tr>
                  <th className="p-4">Technology Title</th>
                  <th className="p-4">Domain</th>
                  <th className="p-4">Era</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Difficulty</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-850">
                {filteredList.map((tech) => (
                  <tr key={tech.slug} className="hover:bg-neutral-900/60 transition-colors">
                    <td className="p-4 font-serif text-white text-sm font-medium">
                      {tech.title}
                    </td>
                    <td className="p-4 text-neutral-300 font-mono text-[11px]">
                      {tech.domainName}
                    </td>
                    <td className="p-4">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">
                        {tech.era}
                      </span>
                    </td>
                    <td className="p-4 text-neutral-400 font-mono text-[11px]">
                      {tech.status}
                    </td>
                    <td className="p-4 text-neutral-400 font-mono text-[11px]">
                      {tech.difficulty}
                    </td>
                    <td className="p-4 text-right space-x-2 shrink-0">
                      <Link
                        href={`/technologies/${tech.domainId}/${tech.slug}`}
                        target="_blank"
                        className="p-1.5 rounded inline-block text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                        title="View published page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => handleOpenEdit(tech)}
                        className="p-1.5 rounded inline-block text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                        title="Edit technology entry"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleDelete(tech.slug, tech.title)}
                        className="p-1.5 rounded inline-block text-neutral-500 hover:text-red-400 hover:bg-neutral-800 transition-colors"
                        title="Delete technology entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add / Edit Technology Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#0e0e0e] border border-neutral-800 rounded-2xl shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 mb-6">
              <span className="font-mono text-xs text-neutral-500 tracking-widest uppercase">
                {editingTech ? "EDIT PUBLISHED ENTRY" : "DRAFT NEW TECHNOLOGY"}
              </span>
              <h2 className="font-serif text-2xl text-white">
                {editingTech ? `Editing: ${editingTech.title}` : "Create Technology Article"}
              </h2>
            </div>

            <form onSubmit={handleSave} className="space-y-6 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Technology Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Quantum Dot Photodetector"
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-sm outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    URL Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={formSlug}
                    onChange={(e) => setFormSlug(e.target.value)}
                    placeholder="e.g. quantum-dot-photodetector"
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-mono text-xs outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Technology Domain
                  </label>
                  <select
                    value={formDomainId}
                    onChange={(e) => setFormDomainId(e.target.value)}
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-mono text-xs outline-none"
                  >
                    {domains.map((dom) => (
                      <option key={dom.id} value={dom.id}>
                        {dom.number}. {dom.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Historical Era
                  </label>
                  <select
                    value={formEra}
                    onChange={(e) => setFormEra(e.target.value)}
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-mono text-xs outline-none"
                  >
                    <option value="Ancient">Ancient</option>
                    <option value="Medieval">Medieval</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Modern">Modern</option>
                    <option value="Digital">Digital</option>
                    <option value="Emerging">Emerging</option>
                    <option value="Future">Future</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Development Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-mono text-xs outline-none"
                  >
                    <option value="Established">Established</option>
                    <option value="Emerging">Emerging</option>
                    <option value="Experimental">Experimental</option>
                    <option value="Historical">Historical</option>
                    <option value="Theoretical">Theoretical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Inventor / Historical Origins
                  </label>
                  <input
                    type="text"
                    value={formInventor}
                    onChange={(e) => setFormInventor(e.target.value)}
                    placeholder="e.g. Charles Townes, Arthur Schawlow (1958)"
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={formTagline}
                    onChange={(e) => setFormTagline(e.target.value)}
                    placeholder="e.g. Coherent stimulated photon emission for high-precision optics."
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                  Hero Image URL
                </label>
                <input
                  type="url"
                  value={formHeroImage}
                  onChange={(e) => setFormHeroImage(e.target.value)}
                  className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-mono text-xs outline-none"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                  01. Overview Description
                </label>
                <textarea
                  rows={3}
                  value={formOverview}
                  onChange={(e) => setFormOverview(e.target.value)}
                  placeholder="Comprehensive scientific summary of the technology..."
                  className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                  02. Formal Definition
                </label>
                <textarea
                  rows={2}
                  value={formDefinition}
                  onChange={(e) => setFormDefinition(e.target.value)}
                  placeholder="Strict formal classification and definition..."
                  className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    03. History & Origin
                  </label>
                  <textarea
                    rows={2}
                    value={formHistory}
                    onChange={(e) => setFormHistory(e.target.value)}
                    placeholder="Chronological background..."
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    04. Why Was It Invented?
                  </label>
                  <textarea
                    rows={2}
                    value={formWhyInvented}
                    onChange={(e) => setFormWhyInvented(e.target.value)}
                    placeholder="The problem or physical challenge it solved..."
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                  08. How Does It Work?
                </label>
                <textarea
                  rows={3}
                  value={formHowItWorks}
                  onChange={(e) => setFormHowItWorks(e.target.value)}
                  placeholder="Mechanical or scientific operational mechanism..."
                  className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Primary Advantage
                  </label>
                  <input
                    type="text"
                    value={formAdvantage}
                    onChange={(e) => setFormAdvantage(e.target.value)}
                    placeholder="e.g. Non-invasive, zero ionizing radiation."
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 uppercase tracking-wider">
                    Primary Limitation
                  </label>
                  <input
                    type="text"
                    value={formLimitation}
                    onChange={(e) => setFormLimitation(e.target.value)}
                    placeholder="e.g. High capital cost, cryogenic maintenance."
                    className="w-full bg-[#161616] border border-neutral-750 rounded-lg p-2.5 text-white font-sans text-xs outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-neutral-700 hover:border-white text-neutral-300 font-mono text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 font-mono text-xs uppercase font-semibold shadow-glow"
                >
                  {editingTech ? "Update Publication" : "Publish to Encyclopedia"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

