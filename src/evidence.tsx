"use client";
import * as Dialog from "./dialog";
import Image from "next/image";
import { Expand } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
const photos = {
  star: ["TechMatrix Consulting · Budding Star Award", 1080, 674],
  rank: ["Developer Training · First-place trophy and certificate", 609, 676],
  tour: ["Agentforce World Tour Mumbai · May 2026", 1080, 460],
  trail: ["Double Star Ranger · Agentblazer Innovator ’26", 565, 640],
  claude: ["Claude Code · Partner badge, Sep 2026 – Mar 2027", 518, 522],
} as const;

export function Evidence({ id }: { id: keyof typeof photos }) {
  const [title, width, height] = photos[id];
  const photo = (
    <Image
      loading={id === "star" ? "eager" : "lazy"}
      src={"/" + id + ".webp"}
      width={width}
      height={height}
      sizes="(max-width:700px) 90vw, 46vw"
      alt={title}
    />
  );
  return (
    <Dialog.Root>
      <Dialog.Trigger className={"proof " + id} aria-label={"Enlarge " + title}>
        {photo}
        <span>
          <Expand size={18} />
        </span>
      </Dialog.Trigger>

      <Dialog.Content className="viewer" aria-describedby={undefined}>
        <MotionConfig reducedMotion="user">
          <motion.div
            initial={{ scale: 0.97, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <Image
              src={"/" + id + ".webp"}
              width={width}
              height={height}
              unoptimized
              alt={title}
            />
            <Dialog.Title>{title}</Dialog.Title>
          </motion.div>
        </MotionConfig>
      </Dialog.Content>
    </Dialog.Root>
  );
}
