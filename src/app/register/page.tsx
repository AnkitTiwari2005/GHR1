import type { Metadata } from "next";
import { AuthPortalCard } from "@/components/AuthPortalCard";

export const metadata: Metadata = {
  title: "Register for Compliance Portal Access",
  description:
    "Create an enterprise client or flexi associate account with Global HR Solution.",
};

export default function RegisterPage() {
  return <AuthPortalCard mode="register" />;
}
