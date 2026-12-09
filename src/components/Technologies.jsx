/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from "framer-motion";
import {
  SiJavascript, SiTypescript, SiPython, SiCplusplus, SiReact, SiNextdotjs, SiRedux,
  SiTailwindcss, SiFramer, SiNodedotjs, SiExpress, SiFastapi, SiSocketdotio, SiMongodb,
  SiPostgresql, SiPrisma, SiMysql, SiFirebase, SiDocker, SiGit, SiGithubactions, SiRabbitmq,
  SiAmazonaws, SiVercel, SiRender, SiRedis, SiLinux, SiNginx, SiCloudflare,
  SiSqlite, SiGoogle, SiOpenjdk,
} from "react-icons/si";
import { Sparkle } from "@phosphor-icons/react";

import Section from "./ui/Section";
import { staggerChild, staggerParent } from "../lib/motion";

// Brand logos come from Simple Icons, since Phosphor has no technology logos.
// Interface icons elsewhere use Phosphor.
const GROUPS = [
  {
    title: "AI and LLM systems",
    lead: true,
    note: "What I build most right now",
    items: [
      ["LangGraph"], ["LangChain"], ["Groq"], ["Qdrant"], ["RAG"],
      ["LangSmith"], ["MCP"], ["Tavily"], ["sentence transformers"], ["Human in the loop review"],
    ],
  },
  {
    title: "Frontend",
    items: [["Next.js", SiNextdotjs], ["React", SiReact], ["TypeScript", SiTypescript], ["Tailwind CSS", SiTailwindcss], ["Redux Toolkit", SiRedux], ["Framer Motion", SiFramer]],
  },
  {
    title: "Backend",
    items: [["FastAPI", SiFastapi], ["Node.js", SiNodedotjs], ["Express", SiExpress], ["Socket.IO", SiSocketdotio], ["REST APIs"], ["Microservices"]],
  },
  {
    title: "Data",
    items: [["PostgreSQL", SiPostgresql], ["MongoDB", SiMongodb], ["Redis", SiRedis], ["MySQL", SiMysql], ["SQLite", SiSqlite], ["Prisma", SiPrisma], ["Firebase", SiFirebase]],
  },
  {
    title: "DevOps and cloud",
    items: [
      ["AWS ECS Fargate", SiAmazonaws], ["ECR, ALB, Lambda, S3, RDS", SiAmazonaws], ["Docker", SiDocker],
      ["GitHub Actions", SiGithubactions], ["Cloudflare", SiCloudflare], ["Nginx", SiNginx], ["Linux", SiLinux],
      ["RabbitMQ", SiRabbitmq], ["Vercel", SiVercel], ["Render", SiRender], ["Git", SiGit],
    ],
  },
  {
    title: "Languages",
    items: [["Python", SiPython], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["C++", SiCplusplus], ["Java", SiOpenjdk], ["C"]],
  },
  {
    title: "Auth and security",
    items: [["JWT"], ["NextAuth.js"], ["Google OAuth", SiGoogle], ["bcrypt"], ["Secure cookie sessions"], ["AWS Secrets Manager", SiAmazonaws]],
  },
];

function Item({ name, Icon, lead }) {
  return (
    <li
      className={`body-5 inline-flex items-center gap-2 rounded-lg border px-3 py-2 transition-colors duration-300 hairline ${
        lead
          ? "bg-primary/10 text-base-content hover:bg-primary/20"
          : "bg-base-300 text-base-content/80 hover:text-base-content"
      }`}
    >
      {Icon ? (
        <Icon size={14} className={lead ? "text-primary" : "text-base-content/60"} aria-hidden />
      ) : (
        <span className={`h-1 w-1 rounded-full ${lead ? "bg-primary" : "bg-base-content/40"}`} aria-hidden />
      )}
      {name}
    </li>
  );
}

export default function Technologies() {
  const reduce = useReducedMotion();
  return (
    <Section
      id="stack"
      strong="The"
      light="stack"
      index={8}
      shape="layers"
      intro="The tools behind the work above. Every item here shows up in a project or job on this page."
    >
      <motion.div
        variants={staggerParent(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {GROUPS.map((g) => (
          <motion.section
            key={g.title}
            variants={staggerChild(reduce)}
            aria-label={g.title}
            className={`surface flex flex-col gap-4 p-6 ${g.lead ? "shadow-ember md:col-span-2 lg:col-span-3" : ""}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className={`title-2 ${g.lead ? "text-base-content" : "text-base-content/90"}`}>{g.title}</h3>
              {g.note && (
                <span className="caption-4 inline-flex items-center gap-1 text-primary">
                  <Sparkle size={14} weight="fill" />
                  {g.note}
                </span>
              )}
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map(([name, Icon]) => (
                <Item key={name} name={name} Icon={Icon} lead={g.lead} />
              ))}
            </ul>
          </motion.section>
        ))}
      </motion.div>
    </Section>
  );
}
