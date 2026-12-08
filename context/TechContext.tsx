"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { TechnologyArticle } from "@/data/technologies";
import { TechnologyDomain, TECHNOLOGY_DOMAINS } from "@/data/domains";
import { ALL_TECHNOLOGIES } from "@/data/index";

interface TechContextType {
  technologies: TechnologyArticle[];
  domains: TechnologyDomain[];
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  savedSlugs: string[];
  toggleBookmark: (slug: string) => void;
  isBookmarked: (slug: string) => boolean;
  addTechnology: (tech: TechnologyArticle) => void;
  updateTechnology: (slug: string, updated: Partial<TechnologyArticle>) => void;
  deleteTechnology: (slug: string) => void;
  resetToDefaults: () => void;
}

const TechContext = createContext<TechContextType | undefined>(undefined);

export function TechProvider({ children }: { children: React.ReactNode }) {
  const [technologies, setTechnologies] = useState<TechnologyArticle[]>(ALL_TECHNOLOGIES);
  const [domains, setDomains] = useState<TechnologyDomain[]>(TECHNOLOGY_DOMAINS);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const storedTech = localStorage.getItem("perfexo_technologies");
      if (storedTech) {
        const parsed: TechnologyArticle[] = JSON.parse(storedTech);
        const existingSlugs = new Set(parsed.map((p: any) => p.slug));
        const missingFromAll = ALL_TECHNOLOGIES.filter((t: any) => !existingSlugs.has(t.slug));
        setTechnologies([...parsed, ...missingFromAll]);
      } else {
        setTechnologies(ALL_TECHNOLOGIES);
      }
      const storedDomains = localStorage.getItem("perfexo_domains");
      if (storedDomains) {
        setDomains(JSON.parse(storedDomains));
      }
      const storedBookmarks = localStorage.getItem("perfexo_bookmarks");
      if (storedBookmarks) {
        setSavedSlugs(JSON.parse(storedBookmarks));
      }
    } catch (e) {
      console.warn("Failed to read from localStorage", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem("perfexo_technologies", JSON.stringify(technologies));
    } catch (e) {
      console.warn("Failed to persist technologies", e);
    }
  }, [technologies, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem("perfexo_domains", JSON.stringify(domains));
    } catch (e) {
      console.warn("Failed to persist domains", e);
    }
  }, [domains, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem("perfexo_bookmarks", JSON.stringify(savedSlugs));
    } catch (e) {
      console.warn("Failed to persist bookmarks", e);
    }
  }, [savedSlugs, isInitialized]);

  // Global Ctrl+K keyboard shortcut for Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const toggleBookmark = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const isBookmarked = (slug: string) => savedSlugs.includes(slug);

  const addTechnology = (tech: TechnologyArticle) => {
    setTechnologies((prev) => [tech, ...prev]);
  };

  const updateTechnology = (slug: string, updated: Partial<TechnologyArticle>) => {
    setTechnologies((prev) =>
      prev.map((t) => (t.slug === slug ? { ...t, ...updated } : t))
    );
  };

  const deleteTechnology = (slug: string) => {
    setTechnologies((prev) => prev.filter((t) => t.slug !== slug));
  };

  const resetToDefaults = () => {
    setTechnologies(ALL_TECHNOLOGIES);
    setDomains(TECHNOLOGY_DOMAINS);
    setSavedSlugs([]);
    try {
      localStorage.removeItem("perfexo_technologies");
      localStorage.removeItem("perfexo_domains");
      localStorage.removeItem("perfexo_bookmarks");
    } catch (e) {
      console.warn("Failed to clear localStorage", e);
    }
  };

  return (
    <TechContext.Provider
      value={{
        technologies,
        domains,
        isSearchOpen,
        openSearch,
        closeSearch,
        savedSlugs,
        toggleBookmark,
        isBookmarked,
        addTechnology,
        updateTechnology,
        deleteTechnology,
        resetToDefaults,
      }}
    >
      {children}
    </TechContext.Provider>
  );
}

export function useTechContext() {
  const context = useContext(TechContext);
  if (!context) {
    throw new Error("useTechContext must be used within a TechProvider");
  }
  return context;
}

