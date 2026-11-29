"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { SpotlightCard } from "@/components/MotionPrimitives";
import { INSIGHTS } from "@/data/insights";

export function InsightsExplorer() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(INSIGHTS.map((i) => i.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSIGHTS.filter((article) => {
      const catMatch = category === "All" || article.category === category;
      const qMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                category === cat
                  ? "bg-[#071122] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search regulatory briefs..."
            aria-label="Search regulatory briefs"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#071122] focus:outline-none"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-base font-bold text-slate-800">
            No briefings match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-3 text-xs font-bold text-[#E11D2E] hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <SpotlightCard
              key={article.slug}
              className="rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl"
            >
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <Image
                    src={article.featuredImage}
                    alt={article.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono-code font-semibold text-[#E11D2E]">
                        {article.category}
                      </span>
                      <span>
                        {article.publishedDate} • {article.readTime}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold leading-snug text-[#071122] transition-colors group-hover:text-[#E11D2E]">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <span className="font-semibold text-slate-500">
                      {article.author}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#071122] group-hover:text-[#E11D2E]">
                      Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
