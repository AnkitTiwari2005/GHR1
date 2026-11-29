import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingConcierge } from "@/components/FloatingConcierge";
import { MotionRoot } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://globalhrsolution.in"),
  title: {
    default: "Global HR Solution | Navigating Talent Solutions Worldwide",
    template: "%s | Global HR Solution",
  },
  description: SITE_CONFIG.metaDescription,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Global HR Solution | Best HR and Payroll Management Service Providers",
    title: "Global HR Solution | Navigating Talent Solutions Worldwide",
    description: SITE_CONFIG.metaDescription,
    images: ["/images/global-hr-logo-full.webp"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Global_sol_hr",
    title: "Global HR Solution | Navigating Talent Solutions Worldwide",
    description: SITE_CONFIG.metaDescription,
    images: ["/images/global-hr-logo-full.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#071122] antialiased">
        <MotionRoot>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingConcierge />
        </MotionRoot>
      </body>
    </html>
  );
}
