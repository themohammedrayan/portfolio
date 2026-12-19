"use client";

import { useRef } from "react";
import s from "./Toolkit.module.css";

/** One running line of skills. Tap or click it (or Enter/Space) to open a panel listing every
 * item at once; the line itself only pauses under a mouse hover. */
export default function SkillStrip({ label, reverse, children }: { label: string; reverse?: boolean; children: React.ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const open = () => dlg.current?.showModal();

  return (
    <>
      <div
        className={`${s.strip} ${reverse ? s.reverse : ""}`}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label={`${label}: show all`}
        onClick={open}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        }}
      >
        <span className={s.stripLabel}>
          {label}
          <span className={s.seeAll} aria-hidden="true">
            See all
            <svg viewBox="0 0 16 16" width="12" height="12">
              <path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
        <div className={s.track} aria-hidden="true">
          <ul className={s.run}>{children}</ul>
          <ul className={`${s.run} ${s.copy}`}>{children}</ul>
        </div>
      </div>

      <dialog
        ref={dlg}
        className={s.sheet}
        aria-label={label}
        onClick={(e) => {
          // A click on the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) dlg.current?.close();
        }}
      >
        <div className={s.sheetInner}>
          <header className={s.sheetHead}>
            <h3>{label}</h3>
            <button type="button" className={s.sheetClose} aria-label="Close" onClick={() => dlg.current?.close()}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <ul className={s.sheetList}>{children}</ul>
        </div>
      </dialog>
    </>
  );
}
