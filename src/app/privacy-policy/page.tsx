import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Global HR Solution Services.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#E11D2E]">
          Legal
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071122] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Global HR Solution Services • {SITE_CONFIG.headOfficeAddress}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071122]">
              1. Information You Provide
            </h2>
            <p>
              When contacting Global HR Solution for business queries, HR
              compliance consultations, payroll management, or career
              opportunities, we collect only the contact details and inquiry
              information you choose to submit.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071122]">
              2. Confidentiality &amp; Security
            </h2>
            <p>
              Global HR Solution operates secured and confidential systems to
              protect client and employee information shared during compliance
              and payroll engagements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#071122]">
              3. Contact Information
            </h2>
            <p>
              For questions, please contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.emails.general}`}
                className="font-semibold text-[#E11D2E] underline"
              >
                {SITE_CONFIG.emails.general}
              </a>{" "}
              or call {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
