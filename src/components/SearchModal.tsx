"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  FileText,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";
import { CAREER_ROLES } from "@/data/careers";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchResult {
  id: string;
  type: "Service" | "Blog" | "Career" | "Quick Link";
  title: string;
  subtitle: string;
  href: string;
  tags: string[];
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setQuery("");
          onClose();
        }
      } else if (e.key === "Escape" && open) {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const allItems = useMemo<SearchResult[]>(() => {
    const serviceItems: SearchResult[] = SERVICES.map((s) => ({
      id: `svc-${s.slug}`,
      type: "Service",
      title: s.title,
      subtitle: s.summary,
      href: `/services/${s.slug}`,
      tags: s.statutes,
    }));

    const insightItems: SearchResult[] = INSIGHTS.map((a) => ({
      id: `ins-${a.slug}`,
      type: "Blog",
      title: a.title,
      subtitle: a.excerpt,
      href: `/insights/${a.slug}`,
      tags: [a.category, a.publishedDate],
    }));

    const careerItems: SearchResult[] = CAREER_ROLES.map((c) => ({
      id: `car-${c.id}`,
      type: "Career",
      title: c.title,
      subtitle: c.summary,
      href: `/careers?role=${c.id}`,
      tags: ["Career", "hr@globalhrsolution.in"],
    }));

    const quickLinks: SearchResult[] = [
      {
        id: "ql-estimator",
        type: "Quick Link",
        title: "Compliance & Services Scope Finder",
        subtitle: "Match your business profile to applicable Global HR Solution services",
        href: "/#estimator",
        tags: ["Interactive", "Risk Audit"],
      },
      {
        id: "ql-about",
        type: "Quick Link",
        title: "About Global HR Solution",
        subtitle: "Founded by Akhilesh Dubey — 22+ years of compliance expertise",
        href: "/about-us",
        tags: ["About Us", "Our Company"],
      },
    ];

    return [...serviceItems, ...quickLinks, ...insightItems, ...careerItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [allItems, query]);

  const handleNavigate = (href: string) => {
    handleClose();
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search services, compliance scopes, and blogs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-slate-400" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, EPF, ESI, Factory Licenses, FSSAI, Recruitment..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search modal"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {filtered.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-slate-700">
                    No matching results found for &ldquo;{query}&rdquo;.
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try searching for EPF, Factory Compliance, Flexi Staffing, or Audit.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => {
                    const Icon =
                      item.type === "Service" || item.type === "Quick Link"
                        ? ShieldCheck
                        : item.type === "Blog"
                        ? FileText
                        : Briefcase;

                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-3 transition hover:bg-slate-50"
                        >
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition group-hover:bg-[#071122] group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-semibold text-slate-900">
                                  {item.title}
                                </span>
                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                                  {item.type}
                                </span>
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#E11D2E]" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-[11px] text-slate-500">
              <span>Press Esc to close</span>
              <Link
                href="/contact-us"
                onClick={handleClose}
                className="font-semibold text-[#E11D2E] hover:underline"
              >
                Get Free Professional Advisor →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
