import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#F8FAFC] px-4 py-20">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-[#E11D2E]">
          <ShieldAlert className="h-7 w-7" />
        </span>
        <p className="font-mono-code mt-5 text-xs font-bold uppercase tracking-widest text-[#E11D2E]">
          404 • Page Not Found
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#071122]">
          We Couldn&apos;t Locate That Route
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you requested may have moved into our updated practice
          directory. Return home or explore all eight HR compliance &amp;
          payroll services.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#071122] px-5 py-3 text-xs font-bold text-white hover:bg-[#0D1B34]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            Explore All 8 Services
          </Link>
        </div>
      </div>
    </div>
  );
}
