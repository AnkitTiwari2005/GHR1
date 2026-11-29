"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/data/site";

interface AuthPortalCardProps {
  mode: "login" | "register" | "reset";
}

export function AuthPortalCard({ mode }: AuthPortalCardProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (mode === "register" && password !== confirmPassword) {
      setErrorMsg("Password and Confirm Password do not match.");
      return;
    }

    if (mode === "login") {
      setStatusMessage(
        "Portal authentication is handled via Global HR Solution client onboarding. For account activation or password assistance, contact " +
          SITE_CONFIG.emails.general +
          "."
      );
    } else if (mode === "register") {
      setStatusMessage(
        "Registration request recorded for " +
          email +
          ". Please contact " +
          SITE_CONFIG.emails.general +
          " or call " +
          SITE_CONFIG.phoneDisplay +
          " to activate client access."
      );
    } else {
      setStatusMessage(
        "Password reset instructions are issued through your account administrator at " +
          SITE_CONFIG.emails.general +
          "."
      );
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-140px)] bg-[#F8FAFC] lg:grid-cols-12">
      {/* Left Brand Panel */}
      <div className="relative flex flex-col justify-between bg-[#050C1A] p-8 text-white sm:p-12 lg:col-span-5">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col items-start">
          <div className="mb-8">
            <BrandLogo variant="dark" showTagline />
          </div>
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-sky-300" />
            <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
              Account Access
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.025em] sm:text-4xl">
            Global HR Solution Client &amp; Member Access
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Simplifying HR compliance and payroll management for businesses of
            all sizes with automated compliance solutions and dedicated
            advisory support.
          </p>

          <ul className="mt-8 space-y-3 text-xs text-slate-300">
            {[
              "Compliance Risk Audit & GRC Consultation",
              "Payroll Compliance, EPF, ESI, UAN & IPN Support",
              "Establishment, Factory & Industrial Licensing",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
          Need assistance? Email{" "}
          <a
            href={`mailto:${SITE_CONFIG.emails.general}`}
            className="font-semibold text-sky-300 hover:underline"
          >
            {SITE_CONFIG.emails.general}
          </a>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex items-center justify-center p-6 sm:p-12 lg:col-span-7">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-[#071122]">
              {mode === "login"
                ? "Login"
                : mode === "register"
                ? "Register"
                : "Password Reset"}
            </h2>
            <ShieldCheck className="h-6 w-6 text-[#E11D2E]" />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {mode === "login"
              ? "Sign in using your username or e-mail address."
              : mode === "register"
              ? "Create your Global HR Solution account."
              : "To reset your password, enter your email address or username below."}
          </p>

          {statusMessage ? (
            <div className="mt-6 space-y-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-xs leading-relaxed text-slate-800">
              <p className="font-semibold">{statusMessage}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex rounded-lg bg-[#071122] px-4 py-2 font-bold text-white"
                >
                  Contact Support
                </Link>
                <button
                  type="button"
                  onClick={() => setStatusMessage("")}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-bold text-slate-700"
                >
                  Back
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "register" && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Username *
                    </label>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Username"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="First Name"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Last Name"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  {mode === "register"
                    ? "E-mail Address *"
                    : "Username or E-mail *"}
                </label>
                <input
                  type={mode === "register" ? "email" : "text"}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    mode === "reset"
                      ? "Enter your username or email"
                      : "you@company.com"
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                />
              </div>

              {mode !== "reset" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Password *
                  </label>
                  <div className="relative mt-1">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 pr-10 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {mode === "register" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Confirm Password *
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#071122] focus:outline-none"
                  />
                </div>
              )}

              {mode === "login" && (
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>Keep me signed in</span>
                </label>
              )}

              {errorMsg && (
                <p className="text-xs font-semibold text-[#E11D2E]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#E11D2E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#BE1224]"
              >
                {mode === "login"
                  ? "Login"
                  : mode === "register"
                  ? "Register"
                  : "Reset password"}
              </button>
            </form>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-600">
            {mode === "login" ? (
              <>
                <Link
                  href="/register"
                  className="font-bold text-[#071122] hover:underline"
                >
                  Register →
                </Link>
                <Link
                  href="/password-reset"
                  className="text-[#E11D2E] hover:underline"
                >
                  Forgot your password?
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="font-bold text-[#071122] hover:underline"
                >
                  Login →
                </Link>
                <Link href="/contact-us" className="text-slate-600 hover:underline">
                  Contact Us
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
