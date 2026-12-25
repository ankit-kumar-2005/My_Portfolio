import { notFound } from "next/navigation";
import Link from "next/link";
import { work } from "../../../work";
import { Art } from "../../../visuals";
import { Flow } from "../../../interactive";
type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Params) {
  const { slug } = await params,
    p = work.find((item) => item.slug === slug);
  return { title: p?.name, description: p?.intro };
}
export default async function Case({ params }: Params) {
  const { slug } = await params,
    i = work.findIndex((item) => item.slug === slug);
  if (i < 0) notFound();
  const p = work[i],
    next = work[(i + 1) % work.length];
  return (
    <section className="blockspace">
      <Link href="/projects">← Selected work</Link>
      <h1>{p.name}</h1>
      <div className="landscape">
        <Art index={i} />
      </div>
      <div className="split">
        <div>
          <small>{p.tag}</small>
          <h3>{p.intro}</h3>
        </div>
        <div>
          <p>{p.focus}</p>
          <p>{p.outcome}</p>
          {i === 1 && <Flow />}
          {i === 0 && (
            <Link className="all" href="/experience">
              My experience ↗
            </Link>
          )}
        </div>
      </div>
      <Link className="cta" href={"/projects/" + next.slug}>
        Next · {next.name} ↗
      </Link>
    </section>
  );
}
