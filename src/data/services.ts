export type ServicePillar =
  | "Compliance & Audit"
  | "Payroll & Staffing"
  | "Licensing & Talent";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  pillar: ServicePillar;
  slaBadge: string;
  heroImage: string;
  heroImageAlt: string;
  tagline: string;
  summary: string;
  statutes: string[];
  whoNeeds: {
    intro: string;
    detail: string;
    profiles: string[];
  };
  whatWeDo: string[];
  whyChoose: {
    title: string;
    description: string;
  }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "compliance-risk-audit",
    title: "Compliance Risk Audit",
    shortTitle: "Compliance Risk Audit",
    pillar: "Compliance & Audit",
    slaBadge: "GRC Consultation",
    heroImage: "/images/executive-advisory.webp",
    heroImageAlt:
      "Compliance consultants reviewing labour and industrial law risk assessments",
    tagline:
      "Assess applicability and criticality across Labour & Industrial Laws to identify financial, prosecution, and reputational risks.",
    summary:
      "Compliance risk audits, GRC guidance, and applicability consultations across start-ups, M&A, closures, and multi-location enterprises.",
    statutes: [
      "Labour & Industrial Laws",
      "Minimum Wage",
      "Employee Compensations",
      "Gratuity Liabilities",
      "ESI & EPF Liabilities",
      "Bonus Liabilities",
    ],
    whoNeeds: {
      intro:
        "Compliance Risk Audit Services are essential for any business or industry that handles sensitive information, provides critical services, or is subject to regulatory oversight — including financial institutions, healthcare organisations, manufacturers, technology companies, and retailers.",
      detail:
        "Our team of compliance consultants at Global HR Solution provides support in understanding compliances under labour legislation for:",
      profiles: [
        "Business start-ups",
        "Mergers & acquisitions",
        "Closure of business, legal entity, factories, offices, mines etc.",
        "Varied business models",
        "Businesses with a presence across different locations",
      ],
    },
    whatWeDo: [
      "Compliance consultation on the applicability of various Labour & Industrial Laws",
      "Criticality assessment of Financial, Prosecution & Reputational Risks for the company on Labour & Industrial laws",
      "Consultation on Minimum Wage, Employee Compensations, Gratuity Liabilities, ESI Liabilities, EPF Liabilities, Bonus Liabilities, etc.",
      "Expert consultation for decision-making and course correction",
      "Compliance risk audit & assessment for the company and board of directors",
      "Expertise and guidance to organisations on effectively managing overall governance, risk, and compliance programs as a GRC consultant",
    ],
    whyChoose: [
      {
        title: "Identify and Mitigate Risks",
        description:
          "Leverage Compliance Risk Audit Services within your GRC (Governance, Risk Management, and Compliance) framework to reduce the risk of regulatory fines, legal actions, and reputational damage.",
      },
      {
        title: "Ensure Compliance",
        description:
          "Conduct regular compliance risk audits so your organisation meets regulatory requirements and stays up to date with regulatory changes.",
      },
      {
        title: "Avoid Penalties and Fines",
        description:
          "Identify and address compliance risks proactively to avoid legal penalties, fines, and avoidable costs that harm your bottom line.",
      },
      {
        title: "Build Trust with Customers",
        description:
          "Demonstrate commitment to compliance and build trust with customers, stakeholders, and investors.",
      },
    ],
  },
  {
    slug: "establishment-compliance",
    title: "Establishment Compliance",
    shortTitle: "Establishment Compliance",
    pillar: "Compliance & Audit",
    slaBadge: "Multi-State Support",
    heroImage: "/images/hero-boardroom.webp",
    heroImageAlt:
      "Corporate leaders reviewing multi-state establishment compliance registrations",
    tagline:
      "End-to-end compliance support for establishments spread across several states — from registrations to inspection liaison.",
    summary:
      "Registration certificates, statutory registers, returns & notices, government inspection handling, and Principal Employer support.",
    statutes: [
      "Registration Certificates",
      "Statutory Registers",
      "Statutory Returns & Notices",
      "Government Inspections",
      "Principal Employer Compliance",
    ],
    whoNeeds: {
      intro:
        "Establishment Compliance Services are essential for businesses and organisations of all sizes and industries that must comply with local, state, and multi-location regulatory requirements.",
      detail:
        "Through our Establishment Compliance Services, our experts at Global HR Solution support you in every step of compliance tasks applicable to establishments spread across several states, starting from:",
      profiles: [
        "Registration of an establishment or branch",
        "Handling inspections by Government Officials",
        "Obtaining necessary exemptions for uninterrupted & hassle-free business operations",
        "Keeping you updated on amendments in legislation for timely actions",
        "Tech assistance to automate the tasks of Establishment Compliance Services",
      ],
    },
    whatWeDo: [
      "Obtain, amend, & renew Registration Certificates",
      "Preparation and updation of Statutory Registers",
      "Preparation and submission of Statutory Returns & Statutory Notices",
      "Display of statutory abstracts & notices",
      "Remittance of statutory payments",
      "Support for accident-related compliance",
      "Liaison coordination support for Inspections",
      "Compliance support for the Principal Employer as per the scope",
    ],
    whyChoose: [
      {
        title: "Legal Compliance",
        description:
          "Ensure your organisation meets its legal obligations across local and state regulatory standards.",
      },
      {
        title: "Avoiding Penalties and Fines",
        description:
          "Protect your business from financial penalties and fines caused by missed filings or non-compliance.",
      },
      {
        title: "Protecting Reputation",
        description:
          "Safeguard your organisation's market reputation by identifying and mitigating areas of compliance risk.",
      },
    ],
  },
  {
    slug: "factory-compliance",
    title: "Factory Compliance",
    shortTitle: "Factory Compliance",
    pillar: "Compliance & Audit",
    slaBadge: "1,000+ Factories Covered",
    heroImage: "/images/factory-compliance.webp",
    heroImageAlt:
      "Clean industrial manufacturing facility operating with statutory factory compliance",
    tagline:
      "Knowledge base, tech-enabled systems, and routine process implementation for factories and industrial facilities.",
    summary:
      "Factory Licenses, Topography Plans, Statutory Registers & Returns, Statutory Committees, safety compliance, and government liaison.",
    statutes: [
      "Factory Licenses",
      "Topography Plans",
      "Statutory Registers & Returns",
      "Statutory Committees",
      "Principal Employer Compliance",
    ],
    whoNeeds: {
      intro:
        "Organisations operating factories and industrial facilities require Factory Compliance Services to ensure compliance with safety, environmental, and quality regulations — including pharmaceuticals, chemicals, electronics, oil refineries, and waste treatment centers.",
      detail:
        "Global HR Solution's Factory Compliance Service offers the required knowledge base, tech-enabled systems, and process implementations to:",
      profiles: [
        "Coordinate with various government bodies to provide statutory compliance for the factory",
        "Alert you on changes in legislation for timely actions",
        "Go the extra mile and provide value-added compliance services",
      ],
    },
    whatWeDo: [
      "Obtain, amend, & renew Factory Licenses, Topography Plans & Registration Certificates",
      "Preparation and updation of Statutory Registers",
      "Preparation and submission of Statutory Returns & Statutory Notices",
      "Display of applicable Statutory Abstracts and Notices",
      "Remittance of statutory payments",
      "Support for accident-related compliance",
      "Liaison coordination support for Inspections",
      "Consultation on the constitution of Statutory Committees",
      "Compliance support for the Principal Employer as per the scope",
    ],
    whyChoose: [
      {
        title: "Compliance with Regulations",
        description:
          "Help manufacturing facilities comply with local and state regulations related to safety, environmental protection, and quality control.",
      },
      {
        title: "Avoiding Penalties and Fines",
        description:
          "Avoid significant financial penalties and fines by maintaining timely factory compliance.",
      },
      {
        title: "Protecting Reputation",
        description:
          "Protect your organisation's reputation by identifying and mitigating areas of industrial compliance risk.",
      },
    ],
  },
  {
    slug: "payroll-compliance",
    title: "Payroll Compliance",
    shortTitle: "Payroll Compliance",
    pillar: "Payroll & Staffing",
    slaBadge: "EPF • ESI • EPT",
    heroImage: "/images/executive-advisory.webp",
    heroImageAlt:
      "Payroll compliance team reviewing EPF, ESI, UAN, IPN, and EPT statutory returns",
    tagline:
      "Meticulous payroll compliance in India backed by pan-India presence, defined processes, and automation tooling.",
    summary:
      "EPF, ESI & EPT codes, UAN & IPN generation, monthly challans, KYC & transfers, pension/EDLI benefits, and authority inspections.",
    statutes: [
      "EPF / ESI / EPT Codes",
      "UAN & IPN Generation",
      "Monthly Statutory Challans",
      "KYC & Account Transfers",
      "Pension & EDLI Benefits",
    ],
    whoNeeds: {
      intro:
        "Payroll Compliance Services are essential for organisations of all sizes across manufacturing, healthcare, IT, hospitality, and other industries seeking compliance with employee payroll management laws.",
      detail:
        "Global HR Solution combines expertise, skill sets, pan-India presence, well-defined processes, and technical support to facilitate payroll compliance across India:",
      profiles: [
        "Organisations obtaining or amending employer EPF, ESI, and EPT codes",
        "Employers managing monthly UAN, IPN, and statutory challan filings",
        "HR teams facilitating employee KYC, online transfers, pension, and EDLI claims",
        "Businesses seeking tech-enabled automation for payroll compliance tasks",
      ],
    },
    whatWeDo: [
      "Obtain/amend EPF, ESI, & EPT codes",
      "Generation of Universal Account Number (UAN) in EPF",
      "Generation of Insured Person Number (IPN) in ESI",
      "Generation of Monthly Statutory Challans",
      "Facilitating employees for KYC updation in the portal",
      "Facilitating employees for online transfer of accounts between companies",
      "Facilitating employees to avail pension benefits on retirement",
      "Facilitating employees to avail EDLI benefits on applicability",
      "Coordination support for accident-related compliances",
      "Coordination support for availing benefits from ESI & EPF",
      "Coordination with the authorities for inspections and notices",
      "Preparation and submission of Statutory Returns under EPT",
      "Remittance of Statutory Payments under EPT",
      "Tech enablement of Payroll Compliance Tasks with a robust automation tool",
    ],
    whyChoose: [
      {
        title: "Risk Management",
        description:
          "Manage legal and financial risks by ensuring compliance with all relevant labour laws and payroll regulations.",
      },
      {
        title: "Time-Saving",
        description:
          "Save internal bandwidth by outsourcing time-consuming payroll compliance tasks for large or growing workforces.",
      },
      {
        title: "Cost Savings",
        description:
          "Avoid legal penalties, fines, and reputational damage while keeping teams focused on core business activities.",
      },
      {
        title: "Ethical Responsibility",
        description:
          "Meet obligations toward employees so they receive rightful wages and statutory benefits.",
      },
    ],
  },
  {
    slug: "payroll",
    title: "Payroll Management & Solutions",
    shortTitle: "Payroll Management",
    pillar: "Payroll & Staffing",
    slaBadge: "CRM & MIS Enabled",
    heroImage: "/images/hero-boardroom.webp",
    heroImageAlt:
      "Payroll operations advisors configuring flexible salary structures and MIS reporting",
    tagline:
      "Unique Payroll Services & Solutions accommodating varied compensation structures with assured statutory compliance.",
    summary:
      "Customized payroll processing, complex pay structures, exclusive CRM, salary disbursement, MIS reporting, and confidential systems.",
    statutes: [
      "ESI & PF Compliance",
      "PT & LWF Compliance",
      "Bonus & Gratuity",
      "Income Tax & Remittances",
      "MIS & CRM Support",
    ],
    whoNeeds: {
      intro:
        "Payroll Services are essential for small businesses and large corporations alike to ensure employees receive accurate pay on time without overburdening owners or managers.",
      detail:
        "Global HR Solution's Payroll Services & Solutions model provides flexibility across varied compensation structures and ensures compliance with applicable legislation:",
      profiles: [
        "Flexibility to choose and select suitable candidates",
        "Administrative operations handled entirely from our end",
        "Assured statutory compliance — ESI, PF, PT, LWF, bonus, gratuity, etc.",
        "Income tax compliance and remittances for flexi/temporary employees",
        "Coordination and compliance in case of accidents to flexi/temporary employees",
      ],
    },
    whatWeDo: [
      "Customized and highly flexible payroll processing",
      "Handling complex and frequently changing Pay Structures",
      "Exclusive CRM support",
      "Salary disbursement support",
      "Statutory Compliance support",
      "MIS — routine, statutory, and management decision aide",
      "Consultation on compensation structuring from the compliance perspective",
      "Highly secured and confidential systems",
      "Reporting — Routine, Statutory & Management Aid",
      "Tech enablement of Payroll processes",
    ],
    whyChoose: [
      {
        title: "Time-Saving",
        description:
          "Free business owners and managers from time-consuming payroll administration to focus on core priorities.",
      },
      {
        title: "Accuracy",
        description:
          "Handle complex and frequently changing pay structures accurately so employees are paid correctly on time.",
      },
      {
        title: "Compliance",
        description:
          "Stay aligned with evolving labour laws and statutory payroll regulations automatically.",
      },
      {
        title: "Security",
        description:
          "Protect sensitive employee statutory identifiers and financial records through secure, confidential systems.",
      },
      {
        title: "Cost-Effective",
        description:
          "Gain specialized payroll operations without the fixed overhead of building an in-house payroll department.",
      },
    ],
  },
  {
    slug: "industrial-licensing",
    title: "Industrial Licensing",
    shortTitle: "Industrial Licensing",
    pillar: "Licensing & Talent",
    slaBadge: "75+ Licences Covered",
    heroImage: "/images/factory-compliance.webp",
    heroImageAlt:
      "Modern industrial plant covered by central, state, and municipal operating licenses",
    tagline:
      "Covering more than 75 licences across industrial legislations — from Panchayat NOCs to State & National approvals.",
    summary:
      "Obtaining and renewing mandatory industrial, environmental, trade, signage, FSSAI, and Legal Metrology licences across India.",
    statutes: [
      "75+ Industrial Licences",
      "Trade & Signage Licenses",
      "Panchayat NOCs",
      "FSSAI Compliance",
      "Legal Metrology Certifications",
    ],
    whoNeeds: {
      intro:
        "Industrial Licensing Services are required by businesses operating in compulsory licensing industries in India that must obtain approvals from government authorities before starting or expanding operations.",
      detail:
        "With pan-India presence and sustained rapport with registering authorities at central, state, and civic-body levels, Global HR Solution covers more than 75 licences across industrial legislations:",
      profiles: [
        "Businesses in compulsory licensing industries starting or expanding operations",
        "Start-ups requiring mandatory Panchayat, Municipal, Corporation, State, and National licenses",
        "Enterprises seeking rapid turnaround on new permits and renewals",
      ],
    },
    whatWeDo: [
      "Assist companies in complying with industrial laws and environmental laws, trade licenses, signage licenses, panchayat NOCs, FSSAI compliance, Legal Metrology Certifications, etc.",
      "Obtain mandatory industrial licenses for business start-ups and ongoing requirements from authorities at Panchayat, Municipal, Corporation, State, and National level",
    ],
    whyChoose: [
      {
        title: "Compliance with Regulations",
        description:
          "Meet regulatory standards for safety, health, and industrial operations to obtain licences and operate legally.",
      },
      {
        title: "Risk Management",
        description:
          "Identify operational licensing risks early and monitor compliance to prevent disruptions or accidents.",
      },
      {
        title: "Efficient Processes",
        description:
          "Navigate complex documentation, submission procedures, and authority timelines without avoidable delays.",
      },
      {
        title: "Reputation Management",
        description:
          "Build market credibility by demonstrating verified compliance with regulatory standards.",
      },
    ],
  },
  {
    slug: "flexi-staffing",
    title: "Flexi Staffing",
    shortTitle: "Flexi Staffing",
    pillar: "Payroll & Staffing",
    slaBadge: "Scalable Contract Workforce",
    heroImage: "/images/executive-advisory.webp",
    heroImageAlt:
      "Adaptable contract and temporary workforce operations under full statutory compliance",
    tagline:
      "Adaptable temporary and contract staffing tailored to dynamic business demand with complete statutory compliance.",
    summary:
      "Short-term and fixed-term staffing, deputational contracts, salary administration, EPF/ESIC/TDS/PT remittances, and zero co-employment.",
    statutes: [
      "Temporary & Fixed-Term",
      "Deputational Contracts",
      "EPF & ESIC Registration",
      "TDS & Professional Tax",
      "No Client Co-Employment",
    ],
    whoNeeds: {
      intro:
        "Flexi Staffing Services are built for businesses hiring temporary or contract workers for short-term, seasonal, or fluctuating demand — including retail, hospitality, and event management.",
      detail:
        "Scale workforce capacity up or down flexibly according to business requirements without incurring high permanent hiring overheads:",
      profiles: [
        "Retail, hospitality, and event management teams with fluctuating demand",
        "Businesses staffing short-term or fixed-term projects",
        "Enterprises delegating non-core and clerical functions",
        "Clients requiring pre-screened associates under strict statutory compliance",
      ],
    },
    whatWeDo: [
      "Ensure complete workforce flexibility",
      "Provide temporary staffing solutions",
      "Engage people on short-term and fixed-term projects",
      "Reduce employee costs and lower operational overheads",
      "Engage personnel in non-core activities and clerical positions",
      "Execute legally tested employment and deputational contracts with associates",
      "Handle end-to-end personnel & salary administration",
      "Maintain statutory compliance under all applicable legislations",
      "Maintain no employer-employee relationship with the client",
      "Ensure smooth employee exit processes at the end of an assignment",
      "Create a win-win engagement for both clients and deputies",
      "Deliver timely remittances of statutory payments — EPF, ESIC, TDS, and Professional Tax",
      "Register associates under EPF & ESIC schemes",
      "Implement simple and standard contractual procedures",
      "Enable Flexi Staffing procedures with robust automation tools",
    ],
    whyChoose: [
      {
        title: "Flexibility",
        description:
          "Scale contract staffing requirements up or down quickly in response to shifting operational needs.",
      },
      {
        title: "Cost-Effectiveness",
        description:
          "Avoid fixed overheads associated with permanent hires while maintaining productive staffing levels.",
      },
      {
        title: "Time-Saving",
        description:
          "Save internal recruitment time through pre-screened, qualified candidates ready to deploy.",
      },
      {
        title: "Compliance",
        description:
          "Meet all relevant labour law and statutory remittance obligations cleanly.",
      },
    ],
  },
  {
    slug: "recruitment-services",
    title: "Recruitment Services",
    shortTitle: "Recruitment Services",
    pillar: "Licensing & Talent",
    slaBadge: "Executive & Permanent",
    heroImage: "/images/hero-boardroom.webp",
    heroImageAlt:
      "Strategic talent acquisition and executive search consultants",
    tagline:
      "Strategic hiring partner for executive search, permanent placement, temporary staffing, and talent acquisition consulting.",
    summary:
      "Customized recruitment strategies reducing time-to-hire across Technology, Finance, Healthcare, Manufacturing, and Retail.",
    statutes: [
      "Executive Search",
      "Permanent Placement",
      "Temporary Staffing",
      "Talent Acquisition Consulting",
    ],
    whoNeeds: {
      intro:
        "In a competitive hiring market, finding the right talent is pivotal to business success. Global HR Solution acts as your strategic partner in securing qualified professionals aligned with your culture and objectives.",
      detail:
        "We deliver customized recruitment strategies across the full hiring spectrum — from start-ups to well-established enterprises:",
      profiles: [
        "Executive search for key leadership mandates",
        "Permanent placement across functional and technical roles",
        "Temporary staffing and scalable growth hiring",
        "Talent acquisition consulting tailored to organizational objectives",
      ],
    },
    whatWeDo: [
      "Streamline recruitment workflows to improve time and cost efficiency",
      "Provide access to an extensive network of high-caliber candidates",
      "Deliver scalable and flexible hiring solutions for Technology, Finance, Healthcare, Manufacturing, Retail, and more",
    ],
    whyChoose: [
      {
        title: "Time and Cost Efficiency",
        description:
          "Streamline your hiring process and reduce time-to-hire so leaders stay focused on core operations.",
      },
      {
        title: "Access to Top Talent",
        description:
          "Tap into a broad, vetted talent network to identify and attract standout candidates.",
      },
      {
        title: "Scalability and Flexibility",
        description:
          "Scale hiring seamlessly whether launching a start-up team or expanding an established enterprise.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
