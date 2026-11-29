import type { Metadata } from "next";
import { Suspense } from "react";
import { CareersPortal } from "@/components/CareersPortal";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Join Global HR Solution — open positions including Business Development Executive and Sales And Marketing Manager. Share your resume at hr@globalhrsolution.in.",
};

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C1A] py-14 text-white sm:py-20">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                Career
              </span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Join Global HR Solution
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              We&apos;re at the forefront of the HR compliance and payroll
              management industry — encouraging fresh ideas, innovative
              thinking, and collaborative teamwork. Share Resume At{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.careers}`}
                className="font-semibold text-sky-300 underline"
              >
                {SITE_CONFIG.emails.careers}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                Loading open positions...
              </div>
            }
          >
            <CareersPortal />
          </Suspense>
        </div>
      </section>
    </>
  );
}
