// Building in public, in numbers. Sources: the npm public API, the dev.to
// dashboard, the GitHub public API, and the LinkedIn, X, Instagram and
// Cloudflare numbers Nevin reported on 25 Dec 2026. npm showed 1,068 downloads
// for 24 Nov to 23 Dec 2026, stated everywhere as "900+ last month".

import { SOCIALS } from "../lib/site";

// dep-inspector-cli weekly downloads, as reported at each release post and by npm.
export const NPM = {
  name: "dep-inspector-cli",
  link: "https://www.npmjs.com/package/dep-inspector-cli",
  points: [
    { label: "At launch", value: 240 },
    { label: "v2.4.0 week", value: 617 },
    { label: "Best week", value: 799 },
  ],
};

// dep-inspector-cli weekly download count at each point Nevin reported it:
// first publish, launch day, the v2.4.0 week (dev.to series) and its best week so far
// (the npm API puts the best 7 days at 807, ending 8 Dec 2026).
export const NPM_CURVE = [
  { label: "First publish", value: 107 },
  { label: "Launch day", value: 240 },
  { label: "v2.4.0 week", value: 617 },
  { label: "Best week", value: 799 },
];

export const WRITING = [
  {
    title: "Building DevDocAI",
    meta: "7 part series · dev.to and Hashnode",
    body: "A production multi agent LangGraph system, from foundation to the deployment gauntlet, one part at a time.",
    href: "https://dev.to/nevin100/building-devdocai-an-ai-that-writes-your-docs-part-1-foundation-5cjh",
  },
  {
    title: "dep-inspector-cli in public",
    meta: "5 posts · v1 to v2.4.0",
    body: "Every release with its real download numbers, including the Windows bug that ate a whole night.",
    href: "https://dev.to/nevin100/dep-inspector-cli-v240-python-support-a-multi-model-ai-router-sbom-and-617-downloads-in-a-49a8",
  },
];

// Every personal number in one list, largest first, for the number rows.
export const NUMBERS = [
  { value: "44K+", tag: "LinkedIn", label: "post impressions", href: SOCIALS.linkedin },
  { value: "38K+", tag: "X", label: "impressions in 3 months", href: SOCIALS.x },
  { value: "6K", tag: "LinkedIn", label: "followers, approximately", href: SOCIALS.linkedin },
  { value: "3.4K+", tag: "Instagram", label: "views on the first reel", href: SOCIALS.instagram },
  { value: "1,595", tag: "LinkedIn", label: "likes on 5 posts", href: SOCIALS.linkedin },
  { value: "1,181", tag: "dev.to", label: "followers", href: SOCIALS.devto },
  { value: "900+", tag: "npm", label: "downloads of dep-inspector-cli last month", href: NPM.link },
  { value: "710+", tag: "X", label: "followers", href: SOCIALS.x },
  { value: "106", tag: "GitHub", label: "public repositories", href: SOCIALS.github },
  { value: "19", tag: "dev.to", label: "posts published", href: SOCIALS.devto },
];

// Traction on what Nevin shipped. npm numbers are from the public npm API.
// The subdomain numbers are Cloudflare DNS queries over the last 30 days:
// a sign of steady use, not a visitor count, and labelled that way.
export const TRACTION = [
  { value: "55K", tag: "Invoicer", label: "DNS queries on invoicer.nevinbali.me in 30 days", href: "https://invoicer.nevinbali.me/" },
  { value: "14K", tag: "Portfolio", label: "DNS queries on nevinbali.me in 30 days", href: "https://nevinbali.me/" },
  { value: "5K", tag: "HireWire", label: "DNS queries on hirewire.nevinbali.me in 30 days", href: "https://hirewire.nevinbali.me/" },
  { value: "4K", tag: "NewsMail", label: "DNS queries on newsmail.nevinbali.me in 30 days", href: "https://newsmail.nevinbali.me/" },
  { value: "4K", tag: "InteliMail", label: "DNS queries on intelimail.nevinbali.me in 30 days", href: "https://intelimail.nevinbali.me/" },
  { value: "900+", tag: "npm", label: "dep-inspector-cli downloads last month", href: NPM.link },
];

// Instagram: followers (25 Dec 2026) and the reel view count Nevin
// posted on X ("a reel on database sharding ... got 2.2K+ views"), now 3.4K+.
export const INSTAGRAM = {
  handle: "@nevvv_devvvv",
  href: SOCIALS.instagram,
  reelViews: "3.4K+",
  followers: "65",
};
