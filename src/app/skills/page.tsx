import { CodeXml, Plug, ShieldCheck, SquareTerminal, Zap } from "lucide-react";
import {
  siCplusplus,
  siReact,
  siNodedotjs,
  siMysql,
  siMongodb,
  siClaudecode,
  siGithub,
  siHtml5,
  siCss,
  siPostgresql,
} from "simple-icons";
import Link from "next/link";
import { Atlas } from "../../atlas";

export const metadata = {
  title: "Skills",
  description:
    "Explore my Salesforce, programming, frontend, backend and database skills and the tools I use.",
};

function brand(icon: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
}

const apex = { name: "Apex", icon: <CodeXml /> };
const lwc = { name: "LWC", icon: <Zap /> };

const skills = [
  {
    label: "Salesforce",
    body: "I configure Salesforce, write Apex logic, build Lightning Web Components (LWC) and connect Salesforce to external services.",
    icons: [
      { name: "Admin", icon: <ShieldCheck /> },
      apex,
      lwc,
      { name: "Integration", icon: <Plug /> },
    ],
  },
  {
    label: "Languages",
    body: "I use C++ for problem solving and Apex for business logic on Salesforce.",
    icons: [{ name: "C++", icon: brand(siCplusplus) }, apex],
  },
  {
    label: "Frontend",
    body: "I build web interfaces with HTML, CSS and React, and use LWC for Salesforce interfaces.",
    icons: [
      { name: "HTML", icon: brand(siHtml5) },
      { name: "CSS", icon: brand(siCss) },
      { name: "React", icon: brand(siReact) },
      lwc,
    ],
  },
  {
    label: "Backend",
    body: "I use Node.js to build API routes, validate input and handle authentication.",
    icons: [{ name: "Node.js", icon: brand(siNodedotjs) }],
  },
  {
    label: "Databases",
    body: "I work with relational data in MySQL and PostgreSQL and document data in MongoDB.",
    icons: [
      { name: "MySQL", icon: brand(siMysql) },
      { name: "PostgreSQL", icon: brand(siPostgresql) },
      { name: "MongoDB", icon: brand(siMongodb) },
    ],
  },
  {
    label: "Tools",
    body: "I manage code on GitHub and use Codex and Claude Code to explore ideas and build prototypes.",
    icons: [
      { name: "GitHub", icon: brand(siGithub) },
      { name: "Codex", icon: <SquareTerminal /> },
      { name: "Claude Code", icon: brand(siClaudecode) },
    ],
  },
];

export default function Page() {
  return (
    <section className="blockspace">
      <h1>
        Skills <em>atlas.</em>
      </h1>
      <Atlas items={skills} />
      <Link className="all" href="/projects">
        See the projects ↗
      </Link>
    </section>
  );
}
