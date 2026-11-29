import type { Metadata } from "next";
import { AuthPortalCard } from "@/components/AuthPortalCard";

export const metadata: Metadata = {
  title: "Password Reset",
  description: "Reset your Global HR Solution portal password.",
};

export default function PasswordResetPage() {
  return <AuthPortalCard mode="reset" />;
}
