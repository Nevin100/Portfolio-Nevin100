import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";

import Section from "./ui/Section";
import Gallery from "./Gallery";
import { staggerChild, staggerParent } from "../lib/motion";
import { CONTRIBUTIONS } from "../data/community";

export default function Community() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="community"
      strong="Built for"
      light="the community"
      index={9}
      shape="pyramid"
      intro="Hackathon platforms and society websites I built and shipped for the events above, alongside college and work."
    >
      <Gallery items={CONTRIBUTIONS.map((c) => ({ src: c.image, title: c.name, subtitle: c.context }))} label="Community sites" />
      <motion.ul
        variants={staggerParent(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {CONTRIBUTIONS.map((c) => (
          <motion.li key={c.name} variants={staggerChild(reduce)}>
            <article className="surface group flex h-full flex-col p-2 transition-transform duration-500 hover:-translate-y-1 hover:shadow-ember">
              <div className="overflow-hidden rounded-lg">
                <img
                  src={c.image}
                  alt={`${c.name} website`}
                  loading="lazy" decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-3">
                <div>
                  <p className="caption-4 text-primary">{c.context}</p>
                  <h3 className="title-2 mt-1 text-base-content">{c.name}</h3>
                  <p className="caption-2 text-base-content/50">{c.role}</p>
                </div>
                <p className="body-6 text-base-content/60">{c.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                  {c.link ? (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="button-sm inline-flex items-center gap-1 rounded-lg bg-base-300 px-3 py-2 text-base-content transition-colors duration-300 hover:bg-primary hover:text-primary-content active:scale-[0.98]"
                    >
                      Visit site
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  ) : (
                    <span className="button-sm cursor-not-allowed rounded-lg border border-dashed px-3 py-2 text-base-content/40 hairline">
                      Not live
                    </span>
                  )}
                  <a
                    href={c.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.name} source code on GitHub`}
                    className="button-sm inline-flex items-center gap-1 rounded-lg px-3 py-2 text-base-content/60 transition-colors duration-300 hover:text-base-content"
                  >
                    <GithubLogo size={16} />
                    Code
                  </a>
                </div>
              </div>
            </article>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
