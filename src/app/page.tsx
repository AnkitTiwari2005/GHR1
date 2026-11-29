import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { DualMarquee } from "@/components/DualMarquee";
import { PracticeShowcase } from "@/components/PracticeShowcase";
import { ComplianceEstimator } from "@/components/ComplianceEstimator";
import { PresenceAndMethodology } from "@/components/PresenceAndMethodology";
import {
  CountUpMetric,
  Reveal,
  SectionHeader,
  SpotlightCard,
} from "@/components/MotionPrimitives";
import { ABOUT_METRICS, SITE_CONFIG } from "@/data/site";
import { INSIGHTS } from "@/data/insights";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Living Industry & Compliance Ticker */}
      <DualMarquee />

      {/* Verified Enterprise Metrics Band */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
            {ABOUT_METRICS.map((metric, idx) => (
              <Reveal key={metric.label} delay={idx * 0.04}>
                <div className="flex h-full flex-col justify-between px-4 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                  <div>
                    <p className="font-display text-3xl font-extrabold tracking-tight text-[#071122] sm:text-4xl">
                      <CountUpMetric value={metric.value} />
                    </p>
                    <p className="mt-2 font-mono-code text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E11D2E]">
                      {metric.label}
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {metric.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable 8 Services */}
      <PracticeShowcase />

      {/* Interactive Scope Finder */}
      <ComplianceEstimator />

      {/* Why Choose Us & Company Heritage Split */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <Image
                  src="/images/executive-advisory.webp"
                  alt="Global HR Solution compliance advisory team"
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:mt-8">
                <Image
                  src="/images/factory-compliance.webp"
                  alt="Modern factory floor under Factory Compliance governance"
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <SectionHeader
                index="03"
                eyebrow="Why Choose Us • 22+ Years of Effort"
                title="We Are Committed To Taking Care Of Clients Seriously"
              />
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Global HR Solution was established in the early years of the new
                millennium by{" "}
                <strong className="font-semibold text-[#071122]">
                  {SITE_CONFIG.founder}
                </strong>
                , a compliance industry veteran, with the vision of simplifying
                the complexities organizations face and assuring 100% compliance.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                After 22 years of effort, the firm has built a PAN-Indian
                presence across labour, industrial, and financial compliance —
                developing automated compliance solutions to digitize documents
                and streamline compliance operations.
              </p>

              <ul className="mt-6 divide-y divide-slate-200/80 border-y border-slate-200/80">
                {[
                  "Tailored domain-specific services covering registrations and 75+ licenses",
                  "Automated compliance solutions that digitize required compliance documents",
                  "Seasoned experts understanding regulatory nuances across your industry",
                  "Free Professional Advisor Ready To Help: " +
                    SITE_CONFIG.phoneDisplay,
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-3 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071122] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0D1B34]"
                >
                  <span>Read Our Company Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#071122] transition hover:border-slate-400 hover:bg-slate-50"
                >
                  <span>Get Free Advisor</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Execution & Geographic Presence */}
      <PresenceAndMethodology />

      {/* Blogs / Insights Preview */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              index="05"
              eyebrow="Global HRMS Blogs"
              title="Insights on Global HR & Compliance Solutions"
              className="max-w-2xl"
            />
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E11D2E] hover:underline"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:grid-cols-3">
            {INSIGHTS.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.05} className="h-full bg-white">
                <SpotlightCard
                  spotlightColor="rgba(14, 165, 233, 0.08)"
                  className="h-full bg-white transition-colors duration-200 hover:bg-slate-50/70"
                >
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group flex h-full flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-100">
                      <Image
                        src={article.featuredImage}
                        alt={article.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-mono-code font-semibold uppercase tracking-wider text-[#E11D2E]">
                            {article.category}
                          </span>
                          <span className="font-mono-code text-[11px]">
                            {article.publishedDate} • {article.readTime}
                          </span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-[#071122] transition-colors group-hover:text-[#E11D2E]">
                          {article.title}
                        </h3>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 inline-flex items-center gap-1.5 border-t border-slate-100 pt-4 text-xs font-semibold text-[#071122] group-hover:text-[#E11D2E]">
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
