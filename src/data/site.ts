export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface OfficeRegion {
  id: string;
  regionLabel: string;
  headline: string;
  description: string;
  cities: string[];
  coverageNote: string;
}

export const SITE_CONFIG = {
  brandName: "Global HR Solution",
  tagline: "Best HR and Payroll Management Service Providers",
  metaDescription:
    "Bridging Opportunities, Empowering Careers, Everywhere. End-to-end HR compliance, payroll management, industrial licensing, flexi staffing, and recruitment services.",
  founder: "Akhilesh Dubey",
  experienceYears: "22+ Years",
  headOfficeAddress:
    "7th Floor, Express Trade Tower 2, Sector 132, Noida, Uttar Pradesh 201301",
  corporateOfficeAddress:
    "7th Floor, Express Trade Tower 2, Sector 132, Noida, Uttar Pradesh 201301",
  phoneDisplay: "+91 96504 21923",
  phoneHref: "tel:+919650421923",
  whatsappHref: "https://wa.me/919650421923",
  emails: {
    general: "info@globalhrsolution.in",
    business: "akhilesh.dubey@globalhrsolution.in",
    careers: "hr@globalhrsolution.in",
  },
  social: {
    facebook: "https://www.facebook.com/globalsolhr/",
    twitter: "https://twitter.com/Global_sol_hr/",
    linkedin: "https://www.linkedin.com/company/global-hr-solution/",
    instagram: "https://www.instagram.com/globalhr_solution/",
    googleBusiness: "https://g.page/r/CUmnw_ejWspjEBM/",
  },
  copyright: "Copyright © 2026 Global HR Solution",
} as const;

export const HOMEPAGE_METRICS: MetricItem[] = [
  {
    value: "200+",
    label: "Compliance Experts",
    detail: "Seasoned specialists across HR and industrial compliance",
  },
  {
    value: "20+",
    label: "Clientele",
    detail: "Dedicated long-term enterprise client partnerships",
  },
  {
    value: "60+",
    label: "Pan India Services",
    detail: "Comprehensive compliance & payroll support across India",
  },
];

export const ABOUT_METRICS: MetricItem[] = [
  {
    value: "2,000+",
    label: "Compliance Specialists",
    detail: "Pan-Indian compliance execution and advisory network",
  },
  {
    value: "2,000+",
    label: "Partner Enterprises",
    detail: "Businesses supported across regulated domains",
  },
  {
    value: "60,000+",
    label: "Service Enterprises",
    detail: "Establishments and enterprise engagements served",
  },
  {
    value: "1,000+",
    label: "Multinational Factories",
    detail: "Industrial sites governed for statutory & safety compliance",
  },
  {
    value: "4.2 Mn",
    label: "Contract Labourers",
    detail: "Workforce compliance and statutory administration covered",
  },
];

export const SECTORS = [
  "Financial Institutions",
  "Healthcare",
  "Manufacturing",
  "Pharmaceuticals",
  "Chemicals & Electronics",
  "Technology & IT",
  "Retail",
  "Hospitality",
  "Oil Refineries & Waste Treatment",
  "Event Management",
];

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Applicability & Risk Assessment",
    summary:
      "Consultation on Labour & Industrial Laws applicability alongside criticality assessment of Financial, Prosecution, and Reputational Risks.",
    deliverable: "Board & Management Risk Assessment",
  },
  {
    step: "02",
    title: "Registrations & Industrial Licensing",
    summary:
      "Obtaining, amending, and renewing Establishment Registrations, Factory Licenses, Topography Plans, EPF/ESI/EPT codes, and 75+ statutory licenses.",
    deliverable: "Central, State & Municipal Clearances",
  },
  {
    step: "03",
    title: "Payroll, Challans & Automated Digitization",
    summary:
      "Salary processing, UAN & IPN generation, Monthly Statutory Challans, TDS/PT/LWF remittances, and automated digitization of compliance documents.",
    deliverable: "Digitized Statutory Registers & Returns",
  },
  {
    step: "04",
    title: "Inspections Liaison & Ongoing Advisory",
    summary:
      "Liaison coordination with government authorities for inspections and notices, legislative amendment updates, and Principal Employer compliance support.",
    deliverable: "Continuous Audit & Inspection Readiness",
  },
];

export const OFFICE_REGIONS: OfficeRegion[] = [
  {
    id: "india-presence",
    regionLabel: "Domestic Presence (India)",
    headline: "Head & Corporate Office — Noida, Uttar Pradesh",
    description:
      "With a PAN-Indian presence and sustained rapport with registering authorities at central, state, and local civic-body levels, we support businesses across key Indian cities.",
    cities: ["Delhi", "Noida", "Gurgaon", "Punjab", "Bengaluru", "Hyderabad"],
    coverageNote: "PAN-Indian Presence • Express Trade Tower 2 HQ",
  },
  {
    id: "global-presence",
    regionLabel: "Presence Across The World",
    headline: "Global HR & Talent Solutions Footprint",
    description:
      "Empowering careers and supporting organizations across international business hubs listed on our global presence network.",
    cities: ["India", "Dubai", "USA", "UK", "Canada", "Australia"],
    coverageNote: "Navigating Talent Solutions Worldwide",
  },
];
