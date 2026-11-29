import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/our-services", destination: "/services", permanent: true },
      { source: "/career", destination: "/careers", permanent: true },
      { source: "/blogs", destination: "/insights", permanent: true },
      { source: "/portal", destination: "/login", permanent: false },
      {
        source: "/compliance-risk-audit",
        destination: "/services/compliance-risk-audit",
        permanent: true,
      },
      {
        source: "/establishment-compliance",
        destination: "/services/establishment-compliance",
        permanent: true,
      },
      {
        source: "/factory-compliance",
        destination: "/services/factory-compliance",
        permanent: true,
      },
      {
        source: "/recruitment-services",
        destination: "/services/recruitment-services",
        permanent: true,
      },
      {
        source: "/payroll-compliance",
        destination: "/services/payroll-compliance",
        permanent: true,
      },
      {
        source: "/industrial-licensing",
        destination: "/services/industrial-licensing",
        permanent: true,
      },
      {
        source: "/flexi-staffing",
        destination: "/services/flexi-staffing",
        permanent: true,
      },
      {
        source: "/payroll",
        destination: "/services/payroll",
        permanent: true,
      },
      {
        source: "/mines-compliance",
        destination: "/services/factory-compliance",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
