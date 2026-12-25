import Image from "next/image";
import Link from "next/link";
import { Atlas } from "../../atlas";
export const metadata = {
  title: "About",
  description:
    "From VNIT Nagpur to Salesforce development, explore the moments that shaped my work.",
};
const moments = [
  [
    "Training · October",
    "First in my batch",
    "I ranked first in Developer Training. After training, I wanted a way to keep learning every week.",
  ],
  [
    "Trailhead · January",
    "Single Star Ranger",
    "Trailhead gave me a structure for exploring Salesforce beyond the problems I saw at work.",
  ],
  [
    "March – May 2026",
    "From testing to Mumbai",
    "I earned Copado AI on 25 March and attended Agentforce World Tour in Mumbai on 7 May.",
  ],
  [
    "August 2026",
    "A second star",
    "I earned Copado Robotic Testing on 1 August, reached Double Star Ranger and became an Agentblazer Innovator ’26.",
  ],
  [
    "September 2026",
    "New ways to build",
    "I attended a headless development workshop and completed the Claude Code partner badge on 27 September.",
  ],
  [
    "October 2026",
    "Feedback and a new agent",
    "On 2 October a client thanked our team for closing tickets on time. That month I also put Agentforce training into practice with SunGrid.",
  ],
  [
    "Ongoing",
    "How systems work",
    "I still practise data structures and algorithms. When I switch tools, I start with what I can trace. Where does data enter, what changes it and where can it fail?",
  ],
];
export default function About() {
  return (
    <>
      <div className="bio blockspace">
        <div>
          <small>About / Ankit Kumar</small>
          <h1>
            What <em>drives me.</em>
          </h1>
          <h3>
            I set difficult goals for myself. Then I find a way to meet them.
          </h3>
          <p>
            I’m a perfectionist by nature. Even on a full day I usually have
            three things on the side. Something to learn, a problem to solve and
            an idea I want to build.
          </p>
          <p>
            I graduated with a B.Tech from VNIT Nagpur in 2025. Today I’m an
            Associate Software Developer at TechMatrix Consulting, working on
            Truhome LOS.
          </p>
        </div>
        <Image
          src="/mountains.webp"
          sizes="(max-width:700px) 90vw,42vw"
          loading="eager"
          width={1079}
          height={1440}
          alt="Ankit overlooking a mountain valley"
        />
      </div>
      <section className="blockspace paper">
        <h2>
          Learning, one milestone <em>at a time.</em>
        </h2>
        <Atlas
          items={moments.map(([label, title, body]) => ({
            label,
            title,
            body,
          }))}
        />
        <Link href="/achievements" className="all">
          View recognition ↗
        </Link>
      </section>
    </>
  );
}
