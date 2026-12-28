export interface ExperienceItem {
  period: string;
  org: string;
  role: string;
  context?: string;
  summary?: string;
  location?: string;
  current?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    period: "2026 — Present",
    org: "Equifax",
    role: "Senior AI Engineer",
    current: true,
    summary:
      "Builds case workflows in Next.js, React and TypeScript, sets up component testing, and connects those screens to Python agents and Java services.",
  },
  {
    period: "2025 — 2026",
    org: "Southwest Airlines",
    role: "Technical Lead",
    context: "via CGI",
    summary:
      "Led the landing page, payment step and a new ancillary product in the overhaul of the customer booking flow. The landing page launched with zero post-release defects.",
  },
  {
    period: "2022 — 2025",
    org: "Best Buy",
    role: "Technical Lead and Architect",
    context: "via CGI",
    summary:
      "Designed the React micro-frontend host that five domain teams shipped to independently, and cut deployments from seven days to under 60 minutes.",
  },
  {
    period: "2017 — 2022",
    org: "Bayer Crop Science",
    role: "Engineer, then Technical Lead",
    context: "via CGI",
    summary:
      "Built a SOX-compliant rebate application in React and AWS Lambda, then led five engineers building a global order KPI dashboard.",
  },
  {
    period: "2014 — 2017",
    org: "Integrated Information Systems",
    role: "Web Application Developer",
    summary:
      "One of two developers on an MRP/ERP platform for manufacturers.",
  },
];
