// Experience split into two tracks so the growth story reads clearly:
// engineering work, and leadership that grew from contributor to global lead.

export const ENGINEERING = [
  {
    role: "Full stack developer intern",
    org: "Square Education",
    period: "Aug 2025 to Mar 2026",
    summary:
      "Owned the company's main production product end to end: frontend architecture, backend APIs, authentication, database design and cloud deployment, all against live user data.",
    points: [
      "Integrated the PayU payment gateway",
      "Monitored the live production environment, database and auth flows",
      "Built JWT secured admin dashboards",
      "Ran deployment and infrastructure in a remote production setup",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    role: "Full stack developer intern",
    org: "Financea",
    period: "Mar 2025 to May 2025",
    summary:
      "Designed and built the core MVP of a data driven financial platform in a fast moving remote startup.",
    points: [
      "Built dynamic dashboards and full stack features",
      "Contributed to the product architecture under tight timelines",
    ],
    tech: ["Next.js", "React 19", "TypeScript", "MongoDB", "Tailwind CSS"],
  },
];

// Each org lists its roles newest first; the timeline draws the climb.
export const LEADERSHIP = [
  {
    org: "Geek Room",
    note: "One of India's largest student led tech communities",
    roles: [
      { role: "Growth and operations lead, global team", period: "Sep 2026 to now", current: true },
      { role: "Head of development, MSIT", period: "Sep 2025 to Sep 2026" },
      { role: "Deputy head of development, MSIT", period: "Feb 2025 to Sep 2025" },
      { role: "Web developer, MSIT", period: "Oct 2024 to Feb 2025" },
    ],
    summary:
      "Started by building the official Geek Room website, then ran the development department. Now runs growth and operations for a 150K+ builder community across 20+ chapters, has organized 10+ hackathons and mentored 100+ members.",
  },
  {
    org: "GDGOC MSIT",
    note: "Google Developer Groups on Campus",
    roles: [
      { role: "Operations lead, development", period: "Sep 2025 to Sep 2026" },
      { role: "Deputy head, development", period: "Oct 2024 to Sep 2025" },
    ],
    summary:
      "Led the development department's frontend team, then ran its campaigns and operations across workshops and hackathons.",
  },
];
