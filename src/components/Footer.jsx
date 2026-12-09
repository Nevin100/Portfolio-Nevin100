import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react";
import { EMAIL, RESUME_URL, SOCIALS, scrollToSection } from "../lib/site";
import SplitTitle from "./ui/SplitTitle";

const SECTIONS = [
  ["About", "about"],
  ["Case study", "case-study"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Leadership", "leadership"],
  ["Geek Room", "geekroom"],
  ["Growth", "growth"],
  ["Stack", "stack"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t px-4 pb-10 pt-16 hairline sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        {/* Closing line: the same masked rise as the section headlines. */}
        <a href={`mailto:${EMAIL}`} className="group block w-fit" aria-label={`Email ${EMAIL}`}>
          <SplitTitle as="p" strong="Let's build" light="something real" stack />
          <span className="caption-4 mt-4 inline-flex items-center gap-2 font-mono uppercase tracking-widest text-base-content/50 transition-colors duration-300 group-hover:text-primary">
            {EMAIL}
            <ArrowUpRight size={12} weight="bold" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </a>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="title-2 text-base-content">Nevin Bali</p>
            <p className="body-6 mt-1 max-w-sm text-base-content/60">
              AI engineer building agentic systems that run in production, and growth lead at Geek Room.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {[
              ["GitHub", SOCIALS.github],
              ["LinkedIn", SOCIALS.linkedin],
              ["X", SOCIALS.x],
              ["Instagram", SOCIALS.instagram],
              ["dev.to", SOCIALS.devto],
              ["Geek Room", SOCIALS.geekroom],
              ["Resume", RESUME_URL],
              ["Email", `mailto:${EMAIL}`],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="button-sm inline-flex items-center gap-1 rounded-lg px-3 py-2 text-base-content/60 transition-colors duration-300 hover:bg-base-300 hover:text-base-content"
                >
                  {label}
                  <ArrowUpRight size={12} weight="bold" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SECTIONS.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className="body-5 text-base-content/60 transition-colors duration-300 hover:text-base-content"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col justify-between gap-4 border-t pt-6 hairline sm:flex-row sm:items-center">
          <p className="caption-5 max-w-md text-base-content/40">
            © {year} Nevin Bali. The contact form sends your message to my inbox through EmailJS.{" "}
            <Link to="/privacy" className="underline underline-offset-4 transition-colors duration-300 hover:text-base-content">
              Privacy policy
            </Link>
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="button-sm inline-flex items-center gap-1 self-start rounded-lg px-3 py-2 text-base-content/60 transition-colors duration-300 hover:bg-base-300 hover:text-base-content sm:self-auto"
          >
            Back to top
            <ArrowUp size={14} weight="bold" />
          </button>
        </div>
      </div>
    </footer>
  );
}
