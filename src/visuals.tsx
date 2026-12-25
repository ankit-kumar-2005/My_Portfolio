"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { work } from "./work";
function track(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget,
    r = el.getBoundingClientRect();
  el.style.setProperty("--x", (100 * (e.clientX - r.left)) / r.width + "%");
  el.style.setProperty("--y", (100 * (e.clientY - r.top)) / r.height + "%");
}
export function Portrait() {
  const [mono, set] = useState(false);
  return (
    <button
      aria-label="Monochrome portrait"
      aria-pressed={mono}
      onClick={() => set(!mono)}
      onPointerMove={track}
      className="portrait"
    >
      <Image
        src="/ankit.webp"
        alt="Ankit Kumar"
        fill
        sizes="(max-width:700px) 94vw,46vw"
        preload
      />
      <span>◐ {mono ? "Colour" : "B&W"}</span>
    </button>
  );
}
export function Art({ index }: { index: number }) {
  return (
    <div className={"art art" + index} aria-hidden="true">
      {index === 1 ? (
        <Image src="/solar.webp" loading="eager" fill alt="" sizes="90vw" />
      ) : (
        <svg viewBox="0 0 600 380" fill="none" stroke="currentColor">
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + i * 9 + " " + i * 1.7 + ")"}
              d="M20 320V154L180 20l160 134v166H20L180 185l160 135M180 20v165"
            />
          ))}
        </svg>
      )}
    </div>
  );
}
export function Project({ index }: { index: number }) {
  const p = work[index];
  return (
    <Link
      href={"/projects/" + p.slug}
      onPointerMove={track}
      className="project"
    >
      <Art index={index} />
      <div>
        <small>{p.tag}</small>
        <h2>{p.name} ↗</h2>
      </div>
    </Link>
  );
}
