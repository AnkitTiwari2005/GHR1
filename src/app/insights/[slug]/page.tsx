import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, User } from "lucide-react";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [article.featuredImage],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((i) => i.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-white">
      <header className="bg-[#050C1A] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Blogs</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="font-mono-code rounded-full bg-[#E11D2E]/20 px-3 py-1 font-semibold text-rose-300 ring-1 ring-[#E11D2E]/40">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-sky-400" />
              {article.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-sky-400" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5 text-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sky-300">
              <User className="h-4 w-4" />
            </span>
            <div>
              <p className="font-bold text-white">{article.author}</p>
              <p className="text-xs text-slate-400">{article.authorRole}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
          <Image
            src={article.featuredImage}
            alt={article.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>

        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#071122]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-base leading-relaxed text-slate-700"
                >
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-[#071122] p-8 text-white">
          <h3 className="text-xl font-bold">
            Looking to simplify HR compliance and payroll management?
          </h3>
          <p className="mt-2 text-sm text-slate-300">
            Schedule a free consultation with Global HR Solution.
          </p>
          <Link
            href="/contact-us?intent=consultation"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#BE1224]"
          >
            <span>Free Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 border-t border-slate-200 pt-10">
          <h3 className="text-lg font-extrabold text-[#071122]">
            More Articles
          </h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition hover:border-slate-300 hover:shadow-md"
              >
                <span className="font-mono-code text-[11px] font-semibold text-[#E11D2E]">
                  {item.category}
                </span>
                <p className="mt-1.5 text-base font-bold text-[#071122]">
                  {item.title}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
