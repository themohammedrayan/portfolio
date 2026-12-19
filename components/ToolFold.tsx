"use client";

import { useId, useState } from "react";
import s from "./ToolFold.module.css";

/** One Toolkit card that folds on phones: a tappable header (title, count, chevron) over the
 * card. Above 768px the header is hidden and the card is always open, as a plain grid item. */
export default function ToolFold({
  title,
  meta,
  defaultOpen = false,
  className,
  children,
}: {
  title: string;
  meta: string;
  defaultOpen?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`${s.fold} ${className ?? ""}`} data-open={open || undefined}>
      <button type="button" className={s.head} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className={s.title}>{title}</span>
        <span className={s.meta}>{meta}</span>
        <span className={s.chev} aria-hidden="true" />
      </button>
      <div id={id} className={s.body}>
        {children}
      </div>
    </div>
  );
}
