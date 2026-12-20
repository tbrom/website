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
    role: "Software Engineer",
    location: "St. Louis, MO",
    current: true,
  },
  {
    period: "2025 — 2026",
    org: "Southwest Airlines",
    role: "Technical Lead",
    context: "via CGI",
    summary:
      "Built an AWS Kiro and Jira-grounded agentic SDLC with steering frameworks that pulled delivery forward by four weeks with zero post-release defects.",
  },
  {
    period: "2022 — 2025",
    org: "Best Buy",
    role: "Software Architect",
    context: "via CGI",
    summary:
      "Designed a React micro-frontend host and Pub/Sub event governance across five teams, cutting deployment timelines from seven days to under 60 minutes.",
  },
  {
    period: "2017 — 2022",
    org: "Bayer Crop Science",
    role: "Technical Lead",
    context: "via CGI",
    summary:
      "Architected a SOX-compliant serverless rebate platform on AWS Lambda (90% faster deploy cycles) and led a five-engineer team building global order KPI dashboards.",
  },
  {
    period: "2014 — 2017",
    org: "Earlier Experience",
    role: "Web Application Developer",
    summary:
      "Built enterprise ERP workflows and responsive web interfaces for manufacturing systems.",
  },
];
