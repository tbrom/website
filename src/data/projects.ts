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
    "Native package tracker for iPhone, iPad, Mac, and Apple Watch. Pulls orders from Gmail and stitches carrier handoffs into one timeline.",
  ctaLabel: "Explore Unbox →",
  href: "/unbox/",
  platforms: "iOS · iPadOS · macOS · watchOS",
  backend: "TypeScript / Hono · Cloud Run · Firestore",
  contract: "OpenAPI 3.1 → swift-openapi-generator",
  status: "Private personal app",
};

export const showdownSummary = {
  kicker: "RECENT BUILD · 2026",
  name: "Showdown",
  shortDescription:
    "Installable scorekeeper and matchup ledger for the Riftbound TCG. Built for one phone in the middle of the table, with 1v1, 2v2, official alt art, and shared cloud playgroups.",
  ctaLabel: "Explore Showdown →",
  href: "/showdown/",
  liveUrl: "https://showdown-tabletop-app.web.app",
  liveLabel: "Open App ↗",
};

export const publicProjects: ProjectItem[] = [
  {
    name: "Show-Me Assistant",
    repoSlug: "mo-dmv-bot",
    url: "https://github.com/tbrom/mo-dmv-bot",
    description:
      "Missouri DMV assistant that checks dor.mo.gov before it answers. The conversation is a typed state machine, so failed requests can be retried without losing the question.",
    stack: "React 19 · TypeScript · Express · Gemini · Vitest",
  },
];
