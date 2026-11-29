export interface CareerRole {
  id: string;
  title: string;
  summary: string;
  whatWeOffer: string[];
  responsibilities: string[];
  qualifications: string[];
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "business-development-executive",
    title: "Business Development Executive",
    summary:
      "Are you a proactive, results-driven individual with a passion for fostering client relationships and driving business growth? Global HR Solution is seeking a dynamic Business Development Executive to expand our reach and impact.",
    whatWeOffer: [
      "Challenge and Growth: A dynamic environment that encourages constant learning and professional development.",
      "Innovative Culture: Work at the forefront of the HR compliance and payroll management industry, where fresh ideas and innovative thinking are encouraged.",
      "Supportive Team: Collaborate with experts who are passionate about what they do and support each other's success.",
    ],
    responsibilities: [
      "Identify Prospects: Discover and engage with potential clients, understanding their unique needs, and presenting tailored solutions.",
      "Client Relationship Building: Cultivate long-term relationships with clients, ensuring their satisfaction and identifying opportunities for additional services.",
      "Sales Strategy: Develop and implement sales strategies to meet and exceed targets, continuously seeking opportunities for growth.",
      "Market Insight: Stay up-to-date with industry trends and market dynamics to shape and refine our offerings.",
    ],
    qualifications: [
      "Proven experience in business development or sales, particularly in HR, compliance, or related fields is an advantage.",
      "Strong communication and negotiation skills.",
      "Results-oriented with a track record of exceeding targets.",
      "Ability to work both independently and as part of a team.",
    ],
  },
  {
    id: "sales-and-marketing-manager",
    title: "Sales And Marketing Manager",
    summary:
      "Open leadership position listed on Global HR Solution's Careers portal. Share your updated resume and credentials directly with our recruitment desk at hr@globalhrsolution.in.",
    whatWeOffer: [],
    responsibilities: [],
    qualifications: [],
  },
];
