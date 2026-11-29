import type { Metadata } from "next";
import { InsightsExplorer } from "@/components/InsightsExplorer";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Articles from Global HR Solution on managing global workforces, HR compliance, employee engagement, and business success.",
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C1A] py-14 text-white sm:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                Global HRMS Blogs
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Blogs &amp; Insights
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore perspectives from Global HR Solution on global workforce
              management, compliance consistency, employee engagement, and
              organizational growth.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <InsightsExplorer />
        </div>
      </section>
    </>
  );
}
