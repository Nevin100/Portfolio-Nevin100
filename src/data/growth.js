// Building in public, in numbers. Sources: npm public API, X analytics and
// profile screenshots (9 Dec 2026), LinkedIn screenshots and export, the dev.to
// dashboard, the GitHub public API and a LeetCode profile screenshot. Updated
// 11 Dec 2026 with Nevin's latest LinkedIn, X, Instagram and Cloudflare numbers
// and the npm API (511 last week, 904 in 30 days).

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

// Follower count on X over eleven days of daily posting.
export const X_FOLLOWERS = [
  { label: "28 Nov", value: 359 },
  { label: "29 Nov", value: 435 },
  { label: "30 Nov", value: 490 },
  { label: "4 Dec", value: 500 },
  { label: "Day 17", value: 589 },
  { label: "9 Dec", value: 592 },
];

export const CHANNELS = [
  {
    id: "x",
    name: "X",
    handle: "@nevvv_devvv",
    href: SOCIALS.x,
    headline: { value: "24K", label: "impressions" },
    stats: [
      { value: "7.9%", label: "engagement rate" },
      { value: "435", label: "replies" },
      { value: "+65%", label: "followers in 11 days" },
    ],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "nevinbali1012",
    href: SOCIALS.linkedin,
    headline: { value: "5,922", label: "followers" },
    stats: [
      { value: "42K", label: "post impressions" },
      { value: "13K", label: "on the best post" },
      { value: "1,595", label: "likes" },
    ],
  },
  {
    id: "devto",
    name: "dev.to",
    handle: "@nevin100",
    href: SOCIALS.devto,
    headline: { value: "1,181", label: "followers" },
    stats: [
      { value: "19", label: "posts published" },
      { value: "2", label: "complete build series" },
      { value: "7", label: "parts on DevDocAI" },
    ],
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@Nevin100",
    href: SOCIALS.github,
    headline: { value: "106", label: "public repositories" },
    stats: [
      { value: "74", label: "original repos" },
      { value: "2023", label: "shipping since" },
      { value: "1", label: "npm package in use" },
    ],
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "Nevin_100",
    href: SOCIALS.leetcode,
    headline: { value: "1,480", label: "contest rating" },
    stats: [
      { value: "100", label: "day streak badge" },
      { value: "2x", label: "50 day badges" },
      { value: "3", label: "streak badges earned" },
    ],
  },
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
  { value: "42K", tag: "LinkedIn", label: "post impressions", href: SOCIALS.linkedin },
  { value: "24K", tag: "X", label: "impressions", href: SOCIALS.x },
  { value: "5,922", tag: "LinkedIn", label: "followers", href: SOCIALS.linkedin },
  { value: "1,595", tag: "LinkedIn", label: "likes on 5 posts", href: SOCIALS.linkedin },
  { value: "1,480", tag: "LeetCode", label: "contest rating", href: SOCIALS.leetcode },
  { value: "1,181", tag: "dev.to", label: "followers", href: SOCIALS.devto },
  { value: "904", tag: "npm", label: "downloads of dep-inspector-cli in 30 days", href: NPM.link },
  { value: "592", tag: "X", label: "followers, up 65% in 11 days", href: SOCIALS.x },
  { value: "511", tag: "npm", label: "downloads of dep-inspector-cli last week", href: NPM.link },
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
  { value: "904", tag: "npm", label: "dep-inspector-cli downloads in 30 days", href: NPM.link },
];

// Instagram: the public profile (9 Dec 2026) and the reel view count Nevin
// posted on X ("a reel on database sharding ... got 2.2K+ views"), now 3.4K+
// as of 11 Dec 2026.
export const INSTAGRAM = {
  handle: "@nevvv_devvvv",
  href: SOCIALS.instagram,
  reelViews: "3.4K+",
  followers: "55",
};
