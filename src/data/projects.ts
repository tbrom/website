export interface ProjectItem {
  name: string;
  repoSlug: string;
  url: string;
  description: string;
  stack: string;
}

export const unboxSummary = {
  kicker: "RECENT BUILD · 2026",
  name: "Unbox",
  shortDescription:
    "Native iOS & macOS package tracker organized around what you bought—pulling orders from Gmail and stitching carrier handoffs into one timeline.",
  ctaLabel: "Read case study & demo →",
  href: "/unbox/",
  platforms: "iOS · macOS · Widgets & Live Activities",
  backend: "TypeScript / Hono · Cloud Run · Firestore",
  contract: "OpenAPI 3.1 → swift-openapi-generator",
  status: "Private personal app",
};

export const publicProjects: ProjectItem[] = [
  {
    name: "Sentinel-SDLC",
    repoSlug: "pr-compliance-agent",
    url: "https://github.com/tbrom/pr-compliance-agent",
    description:
      "Autonomous multi-agent Pull Request compliance gate combining deterministic secret and PII checks with semantic review grounded in Jira tickets via MCP.",
    stack: "Python · LangGraph · Java · LangChain4j · Cloud Run",
  },
  {
    name: "Show-Me Assistant",
    repoSlug: "mo-dmv-bot",
    url: "https://github.com/tbrom/mo-dmv-bot",
    description:
      "Missouri DMV assistant grounded live against dor.mo.gov so registration rules and county inspection edge cases don't go stale.",
    stack: "React 19 · Node/Express · Gemini 2.5 Flash · Vitest",
  },
];
