"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import s from "./MobileMenu.module.css";

const SECTIONS = [
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

/** Phone-only menu (CSS hides it above 560px, where the links sit in the bar itself). */
export default function MobileMenu({ linkedin, github }: { linkedin: string; github: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onScroll = () => setOpen(false);
    document.addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className={s.wrap} ref={ref}>
      <button
        type="button"
        className={s.toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={s.bars} data-open={open} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>
      <div id="mobile-menu" className={s.panel} data-open={open} hidden={!open}>
        <ul>
          {SECTIONS.map((x) => (
            <li key={x.href}>
              <Link href={x.href} onClick={close}>
                {x.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.social}>
          <a href={`https://${linkedin}`} target="_blank" rel="noopener" onClick={close}>
            <LinkedInIcon /> LinkedIn
          </a>
          <a href={`https://${github}`} target="_blank" rel="noopener" onClick={close}>
            <GitHubIcon /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
