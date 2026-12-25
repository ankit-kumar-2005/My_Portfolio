"use client";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null),
    path = usePathname();
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline();
      if (path === "/") {
        tl.from("header .mark", {
          rotation: -12,
          scale: 0.5,
          duration: 0.45,
          ease: "back.out",
        })
          .from(
            "header>nav a",
            { y: -35, opacity: 0, stagger: 0.06, duration: 0.34 },
            0,
          )
          .from(
            ".cover span",
            {
              clipPath: "inset(0 0 100% 0)",
              yPercent: 25,
              stagger: 0.1,
              duration: 0.75,
              ease: "power4.out",
            },
            0.03,
          )
          .from(
            ".portrait",
            {
              clipPath: "inset(0 0 100% 0)",
              duration: 1.05,
              ease: "power3.inOut",
            },
            0,
          );
      } else
        tl.fromTo(
          ".curtain",
          { scaleY: 1 },
          {
            scaleY: 0,
            transformOrigin: "top",
            duration: 0.52,
            ease: "power4.inOut",
          },
        ).from("main h1", { x: -36, duration: 0.6 }, 0.13);
      ref.current
        ?.querySelectorAll(
          ".reveal,.training b,.award .proof,.training .proof,.strip figure",
        )
        .forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.82,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
          });
        });
      if (path === "/achievements")
        gsap.fromTo(
          ".training",
          { backgroundColor: "#b49563" },
          {
            backgroundColor: "#efece5",
            scrollTrigger: {
              trigger: ".training",
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          },
        );
    });
    return () => mm.revert();
  }, [path]);
  return (
    <main ref={ref} id="main">
      <div className="curtain" aria-hidden />
      {children}
    </main>
  );
}
