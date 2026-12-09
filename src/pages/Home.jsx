/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

import Run from "../components/run/Run.jsx";
import ProofStrip from "../components/ProofStrip.jsx";
import TaglineReveal from "../components/TaglineReveal.jsx";
import WhatIBring from "../components/WhatIBring.jsx";
import CaseStudy from "../components/CaseStudy.jsx";
import Projects from "../components/Projects.jsx";
import Experience from "../components/Experience.jsx";
import Technologies from "../components/Technologies.jsx";
import Community from "../components/Community.jsx";
import Leadership from "../components/Leadership.jsx";
import GeekRoom from "../components/GeekRoom.jsx";
import Growth from "../components/Growth.jsx";
import Faq, { FAQS } from "../components/Faq.jsx";
import Connect from "../components/Connect.jsx";
import Footer from "../components/Footer.jsx";

import useActiveSection from "../store/useActiveSection";
import { scrollToSection } from "../lib/site";

// Title, description, Open Graph and the Person schema are static in index.html,
// so crawlers that do not run JavaScript still read them. The FAQ schema is
// built here from the same answers the FAQ section shows.
const TITLE = "Nevin Bali · AI engineer who ships to production";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.filter((f) => !f.a.includes("{{")).map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

// Sections the nav tracks, in page order.
const TRACKED = ["top", "about", "work", "experience", "leadership", "geekroom", "growth", "stack", "community", "faq", "contact"];

export default function Home({ section }) {
  const setActive = useActiveSection((s) => s.setActive);

  // Legacy routes like /projects land here and scroll to their section.
  useEffect(() => {
    // A 301 from an old page lands on /#section; honour the hash the same way.
    const target = section || (window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : "");
    if (!target) return;
    // Stop the browser restoring the old scroll position over ours, then
    // jump once the sections have laid out.
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const id = window.setTimeout(() => scrollToSection(target, "instant"), 120);
    return () => window.clearTimeout(id);
  }, [section]);

  // Mark whichever section crosses the middle of the viewport as active.
  useEffect(() => {
    const els = TRACKED.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // The footer has no section of its own; it belongs to Contact.
          if (entry.isIntersecting) setActive(entry.target.tagName === "FOOTER" ? "contact" : entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    const footer = document.querySelector("footer");
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, [setActive]);

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <main id="main" tabIndex={-1} className="outline-none">
        <Run />
        <ProofStrip />
        <TaglineReveal />
        <WhatIBring />
        <div id="work">
          <CaseStudy />
          <Projects />
        </div>
        <Experience />
        <Leadership />
        <GeekRoom />
        <Growth />
        <Technologies />
        <Community />
        <Faq />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
