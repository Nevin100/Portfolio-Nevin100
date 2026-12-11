# Nevin Bali · AI engineer who ships to production

My personal site, live at **[nevinbali.me](https://nevinbali.me)**.

![Nevin Bali, AI engineer who ships to production](public/og-hero.png)

I build agentic AI systems that run in production, the Next.js and FastAPI products around them, and the AWS infrastructure they ship on. I am also the growth and operations lead on Geek Room's global team, a 150K+ builder community.

## What is on the site

- **The run:** a scroll driven 3D journey through seven stations (input, parse, agents, tools, review, deploy, output), built with react-three-fiber.
- **Build. Ship. Lead.:** a pinned section that steps through what I do as you scroll.
- **Case study:** DevDocAI, a production multi agent LangGraph system.
- **Projects:** a scroll to travel track of everything I have shipped.
- **Experience:** two production internships.
- **Leadership:** the climb from web developer to global operations lead at Geek Room.
- **Geek Room:** community numbers, the quarter in review, and the flagship events with their banners.
- **Growth:** traction on what I shipped, writing, an animated 3D reel phone and a downloads chart.
- **Stack, community sites, FAQ and contact.**

## Featured work

| Project | What it is |
|---|---|
| [DevDocAI](https://devdocai.nevinbali.me/) | Six LangGraph agents that write and update engineering docs from a GitHub repo, with human review. AWS ECS Fargate. |
| [API Sentinel](https://sentinel.nevinbali.me/) | API monitoring and debugging: uptime checks, a request tester, DNS to TTFB timing, Discord alerts, Prometheus metrics. |
| [ComplyNext](https://comply-next-minor-project.vercel.app) | RBI compliance intelligence for NBFCs: a deterministic NPA rule engine and RAG over live RBI circulars. |
| [NewsMail](https://newsmail.nevinbali.me/) | AI newsletter platform on AWS ECS Fargate, 99.9% uptime. |
| [Invoicer](https://invoicer.nevinbali.me/) | Invoicing SaaS with credit based billing, Razorpay and AI business reports. |
| [dep-inspector-cli](https://www.npmjs.com/package/dep-inspector-cli) | npm security scanner for Node.js and Python projects, 900+ downloads in the last 30 days. |

## Built with

- React 18, Vite, React Router
- Tailwind CSS and DaisyUI, with two custom themes (`ember-dark`, `ember-light`)
- Framer Motion for every transition, with reduced motion respected
- react-three-fiber and three.js for the run
- React Bits effects: LaserFlow (WebGL2) and FlexCarousel (`ogl`)
- Zustand for theme and active section state
- EmailJS for the contact form
- Geist and Geist Mono, Phosphor icons

The build prerenders `/` and `/privacy` to static HTML, so search engines read the full page without running JavaScript. Meta tags, Open Graph and JSON-LD (Person, Organization, FAQ, breadcrumbs) are in place, and images are WebP.

## Run it locally

```bash
git clone https://github.com/Nevin100/Portfolio-Nevin100.git
cd Portfolio-Nevin100
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build     # client build, SSR build, then prerender into dist/
npm run preview   # serve dist/
npm run lint      # ESLint, zero warnings allowed
```

## Environment variables

Both are optional. Leave them unset and the site ships without them.

| Variable | What it does |
|---|---|
| `VITE_GA_ID` | Google Analytics measurement id. Loads only after a visitor accepts the consent banner. |
| `VITE_GSC_VERIFICATION` | Google Search Console verification token, added as a meta tag at build time. |

## Project structure

```
src/
  components/   sections, ui/ building blocks, run/ (3D scene), fx/ (React Bits effects)
  data/         all content: projects, experience, Geek Room, events, growth, run stations
  pages/        Home, Privacy, NotFound
  lib/          site links, motion helpers, analytics
scripts/
  prerender.mjs writes static HTML for each route after the build
public/         og image, favicons, robots.txt, sitemap.xml
vercel.json     301s from old page paths, SPA rewrite
```

Content lives in `src/data/`, not in components, so updating a number or a project means editing one file.

## Credits

- LaserFlow and FlexCarousel are from [React Bits](https://reactbits.dev), under MIT with the Commons Clause. Their notice is kept at the top of each file in `src/components/fx/`.
- The Geek Room logo and event banners belong to [Geek Room](https://www.geekroom.co.in/).

## Contact

- Email: [nevinbali10@gmail.com](mailto:nevinbali10@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/nevinbali1012/) · [X](https://x.com/nevvv_devvv) · [GitHub](https://github.com/Nevin100) · [dev.to](https://dev.to/nevin100) · [Instagram](https://www.instagram.com/nevvv_devvvv/)
