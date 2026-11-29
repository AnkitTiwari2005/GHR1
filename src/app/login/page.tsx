import type { Metadata } from "next";
import { AuthPortalCard } from "@/components/AuthPortalCard";

export const metadata: Metadata = {
  title: "Client & Associate Portal Sign In",
  description:
    "Access Global HR Solution's compliance scorecard, monthly EPF/ESIC challans, and associate self-service records.",
};

export default function LoginPage() {
  return <AuthPortalCard mode="login" />;
}
