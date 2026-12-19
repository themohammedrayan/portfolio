"use client";

import { useEffect, useState } from "react";
import s from "./WorkNav.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/** Phone-only controls for the swipeable work carousel (CSS hides them above 768px): a
 * counter and one dot per card, tracking the snapped card as the user swipes. */
export default function WorkNav({ target, count }: { target: string; count: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const start = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).scrollPaddingLeft || "0");
        let best = 0;
        let bestDist = Infinity;
        Array.from(el.children).forEach((it, i) => {
          const d = Math.abs(it.getBoundingClientRect().left - start);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setIndex(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [target]);

  const go = (i: number) => {
    const item = document.getElementById(target)?.children[i] as HTMLElement | undefined;
    // Honours the carousel's scroll-padding and snap; block "nearest" keeps the page still.
    item?.scrollIntoView({ inline: "start", block: "nearest", behavior: "smooth" });
  };

  return (
    <div className={s.nav}>
      <span className={`${s.count} num`} aria-live="polite">
        {pad(index + 1)} / {pad(count)}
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
      <span className={s.hint} aria-hidden="true">
        Swipe →
      </span>
    </div>
  );
}
