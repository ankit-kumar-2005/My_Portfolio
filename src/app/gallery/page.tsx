import { Gallery } from "../../gallery";
export const metadata = {
  title: "Gallery",
  description:
    "Personal portraits, training photographs and professional milestones.",
};
export default function Page() {
  return (
    <section className="blockspace paper">
      <small>Personal archive</small>
      <h1>
        In <em>frames.</em>
      </h1>
      <Gallery />
    </section>
  );
}
