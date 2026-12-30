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
    org: "Equifax Workforce Solutions",
    role: "Senior Software Engineer",
    current: true,
    summary:
      "Own end-to-end integration for a core domain within an agent-assisted platform spanning 20+ repos, connecting Next.js and TypeScript interfaces to Java/Spring gRPC services, PostgreSQL, GCP Pub/Sub, and Python/LangGraph agents via MCP and A2A. Built fail-closed guardrails, PII redaction, offline Storybook and Playwright CI gates, and shared AI engineering skills.",
  },
  {
    period: "2025 — 2026",
    org: "Southwest Airlines",
    role: "Technical Lead",
    context: "via CGI",
    summary:
      "Led the booking landing page (zero post-release defects) and payment step in the booking overhaul, built an API replay Chrome extension for upstream outages, and later delivered Priority Boarding four weeks early with a spec-driven AI workflow.",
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
