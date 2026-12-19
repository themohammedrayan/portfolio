"use client";

import { useEffect, useState } from "react";

/** Phone-only bottom bar (CSS hides it above 768px): appears once the hero has scrolled out
 * of view, and hides again while the Contact section is on screen. */
export default function MobileCta({ cv, email }: { cv: string; email: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    let heroVisible = true;
    let contactVisible = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting;
        if (e.target === contact) contactVisible = e.isIntersecting;
      }
      setShow(!heroVisible && !contactVisible);
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // Lets the toast sit above the bar instead of behind it.
    document.documentElement.toggleAttribute("data-cta", show);
  }, [show]);

  return (
    <div className="mobile-cta" data-show={show} aria-hidden={!show} inert={!show}>
      <a href={cv} download className="mobile-cta-primary">
        Download CV
      </a>
      <a href={`mailto:${email}`} className="mobile-cta-secondary">
        Email
      </a>
    </div>
  );
}
