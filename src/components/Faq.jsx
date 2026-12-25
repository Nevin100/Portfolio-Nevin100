/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "@phosphor-icons/react";

import Section from "./ui/Section";
import { EASE, Reveal } from "../lib/motion";

// Answers use only facts already on the site. Any answer containing a
// {{placeholder}} is hidden until it is filled in, and left out of the FAQ schema.
export const FAQS = [
  {
    q: "Are you open to new roles?",
    a: "Yes. I am open to full time roles, internships and freelance work, remote or in person.",
  },
  {
    q: "What roles fit you best?",
    a: "AI engineer or full stack engineer, ideally with ownership of deployment too. I am at my best when I can take an agentic system from prototype to production.",
  },
  {
    q: "Where are you based?",
    a: "New Delhi, India. I am comfortable working remotely, as I did at Financea.",
  },
  {
    q: "When do you graduate?",
    a: "In 2027. I am studying for a B.Tech in Computer Science at MSIT, New Delhi, with a CGPA of 9.7.",
  },
  {
    q: "What is your strongest stack?",
    a: "Next.js, TypeScript, FastAPI and PostgreSQL, with LangGraph for agent systems and AWS ECS, Docker and GitHub Actions for deployment.",
  },
  {
    q: "Can I see your code?",
    a: "Yes. Almost every project on this page links to a public GitHub repository, and dep-inspector-cli is published on npm, where it did 900+ downloads last month.",
  },
  {
    q: "What do you do at Geek Room?",
    a: "I am the growth and operations lead for its global team. Geek Room is a 150K+ builder community; I run growth, operations and chapters, and I have organized 10+ hackathons including the Global AI Hackathon, Code Kshetra 2.0 and Code Cubicle 6.0.",
  },
  {
    q: "Do you write about your work?",
    a: "Yes. I build in public on X and LinkedIn and write full build series on dev.to, including a 7 part series on DevDocAI and 5 posts on dep-inspector-cli.",
  },
  {
    q: "How soon can you start?",
    a: "{{start availability}}",
  },
  {
    q: "What is the fastest way to reach you?",
    a: "The contact form below or email. Both reach my inbox directly.",
  },
];

const VISIBLE = FAQS.filter((f) => !f.a.includes("{{"));

export default function Faq() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq" strong="Questions," light="answered" index={10} intro="What recruiters and founders usually ask before a first call.">
      <Reveal as="dl" className="surface divide-y divide-[var(--line)] overflow-hidden">
        {VISIBLE.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <dt>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="title-2 flex w-full items-center justify-between gap-4 px-6 py-6 text-left text-base-content transition-colors duration-300 hover:bg-base-300"
                >
                  {f.q}
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 ${isOpen ? "bg-primary text-primary-content" : "bg-base-300 text-base-content/70"}`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="grid place-items-center"
                    >
                      <Plus size={16} weight="bold" />
                    </motion.span>
                  </span>
                </button>
              </dt>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.dd
                    id={`faq-${i}`}
                    initial={{ opacity: 0, y: reduce ? 0 : -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="body-3 max-w-hero px-6 pb-6 text-base-content/60"
                  >
                    {f.a}
                  </motion.dd>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}
