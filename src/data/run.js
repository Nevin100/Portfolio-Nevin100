// The seven stations of "the run": scrolling sends one request through the
// pipeline, and each node is a chapter of the story.
// `target` is the detail section the "step off" button scrolls to.

export const STATIONS = [
  {
    id: "input",
    node: "Input",
    label: "Run started",
    lines: ["I build AI agents", "that run in production."],
    body: "Full stack and AI engineer from New Delhi. I design agentic LangGraph systems, the Next.js and FastAPI products around them, and the AWS infrastructure they run on.",
    chips: ["2 production internships", "900+ npm downloads in 30 days", "150K+ builder community"],
    primary: { label: "Start a conversation", target: "contact" },
    hint: "Scroll to run the graph",
  },
  {
    id: "parse",
    node: "Parse",
    label: "Who is running this",
    lines: ["Full stack.", "AI first."],
    body: "B.Tech Computer Science at MSIT New Delhi, CGPA 9.7 and department rank holder. Two production internships where I owned the product end to end, from database design to deployment.",
    stepOff: { label: "About me", target: "about" },
  },
  {
    id: "agents",
    node: "Agents",
    label: "DevDocAI",
    lines: ["Six agents.", "One human check."],
    body: "DevDocAI reads a GitHub repo, writes its documentation with LangGraph agents, and waits for a human to approve before anything publishes. Live on AWS ECS Fargate, 50K+ page views.",
    chips: ["LangGraph", "Groq", "Qdrant", "FastAPI"],
    stepOff: { label: "Case study", target: "case-study" },
  },
  {
    id: "tools",
    node: "Tools",
    label: "Selected work",
    lines: ["Shipped,", "not just demoed."],
    body: "dep-inspector-cli passed 900 downloads on npm in the last 30 days. NewsMail sends AI written newsletters at 99.9% uptime. Invoicer bills in credits through Razorpay.",
    stepOff: { label: "Projects", target: "projects" },
  },
  {
    id: "review",
    node: "Review",
    label: "Experience",
    lines: ["From contributor", "to global lead."],
    body: "Two full stack internships, then four steps up at Geek Room, from web developer to growth and operations lead for a 150K+ builder community.",
    chips: ["10+ hackathons organized", "100+ mentored", "4x finalist"],
    stepOff: { label: "Experience", target: "experience" },
  },
  {
    id: "deploy",
    node: "Deploy",
    label: "Infrastructure",
    lines: ["I run", "what I build."],
    body: "Docker images, GitHub Actions pipelines and AWS ECS clusters behind Cloudflare. The infrastructure is part of the product, so I own it too.",
    chips: ["Docker", "GitHub Actions", "AWS ECS", "Cloudflare"],
    stepOff: { label: "Stack", target: "stack" },
  },
  {
    id: "output",
    node: "Output",
    label: "Run complete",
    lines: ["Building an AI product", "or hiring for one?"],
    body: "Tell me about the role or the problem. I read every message myself.",
    primary: { label: "Start a conversation", target: "contact" },
    resume: true,
  },
];

export const LAST = STATIONS.length - 1;
