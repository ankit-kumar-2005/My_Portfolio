import { Recognition, Milestones } from "../../recognition";
export const metadata = {
  title: "Achievements",
  description:
    "Budding Star Award, first in Developer Training and my professional milestones.",
};
export default function Page() {
  return (
    <>
      <Recognition />
      <Milestones />
    </>
  );
}
