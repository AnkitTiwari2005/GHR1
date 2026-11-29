import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Global HR Solution Services.",
};

export default function TermsPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#E11D2E]">
          Legal
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122] sm:text-4xl">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Global HR Solution Services • {SITE_CONFIG.headOfficeAddress}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071122]">
              1. Website Information
            </h2>
            <p>
              The service descriptions and articles on this website summarize
              the compliance, payroll, licensing, staffing, and recruitment
              capabilities offered by Global HR Solution.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071122]">
              2. Service Engagements
            </h2>
            <p>
              Specific compliance audits, establishment registrations, factory
              compliance scopes, payroll operations, and deputational flexi
              staffing contracts are governed by written client agreements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071122]">
              3. Business Inquiries
            </h2>
            <p>
              For business queries, write to{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.business}`}
                className="font-semibold text-[#E11D2E] underline"
              >
                {SITE_CONFIG.emails.business}
              </a>{" "}
              or call {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
