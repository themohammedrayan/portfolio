"use client";

import { useEffect, useRef, useState } from "react";
import s from "./View3D.module.css";

/** "View in 3D": opens a dialog holding a /lab model page. The iframe (and three.js with it)
 * loads only once the dialog opens, and is torn down on close so it stops using the GPU. */
export default function View3D({ src, title, note }: { src: string; title: string; note?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    ref.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => ref.current?.close();

  // Escape pressed inside the model page (focus is in the iframe) asks us to close.
  useEffect(() => {
    if (!open) return;
    const onMsg = (e: MessageEvent) => {
      if (e.origin === location.origin && e.data === "lab:close") ref.current?.close();
    };
    addEventListener("message", onMsg);
    return () => removeEventListener("message", onMsg);
  }, [open]);

  return (
    <>
      <button type="button" className={s.btn} onClick={show}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3ZM5 9.7l6 3.3v6.6l-6-3.3V9.7Zm8 9.9V13l6-3.3v6.6l-6 3.3Z" fill="currentColor" />
        </svg>
        View in 3D
      </button>
      <dialog
        ref={ref}
        className={s.dialog}
        aria-label={`${title} in 3D`}
        onClose={() => {
          setOpen(false);
          document.documentElement.style.overflow = "";
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className={s.panel}>
          <header className={s.bar}>
            <p className={s.title}>
              {title} {note ? <span>{note}</span> : null}
            </p>
            <button type="button" className={s.close} onClick={close} aria-label="Close 3D view">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          {open ? <iframe className={s.frame} src={src} title={`${title}, interactive 3D model`} /> : null}
        </div>
      </dialog>
    </>
  );
}
