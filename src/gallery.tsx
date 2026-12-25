"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
const photos = [
  ["mountains", "A view in the mountains"],
  ["rank", "First in Developer Training"],
  ["star", "Budding Star · TechMatrix Consulting"],
  ["72210", "Outdoors"],
  ["tour", "Agentforce World Tour · Mumbai"],
  ["72212", "After hours"],
  ["trail", "Double Star Ranger"],
  ["claude", "Claude Code partner badge"],
];
export function Gallery() {
  const [i, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const move = (n: number) =>
    set((v) => (v + n + photos.length) % photos.length);
  return (
    <MotionConfig reducedMotion="user">
      <div className="gallery">
        {photos.map(([id, name], j) => (
          <button
            className="reveal"
            key={id}
            onClick={() => {
              set(j);
              dialog.current?.showModal();
            }}
          >
            <span>
              <Image
                loading={j < 2 ? "eager" : "lazy"}
                src={"/" + id + ".webp"}
                alt=""
                fill
                sizes="(max-width:700px) 90vw,42vw"
              />
            </span>
            {name}
          </button>
        ))}
      </div>
      <dialog
        className="album"
        aria-label="Photo viewer"
        ref={dialog}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button
          aria-label="Close photo"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <motion.div
          key={i}
          initial={{ scale: 0.93 }}
          animate={{ scale: 1 }}
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const diff = start.current - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) move(Math.sign(diff));
          }}
        >
          <Image
            fill
            unoptimized
            alt={photos[i][1]}
            src={"/" + photos[i][0] + ".webp"}
          />
        </motion.div>
        <div className="bar">
          <button aria-label="Previous photo" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">{photos[i][1]}</span>
          <button aria-label="Next photo" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </MotionConfig>
  );
}
