"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, Send, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

function ContactFormInner({
  initialServicesParam,
  initialIntent,
  initialEntity,
  initialFootprint,
}: {
  initialServicesParam: string;
  initialIntent: string;
  initialEntity: string;
  initialFootprint: string;
}) {
  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (!initialServicesParam) return ["Compliance Risk Audit"];
    const matched = initialServicesParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return matched.length > 0 ? matched : ["Compliance Risk Audit"];
  });

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [locationFocus, setLocationFocus] = useState(
    () => initialFootprint || "multi-location"
  );
  const [message, setMessage] = useState(() => {
    if (initialEntity) {
      return `Requesting consultation regarding ${initialEntity} compliance and payroll solutions (${
        initialFootprint || "multi-location"
      }).`;
    }
    if (initialIntent === "partner") {
      return "Interested in becoming a partner of Global HR Solution.";
    }
    return "";
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const mailBody = `Name: ${fullName}\nOrganization: ${company}\nEmail: ${workEmail}\nPhone: ${phone}\nFootprint: ${locationFocus}\nServices of Interest: ${selectedServices.join(
      ", "
    )}\n\nDetails:\n${message}`;

    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-[#071122]">
          Inquiry Prepared
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, <strong>{fullName}</strong> ({company}). Your request for{" "}
          <strong>
            {selectedServices.length > 0
              ? selectedServices.join(", ")
              : "HR Compliance Services"}
          </strong>{" "}
          is ready to dispatch to{" "}
          <strong>{SITE_CONFIG.emails.business}</strong> or call{" "}
          <strong>{SITE_CONFIG.phoneDisplay}</strong>.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-700">
          <p className="font-mono-code font-bold uppercase text-[#071122]">
            Summary
          </p>
          <p className="mt-1.5">
            Contact: {workEmail} • {phone}
          </p>
          <p className="mt-1">Scope: {locationFocus}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${SITE_CONFIG.emails.business}?subject=${encodeURIComponent(
              `Business Query - ${company}`
            )}&body=${encodeURIComponent(mailBody)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#BE1224]"
          >
            <Mail className="h-4 w-4" />
            <span>Send to {SITE_CONFIG.emails.business}</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Edit Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#071122]">
            Request for Services / Free Consultation
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Reach our Business Queries desk ({SITE_CONFIG.emails.business}) or
            call {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
        <ShieldCheck className="hidden h-6 w-6 text-[#E11D2E] sm:block" />
      </div>

      {/* Service selector */}
      <div className="mt-5">
        <label className="font-mono-code block text-xs font-bold uppercase tracking-wider text-slate-600">
          Services Required
        </label>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SERVICES.map((service) => {
            const active =
              selectedServices.includes(service.title) ||
              selectedServices.includes(service.shortTitle);
            return (
              <button
                key={service.slug}
                type="button"
                onClick={() => toggleService(service.title)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#071122] bg-[#071122] text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                }`}
              >
                {service.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-700">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Organization / Company Name *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-bold text-slate-700">
          Presence / Operational Scope
        </label>
        <select
          value={locationFocus}
          onChange={(e) => setLocationFocus(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
        >
          <option value="india">Single Location (India)</option>
          <option value="multi-location">PAN-Indian Presence (Multiple Locations)</option>
          <option value="global">India &amp; Global Regions</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-bold text-slate-700">
          Inquiry Details
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your HR compliance, payroll management, licensing, or staffing requirements..."
          className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D2E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#BE1224]"
      >
        <Send className="h-4 w-4" />
        <span>Submit Inquiry</span>
      </button>
    </form>
  );
}

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialServicesParam = searchParams.get("services") ?? "";
  const initialIntent = searchParams.get("intent") ?? "";
  const initialEntity = searchParams.get("entity") ?? "";
  const initialFootprint = searchParams.get("footprint") ?? "";

  return (
    <ContactFormInner
      key={searchParams.toString()}
      initialServicesParam={initialServicesParam}
      initialIntent={initialIntent}
      initialEntity={initialEntity}
      initialFootprint={initialFootprint}
    />
  );
}
