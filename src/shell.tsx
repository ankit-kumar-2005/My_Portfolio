"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { github, linkedin } from "./data";
import { ArrowUp, ArrowUpRight, X } from "lucide-react";
const pages = [
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Work", "/projects"],
  ["Skills", "/skills"],
  ["Achievements", "/achievements"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];
export function Header() {
  const path = usePathname(),
    menu = useRef<HTMLDialogElement>(null);
  function links(all: boolean) {
    return pages.slice(0, all ? pages.length : 4).map(([name, url], i) => (
      <Link
        key={url}
        style={{ animationDelay: i * 45 + "ms" }}
        href={url}
        aria-current={path.startsWith(url) ? "page" : undefined}
        onClick={() => menu.current?.close()}
      >
        {name}
      </Link>
    ));
  }
  return (
    <header id="top">
      <Link className="mark" href="/" aria-label="Ankit Kumar home">
        <svg width="56" viewBox="0 0 64 38" aria-hidden="true">
          <path
            fill="currentColor"
            d="M0 37 25 0h7v37h-8V14L10 37zm33-18L51 0h12L44 19l20 18H52z"
          />
        </svg>
        <sup>®</sup>
      </Link>
      <nav>{links(false)}</nav>
      <button
        className="more"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        <span>More</span>
        <b>Menu</b> <ArrowUpRight />
      </button>
      <dialog ref={menu} aria-label="Explore pages">
        <button aria-label="Close menu" onClick={() => menu.current?.close()}>
          <X size={36} />
        </button>
        <nav>{links(true)}</nav>
      </dialog>
    </header>
  );
}
export function Footer() {
  const path = usePathname();
  return (
    <footer>
      {path !== "/contact" && (
        <>
          <small>
            {path === "/" ? "Like what you see?" : "Have a role in mind?"}
          </small>
          <Link className="connect" href="/contact">
            <span>
              Let?s <em>talk.</em>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </>
      )}
      <div className="footer-links">
        <Link className="signature" href="/">
          Ankit Kumar<span>My corner of the web.</span>
        </Link>
        <nav aria-label="Footer">
          {pages.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="socials">
          <a href={linkedin}>
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <a href={github}>
            GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="footer-base">
        <span>? {new Date().getFullYear()} Ankit Kumar</span>
        <a href="#top">
          Back to top <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}
