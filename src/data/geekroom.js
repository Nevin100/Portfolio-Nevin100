// Geek Room: the community Nevin helps run. Every number comes from
// geekroom.co.in event pages, its Partnership Proposal or its Quarter in Review
// deck. Where sources
// disagree, the figure a reader can check on the public site is used.

export const GEEKROOM_URL = "https://www.geekroom.co.in/";

export const HEADLINE = { value: "150K+", label: "builders in the Geek Room community, worldwide" };

export const TOTALS = [
  { value: "25K+", label: "hackathon registrations" },
  { value: "400+", label: "hackathon project submissions" },
  { value: "80+", label: "events run, online and in person" },
  { value: "50+", label: "partner companies" },
  { value: "60+", label: "countries builders joined from" },
  { value: "400+", label: "colleges reached" },
  { value: "20+", label: "local chapters" },
];

// One quarter, from Geek Room's own Quarter in Review deck.
export const QUARTER = [
  { value: "12,500+", label: "registrations across 4 events" },
  { value: "14", label: "partner programs live at once" },
  { value: "65+", label: "countries in one quarter" },
  { value: "10,000+", label: "GitHub stars earned for partners" },
];

// Nevin's own record inside the community.
export const ROLE = {
  title: "Growth and operations lead, global team",
  body: "I run growth and day to day operations for the community: the core team, its 20+ chapters, partner programs and the hackathons themselves. I started by building the Geek Room website and climbed from web developer to head of development at MSIT before moving to the global team.",
  numbers: [
    { value: "10+", label: "hackathons organized" },
    { value: "100+", label: "members mentored personally" },
    { value: "4x", label: "hackathon finalist myself" },
    { value: "4+", label: "hackathons I mentored at" },
  ],
  owns: ["Community growth", "Partner programs", "Hackathon operations", "Chapter network", "Event platforms"],
};

// Flagship events. `lead` is the headline traction number and `stats` the
// rest, from each event page or the source named next to it. Global AI Hackathon
// and Infer-a-thon totals are from Nevin (25 Dec 2026). Order is Nevin's; the
// first two are the large tickets.
export const EVENTS = [
  {
    name: "Global AI Hackathon",
    slug: "global-ai-hackathon",
    format: "Fully virtual · one month build",
    role: "Lead organizer",
    lead: { value: "60+", label: "countries building" },
    stats: [
      { value: "1,700+", label: "teams" },
      { value: "27K+", label: "impressions" },
      { value: "1 mo", label: "to build" },
    ],
    partners: ["Bifrost by Maxim AI", "Tavily", "Omnidimension", "Pathway"],
    link: "https://www.geekroom.co.in/event/global-ai-hackathon",
    size: "lg",
  },
  {
    name: "Code Kshetra 2.0",
    slug: "ck2.0",
    format: "36 hour hackathon · MLH 2025 season",
    role: "Organizer, built the event site",
    lead: { value: "14,500+", label: "applications" },
    stats: [
      { value: "150", label: "spots on site" },
      { value: "~30%", label: "from outside Delhi" },
      { value: "<5%", label: "accepted" },
    ],
    note: "Top 150 teams on site, from IITs, IIITs, NITs and DTU. About 17% were industry professionals.",
    partners: ["Groq", "Pathway", "Reactive Network", "AI Hello"],
    link: "https://www.geekroom.co.in/event/ck2.0",
    size: "lg",
  },
  {
    name: "Infer-a-thon with Superlinked",
    slug: "infer-a-thon",
    format: "Global agentic AI hackathon · 7 day build",
    role: "Organizer",
    lead: { value: "1,000+", label: "registrations" },
    stats: [
      { value: "30+", label: "countries" },
      { value: "400+", label: "companies" },
      { value: "14.7K+", label: "page views" },
    ],
    note: "Two tracks, ten finalist teams. Reach figures from Superlinked's own post.",
    partners: ["Superlinked", "Kiro"],
    link: "https://www.geekroom.co.in/event/infer-a-thon",
  },
  {
    name: "Code Cubicle 6.0",
    slug: "cc6.0",
    format: "Finale at Paytm, Noida",
    role: "Lead organizer and mentor",
    lead: { value: "3,700+", label: "builders registered" },
    stats: [
      { value: "1,631", label: "teams" },
      { value: "100+", label: "companies" },
      { value: "180+", label: "colleges" },
    ],
    note: "24,332 page views, 15.2% view to registration, 588 community referrals and 500+ working professionals.",
    partners: ["Logitech", "Qdrant", "Pathway", "HackCulture"],
    link: "https://www.geekroom.co.in/event/cc6.0",
  },
  {
    name: "Pears Global Hackathon",
    slug: "pears",
    format: "Global online · built on Pear Runtime",
    role: "Organizer, frontend developer and moderator",
    lead: { value: "100+", label: "projects submitted" },
    stats: [
      { value: "Free", label: "open worldwide" },
      { value: "2", label: "judging rounds" },
    ],
    partners: ["Holepunch", "Pears"],
    link: "https://www.geekroom.co.in/event/pears",
  },
  {
    name: "HackBLR",
    slug: "hackblr1",
    format: "MLH HackDays · Bengaluru",
    role: null,
    lead: { value: "1,500+", label: "people in the room" },
    stats: [
      { value: "551", label: "teams" },
      { value: "40K+", label: "event page views" },
      { value: "100+", label: "companies" },
    ],
    partners: ["Qdrant", "Vapi", "TRAE", "MiniMax"],
    link: "https://www.geekroom.co.in/event/hackblr1",
  },
  {
    name: "HackSmart",
    slug: "hacksmart",
    format: "Hiring hackathon · Battery Smart with AWS",
    role: null,
    lead: { value: "1,000+", label: "registrations" },
    stats: [
      { value: "200+", label: "shortlisted" },
      { value: "24 hr", label: "build sprint" },
    ],
    partners: ["Battery Smart", "AWS"],
    link: "https://www.geekroom.co.in/event/hacksmart",
  },
  {
    name: "Vibe-a-thon series",
    slug: "vibeathon-2nd-brain-labs",
    format: "Online coding jams · 3 editions",
    role: "Streamed the round one final live",
    lead: { value: "3", label: "editions, all online" },
    stats: [
      { value: "10 hr", label: "jam, edition 2.0" },
      { value: "7 day", label: "build, 2nd Brain Labs" },
      { value: "217", label: "pros registered" },
    ],
    partners: ["2nd Brain Labs", "Omnidimension"],
    link: "https://www.geekroom.co.in/event/vibeathon-2nd-brain-labs",
  },
];

export const FINALES = ["Microsoft", "Paytm", "Mastercard"];

// The quarter in one line: the four events that ran together.
export const QUARTER_EVENTS = ["Infer-a-thon", "Global AI Hackathon", "HackSmart", "Code Cubicle 6.0"];
