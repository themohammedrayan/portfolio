"use client";

import { useEffect, useState } from "react";
import s from "./WorkNav.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Phone-only controls for the swipeable work carousel (CSS hides them above 768px): a
 * counter, dots and arrows. While the carousel scrolls it also writes --o (signed distance
 * of each card from the centre, in card widths) and --a (that distance, 0 to 1) on every
 * item, which the CSS turns into the 3D deck effect. */
export default function WorkNav({ target, count }: { target: string; count: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const phone = matchMedia("(max-width: 768px)");
    let frame = 0;
    const update = () => {
      const items = Array.from(el.children) as HTMLElement[];
      if (!phone.matches) {
        items.forEach((it) => (it.style.removeProperty("--o"), it.style.removeProperty("--a")));
        return;
      }
      const box = el.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      let best = 0;
      let bestDist = Infinity;
      items.forEach((it, i) => {
        const r = it.getBoundingClientRect();
        const o = Math.max(-1.5, Math.min(1.5, (r.left + r.width / 2 - mid) / (r.width || 1)));
        it.style.setProperty("--o", o.toFixed(3));
        it.style.setProperty("--a", Math.min(1, Math.abs(o)).toFixed(3));
        if (Math.abs(o) < bestDist) {
          bestDist = Math.abs(o);
          best = i;
        }
      });
      setIndex(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    // A one-time nudge when the carousel first comes into view, to show that it swipes.
    let nudged = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || nudged || !phone.matches || el.scrollLeft > 4) return;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        nudged = true;
        el.setAttribute("data-nudge", "");
        setTimeout(() => el.removeAttribute("data-nudge"), 1500);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      el.removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [target]);

  const go = (i: number) => {
    const item = document.getElementById(target)?.children[i] as HTMLElement | undefined;
    // Honours the carousel's snap; block "nearest" keeps the page still.
    item?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  };

  return (
    <div className={s.nav}>
      <span className={`${s.count} num`} aria-live="polite">
        <b>{pad(index + 1)}</b> / {pad(count)}
      </span>
      <span className={s.dots}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            className={s.dot}
            aria-label={`Show card ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </span>
      <span className={s.arrows}>
        <button type="button" className={s.arrow} aria-label="Previous card" disabled={index === 0} onClick={() => go(index - 1)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className={s.arrow} aria-label="Next card" disabled={index === count - 1} onClick={() => go(index + 1)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </span>
    </div>
  );
}
