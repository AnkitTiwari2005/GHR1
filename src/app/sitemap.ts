import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://globalhrsolution.in";
  const lastMod = "2026-11-28";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: lastMod, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/services`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about-us`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/insights`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/careers`, lastModified: lastMod, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact-us`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/login`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/register`, lastModified: lastMod, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: lastMod, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: lastMod, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: lastMod,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const insightRoutes: MetadataRoute.Sitemap = INSIGHTS.map((a) => ({
    url: `${baseUrl}/insights/${a.slug}`,
    lastModified: lastMod,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes];
}
