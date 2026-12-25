// The flagship events from https://www.geekroom.co.in/event, with the banner
// image and the numbers from each event page, read on 9 Dec 2026.
// `role` is Nevin's own role where his records state one; null otherwise.
// `fit`: landscape photos fill their frame, square posters show whole.

import img1 from "../assets/events/infer-a-thon.webp";
import img2 from "../assets/events/vibe-a-thon-2nd-brain-labs.webp";
import img3 from "../assets/events/code-cubicle-6.webp";
import img4 from "../assets/events/global-ai-hackathon.webp";
import img8 from "../assets/events/hackblr.webp";
import img10 from "../assets/events/hacksmart.webp";
import img17 from "../assets/events/pears-global-hackathon.webp";
import img18 from "../assets/events/code-kshetra-2.webp";

export const ALL_EVENTS = [
  {
    slug: "infer-a-thon",
    name: "Infer-a-thon with Superlinked",
    date: "5 Dec 2026",
    city: "Online",
    type: "Global hackathon",
    venue: "Online, worldwide",
    image: img1,
    fit: "contain",
    lead: { value: "₹1.5L+", label: "prize pool" },
    highlights: ["7 day agentic AI hackathon, open worldwide", "Two tracks: Agentic Businesses in India and Agentic Engineering", "One winning team per track"],
    role: "Organizer",
    link: "https://www.geekroom.co.in/event/infer-a-thon",
  },
  {
    slug: "vibeathon-2nd-brain-labs",
    name: "Vibe-a-thon with 2nd Brain Labs",
    date: "4 Nov 2026",
    city: "Online",
    type: "Vibe-a-thon",
    venue: "Online",
    image: img2,
    fit: "contain",
    lead: { value: "$1,000", label: "cash prize pool" },
    highlights: ["7 day hackathon for working professionals and interns", "Hosted by 2nd Brain Labs with Geek Room"],
    role: "Streamed the round one final live",
    link: "https://www.geekroom.co.in/event/vibeathon-2nd-brain-labs",
  },
  {
    slug: "cc6.0",
    name: "Code Cubicle 6.0",
    date: "11 Oct 2026",
    city: "Noida",
    type: "Hackathon",
    venue: "Paytm Office",
    image: img3,
    fit: "cover",
    lead: { value: "3,700+", label: "builders registered" },
    highlights: ["1,631 teams from 180+ colleges", "Working professionals from 100+ companies", "Prize pool above $20,000"],
    role: "Lead organizer and mentor",
    link: "https://www.geekroom.co.in/event/cc6.0",
  },
  {
    slug: "global-ai-hackathon",
    name: "Global AI Hackathon",
    date: "9 Oct 2026",
    city: "Online",
    type: "Global hackathon",
    venue: "Online, worldwide",
    image: img4,
    fit: "cover",
    lead: { value: "$11.5K", label: "prize pool, $1,000 of it cash" },
    highlights: ["Open to builders from any country", "Fully virtual, teams of 1 to 4"],
    role: "Lead organizer",
    link: "https://www.geekroom.co.in/event/global-ai-hackathon",
  },
  {
    slug: "hackblr1",
    name: "HackBLR (MLH HackDays)",
    date: "26 Apr 2026",
    city: "Bengaluru",
    type: "Hackathon",
    venue: "Zintlr",
    image: img8,
    fit: "contain",
    lead: { value: "1,500+", label: "people in the room" },
    highlights: ["551 teams registered", "Top 50 teams in the offline finale", "40K+ Luma page views before the event"],
    role: null,
    link: "https://www.geekroom.co.in/event/hackblr1",
  },
  {
    slug: "hacksmart",
    name: "HackSmart 2026",
    date: "31 Jan 2026",
    city: "Gurugram",
    type: "Hiring hackathon",
    venue: "Battery Smart HQ, Sector 62",
    image: img10,
    fit: "contain",
    lead: { value: "1,000+", label: "registrations" },
    highlights: ["200+ builders shortlisted", "24 hour build sprint", "Doubled as a hiring hackathon"],
    role: null,
    link: "https://www.geekroom.co.in/event/hacksmart",
  },
  {
    slug: "pears",
    name: "Pears Global Hackathon",
    date: "2 Mar 2025",
    city: "Online",
    type: "Global hackathon",
    venue: "Online, worldwide",
    image: img17,
    fit: "contain",
    lead: { value: "$5,000", label: "prize pool" },
    highlights: ["Plus tablets and AirPods", "Every project built on Pears technology", "Free and open worldwide"],
    role: "Organizer, frontend developer and moderator",
    link: "https://www.geekroom.co.in/event/pears",
  },
  {
    slug: "ck2.0",
    name: "Code Kshetra 2.0",
    date: "15 Feb 2025",
    city: "Delhi",
    type: "Hackathon",
    venue: "JIMS Sector 5, Rohini",
    image: img18,
    fit: "cover",
    lead: { value: "14,500+", label: "applications" },
    highlights: ["Under 5% accepted, top 150 teams on site", "Prize pool of ₹5 lakh+", "An MLH 2025 Season hackathon"],
    role: "Organizer, built the event site",
    link: "https://www.geekroom.co.in/event/ck2.0",
  },
];

export const eventBySlug = (slug) => ALL_EVENTS.find((e) => e.slug === slug);
