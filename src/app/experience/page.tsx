import { journey } from "../../data";
import Image from "next/image";
import Link from "next/link";
import { FlaskConical, House } from "lucide-react";
export const metadata = {
  title: "Experience",
  description:
    "My professional journey from VNIT Nagpur to my current role on Truhome LOS.",
};
export default function Page() {
  return (
    <section className="blockspace">
      <small>TechMatrix Consulting / Associate Software Developer</small>
      <h1>
        Experience<em>.</em>
      </h1>
      <div className="career">
        <div>
          <small>Currently building</small>
          <h2>Truhome LOS</h2>
          <p>
            <House aria-hidden="true" />I build Salesforce workflows with Apex,
            Lightning Web Components and Flow.
          </p>
          <p>
            <FlaskConical aria-hidden="true" />I also support R&D by exploring
            new tools and testing ideas with small prototypes.
          </p>
          <Link className="all" href="/projects/truhome-los">
            Project overview ↗
          </Link>
        </div>
        <div>
          {journey.map(({ label, title, body, image, alt, ratio }, i) => (
            <article key={title}>
              <div className="landscape reveal" style={{ aspectRatio: ratio }}>
                <Image
                  src={image}
                  fill
                  sizes="(max-width:700px) 90vw,42vw"
                  loading={i === 0 ? "eager" : "lazy"}
                  alt={alt}
                />
              </div>
              <small>{label}</small>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
