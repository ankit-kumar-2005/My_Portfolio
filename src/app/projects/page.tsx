import { Project } from "../../visuals";
import { work } from "../../work";
export const metadata = {
  title: "Selected work",
  description: "Explore Truhome LOS and SunGrid.",
};
export default function Page() {
  return (
    <section className="blockspace">
      <h1>
        Selected <em>work.</em>
      </h1>
      {work.map((p, i) => (
        <Project key={p.slug} index={i} />
      ))}
    </section>
  );
}
