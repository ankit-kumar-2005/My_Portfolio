import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  GraduationCap,
  Cloud,
  Layers,
  Bot,
  Terminal,
  FlaskConical,
  Puzzle,
} from "lucide-react";
import { Evidence } from "../evidence";
import { Portrait } from "../visuals";
const focus = [
  [
    Cloud,
    "Salesforce",
    "I build workflows for Truhome LOS with Apex, Lightning Web Components and Flow.",
    "/projects/truhome-los",
  ],
  [
    Layers,
    "Full-stack development",
    "I build React interfaces and Node.js APIs, from form validation to database queries.",
    "/skills",
  ],
  [
    Bot,
    "Agentforce & AI",
    "I built SunGrid to help homeowners explore solar options and book a site survey.",
    "/projects/sungrid",
  ],
  [
    Terminal,
    "AI-assisted development",
    "I prototype with Codex and Claude Code. I earned the Claude Code Partner Badge in 2026.",
    "/achievements",
  ],
  [
    FlaskConical,
    "Research & development",
    "My favorite question is “What if?” I love exploring new tools, building small prototypes and seeing which ideas hold up in practice.",
    "/about",
  ],
  [
    Puzzle,
    "Problem solving",
    "I break complex problems into smaller parts, solve each one, then put the pieces together and test the whole solution.",
    "/projects/sungrid",
  ],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="hero-credentials">
            <small>
              <i />
              Associate Software Engineer
            </small>
          </div>
          <h1 className="cover">
            <span>Ankit</span>{" "}
            <span>
              Kumar<b>.</b>
            </span>
          </h1>
          <p>
            I set difficult goals for myself.
            <br /> Then I find a way to meet them.
          </p>
          <div className="actions">
            <Link href="/projects" className="cta">
              View my work <ArrowUpRight />
            </Link>
            <Link href="/contact">Get in touch ↗</Link>
          </div>
        </div>
        <div className="orbit">
          <Portrait />
          <svg
            className="flight"
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orbit-stroke" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity="0" />
                <stop offset=".48" stopColor="currentColor" />
              </linearGradient>
            </defs>
            <g transform="rotate(-24 250 250)" stroke="url(#orbit-stroke)">
              <path d="M28 168 C-144 322 164 405 444 326 C561 293 627 202 477 170" />
              <path
                d="M36 174 C-121 325 154 411 449 333 C565 302 626 207 474 168"
                opacity=".35"
              />
            </g>
            <path
              className="spark"
              d="M434 17 Q435 65 484 67 Q435 69 434 117 Q432 69 384 67 Q432 65 434 17"
              fill="currentColor"
            />
            <circle cx="65" cy="439" r="6" fill="currentColor" />
          </svg>
          <Link
            className="seal"
            href="/about"
            aria-label="VNIT Nagpur, class of 2025 — About me"
          >
            <GraduationCap aria-hidden="true" />
            VNIT’25<small>Nagpur</small>
          </Link>
        </div>
      </section>
      <div className="index-line">
        <Link href="/experience">
          Salesforce <span>at TechMatrix Consulting</span>
        </Link>
        <a href="#focus">
          Explore <ArrowDown size={17} />
        </a>
      </div>
      <section
        id="focus"
        className="blockspace expertise"
        aria-labelledby="focus-title"
      >
        <div className="focus-intro">
          <small>01 / Expertise</small>
          <h2 id="focus-title">
            Professional <em>focus.</em>
          </h2>
          <p>
            Salesforce is my specialty. I also work across the web stack and
            explore how AI can help people make decisions, from comparing solar
            options to booking a survey.
          </p>
          <Link className="all" href="/skills">
            Explore my skills <ArrowUpRight />
          </Link>
        </div>
        <div className="focus-grid">
          {focus.map(([Icon, title, detail, href]) => (
            <Link key={title} href={href}>
              <div>
                <Icon aria-hidden="true" />
                <ArrowUpRight size={18} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </Link>
          ))}
        </div>
      </section>
      <section id="highlights">
        <small>02 / Recognition</small>
        <h2>
          Career <em>highlights.</em>
        </h2>
        <div className="duo">
          <article>
            <small>Performance · Dec 2026</small>
            <h3>Budding Star</h3>
            <p>Fresher Reward for High Performance</p>
            <Evidence id="star" />
          </article>
          <article>
            <small>Developer training · Dec 2025</small>
            <h3>Rank 01</h3>
            <p>First in my training batch</p>
            <Evidence id="rank" />
          </article>
        </div>
        <Link className="all" href="/achievements">
          All achievements <ArrowUpRight />
        </Link>
      </section>
    </>
  );
}
